import { Tour } from './entities/tour.entity';
import { ToursRepositoryInterface } from './interfaces/tours.interface';
import { CreateTourDto } from './dto/create-tour.dto';
import { BaseServiceAbstract } from 'src/services/base/base.abstract.service';
export declare class ToursService extends BaseServiceAbstract<Tour> {
    private readonly tour_repository;
    constructor(tour_repository: ToursRepositoryInterface);
    findAll(filter?: object, projection?: string): Promise<import("../../types/common.type").FindAllResponse<Tour>>;
    create(create_dto: CreateTourDto): Promise<Tour>;
}
