"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.utilsFormatNumber = void 0;
const utilsFormatNumber = (number, _style, prefix, maximumFractionDigits) => {
    let config = { maximumFractionDigits: maximumFractionDigits || 0 };
    if (prefix) {
        config = {
            ...config,
            style: 'currency', currency: prefix
        };
    }
    if (_style == "USD") {
        const formated = new Intl.NumberFormat('en-US', config);
        return formated.format(number);
    }
    else if (_style == "VND") {
        const formated = new Intl.NumberFormat('it-IT', config);
        return formated.format(number);
    }
    else {
        const formated = new Intl.NumberFormat('it-IT', config);
        return formated.format(number);
    }
};
exports.utilsFormatNumber = utilsFormatNumber;
//# sourceMappingURL=number.js.map