import { BookmarkService } from '@modules/bookmark/bookmark.service';
import { CustomeHeaderDTO } from '@modules/shared/dto/header-curency.dto';
import { IdMongodb } from '@modules/shared/types/common.type';
import { AppService } from './app.service';
import { BookmarkPaginateDto } from './dto/search.dto';
export declare class AppController {
    private readonly mainService;
    private readonly bookmark_service;
    constructor(mainService: AppService, bookmark_service: BookmarkService);
    home(): Promise<any>;
    homeTour(): Promise<any>;
    getAppConfig(): Promise<any>;
    getBookmark(query: BookmarkPaginateDto, req: any, headers: CustomeHeaderDTO): Promise<any>;
    deleteBookmark(id: IdMongodb, req: any): Promise<any>;
    postBookmark(id: IdMongodb, req: any): Promise<any>;
}
