import { Job } from 'bullmq';
import { WorkerHost } from '@nestjs/bullmq';
import { UploadFileServiceAbstract } from '../abstract/upload-file.abstract.service';
import { FilesService } from '../files.service';
export declare class ImageUploadingProcessor extends WorkerHost {
    private readonly main_service;
    private readonly upload_file_service;
    private logger;
    constructor(main_service: FilesService, upload_file_service: UploadFileServiceAbstract);
    process(job: Job<any, any, string>, token?: string): Promise<any>;
    optimizeImage(image: unknown): Promise<unknown>;
}
