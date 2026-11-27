import { Module } from '@nestjs/common';
import { InterviewsController } from './interviews.controller';
import { InterviewsService } from './interviews.service';
import { PrismaModule } from '../prisma/prisma.module';
import { PassportModule } from '@nestjs/passport';
import { GeminiService } from './gemini.service';

@Module({
  imports: [PrismaModule, PassportModule],
  controllers: [InterviewsController],
  providers: [InterviewsService, GeminiService],
})
export class InterviewsModule {}