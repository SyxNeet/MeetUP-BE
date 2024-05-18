import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { Files } from './entities/files.entity';
import { FileRepositoryInterface } from './interfaces/file.interface';
import { ConfigService } from '@nestjs/config';
export declare class FilesService extends BaseServiceAbstract<Files> {
    private readonly main_repository;
    private readonly configService;
    constructor(main_repository: FileRepositoryInterface, configService: ConfigService);
    uploadFile(file: any): Promise<Files>;
    s3_upload(file: any, bucket: any, name: any, mimetype: any, size: any): Promise<Files>;
}
