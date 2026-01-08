import { ApiProperty } from "@nestjs/swagger";
import { ParcV1Dto, ParcV1CreateContract, AllParcsV1Dto } from "@eurocamp/models";

export class ParcResponseDto implements ParcV1Dto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  description: string;
}

export class AllParcResponseContract implements AllParcsV1Dto {
  @ApiProperty({isArray: true, type: AllParcResponseContract })
  data!: ParcV1Dto[];
}

export class ParcRequestContract implements ParcV1CreateContract {
  @ApiProperty()
  name: string;

  @ApiProperty()
  description: string;
}
