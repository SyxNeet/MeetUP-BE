export declare function token(url: string, data: any, token: string): Promise<{
    data: any;
    code: number;
} | {
    data: any;
    status: any;
    headers: any;
    code: number;
} | {
    data: any;
    code: number;
    status?: undefined;
    headers?: undefined;
}>;
export declare function token2fa(url: string, data: any, token: string): Promise<{
    data: any;
    code: number;
} | {
    data: any;
    status: any;
    headers: any;
    code: number;
} | {
    data: any;
    code: number;
    status?: undefined;
    headers?: undefined;
}>;
export declare function postAxios(url: string, data: any, token: string): Promise<{
    data: any;
    code: number;
} | {
    data: any;
    status: any;
    headers: any;
    code: number;
} | {
    data: any;
    code: number;
    status?: undefined;
    headers?: undefined;
}>;
export declare function postAxiosAPI(url: string, data: any, token: string): Promise<{
    data: any;
    code: number;
} | {
    data: any;
    status: any;
    headers: any;
    code: number;
} | {
    data: any;
    code: number;
    status?: undefined;
    headers?: undefined;
}>;
export declare function putAxiosAPI(url: string, data: any, token: string): Promise<{
    data: any;
    code: number;
} | {
    data: any;
    status: any;
    headers: any;
    code: number;
} | {
    data: any;
    code: number;
    status?: undefined;
    headers?: undefined;
}>;
export declare function axiosAPIApp(url: string, method: any, data: any, apiKey?: string, token?: string): Promise<{
    data: any;
    code: number;
} | {
    data: any;
    status: any;
    headers: any;
    code: number;
} | {
    data: any;
    code: number;
    status?: undefined;
    headers?: undefined;
}>;
export declare function postAxioNotTokeAPI(url: string, data: any): Promise<{
    data: any;
    code: number;
} | {
    data: any;
    status: any;
    headers: any;
    code: number;
} | {
    data: any;
    code: number;
    status?: undefined;
    headers?: undefined;
}>;
export declare function getAxiosAPI(url: string, data: any, token: string): Promise<{
    data: any;
    code: number;
} | {
    data: any;
    status: any;
    headers: any;
    code: number;
} | {
    data: any;
    code: number;
    status?: undefined;
    headers?: undefined;
}>;
export declare function unique(arr: any): unknown[];
