import {UserV1Dto, UserV1CreateContract} from "@eurocamp/models";

export interface UserV1Api {
  get(): Promise<UserV1Dto[]>;
  get(id: string): Promise<UserV1Dto>;
  create(contract: UserV1CreateContract): Promise<UserV1Dto>;
  delete(id: string): Promise<void>;
}
