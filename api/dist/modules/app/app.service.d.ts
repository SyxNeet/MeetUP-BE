import { SearchDto } from './dto/search.dto';
import { ToursService } from '@modules/tours/tours.service';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
export declare class AppService {
    private readonly main_repository;
    private tourService;
    constructor(main_repository: ToursRepositoryInterface, tourService: ToursService);
    getHomeTour(body: SearchDto): Promise<any>;
}
