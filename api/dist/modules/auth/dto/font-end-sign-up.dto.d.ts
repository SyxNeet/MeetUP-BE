export declare enum TYPEFONTENDLOGIN {
    FireBase_Facebook = "firebase-facebook",
    FireBase_Google = "firebase-google",
    Client_Google = "client-google"
}
export declare class FontEndSignUpDto {
    token: string;
    type: TYPEFONTENDLOGIN;
}
