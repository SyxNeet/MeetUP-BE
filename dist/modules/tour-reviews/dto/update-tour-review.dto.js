"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateTourReviewDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const create_tour_review_dto_1 = require("./create-tour-review.dto");
class UpdateTourReviewDto extends (0, swagger_1.PartialType)((0, swagger_1.OmitType)(create_tour_review_dto_1.CreateTourReviewDto, [])) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateTourReviewDto = UpdateTourReviewDto;
//# sourceMappingURL=update-tour-review.dto.js.map