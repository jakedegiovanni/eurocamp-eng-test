import {BookingV1Dto, BookingV1CreateContract} from "@eurocamp/models";

export interface BookingV1Api {
  get(): Promise<BookingV1Dto[]>;
  get(id: string): Promise<BookingV1Dto>;
  create(contract: BookingV1CreateContract): Promise<BookingV1Dto>;
  delete(id: string): Promise<void>;
}
