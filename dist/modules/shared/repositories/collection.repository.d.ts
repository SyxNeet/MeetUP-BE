import { CollectionDocument } from '@modules/collections/entities/collection.entity';
import { CollectionRepositoryInterface } from '@modules/collections/interfaces/collections.interface';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
export declare class CollectionRepository extends BaseRepositoryAbstract<CollectionDocument> implements CollectionRepositoryInterface {
    private readonly collection_model;
    constructor(collection_model: Model<CollectionDocument>);
}
