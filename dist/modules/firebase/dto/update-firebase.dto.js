"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateFirebaseTokenDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const create_firebase_dto_1 = require("./create-firebase.dto");
class UpdateFirebaseTokenDto extends (0, swagger_1.PartialType)((0, swagger_1.OmitType)(create_firebase_dto_1.CreateFirebaseTokenDto, [])) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateFirebaseTokenDto = UpdateFirebaseTokenDto;
//# sourceMappingURL=update-firebase.dto.js.map