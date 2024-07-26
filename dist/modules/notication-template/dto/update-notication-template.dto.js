"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateNoticationTemplateDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const create_notication_template_dto_1 = require("./create-notication-template.dto");
class UpdateNoticationTemplateDto extends (0, swagger_1.PartialType)(create_notication_template_dto_1.CreateNoticationTemplateDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateNoticationTemplateDto = UpdateNoticationTemplateDto;
//# sourceMappingURL=update-notication-template.dto.js.map