import { ToursService } from './tours.service';
import { Tour } from './entities/tour.entity';
import { CreateTourDto } from './dto/create-tour.dto';
export declare class ToursController {
    private readonly mainService;
    constructor(mainService: ToursService);
    findAll(query: any, req: any): Promise<any>;
    create(body: CreateTourDto, req: any): Promise<Tour>;
}
