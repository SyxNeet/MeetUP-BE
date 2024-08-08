export const utilsFormatNumber = (number: number, _style?: string, prefix?: string, maximumFractionDigits? : number) => {
    let config: any = { maximumFractionDigits:  maximumFractionDigits || 0 };
    if (prefix) {
        config = {
            ...config,
            style: 'currency', currency: prefix
        };
    }
    if (_style == "USD") {
        const formated = new Intl.NumberFormat('en-US', config);
        return formated.format(number);
    } else if (_style == "VND") {
        const formated = new Intl.NumberFormat('it-IT', config);
        return formated.format(number);
    } else {
        const formated = new Intl.NumberFormat('it-IT', config);
        return formated.format(number);
    }
};
