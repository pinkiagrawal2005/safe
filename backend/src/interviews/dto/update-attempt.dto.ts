
import {
  IsString,
  IsOptional,
  IsNotEmpty,
} from 'class-validator';

export class UpdateAttemptDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  user_answer?: string;
}
