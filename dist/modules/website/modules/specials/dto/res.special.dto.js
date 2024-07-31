"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResAppSpecial = void 0;
const openapi = require("@nestjs/swagger");
const image_dto_1 = require("../../../../shared/dto/image.dto");
class ResAppSpecial {
    constructor(item, lang, default_lang) {
        this.id = item._id;
        let content_detail_lang = {};
        if (lang == default_lang) {
            content_detail_lang = item?.content.hasOwnProperty(`${lang}`) ? item?.content[`${lang}`] : {};
        }
        else {
            content_detail_lang = item?.content.hasOwnProperty(`${lang}`) ? item?.content[`${lang}`] : item?.content[`${default_lang}`];
        }
        this.name = content_detail_lang.name;
        this.images = item?.images ? new image_dto_1.ImageDtoType(item?.images) : null;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Object }, name: { required: true, type: () => String }, images: { required: true, type: () => Object } };
    }
}
exports.ResAppSpecial = ResAppSpecial;
//# sourceMappingURL=res.special.dto.js.map