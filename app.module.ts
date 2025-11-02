import { Module } from '@nestjs/common';
import { QuestionModule } from './question/question..module';
import { FirebaseService } from './firebase/firebase.service';
import { GroupModule } from './group/group..module';
import { LetterModule } from './letter/letter..module';
import { ConfigModule } from '@nestjs/config';


@Module({
  imports: [GroupModule, QuestionModule, LetterModule, ConfigModule.forRoot({ isGlobal: true, }),],
  providers: [FirebaseService],
})
export class AppModule {}
