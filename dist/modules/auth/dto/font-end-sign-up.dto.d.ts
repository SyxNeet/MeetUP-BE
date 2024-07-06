export declare enum TYPEFONTENDLOGIN {
    FireBase_Facebook = "firebase-facebook",
    FireBase_Google = "firebase-google",
    FireBase_Whatapp = "firebase-whatsapp",
    FireBase_Apple = "firebase-apple",
    Client_Google = "client-google"
}
export declare class FontEndSignUpDto {
    token: string;
    phone: string;
    nonce: string;
    type: TYPEFONTENDLOGIN;
}
export declare class FontEndSendOtpDto {
    phone: string;
    type: TYPEFONTENDLOGIN;
}
