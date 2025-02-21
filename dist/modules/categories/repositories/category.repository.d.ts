import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Model } from 'mongoose';
import { CategoryRepositoryInterface } from '../interfaces/category.interface';
import { CategoryDocument } from '@modules/shared/entities/categories.entity';
export declare class CategoryRepository extends BaseRepositoryAbstract<CategoryDocument> implements CategoryRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<CategoryDocument>);
}
