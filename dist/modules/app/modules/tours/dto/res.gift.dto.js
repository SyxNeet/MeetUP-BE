"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResGiftByTourId = void 0;
const openapi = require("@nestjs/swagger");
class ResGiftByTourId {
    constructor(tour, lang, default_lang, other) {
        const { curency } = other;
        const transfer = (curency?.transfer ? curency?.transfer : 1);
        this.id = tour._id;
        let content_detail_lang = {};
        if (lang == default_lang) {
            content_detail_lang = tour?.content.hasOwnProperty(`${lang}`) ? tour?.content[`${lang}`] : {};
        }
        else {
            content_detail_lang = tour?.content.hasOwnProperty(`${lang}`) ? tour?.content[`${lang}`] : tour?.content[`${default_lang}`];
        }
        this.images = tour.images.map((item) => {
            return {
                preview: item?.storage?.domain + item?.path,
                type: item?.type
            };
        });
        this.name = content_detail_lang?.name;
        this.description = content_detail_lang?.description;
        this.created_at = tour.created_at;
        this.updated_at = tour.updated_at;
        this.price = tour.price * transfer;
        this.symbol = curency?.symbol ? curency?.symbol : "$";
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Object }, name: { required: true, type: () => String }, description: { required: true, type: () => String }, created_at: { required: true, type: () => Date }, updated_at: { required: true, type: () => Date }, price: { required: true, type: () => Number }, symbol: { required: true, type: () => String }, images: { required: true, type: () => [Object] } };
    }
}
exports.ResGiftByTourId = ResGiftByTourId;
//# sourceMappingURL=res.gift.dto.js.map