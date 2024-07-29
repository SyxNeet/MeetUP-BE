"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserInfoDto = void 0;
const openapi = require("@nestjs/swagger");
class UserInfoDto {
    constructor(user, other) {
        this.name = user?.name;
        this.email = user?.email;
        this.interested_languages = user?.interested_languages;
        this.username = user?.username;
        this.avatar = user?.avatar;
        this.price = user?.price;
        this.role = user?.role;
        this.stripe_customer_id = user?.stripe_customer_id;
        this.address = user?.address;
        this.phone = user?.phone;
        this.first_login = user?.first_login;
        this.created_at = user?.created_at;
        this.updated_at = user?.updated_at;
        this.curency = user?.curency;
        this.lang = user?.lang;
        this.provider_code = user?.provider_code;
        this.whatsapp_contact = user?.whatsapp_contact;
        this.notication = user?.notication;
        this.localtion = user?.localtion;
        this.isFirstOrder = other?.isFirstDeal ? other?.isFirstDeal : false;
        this.birthday = user?.birthday;
        this.options = {
            email: false,
            whatsapp: false,
        };
        if (user?.google || user.apple) {
            this.options.email = true;
        }
        if (user?.whatsapp) {
            this.options.whatsapp = true;
        }
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String }, email: { required: true, type: () => String }, interested_languages: { required: true, enum: require("../../shared/types/common.type").LANGUAGES, isArray: true }, username: { required: true, type: () => String }, avatar: { required: true, type: () => require("../../files/entities/files.entity").Files }, price: { required: true, type: () => Number }, role: { required: true, type: () => require("../../user-roles/entities/user-role.entity").UserRole }, stripe_customer_id: { required: true, type: () => String }, address: { required: true, type: () => [require("../../shared/entities/address.entity").Address] }, created_at: { required: true, type: () => Date }, updated_at: { required: true, type: () => Date }, phone: { required: true, type: () => String }, first_login: { required: true, type: () => Boolean }, curency: { required: true, type: () => require("../../curency/entities/curency.entity").Curency }, lang: { required: true, type: () => require("../../langs/entities/lang.entity").Lang }, provider_code: { required: true, type: () => Object }, whatsapp_contact: { required: true, type: () => String }, notication: { required: true, type: () => Boolean }, localtion: { required: true, type: () => Boolean }, isFirstOrder: { required: true, type: () => Boolean }, birthday: { required: true, type: () => String }, options: { required: true, type: () => Object } };
    }
}
exports.UserInfoDto = UserInfoDto;
//# sourceMappingURL=user-info.dto.js.map