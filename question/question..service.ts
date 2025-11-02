// question.service.ts
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import * as fs from 'fs';
import * as path from 'path';
import { CreateQuestionDto } from './dto/create-question.dto';
import { GoogleGenerativeAI } from '@google/generative-ai';


@Injectable()
export class QuestionService {
  private readonly genAI: GoogleGenerativeAI;

  constructor(private readonly firebaseService: FirebaseService) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY가 설정되어 있지 않습니다.');
    }
    this.genAI = new GoogleGenerativeAI(apiKey);
  }

  private get collection() {
    return this.firebaseService.getDb().collection('question');
  }

  async createFirstQuestion(dto: CreateQuestionDto) {
    try {
      // data/questions.json에서 첫 번째 질문 가져오기
      // const questionsPath = path.join(__dirname, '..', 'data', 'questions.json');
      const questionsPath = path.join(process.cwd(), 'src/data/questions.json');
      const rawData = fs.readFileSync(questionsPath, 'utf-8');
      const questions = JSON.parse(rawData);

      if (!questions || questions.length === 0) {
        throw new InternalServerErrorException('질문 데이터가 없습니다.');
      }

      const firstQuestionValue = questions[0].question;

      // DTO 구조를 유지하며 questionValue만 JSON 질문으로 덮어쓰기
      const questionData = {
        uid: dto.uid,
        questionValue: firstQuestionValue,
        parentsAnswer: "딸이 먹고 싶은 거면 다 좋아~ :)",
        childAnswer: dto.childAnswer || null,
      };

      // Firestore 저장
      await this.collection.doc(dto.uid).set(questionData);

      // 사용자에게 questionValue 반환
      return { questionValue: firstQuestionValue, uid: dto.uid };
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async addSecondQuestion(dto: CreateQuestionDto) {
    try {
      const questionsPath = path.join(process.cwd(), 'src/data/questions.json');
      const rawData = fs.readFileSync(questionsPath, 'utf-8');
      const questions = JSON.parse(rawData);

      if (!questions || questions.length < 2) {
        throw new InternalServerErrorException('두 번째 질문 데이터가 없습니다.');
      }

      const secondQuestionValue = questions[1].question;

      // 새 UID 생성 (또는 DTO에서 전달받은 uid 사용)
      const uid = dto.uid;

      // 새 문서 데이터 구성
      const questionData = {
        uid,
        questionValue: secondQuestionValue,
        parentsAnswer: "같이 배구 경기 보러갈까? *^^*",
        childAnswer: dto.childAnswer || null,
      };

      // Firestore에 새 문서 추가
      await this.collection.doc(uid).set(questionData);

      // 사용자에게 새 질문 값 반환
      return { questionValue: secondQuestionValue, uid };
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async updateChildAnswer(uid: string, childAnswer: string) {
    try {
      const docRef = this.collection.doc(uid);
      const docSnap = await docRef.get();

      if (!docSnap.exists) {
        throw new InternalServerErrorException('해당 UID의 질문 문서가 존재하지 않습니다.');
      }

      // 기존 데이터 유지 + parentsAnswer 업데이트
      await docRef.set(
        {
          childAnswer,
        },
        { merge: true } // 기존 필드는 그대로 유지
      );

      return { message: 'childAnswer가 업데이트되었습니다.', childAnswer };
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async generateChildSolution(answer: string) {
    try {
      const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

      const prompt = `
      당신은 지금부터 AI 비서 입니다.
      아버지와 딸이 자연스럽게 대화를 이어갈 수 있도록, 적절한 꼬리 질문을 만들어주세요.

      아버지의 응답: "${answer}"
      위의 응답을 바탕으로 자연스러운 꼬리질문 한 개를 만들어줘.
      답변 문장은 "~질문해볼까요?"로 끝나야 해.
      
      예시)
       - 응답: 같이 배구 경기 보러갈까? 
       - AI 답변: 아버지가 좋아하시는 배구 팀이 어디인지 질문해볼까요??
      `;

      const result = await model.generateContent(prompt);
      const text = result.response.text();

      return { followUp: text.trim() };
    } catch (error) {
      console.error('Gemini API 오류:', error);
      throw new InternalServerErrorException('꼬리질문 생성 실패');
    }
  }
}
