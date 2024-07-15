"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImageDtoType = void 0;
const openapi = require("@nestjs/swagger");
class ImageDtoType {
    constructor(image) {
        this._id = image._id;
        this.id = image._id;
        this.preview = image?.storage?.domain + image?.path;
        this.type = image?.type;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { _id: { required: true, type: () => Object }, id: { required: true, type: () => Object }, preview: { required: true, type: () => String }, type: { required: true, type: () => String } };
    }
}
exports.ImageDtoType = ImageDtoType;
//# sourceMappingURL=image.dto.js.map