import { ApiProperty } from "@nestjs/swagger";
import { UserV1Dto, UserV1CreateContract, AllUsersV1Dto } from "@eurocamp/models";

export class UserResponseDto implements UserV1Dto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  name!: string;

  @ApiProperty()
  email!: string;
}

export class AllUserResponseContract implements AllUsersV1Dto {
  @ApiProperty({isArray: true, type: AllUserResponseContract })
  data!: UserV1Dto[];
}

export class CreateUserContract implements UserV1CreateContract {
  @ApiProperty()
  name!: string;

  @ApiProperty()
  email!: string;
}
