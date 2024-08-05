import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { Inject, Injectable } from '@nestjs/common';
import * as AWS from 'aws-sdk';
import { Files } from './entities/files.entity';
import { FileRepositoryInterface } from './interfaces/file.interface';
import { ConfigService } from '@nestjs/config';
import { ImageDtoType } from '@modules/shared/dto/image.dto';
const slugify = require('slugify')

@Injectable()
export class FilesService extends BaseServiceAbstract<Files> {
    constructor(
        @Inject('FileRepositoryInterface')
        private readonly main_repository: FileRepositoryInterface,
        private readonly configService: ConfigService
    ) {
        super(main_repository);
    }



    async uploadFile(file) {
        const { originalname } = file;
        const AWS_S3_BUCKET = this.configService.get('AWS_S3_BUCKET');

        return await this.s3_upload(
            file.buffer,
            AWS_S3_BUCKET,
            originalname,
            file.mimetype,
            file?.size ? file?.size : 0
        );
    }

    async s3_upload(file, bucket, name, mimetype, size) {
        const nameSlug = slugify(name, '_')
        const params = {
            Bucket: bucket,
            Key: Date.now() + nameSlug,
            Body: file,
            ACL: 'public-read',
            ContentType: mimetype,
            ContentDisposition: 'inline',
            CreateBucketConfiguration: {
                LocationConstraint: this.configService.get('AWS_S3_REGION'),
            },
        };

        try {
            const s3 = new AWS.S3({
                accessKeyId: this.configService.get('AWS_S3_ACCESS_KEY_ID'),
                secretAccessKey: this.configService.get('AWS_S3_SECRET_ACCESS_KEY'),
            });
            let s3Response = await s3.upload(params).promise();
            const fileUpload = await this.main_repository.create({
                storage: "6644622a3bfb0a157303edc2",
                path: s3Response?.Key,
                info: s3Response,
                type: mimetype,
                size: size,
                name: nameSlug

            })
            return new ImageDtoType(fileUpload);
        } catch (error) {
            throw error;
        }
    }
}
