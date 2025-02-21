import { FilesDocument } from '@modules/files/entities/files.entity';
import { FileRepositoryInterface } from '@modules/files/interfaces/file.interface';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
export declare class FilesRepository extends BaseRepositoryAbstract<FilesDocument> implements FileRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<FilesDocument>);
}
