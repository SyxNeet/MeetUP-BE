"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const files_entity_1 = require("./entities/files.entity");
const storage_entity_1 = require("./entities/storage.entity");
const files_service_1 = require("./files.service");
const file_repositor_1 = require("../shared/repositories/file.repositor");
const files_controller_1 = require("./files.controller");
const config_1 = require("@nestjs/config");
let FileModule = class FileModule {
};
exports.FileModule = FileModule;
exports.FileModule = FileModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: files_entity_1.Files.name,
                    useFactory: files_entity_1.FilesSchemaFactory,
                    inject: [
                        (0, mongoose_1.getModelToken)(storage_entity_1.Storage.name),
                    ],
                    imports: [
                        mongoose_1.MongooseModule.forFeature([
                            { name: storage_entity_1.Storage.name, schema: storage_entity_1.StorageSchema },
                        ]),
                    ],
                },
            ]),
        ],
        controllers: [files_controller_1.FileController],
        providers: [
            files_service_1.FilesService,
            { provide: 'FileRepositoryInterface', useClass: file_repositor_1.FilesRepository },
        ],
        exports: [files_service_1.FilesService]
    })
], FileModule);
//# sourceMappingURL=files.module.js.map