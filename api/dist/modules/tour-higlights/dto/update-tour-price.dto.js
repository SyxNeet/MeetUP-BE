"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateTourPriceDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const create_tour_highlight_dto_1 = require("./create-tour-highlight.dto");
class UpdateTourPriceDto extends (0, swagger_1.PartialType)((0, swagger_1.OmitType)(create_tour_highlight_dto_1.CreateTourPriceDto, [])) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateTourPriceDto = UpdateTourPriceDto;
//# sourceMappingURL=update-tour-price.dto.js.map