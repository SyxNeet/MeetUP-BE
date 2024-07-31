"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResGiftInListTour = void 0;
const openapi = require("@nestjs/swagger");
class ResGiftInListTour {
    constructor(tour, lang, default_lang) {
        let content_detail_lang = {};
        if (lang == default_lang) {
            content_detail_lang = tour?.content.hasOwnProperty(`${lang}`) ? tour?.content[`${lang}`] : {};
        }
        else {
            content_detail_lang = tour?.content.hasOwnProperty(`${lang}`) ? tour?.content[`${lang}`] : tour?.content[`${default_lang}`];
        }
        this.name = content_detail_lang?.name;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String } };
    }
}
exports.ResGiftInListTour = ResGiftInListTour;
//# sourceMappingURL=res.gift.dto.js.map