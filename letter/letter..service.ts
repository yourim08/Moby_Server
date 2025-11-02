import { Injectable, BadRequestException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { CreateLetterDto } from './dto/create-letter.dto';
import * as admin from 'firebase-admin';

@Injectable()
export class LetterService {
  constructor(private readonly firebaseService: FirebaseService) { }

  private get collection() {
    return this.firebaseService.getDb().collection('letter');
  }

  async createLetter(dto: CreateLetterDto) {
  
    // Firestore에 저장할 데이터 구성 (DTO 구조 반영)
    const letterData = {
      sendUser: "수민이가",
      content: dto.content
    };

    // Firestore 저장
    await this.collection.doc(dto.sendUser).set(letterData);

    return { message: ' 완료', uid: dto.sendUser };
  }
}
