import { IdMongodb } from '@modules/shared/types/common.type';
import { CurencyService } from './curency.service';
import { CreateCurencyDto } from './dto/create-curency.dto';
import { UpdateCurencyDto } from './dto/update-curency.dto';
import { Curency } from './entities/curency.entity';
import { ReqCurencyDto } from './dto/req.curency.dto';
export declare class CurencyController {
    private readonly mainService;
    constructor(mainService: CurencyService);
    findAll(query: ReqCurencyDto, req: any): Promise<any>;
    GetById(id: IdMongodb): Promise<any>;
    create(idTour: IdMongodb, body: CreateCurencyDto, req: any): Promise<Curency>;
    update(id: string, body: UpdateCurencyDto, req: any): Promise<Curency>;
    delete(id: string, req: any): Promise<boolean>;
    permanentlyDelete(id: string, req: any): Promise<boolean>;
}
