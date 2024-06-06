import { IdMongodb } from '@modules/shared/types/common.type';
import { FirebaseTokenService } from './firebase.sevice';
import { CreateFirebaseTokenDto } from './dto/create-firebase.dto';
import { UpdateFirebaseTokenDto } from './dto/update-firebase.dto';
import { FirebaseToken } from './entities/curency.entity';
export declare class FirebaseTokenController {
    private readonly mainService;
    constructor(mainService: FirebaseTokenService);
    findAll(idTour: IdMongodb, offset: number, limit: number, query: any, req: any): Promise<any>;
    GetById(id: IdMongodb): Promise<any>;
    create(idTour: IdMongodb, body: CreateFirebaseTokenDto, req: any): Promise<FirebaseToken>;
    update(id: string, body: UpdateFirebaseTokenDto, req: any): Promise<import("./entities/firebase-token.entity").FirebaseToken>;
    delete(id: string, req: any): Promise<boolean>;
    permanentlyDelete(id: string, req: any): Promise<boolean>;
}
