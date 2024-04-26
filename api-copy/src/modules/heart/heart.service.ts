import { Injectable } from '@nestjs/common';

@Injectable()
export class HeartService {
  getHello(): string {
    return 'Hello World!';
  }
}
