"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateGiftDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const create_gift_dto_1 = require("./create-gift.dto");
class UpdateGiftDto extends (0, swagger_1.PartialType)(create_gift_dto_1.CreateGiftDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateGiftDto = UpdateGiftDto;
//# sourceMappingURL=update-gift.dto.js.map