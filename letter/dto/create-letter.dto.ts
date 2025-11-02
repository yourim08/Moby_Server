import { IsNotEmpty, IsString, IsNumber, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateLetterDto {
  @IsOptional()
  @IsString()
  sendUser: string = "수민이가";

  @IsNotEmpty()
  @IsString()
  content: string = "";
}
