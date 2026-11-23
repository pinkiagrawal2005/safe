import { Injectable ,NotFoundException, BadRequestException, } from '@nestjs/common';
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

  // CREATE NEW INTERVIEW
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

  // GET ALL INTERVIEWS OF LOGGED-IN USER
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
  // GET INTERVIEW BY ID
async getInterviewById(userId: number, interviewId: string) {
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
  // UPDATE INTERVIEW
  async updateInterview(
    userId: number,
    interviewId: string,
    updateInterviewDto: UpdateInterviewDto,
  ) {
    const existingInterview = await this.prisma.interviews.findFirst({
      where: {
        interview_id: interviewId,
        user_id: userId,
      },
    });

    if (!existingInterview) {
      throw new NotFoundException('Interview not found');
    }

    const updatedInterview = await this.prisma.interviews.update({
      where: {
        interview_id: interviewId,
      },
      data: {
        title: updateInterviewDto.title,
        job_role: updateInterviewDto.job_role,
        difficulty_level: updateInterviewDto.difficulty_level,
        updated_at: new Date(),
      },
    });

    return {
      message: 'Interview updated successfully',
      interview: updatedInterview,
    };
  }
  // DELETE INTERVIEW
async deleteInterview(userId: number, interviewId: string) {
  const existingInterview = await this.prisma.interviews.findFirst({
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
// CREATE INTERVIEW SESSION
async createSession(
  userId: number,
  interviewId: string,
  createSessionDto: CreateSessionDto,
) {
  const existingInterview = await this.prisma.interviews.findFirst({
    where: {
      interview_id: interviewId,
      user_id: userId,
    },
  });

  if (!existingInterview) {
    throw new NotFoundException('Interview not found');
  }

  const session = await this.prisma.interview_sessions.create({
    data: {
      interview_id: interviewId,
      session_type: createSessionDto.session_type,
      started_at: new Date(),
      status: 'in_progress',
    },
  });

  return {
    message: 'Interview session created successfully',
    session,
  };
}

// GET ALL SESSIONS
async getAllSessions(userId: number, interviewId: string) {
  const interview = await this.prisma.interviews.findFirst({
    where: { interview_id: interviewId, user_id: userId },
  });

  if (!interview) {
    throw new NotFoundException('Interview not found');
  }

  const sessions = await this.prisma.interview_sessions.findMany({
    where: { interview_id: interviewId },
    orderBy: { started_at: 'desc' },
  });

  return {
    message: 'Sessions fetched successfully',
    sessions,
  };
}

// GET SESSION BY ID
async getSessionById(
  userId: number,
  interviewId: string,
  sessionId: string,
) {
  const session = await this.prisma.interview_sessions.findFirst({
    where: {
      id: sessionId,
      interview_id: interviewId,
      interviews: { user_id: userId },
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

// END SESSION
async endSession(
  userId: number,
  interviewId: string,
  sessionId: string,
) {
  const session = await this.prisma.interview_sessions.findFirst({
    where: {
      id: sessionId,
      interview_id: interviewId,
      interviews: { user_id: userId },
    },
  });

  if (!session) {
    throw new NotFoundException('Session not found');
  }

  if (session.status !== 'in_progress') {
    throw new NotFoundException('Session is not in progress');
  }

  const endedAt = new Date();
  const durationSec = session.started_at
    ? Math.floor((endedAt.getTime() - session.started_at.getTime()) / 1000)
    : null;

  const updatedSession = await this.prisma.interview_sessions.update({
    where: { id: sessionId },
    data: {
      ended_at: endedAt,
      duration_sec: durationSec,
      status: 'completed',
    },
  });

  return {
    message: 'Interview session ended successfully',
    session: updatedSession,
  };
}

// DELETE SESSION
async deleteSession(
  userId: number,
  interviewId: string,
  sessionId: string,
) {
  const session = await this.prisma.interview_sessions.findFirst({
    where: {
      id: sessionId,
      interview_id: interviewId,
      interviews: { user_id: userId },
    },
  });

  if (!session) {
    throw new NotFoundException('Session not found');
  }

  await this.prisma.interview_sessions.delete({
    where: { id: sessionId },
  });

  return {
    message: 'Interview session deleted successfully',
  };
}

  // CHECK SESSION OWNERSHIP
  private async verifySessionOwnership(
    userId: number,
    interviewId: string,
    sessionId: string,
  ) {
    const session = await this.prisma.interview_sessions.findFirst({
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

  // VALIDATE QUESTION OPTIONS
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

  // CREATE QUESTION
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

  // GET ALL QUESTIONS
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

  // UPDATE QUESTION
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

    const existingQuestion = await this.prisma.questions.findFirst({
      where: {
        question_id: questionId,
        session_id: sessionId,
      },
    });

    if (!existingQuestion) {
      throw new NotFoundException('Question not found');
    }

    this.validateQuestionOptions(dto.options);

    const updatedQuestion = await this.prisma.questions.update({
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
      question: updatedQuestion,
    };
  }

  // DELETE QUESTION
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

    const existingQuestion = await this.prisma.questions.findFirst({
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

  // VERIFY ATTEMPT SESSION OWNERSHIP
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
      throw new NotFoundException(
        'Cannot submit or update answers for a completed session',
      );
    }

    return session;
  }

  // CREATE ATTEMPT / SUBMIT ANSWER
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

  // GET ALL ATTEMPTS OF A SESSION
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

  // GET ATTEMPT BY ID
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

  // UPDATE SUBMITTED ANSWER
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

    const existingAttempt = await this.prisma.attempt.findFirst({
      where: {
        attempt_id: attemptId,
        session_id: sessionId,
      },
    });

    if (!existingAttempt) {
      throw new NotFoundException('Attempt not found');
    }

    const updatedAttempt = await this.prisma.attempt.update({
      where: {
        attempt_id: attemptId,
      },
      data: {
        user_answer: dto.user_answer,
        answered_at: new Date(),
        is_correct: null,
        score: null,
      },
    });

    return {
      message: 'Answer updated successfully. Re-evaluation is required.',
      attempt: updatedAttempt,
    };
  }
// VERIFY COMPLETED SESSION FOR FEEDBACK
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

// CREATE FEEDBACK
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

  if (dto.rating === undefined && dto.comment === undefined) {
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

// GET ALL FEEDBACK OF SESSION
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

// UPDATE FEEDBACK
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

  if (dto.rating === undefined && dto.comment === undefined) {
    throw new BadRequestException(
      'Provide at least a rating or a comment to update',
    );
  }

  const existingFeedback = await this.prisma.feedback.findFirst({
    where: {
      id: feedbackId,
      session_id: sessionId,
    },
  });

  if (!existingFeedback) {
    throw new NotFoundException('Feedback not found');
  }

  const updatedFeedback = await this.prisma.feedback.update({
    where: {
      id: feedbackId,
    },
    data: {
      ...(dto.rating !== undefined && { rating: dto.rating }),
      ...(dto.comment !== undefined && { comment: dto.comment }),
    },
  });

  return {
    message: 'Feedback updated successfully',
    feedback: updatedFeedback,
  };
}

// DELETE FEEDBACK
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

  const existingFeedback = await this.prisma.feedback.findFirst({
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