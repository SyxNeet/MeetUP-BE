"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateNewDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const create_new_dto_1 = require("./create-new.dto");
class UpdateNewDto extends (0, swagger_1.PartialType)(create_new_dto_1.CreateNewDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateNewDto = UpdateNewDto;
//# sourceMappingURL=update-new.dto.js.map