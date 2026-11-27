
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateInterviewDto } from './dto/create-interview.dto';
import { UpdateInterviewDto } from './dto/update-interview.dto';
import { CreateSessionDto } from './dto/create-session.dto';
import { CreateQuestionDto } from './dto/create-question.dto';
import { UpdateQuestionDto } from './dto/update-question.dto';
import { CreateAttemptDto } from './dto/create-attempt.dto';
import { UpdateAttemptDto } from './dto/update-attempt.dto';
import { CreateFeedbackDto } from './dto/create-feedback.dto';
import { UpdateFeedbackDto } from './dto/update-feedback.dto';

@Injectable()
export class InterviewsService {
  constructor(private readonly prisma: PrismaService) {}

  // ==========================================
  // INTERVIEW METHODS
  // ==========================================

  async createInterview(
    userId: number,
    createInterviewDto: CreateInterviewDto,
  ) {
    const interview = await this.prisma.interviews.create({
      data: {
        title: createInterviewDto.title,
        job_role: createInterviewDto.job_role,
        difficulty_level: createInterviewDto.difficulty_level,
        users: {
          connect: {
            user_id: userId,
          },
        },
      },
    });

    return {
      message: 'Interview created successfully',
      interview,
    };
  }

  async getAllInterviews(userId: number) {
    const interviews = await this.prisma.interviews.findMany({
      where: {
        user_id: userId,
      },
      orderBy: {
        created_at: 'desc',
      },
    });

    return {
      message: 'Interviews fetched successfully',
      interviews,
    };
  }

  async getInterviewById(
    userId: number,
    interviewId: string,
  ) {
    const interview = await this.prisma.interviews.findFirst({
      where: {
        interview_id: interviewId,
        user_id: userId,
      },
    });

    if (!interview) {
      throw new NotFoundException('Interview not found');
    }

    return {
      message: 'Interview fetched successfully',
      interview,
    };
  }

  async updateInterview(
    userId: number,
    interviewId: string,
    dto: UpdateInterviewDto,
  ) {
    const existingInterview =
      await this.prisma.interviews.findFirst({
        where: {
          interview_id: interviewId,
          user_id: userId,
        },
      });

    if (!existingInterview) {
      throw new NotFoundException('Interview not found');
    }

    const interview = await this.prisma.interviews.update({
      where: {
        interview_id: interviewId,
      },
      data: {
        ...(dto.title !== undefined && {
          title: dto.title,
        }),
        ...(dto.job_role !== undefined && {
          job_role: dto.job_role,
        }),
        ...(dto.difficulty_level !== undefined && {
          difficulty_level: dto.difficulty_level,
        }),
        updated_at: new Date(),
      },
    });

    return {
      message: 'Interview updated successfully',
      interview,
    };
  }

  async deleteInterview(
    userId: number,
    interviewId: string,
  ) {
    const existingInterview =
      await this.prisma.interviews.findFirst({
        where: {
          interview_id: interviewId,
          user_id: userId,
        },
      });

    if (!existingInterview) {
      throw new NotFoundException('Interview not found');
    }

    await this.prisma.interviews.delete({
      where: {
        interview_id: interviewId,
      },
    });

    return {
      message: 'Interview deleted successfully',
    };
  }

  // ==========================================
  // SESSION METHODS
  // ==========================================

  async createSession(
    userId: number,
    interviewId: string,
    dto: CreateSessionDto,
  ) {
    const interview = await this.prisma.interviews.findFirst({
      where: {
        interview_id: interviewId,
        user_id: userId,
      },
    });

    if (!interview) {
      throw new NotFoundException('Interview not found');
    }

    const session = await this.prisma.interview_sessions.create({
      data: {
        interview_id: interviewId,
        session_type: dto.session_type,
        started_at: new Date(),
        status: 'in_progress',
      },
    });

    return {
      message: 'Interview session created successfully',
      session,
    };
  }

  async getAllSessions(
    userId: number,
    interviewId: string,
  ) {
    const interview = await this.prisma.interviews.findFirst({
      where: {
        interview_id: interviewId,
        user_id: userId,
      },
    });

    if (!interview) {
      throw new NotFoundException('Interview not found');
    }

    const sessions =
      await this.prisma.interview_sessions.findMany({
        where: {
          interview_id: interviewId,
        },
        orderBy: {
          started_at: 'desc',
        },
      });

    return {
      message: 'Sessions fetched successfully',
      sessions,
    };
  }

