import {
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class UpdateProgressDto {
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  strength?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  improvement_area?: string;
}