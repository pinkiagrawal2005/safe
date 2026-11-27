
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { GeminiService } from './gemini.service';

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
  constructor(
    private readonly prisma: PrismaService,
    private readonly geminiService: GeminiService,
  ) {}

  // ==========================================
  // COMMON HELPERS
  // ==========================================

  private parseGeminiJson(raw: string): any {
    const cleaned = raw
      .trim()
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/, '');

    return JSON.parse(cleaned);
  }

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
  // GEMINI ANSWER EVALUATION
  // ==========================================

  private async evaluateCandidateAnswer(
    question: any,
    userAnswer: string,
  ) {
    const prompt = `
You are an expert technical interviewer.

Evaluate the candidate's answer fairly.

QUESTION: ${question.question_text}
QUESTION TYPE: ${question.question_type}
TOPIC: ${question.topic ?? 'Not specified'}
DIFFICULTY: ${question.difficulty_level ?? 'Not specified'}
MAX MARKS: ${question.marks ?? 10}

CANDIDATE ANSWER:
${userAnswer || ''}

Return ONLY valid JSON in this exact structure:
{
  "score": 75,
  "strengths": ["Point 1", "Point 2"],
  "improvements": ["Point 1", "Point 2"],
  "feedback": "Clear overall feedback for the candidate"
}

Rules:
- Score must be between 0 and 100.
- Evaluate technical accuracy, relevance and clarity.
- Do not reward incorrect or irrelevant information.
- Be constructive and specific.
- If the answer is empty, give score 0.
`;

    const raw =
      await this.geminiService.evaluateAnswer(prompt);

    const parsed = this.parseGeminiJson(raw);
    const score = Number(parsed.score);

    if (
      !Number.isFinite(score) ||
      score < 0 ||
      score > 100
    ) {
      throw new Error('Invalid AI evaluation score');
    }

    return {
      score,
      strengths: Array.isArray(parsed.strengths)
        ? parsed.strengths.map(String)
        : [],
      improvements: Array.isArray(parsed.improvements)
        ? parsed.improvements.map(String)
        : [],
      feedback: String(parsed.feedback ?? ''),
    };
  }

  // ==========================================
  // INTERVIEW CRUD
  // ==========================================

  async createInterview(
    userId: number,
    dto: CreateInterviewDto,
  ) {
    const interview = await this.prisma.interviews.create({
      data: {
        title: dto.title,
        job_role: dto.job_role,
        difficulty_level: dto.difficulty_level,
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
    const existing = await this.prisma.interviews.findFirst({
      where: {
        interview_id: interviewId,
        user_id: userId,
      },
    });

    if (!existing) {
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
    const existing = await this.prisma.interviews.findFirst({
      where: {
        interview_id: interviewId,
        user_id: userId,
      },
    });

    if (!existing) {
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

    const session =
      await this.prisma.interview_sessions.create({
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
    const session = await this.verifySessionOwnership(
      userId,
      interviewId,
      sessionId,
    );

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
    const session = await this.verifySessionOwnership(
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

  // ==========================================
  // GENERATE QUESTIONS: QUESTION BANK + GEMINI
  // ==========================================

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

    // Step 1: Fetch verified curated questions
    let bankQuestions =
      await this.prisma.question_bank.findMany({
        where: {
          difficulty_level: interview.difficulty_level,
          is_verified: true,
        },
        orderBy: {
          created_at: 'desc',
        },
        take: 5,
      });

    // Fallback to other verified questions
    if (bankQuestions.length === 0) {
      bankQuestions =
        await this.prisma.question_bank.findMany({
          where: {
            is_verified: true,
          },
          orderBy: {
            created_at: 'desc',
          },
          take: 5,
        });
    }

    const savedQuestions: any[] = [];

    // Step 2: Save curated questions
    for (const item of bankQuestions) {
      const question =
        await this.prisma.questions.create({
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

      savedQuestions.push(question);
    }

    // Step 3: Generate remaining questions through Gemini
    const remainingCount = 10 - savedQuestions.length;

    if (remainingCount > 0) {
      try {
        const prompt = `
You are an expert technical interview question generator.

Generate exactly ${remainingCount} interview questions.

JOB ROLE: ${interview.job_role}
DIFFICULTY: ${interview.difficulty_level}
QUESTION TYPES: ${JSON.stringify(
          interview.question_types ?? ['TECHNICAL'],
        )}

Return ONLY valid JSON in this structure:
{
  "questions": [
    {
      "question_type": "TECHNICAL",
      "question_text": "Question text",
      "options": null,
      "correct_answer": "Expected answer",
      "explanation": "Explanation",
      "marks": 10,
      "difficulty_level": "${interview.difficulty_level}",
      "topic": "Relevant topic"
    }
  ]
}

Rules:
- Generate exactly ${remainingCount} questions.
- Questions must be relevant to the job role.
- Do not repeat questions.
- Keep difficulty appropriate.
- For MCQ questions, provide four options as a JSON array.
- For descriptive questions, options must be null.
- Each question must have a correct answer and explanation.
- Marks must be a positive integer.
- Return valid JSON only.
`;

        const raw =
          await this.geminiService.generateQuestions(prompt);

        const parsed = this.parseGeminiJson(raw);

        if (!Array.isArray(parsed.questions)) {
          throw new Error(
            'Gemini returned an invalid questions array',
          );
        }

        for (const item of parsed.questions.slice(
          0,
          remainingCount,
        )) {
          if (
            !item.question_text ||
            typeof item.question_text !== 'string'
          ) {
            continue;
          }

          const question =
            await this.prisma.questions.create({
              data: {
                question_type: String(
                  item.question_type ?? 'TECHNICAL',
                ).slice(0, 20),
                question_text: item.question_text,
                options: item.options ?? undefined,
                correct_answer: String(
                  item.correct_answer ?? '',
                ),
                explanation: String(
                  item.explanation ?? '',
                ),
                marks: Math.max(
                  1,
                  Number(item.marks) || 10,
                ),
                difficulty_level: String(
                  item.difficulty_level ??
                    interview.difficulty_level ??
                    'MEDIUM',
                ).slice(0, 20),
                topic: String(item.topic ?? ''),
                session_id: sessionId,
              },
            });

          savedQuestions.push(question);
        }
      } catch (error) {
        console.error(
          'Gemini question generation failed:',
          error,
        );

        // Keep already saved curated questions.
        if (savedQuestions.length === 0) {
          throw new BadRequestException(
            'Unable to generate interview questions. Please try again.',
          );
        }
      }
    }

    if (savedQuestions.length === 0) {
      throw new NotFoundException(
        'No interview questions could be generated',
      );
    }

    return {
      message: 'Questions generated successfully',
      totalQuestions: savedQuestions.length,
      sourceBreakdown: {
        questionBank: bankQuestions.length,
        aiGenerated:
          savedQuestions.length - bankQuestions.length,
      },
      questions: savedQuestions,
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

    const existing =
      await this.prisma.questions.findFirst({
        where: {
          question_id: questionId,
          session_id: sessionId,
        },
      });

    if (!existing) {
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

    const existing =
      await this.prisma.questions.findFirst({
        where: {
          question_id: questionId,
          session_id: sessionId,
        },
      });

    if (!existing) {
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

    const question =
      await this.prisma.questions.findFirst({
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

    // Save answer first so it is not lost if Gemini fails.
    const attempt = await this.prisma.attempt.create({
      data: {
        question_id: questionId,
        session_id: sessionId,
        user_answer: dto.user_answer,
        answered_at: new Date(),
      },
    });

    let finalAttempt = attempt;
    let evaluationStatus = 'unavailable';

    try {
      const evaluation =
        await this.evaluateCandidateAnswer(
          question,
          dto.user_answer ?? '',
        );

      finalAttempt = await this.prisma.attempt.update({
        where: {
          attempt_id: attempt.attempt_id,
        },
        data: {
          score: evaluation.score,
          evaluation: JSON.parse(
            JSON.stringify(evaluation),
          ),
        },
      });

      evaluationStatus = 'completed';
    } catch (error) {
      console.error(
        'Answer evaluation error:',
        error,
      );
    }

    return {
      message: 'Answer submitted successfully',
      evaluationStatus,
      attempt: finalAttempt,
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

    const existing =
      await this.prisma.attempt.findFirst({
        where: {
          attempt_id: attemptId,
          session_id: sessionId,
        },
        include: {
          questions: true,
        },
      });

    if (!existing) {
      throw new NotFoundException('Attempt not found');
    }

    if (!existing.questions) {
      throw new NotFoundException(
        'Question associated with attempt not found',
      );
    }

    const updated = await this.prisma.attempt.update({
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

    let finalAttempt = updated;
    let evaluationStatus = 'unavailable';

    try {
      const evaluation =
        await this.evaluateCandidateAnswer(
          existing.questions,
          dto.user_answer ?? '',
        );

      finalAttempt = await this.prisma.attempt.update({
        where: {
          attempt_id: attemptId,
        },
        data: {
          score: evaluation.score,
          evaluation: JSON.parse(
            JSON.stringify(evaluation),
          ),
        },
      });

      evaluationStatus = 'completed';
    } catch (error) {
      console.error(
        'Updated answer evaluation error:',
        error,
      );
    }

    return {
      message: 'Answer updated successfully',
      evaluationStatus,
      attempt: finalAttempt,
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

    const existing =
      await this.prisma.feedback.findFirst({
        where: {
          id: feedbackId,
          session_id: sessionId,
        },
      });

    if (!existing) {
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

    const existing =
      await this.prisma.feedback.findFirst({
        where: {
          id: feedbackId,
          session_id: sessionId,
        },
      });

    if (!existing) {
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
