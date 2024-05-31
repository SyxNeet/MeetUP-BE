"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateCurencyDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const create_curency_dto_1 = require("./create-curency.dto");
class UpdateCurencyDto extends (0, swagger_1.PartialType)((0, swagger_1.OmitType)(create_curency_dto_1.CreateCurencyDto, [])) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateCurencyDto = UpdateCurencyDto;
//# sourceMappingURL=update-curency.dto.js.map