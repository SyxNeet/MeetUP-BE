"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResMapPlaceList = void 0;
const openapi = require("@nestjs/swagger");
class ResMapPlaceList {
    constructor(data) {
        this.id = data?.id;
        this.formattedAddress = data?.address;
        this.displayName = {
            text: data?.name,
            languageCode: "vn"
        };
        this.location = {
            longitude: data?.location?.lng,
            latitude: data?.location?.lat
        };
        this.types = data?.types;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Object }, types: { required: true, type: () => [String] }, formattedAddress: { required: true, type: () => String }, displayName: { required: true, type: () => ({ text: { required: true, type: () => String }, languageCode: { required: true, type: () => String } }) }, location: { required: true, type: () => ({ latitude: { required: true, type: () => Number }, longitude: { required: true, type: () => Number } }) } };
    }
}
exports.ResMapPlaceList = ResMapPlaceList;
//# sourceMappingURL=res.map.dto.js.map