import {
  AllResponseDto,
  BookingV1CreateContract,
  BookingV1CreateSchema,
  BookingV1Dto,
  BookingV1DtoSchema,
  ParcV1CreateContract,
  ParcV1CreateSchema,
  ParcV1Dto,
  ParcV1DtoSchema,
  UserV1CreateContract,
  UserV1CreateSchema,
  UserV1Dto,
  UserV1DtoSchema,
} from '@eurocamp/models';
import { z, ZodError } from 'zod';
import axios from 'axios';

export class Client {
  private endpoint: string;

  public readonly users: { v1: CrudApi<UserV1CreateContract, UserV1Dto> };
  public readonly parcs: { v1: CrudApi<ParcV1CreateContract, ParcV1Dto> };
  public readonly bookings: {
    v1: CrudApi<BookingV1CreateContract, BookingV1Dto>;
  };

  constructor(
    endpoint: string,
    retryConfig: RetryConfig,
    userV1: CrudApi<UserV1CreateContract, UserV1Dto> = new SdkCrudApi(
      new URL('/api/1/users', endpoint),
      UserV1CreateSchema as unknown as z.ZodType<UserV1CreateContract>,
      UserV1DtoSchema as unknown as z.ZodType<UserV1Dto>,
      retryConfig
    ),
    parcV1: CrudApi<ParcV1CreateContract, ParcV1Dto> = new SdkCrudApi(
      new URL('/api/1/parcs', endpoint),
      ParcV1CreateSchema as unknown as z.ZodType<ParcV1CreateContract>,
      ParcV1DtoSchema as unknown as z.ZodType<ParcV1Dto>,
      retryConfig
    ),
    bookingV1: CrudApi<BookingV1CreateContract, BookingV1Dto> = new SdkCrudApi(
      new URL('/api/1/bookings', endpoint),
      BookingV1CreateSchema as unknown as z.ZodType<BookingV1CreateContract>,
      BookingV1DtoSchema as unknown as z.ZodType<BookingV1Dto>,
      retryConfig
    )
  ) {
    this.endpoint = endpoint;

    this.users = Object.freeze({ v1: userV1 });
    this.parcs = Object.freeze({ v1: parcV1 });
    this.bookings = Object.freeze({ v1: bookingV1 });
  }
}

export interface CrudApi<CreateContract, Dto> {
  getAll(): Promise<Dto[]>;
  get(id: string): Promise<Dto>;
  create(contract: CreateContract): Promise<Dto>;
  delete(id: string): Promise<void>;
}

export interface RetryConfig {
  tries: number;
  baseDelayMs: number;
  maxDelayMs: number;
}

class NonRecoverableError extends Error {
  public readonly innerError: Error;

  constructor(message: string, innerError: Error) {
    super(message);

    this.innerError = innerError;
  }
}

export class SdkCrudApi<CreateContract, Dto>
  implements CrudApi<CreateContract, Dto>
{
  private endpoint: string;
  private createContractSchema: z.ZodType<CreateContract>;
  private dtoSchema: z.ZodType<Dto>;

  private retryConfig: RetryConfig;

  constructor(
    url: URL,
    createContractSchema: z.ZodType<CreateContract>,
    dtoSchema: z.ZodType<Dto>,
    retry: RetryConfig
  ) {
    this.endpoint = url.toString().replace(/\/+$/, '');
    this.dtoSchema = dtoSchema;
    this.createContractSchema = createContractSchema;

    this.retryConfig = retry;
  }

  async getAll(): Promise<Dto[]> {
    return await this.retry(async () => {
      const response = await axios.get(this.endpoint, {
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.status !== 200) {
        throw new Error(`Received a non 200 response: ${response.status}`);
      }

      return AllResponseDto(this.dtoSchema).parse(response.data).data;
    });
  }

  async get(id: string): Promise<Dto> {
    return await this.retry(async () => {
      const response = await axios.get(`${this.endpoint}/${id}`, {
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.status !== 200) {
        throw new Error(`Received a non 200 response: ${response.status}`);
      }

      return this.dtoSchema.parse(response.data);
    });
  }

  async create(contract: CreateContract): Promise<Dto> {
    return await this.retry(async () => {
      try {
        this.createContractSchema.parse(contract);
      } catch (e: unknown) {
        if (e instanceof ZodError) {
          throw new NonRecoverableError('create contract is invalid', e);
        }

        throw e;
      }

      const response = await axios.post(this.endpoint, contract, {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      });

      if (response.status !== 201) {
        throw new Error(`Received a non 201 response: ${response.status}`);
      }

      return this.dtoSchema.parse(response.data);
    });
  }

  async delete(id: string): Promise<void> {
    return await this.retry(async () => {
      const response = await axios.delete(`${this.endpoint}/${id}`);

      if (response.status !== 204 && response.status !== 200) {
        throw new Error(
          `Received a non 204 or non 200 response: ${response.status}`
        );
      }

      return;
    });
  }

  private async retry<T>(request: () => Promise<T>): Promise<T> {
    for (let i = 0; i < this.retryConfig.tries; i++) {
      console.log('Attempt', i);
      try {
        return await request();
      } catch (e) {
        if (i == this.retryConfig.tries - 1) {
          throw e;
        }

        const backoff = Math.min(
          this.retryConfig.maxDelayMs,
          this.retryConfig.baseDelayMs * Math.pow(2, i)
        );

        const jitter = Math.random() * backoff;

        await new Promise((resolve) => setTimeout(resolve, jitter));
      }
    }

    throw new Error('Retry should never get here');
  }
}
