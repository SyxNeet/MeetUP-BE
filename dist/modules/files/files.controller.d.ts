/// <reference types="multer" />
import { FilesService } from './files.service';
export declare class FileController {
    private readonly mainService;
    constructor(mainService: FilesService);
    uploadFile(file: Express.Multer.File): Promise<import("../shared/dto/image.dto").ImageDtoType>;
}
