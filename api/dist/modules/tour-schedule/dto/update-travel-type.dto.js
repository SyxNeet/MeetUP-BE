"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateTravelTypeDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const create_travel_type_dto_1 = require("./create-travel-type.dto");
class UpdateTravelTypeDto extends (0, swagger_1.PartialType)((0, swagger_1.OmitType)(create_travel_type_dto_1.CreateTravelTypeDto, [])) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateTravelTypeDto = UpdateTravelTypeDto;
//# sourceMappingURL=update-travel-type.dto.js.map