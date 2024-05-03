/// <reference types="multer" />
import { CollectionsService } from './collections.service';
import { CreateCollectionDto } from './dto/create-collection.dto';
import { UpdateCollectionDto } from './dto/update-collection.dto';
import { RequestWithUser } from '@modules/shared/types/requests.type';
export declare class CollectionsController {
    private readonly collections_service;
    constructor(collections_service: CollectionsService);
    create(request: RequestWithUser, image: Express.Multer.File, create_collection_dto: CreateCollectionDto): Promise<import("./entities/collection.entity").Collection>;
    findAll(offset: number, limit: number, level: string[]): Promise<import("../shared/types/common.type").FindAllResponse<import("./entities/collection.entity").Collection>>;
    findOne(id: string): Promise<import("./entities/collection.entity").Collection>;
    update(id: string, update_collection_dto: UpdateCollectionDto): Promise<import("./entities/collection.entity").Collection>;
    remove(id: string): Promise<boolean>;
}
