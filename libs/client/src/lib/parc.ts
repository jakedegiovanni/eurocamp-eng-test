import {ParcV1Dto, ParcV1CreateContract} from "@eurocamp/models";

export interface ParcV1Api {
  get(): Promise<ParcV1Dto[]>;
  get(id: string): Promise<ParcV1Dto>;
  create(contract: ParcV1CreateContract): Promise<ParcV1Dto>;
  delete(id: string): Promise<void>;
}
