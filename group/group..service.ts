import { Injectable, BadRequestException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { CreateGroupDto } from './dto/create-group.dto';
import * as admin from 'firebase-admin';

@Injectable()
export class GroupService {
  constructor(private readonly firebaseService: FirebaseService) { }

  private get collection() {
    return this.firebaseService.getDb().collection('group');
  }

  async createGroup(dto: CreateGroupDto) {
  
    // Firestore에 저장할 데이터 구성 (DTO 구조 반영)
    const groupData = {
      uid: dto.uid,
      reward: dto.reward,
      continueDate: dto.continueDate,
      status: dto.status
    };

    // Firestore 저장
    await this.collection.doc(dto.uid).set(groupData);

    return { message: ' 완료', uid: dto.uid };
  }
}
