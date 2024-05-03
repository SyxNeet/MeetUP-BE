"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateStudentCardDto = exports.UpdateTourTypeDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const create_travel_type_dto_1 = require("./create-travel-type.dto");
class UpdateTourTypeDto extends (0, swagger_1.PartialType)((0, swagger_1.OmitType)(create_travel_type_dto_1.CreateTourTypeDto, [])) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateTourTypeDto = UpdateTourTypeDto;
class UpdateStudentCardDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { student_card_front: { required: true, type: () => String }, student_card_back: { required: true, type: () => String } };
    }
}
exports.UpdateStudentCardDto = UpdateStudentCardDto;
//# sourceMappingURL=update-tour-type.dto.js.map