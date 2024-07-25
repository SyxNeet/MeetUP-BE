import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CategoryRepositoryInterface } from '../interfaces/category.interface';
import { Category, CategoryDocument } from '@modules/shared/entities/categories.entity';

@Injectable()
export class CategoryRepository
    extends BaseRepositoryAbstract<CategoryDocument>
    implements CategoryRepositoryInterface {
    constructor(
        @InjectModel(Category.name)
        private readonly main_model: Model<CategoryDocument>,
    ) {
        super(main_model);
    }

}
