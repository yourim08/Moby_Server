import { IsNotEmpty, IsString, IsNumber, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateGroupDto {
  @IsNotEmpty()
  @IsString()
  uid: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  reward: number = 0; // 초기값 0

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  continueDate: number = 0; // 초기값 0

  @IsOptional()
  status: boolean = false; // 초기값 false
}
