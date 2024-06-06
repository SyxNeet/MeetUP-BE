"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateTourCalendarDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const create_tour_calendar_dto_1 = require("./create-tour-calendar.dto");
class UpdateTourCalendarDto extends (0, swagger_1.PartialType)((0, swagger_1.OmitType)(create_tour_calendar_dto_1.CreateTourCalendarDto, [])) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateTourCalendarDto = UpdateTourCalendarDto;
//# sourceMappingURL=update-tour-calendar.dto.js.map