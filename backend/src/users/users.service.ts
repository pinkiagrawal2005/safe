import { Injectable, NotFoundException,BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateProgressDto } from './dto/update-progress.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  // GET LOGGED-IN USER PROFILE
  async getProfile(userId: number) {
    const user = await this.prisma.users.findUnique({
      where: {
        user_id: userId,
      },
      select: {
        user_id: true,
        name: true,
        email: true,
        role: true,
        created_at: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return {
      message: 'Profile fetched successfully',
      user,
    };
  }

  // UPDATE USER PROFILE
  async updateProfile(userId: number, name: string) {
    const user = await this.prisma.users.update({
      where: {
        user_id: userId,
      },
      data: {
        name: name,
      },
      select: {
        user_id: true,
        name: true,
        email: true,
        role: true,
        created_at: true,
      },
    });

    return {
      message: 'Profile updated successfully',
      user,
    };
  }
  // GET USER PROGRESS
async getProgress(userId: number) {
  const progress = await this.prisma.userprogress.upsert({
    where: {
      user_id: userId,
    },
    update: {},
    create: {
      user_id: userId,
      total_interviews: 0,
      avg_score: 0,
    },
  });

  return {
    message: 'Progress fetched successfully',
    progress,
  };
}

// UPDATE USER PROGRESS DETAILS
async updateProgress(
  userId: number,
  dto: UpdateProgressDto,
) {
  if (
    dto.strength === undefined &&
    dto.improvement_area === undefined
  ) {
    throw new BadRequestException(
      'Provide strength or improvement area to update',
    );
  }

  const progress = await this.prisma.userprogress.upsert({
    where: {
      user_id: userId,
    },
    update: {
      ...(dto.strength !== undefined && {
        strength: dto.strength,
      }),
      ...(dto.improvement_area !== undefined && {
        improvement_area: dto.improvement_area,
      }),
    },
    create: {
      user_id: userId,
      total_interviews: 0,
      avg_score: 0,
      strength: dto.strength,
      improvement_area: dto.improvement_area,
    },
  });

  return {
    message: 'Progress updated successfully',
    progress,
  };
}
}