
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class QuestionBankService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(
    questionType?: string,
    difficultyLevel?: string,
    topic?: string,
    role?: string,
  ) {
    const questions = await this.prisma.question_bank.findMany({
      where: {
        ...(questionType ? { question_type: questionType } : {}),
        ...(difficultyLevel ? { difficulty_level: difficultyLevel } : {}),
        ...(topic
          ? { topic: { contains: topic, mode: 'insensitive' } }
          : {}),
      },
      orderBy: { created_at: 'desc' },
      select: {
        bank_question_id: true,
        question_type: true,
        question_text: true,
        options: true,
        marks: true,
        difficulty_level: true,
        topic: true,
        source_type: true,
        is_verified: true,
        created_at: true,
        updated_at: true,
        ...(role === 'ADMIN'
          ? {
              correct_answer: true,
              explanation: true,
            }
          : {}),
      },
    });

    return {
      message: 'Questions fetched successfully',
      totalQuestions: questions.length,
      questions,
    };
  }

  async findOne(id: string, role?: string) {
    const question = await this.prisma.question_bank.findUnique({
      where: { bank_question_id: id },
      select: {
        bank_question_id: true,
        question_type: true,
        question_text: true,
        options: true,
        marks: true,
        difficulty_level: true,
        topic: true,
        source_type: true,
        is_verified: true,
        created_at: true,
        updated_at: true,
        ...(role === 'ADMIN'
          ? {
              correct_answer: true,
              explanation: true,
            }
          : {}),
      },
    });

    if (!question) {
      throw new NotFoundException('Question not found');
    }

    return {
      message: 'Question fetched successfully',
      question,
    };
  }

  async create(data: any) {
    const question = await this.prisma.question_bank.create({ data });

    return {
      message: 'Question created successfully',
      question,
    };
  }

  async update(id: string, data: any) {
    const existingQuestion = await this.prisma.question_bank.findUnique({
      where: { bank_question_id: id },
    });

    if (!existingQuestion) {
      throw new NotFoundException('Question not found');
    }

    const question = await this.prisma.question_bank.update({
      where: { bank_question_id: id },
      data,
    });

    return {
      message: 'Question updated successfully',
      question,
    };
  }

  async remove(id: string) {
    const existingQuestion = await this.prisma.question_bank.findUnique({
      where: { bank_question_id: id },
    });

    if (!existingQuestion) {
      throw new NotFoundException('Question not found');
    }

    await this.prisma.question_bank.delete({
      where: { bank_question_id: id },
    });

    return {
      message: 'Question deleted successfully',
    };
  }
}
