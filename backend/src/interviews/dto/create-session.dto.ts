import {
  IsString,
  IsNotEmpty,
  IsIn,
} from 'class-validator';

export class CreateSessionDto {
  @IsString()
  @IsNotEmpty()
 @IsIn(['MOCK', 'LIVE'])
  session_type: string;
}