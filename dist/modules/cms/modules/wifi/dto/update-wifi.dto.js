"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateWifiDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const create_wifi_dto_1 = require("./create-wifi.dto");
class UpdateWifiDto extends (0, swagger_1.PartialType)(create_wifi_dto_1.CreateWifiDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateWifiDto = UpdateWifiDto;
//# sourceMappingURL=update-wifi.dto.js.map