"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateSpecialDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const create_special_dto_1 = require("./create-special.dto");
class UpdateSpecialDto extends (0, swagger_1.PartialType)(create_special_dto_1.CreateSpecialDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateSpecialDto = UpdateSpecialDto;
//# sourceMappingURL=update-special.dto.js.map