import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { ROLES } from 'src/decorators/roles.decorator';
import { RequestWithUser } from '@modules/shared/types/requests.type';

@Injectable()
export class RolesGuard implements CanActivate {
	constructor(private readonly refector: Reflector) { }

	canActivate(
		context: ExecutionContext,
	): boolean | Promise<boolean> | Observable<boolean> {
		const roles: string[] = this.refector.getAllAndOverride<string[]>(ROLES, [
			context.getHandler(),
			context.getClass(),
		]);
		if (!roles) {
			return true;
		}
		console.log('roles',roles);
		const { user }: RequestWithUser = context.switchToHttp().getRequest();
		console.log('roles',user?.role?.permissions.map(item => item.guard_name));
		return roles.includes(user?.role?.permissions.map(item => item.guard_name) as unknown as string);
	}
}
