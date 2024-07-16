import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';

@Injectable()
export class HotelScraperService {
    constructor(private readonly httpService: HttpService) { }

   
}
