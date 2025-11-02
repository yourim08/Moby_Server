import { Controller, Post, Body } from '@nestjs/common';
import { LetterService } from './letter..service';
import { CreateLetterDto } from './dto/create-letter.dto';

@Controller('letter')
export class LetterController {
  constructor(private readonly letterService: LetterService) {}

  @Post('addLetter')
  async addLetter(@Body() createLetterDto: CreateLetterDto) {
    return this.letterService.createLetter(createLetterDto);
  }
}
