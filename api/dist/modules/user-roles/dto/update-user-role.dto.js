"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateUserRoleDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const create_user_role_dto_1 = require("./create-user-role.dto");
class UpdateUserRoleDto extends (0, swagger_1.PartialType)(create_user_role_dto_1.CreateUserRoleDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateUserRoleDto = UpdateUserRoleDto;
//# sourceMappingURL=update-user-role.dto.js.map