  async getSessionById(
    userId: number,
    interviewId: string,
    sessionId: string,
  ) {
    const session =
      await this.prisma.interview_sessions.findFirst({
        where: {
          id: sessionId,
          interview_id: interviewId,
          interviews: {
            user_id: userId,
          },
        },
      });

    if (!session) {
      throw new NotFoundException('Session not found');
    }

    return {
      message: 'Session fetched successfully',
      session,
    };
  }

  async endSession(
    userId: number,
    interviewId: string,
    sessionId: string,
  ) {
    const session =
      await this.verifySessionOwnership(
        userId,
        interviewId,
        sessionId,
      );

    if (session.status !== 'in_progress') {
      throw new BadRequestException(
        'Session is not in progress',
      );
    }

    const attempts = await this.prisma.attempt.findMany({
      where: {
        session_id: sessionId,
        score: {
          not: null,
        },
      },
    });

    const totalScore = attempts.reduce(
      (sum, item) => sum + Number(item.score ?? 0),
      0,
    );

    const overallScore =
      attempts.length > 0
        ? totalScore / attempts.length
        : null;

    const endedAt = new Date();

    const durationSec = session.started_at
      ? Math.floor(
          (endedAt.getTime() -
            session.started_at.getTime()) /
            1000,
        )
      : null;

    const updatedSession =
      await this.prisma.interview_sessions.update({
        where: {
          id: sessionId,
        },
        data: {
          ended_at: endedAt,
          duration_sec: durationSec,
          status: 'completed',
          overall_score: overallScore,
        },
      });

    return {
      message: 'Interview session ended successfully',
      session: updatedSession,
    };
  }

  async deleteSession(
    userId: number,
    interviewId: string,
    sessionId: string,
  ) {
    await this.verifySessionOwnership(
      userId,
      interviewId,
      sessionId,
    );

    await this.prisma.interview_sessions.delete({
      where: {
        id: sessionId,
      },
    });

    return {
      message: 'Interview session deleted successfully',
    };
  }

  // ==========================================
  // COMMON VALIDATION METHODS
  // ==========================================

  private async verifySessionOwnership(
    userId: number,
    interviewId: string,
    sessionId: string,
  ) {
    const session =
      await this.prisma.interview_sessions.findFirst({
        where: {
          id: sessionId,
          interview_id: interviewId,
          interviews: {
            user_id: userId,
          },
        },
      });

    if (!session) {
      throw new NotFoundException('Session not found');
    }

    return session;
  }

  private async verifyAttemptSession(
    userId: number,
    interviewId: string,
    sessionId: string,
  ) {
    const session = await this.verifySessionOwnership(
      userId,
      interviewId,
      sessionId,
    );

    if (session.status !== 'in_progress') {
      throw new BadRequestException(
        'Cannot submit or update answers for a completed session',
      );
    }

    return session;
  }

  private async verifyFeedbackSession(
    userId: number,
    interviewId: string,
    sessionId: string,
  ) {
    const session = await this.verifySessionOwnership(
      userId,
      interviewId,
      sessionId,
    );

    if (session.status !== 'completed') {
      throw new BadRequestException(
        'Feedback can only be submitted for completed sessions',
      );
    }

    return session;
  }

  private validateQuestionOptions(options: any) {
    if (options === undefined) {
      return;
    }

    if (
      options === null ||
      typeof options !== 'object'
    ) {
      throw new BadRequestException(
        'Options must be a valid JSON object or array',
      );
    }
  }

  // ==========================================
  // QUESTION METHODS
  // ==========================================

  async createQuestion(
    userId: number,
    interviewId: string,
    sessionId: string,
    dto: CreateQuestionDto,
  ) {
    await this.verifySessionOwnership(
      userId,
      interviewId,
      sessionId,
    );

    this.validateQuestionOptions(dto.options);

    const question = await this.prisma.questions.create({
      data: {
        question_type: dto.question_type,
        question_text: dto.question_text,
        options: dto.options,
        correct_answer: dto.correct_answer,
        explanation: dto.explanation,
        marks: dto.marks,
        session_id: sessionId,
      },
    });

    return {
      message: 'Question created successfully',
      question,
    };
  }

  async getQuestions(
    userId: number,
    interviewId: string,
    sessionId: string,
  ) {
    await this.verifySessionOwnership(
      userId,
      interviewId,
      sessionId,
    );

    const questions = await this.prisma.questions.findMany({
      where: {
        session_id: sessionId,
      },
      orderBy: {
        question_id: 'asc',
      },
    });

    return {
      message: 'Questions fetched successfully',
      totalQuestions: questions.length,
      questions,
    };
  }

