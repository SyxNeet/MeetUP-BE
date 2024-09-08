import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { Files } from './entities/files.entity';
import { FileRepositoryInterface } from './interfaces/file.interface';
import { ConfigService } from '@nestjs/config';
import { ImageDtoType } from '@modules/shared/dto/image.dto';
export declare class FilesService extends BaseServiceAbstract<Files> {
    private readonly main_repository;
    private readonly configService;
    constructor(main_repository: FileRepositoryInterface, configService: ConfigService);
    uploadFile(file: any): Promise<ImageDtoType>;
    s3_upload(file: any, bucket: any, name: string, mimetype: any, size: any): Promise<ImageDtoType>;
}
