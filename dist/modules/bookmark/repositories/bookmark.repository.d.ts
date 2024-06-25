import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Model } from 'mongoose';
import { BookmarkDocument } from '../entities/bookmark.entity';
import { BookmarkRepositoryInterface } from '../interfaces/bookmark.interface';
export declare class BookmarkRepository extends BaseRepositoryAbstract<BookmarkDocument> implements BookmarkRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<BookmarkDocument>);
}