  // GENERATE QUESTIONS FROM QUESTION BANK
  async generateQuestions(
    userId: number,
    interviewId: string,
    sessionId: string,
  ) {
    await this.verifySessionOwnership(
      userId,
      interviewId,
      sessionId,
    );

    const existingQuestions =
      await this.prisma.questions.findMany({
        where: {
          session_id: sessionId,
        },
      });

    if (existingQuestions.length > 0) {
      return {
        message: 'Questions already generated',
        totalQuestions: existingQuestions.length,
        questions: existingQuestions,
      };
    }

    const interview = await this.prisma.interviews.findFirst({
      where: {
        interview_id: interviewId,
        user_id: userId,
      },
    });

    if (!interview) {
      throw new NotFoundException('Interview not found');
    }

    let bankQuestions =
      await this.prisma.question_bank.findMany({
        where: {
          difficulty_level: interview.difficulty_level,
        },
        orderBy: {
          created_at: 'desc',
        },
        take: 10,
      });

    if (bankQuestions.length === 0) {
      bankQuestions =
        await this.prisma.question_bank.findMany({
          orderBy: {
            created_at: 'desc',
          },
          take: 10,
        });
    }

    if (bankQuestions.length === 0) {
      throw new NotFoundException(
        'No questions available in question bank',
      );
    }

    const questions = [];

    for (const item of bankQuestions) {
      const question = await this.prisma.questions.create({
        data: {
          question_type: item.question_type,
          question_text: item.question_text,
          options: item.options ?? undefined,
          correct_answer: item.correct_answer,
          explanation: item.explanation,
          marks: item.marks,
          difficulty_level: item.difficulty_level,
          topic: item.topic,
          bank_question_id: item.bank_question_id,
          session_id: sessionId,
        },
      });

      questions.push(question);
    }

    return {
      message: 'Questions generated successfully',
      totalQuestions: questions.length,
      source: 'question_bank',
      questions,
    };
  }

  async updateQuestion(
    userId: number,
    interviewId: string,
    sessionId: string,
    questionId: string,
    dto: UpdateQuestionDto,
  ) {
    await this.verifySessionOwnership(
      userId,
      interviewId,
      sessionId,
    );

    const existingQuestion =
      await this.prisma.questions.findFirst({
        where: {
          question_id: questionId,
          session_id: sessionId,
        },
      });

    if (!existingQuestion) {
      throw new NotFoundException('Question not found');
    }

    this.validateQuestionOptions(dto.options);

    const question = await this.prisma.questions.update({
      where: {
        question_id: questionId,
      },
      data: {
        ...(dto.question_type !== undefined && {
          question_type: dto.question_type,
        }),
        ...(dto.question_text !== undefined && {
          question_text: dto.question_text,
        }),
        ...(dto.options !== undefined && {
          options: dto.options,
        }),
        ...(dto.correct_answer !== undefined && {
          correct_answer: dto.correct_answer,
        }),
        ...(dto.explanation !== undefined && {
          explanation: dto.explanation,
        }),
        ...(dto.marks !== undefined && {
          marks: dto.marks,
        }),
      },
    });

    return {
      message: 'Question updated successfully',
      question,
    };
  }

  async deleteQuestion(
    userId: number,
    interviewId: string,
    sessionId: string,
    questionId: string,
  ) {
    await this.verifySessionOwnership(
      userId,
      interviewId,
      sessionId,
    );

    const existingQuestion =
      await this.prisma.questions.findFirst({
        where: {
          question_id: questionId,
          session_id: sessionId,
        },
      });

    if (!existingQuestion) {
      throw new NotFoundException('Question not found');
    }

    await this.prisma.questions.delete({
      where: {
        question_id: questionId,
      },
    });

    return {
      message: 'Question deleted successfully',
    };
  }

  // ==========================================
  // ATTEMPT METHODS
  // ==========================================

  async createAttempt(
    userId: number,
    interviewId: string,
    sessionId: string,
    questionId: string,
    dto: CreateAttemptDto,
  ) {
    await this.verifyAttemptSession(
      userId,
      interviewId,
      sessionId,
    );

    const question = await this.prisma.questions.findFirst({
      where: {
        question_id: questionId,
        session_id: sessionId,
      },
    });

    if (!question) {
      throw new NotFoundException(
        'Question not found in this session',
      );
    }

    const attempt = await this.prisma.attempt.create({
      data: {
        question_id: questionId,
        session_id: sessionId,
        user_answer: dto.user_answer,
        answered_at: new Date(),
      },
    });

    return {
      message: 'Answer submitted successfully',
      attempt,
    };
  }

