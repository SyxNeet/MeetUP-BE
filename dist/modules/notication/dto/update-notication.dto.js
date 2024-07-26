"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateNoticationDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const create_notication_dto_1 = require("./create-notication.dto");
class UpdateNoticationDto extends (0, swagger_1.PartialType)(create_notication_dto_1.CreateNoticationDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateNoticationDto = UpdateNoticationDto;
//# sourceMappingURL=update-notication.dto.js.map