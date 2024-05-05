"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateVendorDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const create_tour_type_dto_1 = require("./create-tour-type.dto");
class UpdateVendorDto extends (0, swagger_1.PartialType)((0, swagger_1.OmitType)(create_tour_type_dto_1.CreateVendorDto, [])) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateVendorDto = UpdateVendorDto;
//# sourceMappingURL=update-tour-type.dto.js.map