  async getAllAttempts(
    userId: number,
    interviewId: string,
    sessionId: string,
  ) {
    await this.verifySessionOwnership(
      userId,
      interviewId,
      sessionId,
    );

    const attempts = await this.prisma.attempt.findMany({
      where: {
        session_id: sessionId,
      },
      include: {
        questions: true,
      },
      orderBy: {
        answered_at: 'desc',
      },
    });

    return {
      message: 'Attempts fetched successfully',
      totalAttempts: attempts.length,
      attempts,
    };
  }

  async getAttemptById(
    userId: number,
    interviewId: string,
    sessionId: string,
    attemptId: string,
  ) {
    await this.verifySessionOwnership(
      userId,
      interviewId,
      sessionId,
    );

    const attempt = await this.prisma.attempt.findFirst({
      where: {
        attempt_id: attemptId,
        session_id: sessionId,
      },
      include: {
        questions: true,
      },
    });

    if (!attempt) {
      throw new NotFoundException('Attempt not found');
    }

    return {
      message: 'Attempt fetched successfully',
      attempt,
    };
  }

  async updateAttempt(
    userId: number,
    interviewId: string,
    sessionId: string,
    attemptId: string,
    dto: UpdateAttemptDto,
  ) {
    await this.verifyAttemptSession(
      userId,
      interviewId,
      sessionId,
    );

    const existingAttempt =
      await this.prisma.attempt.findFirst({
        where: {
          attempt_id: attemptId,
          session_id: sessionId,
        },
      });

    if (!existingAttempt) {
      throw new NotFoundException('Attempt not found');
    }

    const attempt = await this.prisma.attempt.update({
      where: {
        attempt_id: attemptId,
      },
      data: {
        user_answer: dto.user_answer,
        answered_at: new Date(),
        is_correct: null,
        score: null,
        evaluation: undefined,
      },
    });

    return {
      message: 'Answer updated successfully. Re-evaluation is required.',
      attempt,
    };
  }

  // ==========================================
  // FEEDBACK METHODS
  // ==========================================

  async createFeedback(
    userId: number,
    interviewId: string,
    sessionId: string,
    dto: CreateFeedbackDto,
  ) {
    await this.verifyFeedbackSession(
      userId,
      interviewId,
      sessionId,
    );

    if (
      dto.rating === undefined &&
      dto.comment === undefined
    ) {
      throw new BadRequestException(
        'Provide at least a rating or a comment',
      );
    }

    const feedback = await this.prisma.feedback.create({
      data: {
        session_id: sessionId,
        rating: dto.rating,
        comment: dto.comment,
        created_at: new Date(),
      },
    });

    return {
      message: 'Feedback submitted successfully',
      feedback,
    };
  }

  async getAllFeedback(
    userId: number,
    interviewId: string,
    sessionId: string,
  ) {
    await this.verifySessionOwnership(
      userId,
      interviewId,
      sessionId,
    );

    const feedback = await this.prisma.feedback.findMany({
      where: {
        session_id: sessionId,
      },
      orderBy: {
        created_at: 'desc',
      },
    });

    return {
      message: 'Feedback fetched successfully',
      totalFeedback: feedback.length,
      feedback,
    };
  }

  async updateFeedback(
    userId: number,
    interviewId: string,
    sessionId: string,
    feedbackId: string,
    dto: UpdateFeedbackDto,
  ) {
    await this.verifyFeedbackSession(
      userId,
      interviewId,
      sessionId,
    );

    if (
      dto.rating === undefined &&
      dto.comment === undefined
    ) {
      throw new BadRequestException(
        'Provide at least a rating or a comment to update',
      );
    }

    const existingFeedback =
      await this.prisma.feedback.findFirst({
        where: {
          id: feedbackId,
          session_id: sessionId,
        },
      });

    if (!existingFeedback) {
      throw new NotFoundException('Feedback not found');
    }

    const feedback = await this.prisma.feedback.update({
      where: {
        id: feedbackId,
      },
      data: {
        ...(dto.rating !== undefined && {
          rating: dto.rating,
        }),
        ...(dto.comment !== undefined && {
          comment: dto.comment,
        }),
      },
    });

    return {
      message: 'Feedback updated successfully',
      feedback,
    };
  }

  async deleteFeedback(
    userId: number,
    interviewId: string,
    sessionId: string,
    feedbackId: string,
  ) {
    await this.verifySessionOwnership(
      userId,
      interviewId,
      sessionId,
    );

    const existingFeedback =
      await this.prisma.feedback.findFirst({
        where: {
          id: feedbackId,
          session_id: sessionId,
        },
      });

    if (!existingFeedback) {
      throw new NotFoundException('Feedback not found');
    }

    await this.prisma.feedback.delete({
      where: {
        id: feedbackId,
      },
    });

    return {
      message: 'Feedback deleted successfully',
    };
  }
}
