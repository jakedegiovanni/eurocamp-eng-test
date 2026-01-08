import { ApiProperty } from "@nestjs/swagger";
import { BookingV1Dto, BookingV1CreateContract, AllBookingsV1Dto } from "@eurocamp/models";

export class BookingResponseDto implements BookingV1Dto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  user: string;

  @ApiProperty()
  description?: string;

  @ApiProperty()
  parc: string;

  @ApiProperty()
  bookingdate: string;

  @ApiProperty()
  comments?: string;
}

export class AllBookingResponseContract implements AllBookingsV1Dto {
  @ApiProperty({isArray: true, type: AllBookingResponseContract })
  data!: BookingV1Dto[];
}

export class BookingRequestContract implements BookingV1CreateContract {
  @ApiProperty()
  user: string;

  @ApiProperty()
  parc: string;

  @ApiProperty()
  bookingdate: string;

  @ApiProperty()
  comments?: string;
}
