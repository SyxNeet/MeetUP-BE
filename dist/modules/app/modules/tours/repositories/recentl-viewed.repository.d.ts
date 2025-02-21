import { RecentlViewedDocument } from '@modules/shared/entities/recently-viewed.entity';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Model } from 'mongoose';
import { RecentlViewedRepositoryInterface } from '../interfaces/recentl-viewed.interface';
export declare class RecentlViewedRepository extends BaseRepositoryAbstract<RecentlViewedDocument> implements RecentlViewedRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<RecentlViewedDocument>);
}
