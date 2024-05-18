import { LangService } from './lang.service';
import { CreateLangDto } from './dto/create-lang.dto';
import { IdMongodb } from '@modules/shared/types/common.type';
import { UpdateLangDto } from './dto/update-lang.dto';
import { Lang } from './entities/lang.entity';
export declare class LangController {
    private readonly mainService;
    constructor(mainService: LangService);
    findAll(idTour: IdMongodb, offset: number, limit: number, query: any, req: any): Promise<any>;
    GetById(id: IdMongodb): Promise<any>;
    create(idTour: IdMongodb, body: CreateLangDto, req: any): Promise<Lang>;
    update(id: string, body: UpdateLangDto, req: any): Promise<Lang>;
    delete(id: string, req: any): Promise<boolean>;
    permanentlyDelete(id: string, req: any): Promise<boolean>;
}
