"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResSettingItem = void 0;
const openapi = require("@nestjs/swagger");
class ResSettingItem {
    constructor(data, lang, default_lang, extend) {
        this._id = data._id;
        this.id = data._id;
        this.data = data.data;
        this.created_at = data.created_at;
        this.updated_at = data.updated_at;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { _id: { required: true, type: () => Object }, id: { required: true, type: () => Object }, data: { required: true, type: () => [Object] }, created_at: { required: true, type: () => Date }, updated_at: { required: true, type: () => Date } };
    }
}
exports.ResSettingItem = ResSettingItem;
//# sourceMappingURL=res.setting.dto.js.map