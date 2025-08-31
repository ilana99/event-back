import { IsNotEmpty } from 'class-validator';

export class CreateEventDto {
  @IsNotEmpty()
  artistId: number;
  @IsNotEmpty()
  date: Date;
  description: string;
}
