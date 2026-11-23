import {
  Controller,
  Get,
  UseGuards,
  Req,
  Patch,
  Body,
} from '@nestjs/common';

import { UsersService } from './users.service';
import { UpdateProfileDto } from '../auth/dto/update-profile.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UpdateProgressDto } from './dto/update-progress.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // GET LOGGED-IN USER PROFILE
  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Req() req: any) {
    return this.usersService.getProfile(req.user.userId);
  }

  // UPDATE USER PROFILE
@UseGuards(JwtAuthGuard)
@Patch('profile')
updateProfile(
  @Req() req: any,
  @Body() updateProfileDto: UpdateProfileDto,
) {
  return this.usersService.updateProfile(
    req.user.userId,
    updateProfileDto.name,
  );
}

// GET USER PROGRESS
@UseGuards(JwtAuthGuard)
@Get('progress')
getProgress(@Req() req: any) {
  return this.usersService.getProgress(req.user.userId);
}

// UPDATE USER PROGRESS
@UseGuards(JwtAuthGuard)
@Patch('progress')
updateProgress(
  @Req() req: any,
  @Body() dto: UpdateProgressDto,
) {
  return this.usersService.updateProgress(
    req.user.userId,
    dto,
  );
}
}
