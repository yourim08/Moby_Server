import { IsNotEmpty, IsString, IsNumber, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateQuestionDto {
  @IsNotEmpty()
  @IsString()
  uid: string;

  @IsOptional()
  @IsString()
  questionValue: string;

  @IsOptional()
  @IsString()
  parentsAnswer: string = ""; 

  @IsOptional()
  @IsString()
  childAnswer: string = "";
}
