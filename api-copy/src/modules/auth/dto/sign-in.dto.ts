import { OmitType, PartialType } from '@nestjs/swagger';
import { SignUpDto } from './sign-up.dto';

export class SignInDto extends PartialType(
  OmitType(SignUpDto, ['email', 'password'] as const),
) {}
