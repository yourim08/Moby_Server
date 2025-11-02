import { Module } from '@nestjs/common';
import { QuestionController } from './question..controller';
import { QuestionService } from './question..service';
import { FirebaseModule } from '../firebase/firebase.module';


@Module({
  imports: [FirebaseModule], 
  controllers: [QuestionController],
  providers: [QuestionService]
})
export class QuestionModule {}
