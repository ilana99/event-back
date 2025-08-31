import { IsNotEmpty, IsString } from 'class-validator';

export class BaseUserDto {
  @IsString()
  @IsNotEmpty()
  username: string;
  @IsString()
  @IsNotEmpty()
  password: string;
}
