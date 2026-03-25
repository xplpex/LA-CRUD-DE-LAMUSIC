import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CreateProfileDto {
  @ApiProperty({ example: 'ADMIN' })
  @IsString()
  name: string;
}
