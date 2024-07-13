import { UsersService } from '@modules/users/users.service';
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { access_token_public_key } from 'src/constraints/jwt.constraint';
import { TokenPayload } from '../interfaces/token.interface';
import { EStatus } from '@modules/shared/enums/status.enum';

@Injectable()
export class JwtAccessTokenStrategy extends PassportStrategy(Strategy) {
	constructor(private readonly users_service: UsersService) {
		super({
			jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
			ignoreExpiration: true,
			secretOrKey: access_token_public_key,
		});
	}

	async validate(payload: TokenPayload) {
		const userInfo = await this.users_service.getUserWithRole(payload.user_id);
		if (userInfo && userInfo?.is_active == EStatus.approved) {
			return userInfo;
		} else {
			return false
		}
	}
}
