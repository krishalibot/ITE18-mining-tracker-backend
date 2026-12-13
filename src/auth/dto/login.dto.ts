import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'admin@mining.com', format: 'email' })
  @IsEmail()
  @IsNotEmpty()
  @MaxLength(120)
  email: string;

  @ApiProperty({ example: 'password123', minLength: 1 })
  @IsString()
  @IsNotEmpty()
  password: string;
}
