"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResAppLocation = void 0;
const openapi = require("@nestjs/swagger");
const image_dto_1 = require("../../../../shared/dto/image.dto");
class ResAppLocation {
    constructor(item, lang, default_lang, other) {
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
        this.travelTypeList = item?.travelTypeList;
        this.gift = other?.gift || 0;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Object }, name: { required: true, type: () => String }, images: { required: true, type: () => Object }, travelTypeList: { required: true, type: () => Object }, gift: { required: true, type: () => Number } };
    }
}
exports.ResAppLocation = ResAppLocation;
//# sourceMappingURL=res.location.dto.js.map