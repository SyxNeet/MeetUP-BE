"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateFileDto = void 0;
const openapi = require("@nestjs/swagger");
class CreateFileDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { image: { required: true, type: () => require("../entities/files.entity").Files } };
    }
}
exports.CreateFileDto = CreateFileDto;
//# sourceMappingURL=create-file.dto.js.map