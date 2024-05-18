import { Files, FilesDocument } from '@modules/files/entities/files.entity';
import { FileRepositoryInterface } from '@modules/files/interfaces/file.interface';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';

@Injectable()
export class FilesRepository
    extends BaseRepositoryAbstract<FilesDocument>
    implements FileRepositoryInterface {
    constructor(
        @InjectModel(Files.name)
        private readonly main_model: Model<FilesDocument>,
    ) {
        super(main_model);
    }
}
