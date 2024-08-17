/// <reference types="multer" />
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersService } from './users.service';
import { User } from '@modules/shared/entities/user.entity';
import { ReqUserDto, ReqUserListDto } from './dto/req.user.dto';
export declare class UsersController {
    private readonly users_service;
    constructor(users_service: UsersService);
    create(create_user_dto: CreateUserDto): Promise<User>;
    findAll(query: ReqUserDto, req: any): Promise<import("../shared/types/common.type").FindAllResponse<User>>;
    findAllList(query: ReqUserListDto, req: any): Promise<{
        count: any;
        items: any[];
    }>;
    findOne(id: string): Promise<import("./dto/res.user.dto").ResuserDto>;
    updateStudentCard(files: Array<Express.Multer.File>): string[];
    update(id: string, update_user_dto: UpdateUserDto): Promise<User>;
    remove(id: string): Promise<boolean>;
}
