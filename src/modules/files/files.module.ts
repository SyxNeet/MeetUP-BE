import { Module } from '@nestjs/common';
import { UploadFileServiceAbstract } from './abstract/upload-file.abstract.service';
import { UploadFileServiceS3 } from './upload-file.service';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
import { Files, FilesSchemaFactory } from './entities/files.entity';
import { Storage, StorageSchema } from './entities/storage.entity';
import { BullModule } from '@nestjs/bullmq';
import { ImageUploadingProcessor } from './queues/files.processor';
import { FilesService } from './files.service';
import { FilesRepository } from '@modules/shared/repositories/file.repositor';
import { FileController } from './files.controller';
import { ConfigModule } from '@nestjs/config';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: Files.name,
                useFactory: FilesSchemaFactory,
                inject: [
                    getModelToken(Storage.name),
                ],
                imports: [
                    MongooseModule.forFeature([
                        { name: Storage.name, schema: StorageSchema },
                    ]),
                ],
            },
        ]),
    ],
    controllers: [FileController],
    providers: [
        FilesService,
        { provide: 'FileRepositoryInterface', useClass: FilesRepository },
    ],
    exports: [FilesService]
})
export class FileModule { }