"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResGiftByTourId = void 0;
const { htmlToText } = require('html-to-text');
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
        this.description = htmlToText(content_detail_lang?.description, {
            wordwrap: 130
        });
        this.content = content_detail_lang?.description;
        this.symbol = curency?.symbol ? curency?.symbol : "$";
    }
}
exports.ResGiftByTourId = ResGiftByTourId;
//# sourceMappingURL=res.gift.js.map