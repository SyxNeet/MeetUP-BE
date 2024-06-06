"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateTourScheduleDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const create_tour_schedule_dto_1 = require("./create-tour-schedule.dto");
class UpdateTourScheduleDto extends (0, swagger_1.PartialType)((0, swagger_1.OmitType)(create_tour_schedule_dto_1.CreateTourScheduleDto, [])) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateTourScheduleDto = UpdateTourScheduleDto;
//# sourceMappingURL=update-tour-schedule.dto.js.map