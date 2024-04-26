"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.unique = exports.getAxiosAPI = exports.postAxioNotTokeAPI = exports.axiosAPIApp = exports.putAxiosAPI = exports.postAxiosAPI = exports.postAxios = exports.token2fa = exports.token = void 0;
const axios_1 = __importDefault(require("axios"));
function token(url, data, token) {
    return (0, axios_1.default)({
        method: 'POST',
        url: url,
        data: data,
        headers: {
            Authorization: 'Bearer ' + token,
        },
    })
        .then((response) => {
        return {
            data: response.data,
            code: 200,
        };
    })
        .catch((error) => {
        if (error.response) {
            return {
                data: error.response.data,
                status: error.response.status,
                headers: error.response.headers,
                code: 400,
            };
        }
        else if (error.request) {
            console.log(error.request);
            return {
                data: error.request,
                code: 400,
            };
        }
        else {
            return {
                data: error.message,
                code: 400,
            };
        }
    });
}
exports.token = token;
function token2fa(url, data, token) {
    return (0, axios_1.default)({
        method: 'POST',
        url: url,
        data: data,
        headers: {
            Authorization: 'Bearer ' + token,
        },
    })
        .then((response) => {
        return {
            data: response.data,
            code: 200,
        };
    })
        .catch((error) => {
        if (error.response) {
            return {
                data: error.response.data,
                status: error.response.status,
                headers: error.response.headers,
                code: 400,
            };
        }
        else if (error.request) {
            console.log(error.request);
            return {
                data: error.request,
                code: 400,
            };
        }
        else {
            return {
                data: error.message,
                code: 400,
            };
        }
    });
}
exports.token2fa = token2fa;
function postAxios(url, data, token) {
    return (0, axios_1.default)({
        method: 'POST',
        url: url,
        data: data,
        headers: {
            Authorization: 'Bearer ' + token,
        },
    })
        .then((response) => {
        return {
            data: response.data,
            code: 200,
        };
    })
        .catch((error) => {
        if (error.response) {
            return {
                data: error.response.data,
                status: error.response.status,
                headers: error.response.headers,
                code: 400,
            };
        }
        else if (error.request) {
            console.log(error.request);
            return {
                data: error.request,
                code: 400,
            };
        }
        else {
            return {
                data: error.message,
                code: 400,
            };
        }
    });
}
exports.postAxios = postAxios;
function postAxiosAPI(url, data, token) {
    return (0, axios_1.default)({
        method: 'POST',
        url: url,
        data: data,
        headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + token,
            'X-AppKey': 'FB632907-A1F3-4C6F-B52E-0553D1F6CC33',
        },
    })
        .then((response) => {
        return {
            data: response.data,
            code: 200,
        };
    })
        .catch((error) => {
        if (error.response) {
            return {
                data: error.response.data,
                status: error.response.status,
                headers: error.response.headers,
                code: 400,
            };
        }
        else if (error.request) {
            console.log(error.request);
            return {
                data: error.request,
                code: 400,
            };
        }
        else {
            return {
                data: error.message,
                code: 400,
            };
        }
    });
}
exports.postAxiosAPI = postAxiosAPI;
function putAxiosAPI(url, data, token) {
    return (0, axios_1.default)({
        method: 'PUT',
        url: url,
        data: data,
        headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + token,
            'X-AppKey': 'FB632907-A1F3-4C6F-B52E-0553D1F6CC33',
        },
    })
        .then((response) => {
        return {
            data: response.data,
            code: 200,
        };
    })
        .catch((error) => {
        if (error.response) {
            return {
                data: error.response.data,
                status: error.response.status,
                headers: error.response.headers,
                code: 400,
            };
        }
        else if (error.request) {
            console.log(error.request);
            return {
                data: error.request,
                code: 400,
            };
        }
        else {
            return {
                data: error.message,
                code: 400,
            };
        }
    });
}
exports.putAxiosAPI = putAxiosAPI;
function axiosAPIApp(url, method, data, apiKey, token) {
    return (0, axios_1.default)({
        method: method,
        url: url,
        data: data,
        headers: {
            'Content-Type': 'application/json',
            Authorization: token
                ? 'Bearer ' + token
                : 'Bearer ' + 'eyJhbGciOiJIUzI1NiIsImtpZCI6ImV4YmFzZS5uZXQiLCJ0eXAiOiJKV1QifQ.eyJ1aWQiOiIxNjc3NTg2ODM1MjMwIiwibmlja19uYW1lIjoidGlldXRoYWlnaWFtODYiLCJzeXN0ZW0iOiJleGJhc2Utd2ViIiwiYXBpX2tleV9yZXF1ZXN0X2lkIjoiYWZjMDlkYTMtN2Y3Yi00Y2JjLTk0NjQtYzdjMWQwN2JlMmQ0IiwiYXBpX2tleV9jbGllbnRfaWQiOiJiby1hcGkiLCJzaXRlX25hbWUiOiJleGJhc2UubmV0IiwiZXhwIjoxNzA5MjIyOTE2LCJpc3MiOiJleGJhc2UubmV0IiwiYXVkIjoiZXhiYXNlLXdlYiJ9.tgFY--t82n5sjBlBKaLsFF9gvo-9gDSovSKgCNb2ADk',
            'X-AppKey': apiKey ? apiKey : 'FB632907-A1F3-4C6F-B52E-0553D1F6CC33',
        },
    })
        .then((response) => {
        return {
            data: response.data,
            code: 200,
        };
    })
        .catch((error) => {
        if (error.response) {
            return {
                data: error.response.data,
                status: error.response.status,
                headers: error.response.headers,
                code: 400,
            };
        }
        else if (error.request) {
            console.log(error.request);
            return {
                data: error.request,
                code: 400,
            };
        }
        else {
            return {
                data: error.message,
                code: 400,
            };
        }
    });
}
exports.axiosAPIApp = axiosAPIApp;
function postAxioNotTokeAPI(url, data) {
    return (0, axios_1.default)({
        method: 'POST',
        url: url,
        data: data,
        headers: {
            'Content-Type': 'application/json',
        },
    })
        .then((response) => {
        return {
            data: response.data,
            code: 200,
        };
    })
        .catch((error) => {
        if (error.response) {
            return {
                data: error.response.data,
                status: error.response.status,
                headers: error.response.headers,
                code: 400,
            };
        }
        else if (error.request) {
            console.log(error.request);
            return {
                data: error.request,
                code: 400,
            };
        }
        else {
            return {
                data: error.message,
                code: 400,
            };
        }
    });
}
exports.postAxioNotTokeAPI = postAxioNotTokeAPI;
function getAxiosAPI(url, data, token) {
    return (0, axios_1.default)({
        method: 'GET',
        url: url,
        data: data,
        headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + token,
        },
    })
        .then((response) => {
        return {
            data: response.data,
            code: 200,
        };
    })
        .catch((error) => {
        if (error.response) {
            return {
                data: error.response.data,
                status: error.response.status,
                headers: error.response.headers,
                code: 400,
            };
        }
        else if (error.request) {
            console.log(error.request);
            return {
                data: error.request,
                code: 400,
            };
        }
        else {
            return {
                data: error.message,
                code: 400,
            };
        }
    });
}
exports.getAxiosAPI = getAxiosAPI;
function unique(arr) {
    return Array.from(new Set(arr));
}
exports.unique = unique;
//# sourceMappingURL=cronbase.js.map