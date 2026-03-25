import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsInt } from 'class-validator';

export class CreateAddressDto {
  @ApiProperty({ example: 'Rua das Flores' })
  @IsString()
  street: string;

  @ApiProperty({ example: 100 })
  @IsInt()
  number: number;

  @ApiProperty({ example: 'Goiânia' })
  @IsString()
  city: string;

  @ApiProperty({ example: 'GO' })
  @IsString()
  state: string;

  @ApiProperty({ example: '74000-000' })
  @IsString()
  zipCode: string;

  @ApiProperty({ example: 'uuid-do-usuario' })
  @IsString()
  userId: string;
}
