import { Controller, Post, Body } from '@nestjs/common';
import { QuestionService } from './question..service';
import { CreateQuestionDto } from './dto/create-question.dto';

@Controller('question')
export class QuestionController {
  constructor(private readonly questionService: QuestionService) { }

  @Post('addFirstQuestion')
  async addQuestion(@Body() createQuestionDto: CreateQuestionDto) {
    return this.questionService.createFirstQuestion(createQuestionDto);
  }

  @Post('addSecondQuestion')
  async addSecondQuestion(@Body() createQuestionDto: CreateQuestionDto) {
    return this.questionService.addSecondQuestion(createQuestionDto);
  }

  @Post('updateChildAnswer')
  async updateChildAnswer(@Body() body: { uid: string; childAnswer: string }) {
    const { uid, childAnswer } = body;
    return this.questionService.updateChildAnswer(uid, childAnswer);
  }

  @Post('generateChildSolution')
  async generateChildSolution(@Body('answer') answer: string) {
    if (!answer || answer.trim() === '') {
      return { error: 'answer 값이 필요합니다.' };
    }
    return this.questionService.generateChildSolution(answer);
  }
}
