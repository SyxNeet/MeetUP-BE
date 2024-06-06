"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateTourHighlightDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const create_tour_highlight_dto_1 = require("./create-tour-highlight.dto");
class UpdateTourHighlightDto extends (0, swagger_1.PartialType)((0, swagger_1.OmitType)(create_tour_highlight_dto_1.CreateTourHighlightDto, [])) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateTourHighlightDto = UpdateTourHighlightDto;
//# sourceMappingURL=update-tour-highlight.dto.js.map