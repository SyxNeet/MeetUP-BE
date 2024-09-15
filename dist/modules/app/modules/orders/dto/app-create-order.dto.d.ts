export declare class AppCreateOrderDto {
    date: string;
    type_pay: string;
    type: string;
    product_id: string;
    line_item: any[];
    extension: any[];
    extensionPrivate: any[];
    pick_up: string;
    address: string;
    name: string;
    email: string;
    whatsapp: string;
    messager: string;
    status: string;
    discount: number;
}
export declare class AppCreateOrderWebDto {
    date: string;
    type_pay: string;
    type: string;
    product_id: string;
    line_item: any[];
    extension: any[];
    pick_up: string;
    address: string;
    name: string;
    email: string;
    whatsapp: string;
    messager: string;
    callback: string;
}
