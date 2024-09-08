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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FilesService = void 0;
const base_abstract_service_1 = require("../shared/services/base.abstract.service");
const common_1 = require("@nestjs/common");
const AWS = require("aws-sdk");
const config_1 = require("@nestjs/config");
const image_dto_1 = require("../shared/dto/image.dto");
const slugify_1 = require("slugify");
const path = require("path");
let FilesService = class FilesService extends base_abstract_service_1.BaseServiceAbstract {
    constructor(main_repository, configService) {
        super(main_repository);
        this.main_repository = main_repository;
        this.configService = configService;
    }
    async uploadFile(file) {
        const { originalname } = file;
        const AWS_S3_BUCKET = this.configService.get('AWS_S3_BUCKET');
        return await this.s3_upload(file.buffer, AWS_S3_BUCKET, originalname.toString(), file.mimetype, file?.size ? file?.size : 0);
    }
    async s3_upload(file, bucket, name, mimetype, size) {
        const extname = path.extname(name);
        const nameFile = path.basename(name, extname);
        const nameSlug = (0, slugify_1.default)(nameFile, {
            remove: /[*+~.()'"!:@,]/g,
            replacement: '-',
            lower: true,
            trim: true
        });
        const params = {
            Bucket: bucket,
            Key: encodeURI(nameSlug + extname),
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
                storage: "66ddb21f69ed0e05480c1b71",
                path: s3Response?.Key,
                info: s3Response,
                type: mimetype,
                size: size,
                name: nameSlug
            });
            return new image_dto_1.ImageDtoType(fileUpload);
        }
        catch (error) {
            throw error;
        }
    }
};
exports.FilesService = FilesService;
exports.FilesService = FilesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('FileRepositoryInterface')),
    __metadata("design:paramtypes", [Object, config_1.ConfigService])
], FilesService);
//# sourceMappingURL=files.service.js.map