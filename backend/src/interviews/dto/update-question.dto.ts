
import {
  IsString,
  IsOptional,
  IsInt,
  Min,
  MaxLength,
  Allow,
} from 'class-validator';

export class UpdateQuestionDto {
  @IsOptional()
  @IsString()
  @MaxLength(20)
  question_type?: string;

  @IsOptional()
  @IsString()
  question_text?: string;

  @IsOptional()
  @Allow()
  options?: any;

  @IsOptional()
  @IsString()
  correct_answer?: string;

  @IsOptional()
  @IsString()
  explanation?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  marks?: number;
}
