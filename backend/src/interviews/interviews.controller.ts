
import {
  Controller,
  Post,
  Body,
  Req,
  UseGuards,
  Get,
  Param,
  Patch,
  Delete,
} from '@nestjs/common';

import { InterviewsService } from './interviews.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

import { CreateInterviewDto } from './dto/create-interview.dto';
import { UpdateInterviewDto } from './dto/update-interview.dto';
import { CreateSessionDto } from './dto/create-session.dto';
import { CreateQuestionDto } from './dto/create-question.dto';
import { UpdateQuestionDto } from './dto/update-question.dto';

import { CreateAttemptDto } from './dto/create-attempt.dto';
import { UpdateAttemptDto } from './dto/update-attempt.dto';

import { CreateFeedbackDto } from './dto/create-feedback.dto';
import { UpdateFeedbackDto } from './dto/update-feedback.dto';

@Controller('interviews')
export class InterviewsController {
  constructor(
    private readonly interviewsService: InterviewsService,
  ) {}

  // CREATE NEW INTERVIEW
  @UseGuards(JwtAuthGuard)
  @Post()
  createInterview(
    @Req() req: any,
    @Body() createInterviewDto: CreateInterviewDto,
  ) {
    return this.interviewsService.createInterview(
      req.user.userId,
      createInterviewDto,
    );
  }

  // GET ALL INTERVIEWS
  @UseGuards(JwtAuthGuard)
  @Get()
  getAllInterviews(@Req() req: any) {
    return this.interviewsService.getAllInterviews(
      req.user.userId,
    );
  }

  // GET INTERVIEW BY ID
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  getInterviewById(
    @Req() req: any,
    @Param('id') interviewId: string,
  ) {
    return this.interviewsService.getInterviewById(
      req.user.userId,
      interviewId,
    );
  }

  // UPDATE INTERVIEW
  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  updateInterview(
    @Req() req: any,
    @Param('id') interviewId: string,
    @Body() updateInterviewDto: UpdateInterviewDto,
  ) {
    return this.interviewsService.updateInterview(
      req.user.userId,
      interviewId,
      updateInterviewDto,
    );
  }

  // DELETE INTERVIEW
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  deleteInterview(
    @Req() req: any,
    @Param('id') interviewId: string,
  ) {
    return this.interviewsService.deleteInterview(
      req.user.userId,
      interviewId,
    );
  }

  // CREATE INTERVIEW SESSION
  @UseGuards(JwtAuthGuard)
  @Post(':id/sessions')
  createSession(
    @Req() req: any,
    @Param('id') interviewId: string,
    @Body() createSessionDto: CreateSessionDto,
  ) {
    return this.interviewsService.createSession(
      req.user.userId,
      interviewId,
      createSessionDto,
    );
  }

  // GENERATE 10 INTERVIEW QUESTIONS
@UseGuards(JwtAuthGuard)
@Post(':id/sessions/:sessionId/generate-questions')
generateQuestions(
  @Req() req: any,
  @Param('id') interviewId: string,
  @Param('sessionId') sessionId: string,
) {
  return this.interviewsService.generateQuestions(
    req.user.userId,
    interviewId,
    sessionId,
  );
}
  // GET ALL SESSIONS
  @UseGuards(JwtAuthGuard)
  @Get(':id/sessions')
  getAllSessions(
    @Req() req: any,
    @Param('id') interviewId: string,
  ) {
    return this.interviewsService.getAllSessions(
      req.user.userId,
      interviewId,
    );
  }

  // GET SESSION BY ID
  @UseGuards(JwtAuthGuard)
  @Get(':id/sessions/:sessionId')
  getSessionById(
    @Req() req: any,
    @Param('id') interviewId: string,
    @Param('sessionId') sessionId: string,
  ) {
    return this.interviewsService.getSessionById(
      req.user.userId,
      interviewId,
      sessionId,
    );
  }

  // END SESSION
  @UseGuards(JwtAuthGuard)
  @Patch(':id/sessions/:sessionId/end')
  endSession(
    @Req() req: any,
    @Param('id') interviewId: string,
    @Param('sessionId') sessionId: string,
  ) {
    return this.interviewsService.endSession(
      req.user.userId,
      interviewId,
      sessionId,
    );
  }

  // DELETE SESSION
  @UseGuards(JwtAuthGuard)
  @Delete(':id/sessions/:sessionId')
  deleteSession(
    @Req() req: any,
    @Param('id') interviewId: string,
    @Param('sessionId') sessionId: string,
  ) {
    return this.interviewsService.deleteSession(
      req.user.userId,
      interviewId,
      sessionId,
    );
  }

  // CREATE QUESTION
  @UseGuards(JwtAuthGuard)
  @Post(':id/sessions/:sessionId/questions')
  createQuestion(
    @Req() req: any,
    @Param('id') interviewId: string,
    @Param('sessionId') sessionId: string,
    @Body() dto: CreateQuestionDto,
  ) {
    return this.interviewsService.createQuestion(
      req.user.userId,
      interviewId,
      sessionId,
      dto,
    );
  }

