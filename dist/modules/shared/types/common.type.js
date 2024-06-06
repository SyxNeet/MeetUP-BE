"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Action = exports.LANGUAGES = exports.SORT_TYPE = void 0;
var SORT_TYPE;
(function (SORT_TYPE) {
    SORT_TYPE["DESC"] = "desc";
    SORT_TYPE["ASC"] = "acs";
})(SORT_TYPE || (exports.SORT_TYPE = SORT_TYPE = {}));
var LANGUAGES;
(function (LANGUAGES) {
    LANGUAGES["ENGLISH"] = "English";
    LANGUAGES["FRENCH"] = "French";
    LANGUAGES["JAPANESE"] = "Japanese";
    LANGUAGES["KOREAN"] = "Korean";
    LANGUAGES["SPANISH"] = "Spanish";
    LANGUAGES["VN"] = "Vietnamese";
})(LANGUAGES || (exports.LANGUAGES = LANGUAGES = {}));
var Action;
(function (Action) {
    Action["Manage"] = "manage";
    Action["Create"] = "create";
    Action["Read"] = "read";
    Action["Update"] = "update";
    Action["Delete"] = "delete";
    Action["PerDelete"] = "permanentlyDelete";
})(Action || (exports.Action = Action = {}));
//# sourceMappingURL=common.type.js.map