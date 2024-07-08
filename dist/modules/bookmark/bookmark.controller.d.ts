/// <reference types="multer" />
import { BookmarkService } from './bookmark.service';
import { CreateBookmarkDto } from './dto/create-bookmark.dto';
import { UpdateBookmarkDto } from './dto/update-bookmark.dto';
import { Bookmark } from './entities/bookmark.entity';
export declare class BookmarkController {
    private readonly mainService;
    constructor(mainService: BookmarkService);
    create(images: Express.Multer.File, createTopicDto: CreateBookmarkDto): Promise<Bookmark>;
    findAll(): Promise<import("../shared/types/common.type").FindAllResponse<Bookmark>>;
    findOne(id: string): Promise<Bookmark>;
    update(id: string, updateTopicDto: UpdateBookmarkDto): Promise<Bookmark>;
    remove(id: string): Promise<boolean>;
}
