
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  UseGuards,
  Query,
  Param,
  Body,
  Req,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { QuestionBankService } from './question-bank.service';

@Controller('question-bank')
@UseGuards(JwtAuthGuard, RolesGuard)
export class QuestionBankController {
  constructor(
    private readonly questionBankService: QuestionBankService,
  ) {}

  @Get()
  findAll(
    @Req() req: any,
    @Query('question_type') questionType?: string,
    @Query('difficulty_level') difficultyLevel?: string,
    @Query('topic') topic?: string,
  ) {
    return this.questionBankService.findAll(
      questionType,
      difficultyLevel,
      topic,
      req.user.role,
    );
  }

  @Get(':id')
  findOne(
    @Param('id') id: string,
    @Req() req: any,
  ) {
    return this.questionBankService.findOne(
      id,
      req.user.role,
    );
  }

  @Post()
  @Roles('ADMIN')
  create(@Body() data: any) {
    return this.questionBankService.create(data);
  }

  @Patch(':id')
  @Roles('ADMIN')
  update(
    @Param('id') id: string,
    @Body() data: any,
  ) {
    return this.questionBankService.update(id, data);
  }

  @Delete(':id')
  @Roles('ADMIN')
  remove(@Param('id') id: string) {
    return this.questionBankService.remove(id);
  }
}
