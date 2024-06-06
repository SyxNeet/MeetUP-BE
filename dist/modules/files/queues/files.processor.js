"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImageUploadingProcessor = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const upload_file_abstract_service_1 = require("../abstract/upload-file.abstract.service");
const files_service_1 = require("../files.service");
let ImageUploadingProcessor = class ImageUploadingProcessor extends bullmq_1.WorkerHost {
    constructor(main_service, upload_file_service) {
        super();
        this.main_service = main_service;
        this.upload_file_service = upload_file_service;
        this.logger = new common_1.Logger();
    }
    async process(job, token) {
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
                const uploaded_result = await this.upload_file_service.uploadFileToPublicBucket('profile-picture', { file: optimzied_image, file_name: job.data.id });
                return {};
            case 'optimize-size':
                const optimzied_image_2 = await this.optimizeImage(job.data);
                console.log({ optimzied_image_2 });
                return optimzied_image_2;
            default:
                throw new Error('No job name match');
        }
    }
    async optimizeImage(image) {
        this.logger.log('Processing image....');
        return await new Promise((resolve) => setTimeout(() => resolve(image), 30000));
    }
};
exports.ImageUploadingProcessor = ImageUploadingProcessor;
exports.ImageUploadingProcessor = ImageUploadingProcessor = __decorate([
    (0, bullmq_1.Processor)('image:upload'),
    __metadata("design:paramtypes", [files_service_1.FilesService,
        upload_file_abstract_service_1.UploadFileServiceAbstract])
], ImageUploadingProcessor);
//# sourceMappingURL=files.processor.js.map