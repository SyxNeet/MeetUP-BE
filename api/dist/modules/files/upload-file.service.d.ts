/// <reference types="multer" />
import { ConfigService } from '@nestjs/config';
import { UploadFileServiceAbstract } from './abstract/upload-file.abstract.service';
export declare class UploadFileServiceS3 implements UploadFileServiceAbstract {
    private readonly config_service;
    private s3_client;
    constructor(config_service: ConfigService);
    uploadFileToPublicBucket(path: string, { file, file_name }: {
        file: Express.Multer.File;
        file_name: string;
    }): Promise<{
        url: string;
        key: string;
    }>;
}
