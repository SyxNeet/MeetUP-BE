import { BadGatewayException, BadRequestException, Injectable, NestMiddleware } from '@nestjs/common';

@Injectable()
export class I18nMiddleware implements NestMiddleware {
    constructor() { }
    async use(req, res, next: () => void) {
        const lang = req.headers['x-lang']?.toString();
        if (lang) {
            // I want to what to write here to make the language received from the header**
            next();
        } else {
            throw new BadRequestException('X-Lang by required!');
        }
    }
}
