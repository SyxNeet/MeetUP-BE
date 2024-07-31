import { RecentlViewed, RecentlViewedDocument } from '@modules/shared/entities/recently-viewed.entity';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RecentlViewedRepositoryInterface } from '../interfaces/recentl-viewed.interface';

@Injectable()
export class RecentlViewedRepository
    extends BaseRepositoryAbstract<RecentlViewedDocument>
    implements RecentlViewedRepositoryInterface {
    constructor(
        @InjectModel(RecentlViewed.name)
        private readonly main_model: Model<RecentlViewedDocument>,
    ) {
        super(main_model);
    }
}
