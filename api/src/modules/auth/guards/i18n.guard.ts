import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Observable } from "rxjs";
import { I18nContext } from "nestjs-i18n";

@Injectable()
export class I18nGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const i18n = I18nContext.current();
    console.log('current language', i18n.lang);

    return true;
  }
}