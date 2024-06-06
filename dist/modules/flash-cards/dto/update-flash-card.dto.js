"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateFlashCardDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const create_flash_card_dto_1 = require("./create-flash-card.dto");
class UpdateFlashCardDto extends (0, swagger_1.PartialType)(create_flash_card_dto_1.CreateFlashCardDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateFlashCardDto = UpdateFlashCardDto;
//# sourceMappingURL=update-flash-card.dto.js.map