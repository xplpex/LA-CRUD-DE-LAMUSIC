import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'gabriel@email.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '123456' })
  @IsString()
  password: string;

  @ApiProperty({ example: 'Gabriel Magela' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'uuid-do-perfil' })
  @IsString()
  profileId: string;
}
