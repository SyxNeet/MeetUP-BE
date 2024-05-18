import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { Processor, WorkerHost } from '@nestjs/bullmq';
import { UploadFileServiceAbstract } from '../abstract/upload-file.abstract.service';
import { FilesService } from '../files.service';

@Processor('image:upload')
export class ImageUploadingProcessor extends WorkerHost {
    private logger = new Logger();

    constructor(
        private readonly main_service: FilesService,
        private readonly upload_file_service: UploadFileServiceAbstract,
    ) { super() }


    async process(job: Job<any, any, string>, token?: string): Promise<any> {
        switch (job.name) {
            case 'uploading-image':
                const children_results = await job.getChildrenValues();
                let optimzied_image;

                for (const property in children_results) {
                    if (property.includes('image:optimize')) {
                        optimzied_image = children_results[property];
                        break;
                    }
                }

                this.logger.log('Start uploading image to S3...');
                // 📝 chỉnh sửa lại ở đây
                const uploaded_result =
                    await this.upload_file_service.uploadFileToPublicBucket(
                        'profile-picture',
                        { file: optimzied_image, file_name: job.data.id },
                    );
                // const uploaded = await this.main_service.update(job.data.id, {
                //     image: uploaded_result,
                // });
                return {

                };
            case 'optimize-size':
                const optimzied_image_2 = await this.optimizeImage(job.data);
                console.log({ optimzied_image_2 });
                return optimzied_image_2;
            default:
                throw new Error('No job name match');
        }
    }

    async optimizeImage(image: unknown) {
        this.logger.log('Processing image....');
        return await new Promise((resolve) =>
            setTimeout(() => resolve(image), 30000),
        );
    }
}
