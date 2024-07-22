/// <reference types="multer" />
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersService } from './users.service';
import { User } from '@modules/shared/entities/user.entity';
import { ReqUserDto } from './dto/req.user.dto';
export declare class UsersController {
    private readonly users_service;
    constructor(users_service: UsersService);
    create(create_user_dto: CreateUserDto): Promise<User>;
    findAll(query: ReqUserDto, req: any): Promise<import("../shared/types/common.type").FindAllResponse<User>>;
    findOne(id: string): Promise<User>;
    updateStudentCard(files: Array<Express.Multer.File>): string[];
    update(id: string, update_user_dto: UpdateUserDto): Promise<User>;
    remove(id: string): Promise<boolean>;
}
