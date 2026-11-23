import {
  IsString,
  IsOptional,
  IsNotEmpty,
  IsInt,
  Min,
  MaxLength,
  Allow,
} from 'class-validator';

export class CreateQuestionDto {
  @IsOptional()
  @IsString()
  @MaxLength(20)
  question_type?: string;

  @IsString()
  @IsNotEmpty()
  question_text: string;

  // JSON can be an object or an array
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