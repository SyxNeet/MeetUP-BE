import { TourHighlightService } from './tour-highlight.service';
import { TourHighlight } from './entities/tour.highlight.entity';
import { CreateTourHighlightDto } from './dto/create-tour-highlight.dto';
import { IdMongodb } from '@modules/shared/types/common.type';
import { UpdateTourHighlightDto } from './dto/update-tour-highlight.dto';
export declare class TourHighlightController {
    private readonly mainService;
    constructor(mainService: TourHighlightService);
    findAll(idTour: IdMongodb, offset: number, limit: number, query: any, req: any): Promise<any>;
    GetById(id: IdMongodb): Promise<any>;
    create(idTour: IdMongodb, body: CreateTourHighlightDto, req: any): Promise<TourHighlight>;
    update(id: string, body: UpdateTourHighlightDto, req: any): Promise<TourHighlight>;
    delete(id: string, req: any): Promise<boolean>;
    permanentlyDelete(id: string, req: any): Promise<boolean>;
}
