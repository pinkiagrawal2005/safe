
import {
  IsUUID,
  IsNotEmpty,
} from 'class-validator';

export class GenerateQuestionsDto {
  @IsUUID()
  @IsNotEmpty()
  session_id: string;
}
