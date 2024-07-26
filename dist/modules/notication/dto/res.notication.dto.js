"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResNoticationItem = void 0;
const openapi = require("@nestjs/swagger");
class ResNoticationItem {
    constructor(data, lang, default_lang, extend) {
        this._id = data._id;
        this.id = data._id;
        this.title = data.title;
        this.content = data.content;
        this.is_read = data.is_read;
        this.is_status = data.is_status;
        this.userId = data.userId;
        this.created_at = data.created_at;
        this.updated_at = data.updated_at;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { _id: { required: true, type: () => Object }, id: { required: true, type: () => Object }, title: { required: true, type: () => String }, content: { required: true, type: () => String }, images: { required: true, type: () => require("../../files/entities/files.entity").Files }, is_read: { required: true, type: () => Boolean }, is_status: { required: true, type: () => Boolean }, created_at: { required: true, type: () => Date }, updated_at: { required: true, type: () => Date }, userId: { required: true, type: () => require("../../shared/entities/user.entity").User } };
    }
}
exports.ResNoticationItem = ResNoticationItem;
//# sourceMappingURL=res.notication.dto.js.map