import { Controller, Get } from '@nestjs/common';
import { HeartService } from './heart.service';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Heart')
@Controller()
export class HeartController {
  constructor(private readonly appService: HeartService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
