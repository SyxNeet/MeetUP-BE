import { Category } from '../shared/entities/categories.entity';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { CMSGetCategoryDto } from './dto/req.category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
export declare class CategoryController {
    private readonly mainService;
    constructor(mainService: CategoryService);
    create(body: CreateCategoryDto, req: any): Promise<Category>;
    findAll(query: CMSGetCategoryDto, req: any): Promise<{
        count: number;
        items: any[];
    }>;
    findOne(id: string): Promise<any>;
    update(id: string, updateTopicDto: UpdateCategoryDto): Promise<any>;
    remove(id: string): Promise<boolean>;
}
