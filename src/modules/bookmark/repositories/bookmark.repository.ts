import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Bookmark, BookmarkDocument } from '../entities/bookmark.entity';
import { BookmarkRepositoryInterface } from '../interfaces/bookmark.interface';

@Injectable()
export class BookmarkRepository
    extends BaseRepositoryAbstract<BookmarkDocument>
    implements BookmarkRepositoryInterface {
    constructor(
        @InjectModel(Bookmark.name)
        private readonly main_model: Model<BookmarkDocument>,
    ) {
        super(main_model);
    }

}
