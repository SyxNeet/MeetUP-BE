import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { Collection } from './entities/collection.entity';
import { CollectionRepositoryInterface } from './interfaces/collections.interface';
export declare class CollectionsService extends BaseServiceAbstract<Collection> {
    private readonly collection_repository;
    constructor(collection_repository: CollectionRepositoryInterface);
}
