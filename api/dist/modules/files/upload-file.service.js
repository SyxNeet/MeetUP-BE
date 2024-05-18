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
exports.UploadFileServiceS3 = void 0;
const client_s3_1 = require("@aws-sdk/client-s3");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
let UploadFileServiceS3 = class UploadFileServiceS3 {
    constructor(config_service) {
        this.config_service = config_service;
        this.s3_client = new client_s3_1.S3Client({
            region: config_service.get('AWS_S3_REGION'),
            credentials: {
                accessKeyId: config_service.get('AWS_S3_ACCESS_KEY_ID'),
                secretAccessKey: config_service.get('AWS_S3_SECRET_ACCESS_KEY'),
            },
        });
    }
    async uploadFileToPublicBucket(path, { file, file_name }) {
        const bucket_name = this.config_service.get('AWS_S3_PUBLIC_BUCKET');
        const key = `${path}/${Date.now().toString()}-${file_name}`;
        await this.s3_client.send(new client_s3_1.PutObjectCommand({
            Bucket: bucket_name,
            Key: key,
            Body: file.buffer,
            ContentType: file.mimetype,
            ACL: 'public-read',
            ContentLength: file.size,
        }));
        return {
            key: "",
            url: `https://${bucket_name}.s3.amazonaws.com/${key}`
        };
    }
};
exports.UploadFileServiceS3 = UploadFileServiceS3;
exports.UploadFileServiceS3 = UploadFileServiceS3 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], UploadFileServiceS3);
//# sourceMappingURL=upload-file.service.js.map