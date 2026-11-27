
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
  IsIn,
  IsArray,
  ArrayNotEmpty,
  ArrayUnique,
} from 'class-validator';

const QUESTION_TYPES = [
  'Technical',
  'HR',
  'Scenario-based',
  'Coding',
  'MCQ',
  'System Design',
];

export class CreateInterviewDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  title: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  job_role: string;

  @IsString()
  @IsNotEmpty()
  @IsIn(['Easy', 'Medium', 'Hard'])
  difficulty_level: string;

  @IsOptional()
  @IsArray()
  @ArrayNotEmpty()
  @ArrayUnique()
  @IsIn(QUESTION_TYPES, { each: true })
  question_types?: string[];
}
