"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResNoticationTemplateItem = void 0;
const openapi = require("@nestjs/swagger");
class ResNoticationTemplateItem {
    constructor(data, lang, default_lang, extend) {
        this._id = data._id;
        this.id = data._id;
        let content_detail_lang = {};
        if (lang == default_lang) {
            content_detail_lang = data?.content.hasOwnProperty(`${lang}`) ? data?.content[`${lang}`] : {};
        }
        else {
            content_detail_lang = data?.content.hasOwnProperty(`${lang}`) ? data?.content[`${lang}`] : data?.content[`${default_lang}`];
        }
        this.name = content_detail_lang.name;
        this.created_at = data.created_at;
        this.updated_at = data.updated_at;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { _id: { required: true, type: () => Object }, id: { required: true, type: () => Object }, name: { required: true, type: () => String }, created_at: { required: true, type: () => Date }, updated_at: { required: true, type: () => Date } };
    }
}
exports.ResNoticationTemplateItem = ResNoticationTemplateItem;
//# sourceMappingURL=res.notication-template.dto.js.map