export declare enum TYPEFONTENDLOGIN {
    FireBase_Facebook = "firebase-facebook",
    FireBase_Google = "firebase-google",
    FireBase_Whatapp = "firebase-whatsapp",
    Client_Google = "client-google"
}
export declare class FontEndSignUpDto {
    token: string;
    phone: string;
    type: TYPEFONTENDLOGIN;
}
export declare class FontEndSendOtpDto {
    phone: string;
    type: TYPEFONTENDLOGIN;
}
