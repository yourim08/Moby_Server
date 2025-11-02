import { Module } from '@nestjs/common';
import { LetterController } from './letter..controller';
import { LetterService } from './letter..service';
import { FirebaseModule } from '../firebase/firebase.module';


@Module({
  imports: [FirebaseModule], 
  controllers: [LetterController],
  providers: [LetterService]
})
export class LetterModule {}
