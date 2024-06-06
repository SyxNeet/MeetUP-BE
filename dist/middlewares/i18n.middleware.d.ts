import { NestMiddleware } from '@nestjs/common';
export declare class I18nMiddleware implements NestMiddleware {
    constructor();
    use(req: any, res: any, next: () => void): Promise<void>;
}
