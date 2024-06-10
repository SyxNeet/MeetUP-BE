"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateTourServiceDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const create_tour_service_dto_1 = require("./create-tour-service.dto");
class UpdateTourServiceDto extends (0, swagger_1.PartialType)((0, swagger_1.OmitType)(create_tour_service_dto_1.CreateTourServiceDto, [])) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateTourServiceDto = UpdateTourServiceDto;
//# sourceMappingURL=update-tour-service.dto.js.map