  // GET ALL QUESTIONS
  @UseGuards(JwtAuthGuard)
  @Get(':id/sessions/:sessionId/questions')
  getQuestions(
    @Req() req: any,
    @Param('id') interviewId: string,
    @Param('sessionId') sessionId: string,
  ) {
    return this.interviewsService.getQuestions(
      req.user.userId,
      interviewId,
      sessionId,
    );
  }

  // UPDATE QUESTION
  @UseGuards(JwtAuthGuard)
  @Patch(':id/sessions/:sessionId/questions/:questionId')
  updateQuestion(
    @Req() req: any,
    @Param('id') interviewId: string,
    @Param('sessionId') sessionId: string,
    @Param('questionId') questionId: string,
    @Body() dto: UpdateQuestionDto,
  ) {
    return this.interviewsService.updateQuestion(
      req.user.userId,
      interviewId,
      sessionId,
      questionId,
      dto,
    );
  }

  // DELETE QUESTION
  @UseGuards(JwtAuthGuard)
  @Delete(':id/sessions/:sessionId/questions/:questionId')
  deleteQuestion(
    @Req() req: any,
    @Param('id') interviewId: string,
    @Param('sessionId') sessionId: string,
    @Param('questionId') questionId: string,
  ) {
    return this.interviewsService.deleteQuestion(
      req.user.userId,
      interviewId,
      sessionId,
      questionId,
    );
  }
  
  // SUBMIT ANSWER
  @UseGuards(JwtAuthGuard)
  @Post(':id/sessions/:sessionId/questions/:questionId/attempts')
  createAttempt(
    @Req() req: any,
    @Param('id') interviewId: string,
    @Param('sessionId') sessionId: string,
    @Param('questionId') questionId: string,
    @Body() dto: CreateAttemptDto,
  ) {
    return this.interviewsService.createAttempt(
      req.user.userId,
      interviewId,
      sessionId,
      questionId,
      dto,
    );
  }

  // GET ALL ATTEMPTS
  @UseGuards(JwtAuthGuard)
  @Get(':id/sessions/:sessionId/attempts')
  getAllAttempts(
    @Req() req: any,
    @Param('id') interviewId: string,
    @Param('sessionId') sessionId: string,
  ) {
    return this.interviewsService.getAllAttempts(
      req.user.userId,
      interviewId,
      sessionId,
    );
  }

  // GET ATTEMPT BY ID
  @UseGuards(JwtAuthGuard)
  @Get(':id/sessions/:sessionId/attempts/:attemptId')
  getAttemptById(
    @Req() req: any,
    @Param('id') interviewId: string,
    @Param('sessionId') sessionId: string,
    @Param('attemptId') attemptId: string,
  ) {
    return this.interviewsService.getAttemptById(
      req.user.userId,
      interviewId,
      sessionId,
      attemptId,
    );
  }

  // UPDATE ATTEMPT
  @UseGuards(JwtAuthGuard)
  @Patch(':id/sessions/:sessionId/attempts/:attemptId')
  updateAttempt(
    @Req() req: any,
    @Param('id') interviewId: string,
    @Param('sessionId') sessionId: string,
    @Param('attemptId') attemptId: string,
    @Body() dto: UpdateAttemptDto,
  ) {
    return this.interviewsService.updateAttempt(
      req.user.userId,
      interviewId,
      sessionId,
      attemptId,
      dto,
    );
  }
  // CREATE FEEDBACK
@UseGuards(JwtAuthGuard)
@Post(':id/sessions/:sessionId/feedback')
createFeedback(
  @Req() req: any,
  @Param('id') interviewId: string,
  @Param('sessionId') sessionId: string,
  @Body() dto: CreateFeedbackDto,
) {
  return this.interviewsService.createFeedback(
    req.user.userId,
    interviewId,
    sessionId,
    dto,
  );
}

// GET ALL FEEDBACK
@UseGuards(JwtAuthGuard)
@Get(':id/sessions/:sessionId/feedback')
getAllFeedback(
  @Req() req: any,
  @Param('id') interviewId: string,
  @Param('sessionId') sessionId: string,
) {
  return this.interviewsService.getAllFeedback(
    req.user.userId,
    interviewId,
    sessionId,
  );
}

// UPDATE FEEDBACK
@UseGuards(JwtAuthGuard)
@Patch(':id/sessions/:sessionId/feedback/:feedbackId')
updateFeedback(
  @Req() req: any,
  @Param('id') interviewId: string,
  @Param('sessionId') sessionId: string,
  @Param('feedbackId') feedbackId: string,
  @Body() dto: UpdateFeedbackDto,
) {
  return this.interviewsService.updateFeedback(
    req.user.userId,
    interviewId,
    sessionId,
    feedbackId,
    dto,
  );
}

// DELETE FEEDBACK
@UseGuards(JwtAuthGuard)
@Delete(':id/sessions/:sessionId/feedback/:feedbackId')
deleteFeedback(
  @Req() req: any,
  @Param('id') interviewId: string,
  @Param('sessionId') sessionId: string,
  @Param('feedbackId') feedbackId: string,
) {
  return this.interviewsService.deleteFeedback(
    req.user.userId,
    interviewId,
    sessionId,
    feedbackId,
  );
}
}
