import {
	IsEmail,
	IsEnum,
	IsNotEmpty,
	IsOptional,
	IsString,
	IsStrongPassword,
	Matches,
	MaxLength,
} from 'class-validator';

export enum TYPEFONTENDLOGIN {
	FireBase_Facebook = 'firebase-facebook',
	FireBase_Google = 'firebase-google',
	FireBase_Whatapp = 'firebase-whatsapp',
	FireBase_Apple = 'firebase-apple',
	Client_Google = 'client-google',
}

export class FontEndSignUpDto {
	@IsNotEmpty()
	@IsString()
	token: string;

	@IsOptional()
	@IsString()
    @Matches(/^\+[1-9]\d{1,14}$/)
	phone: string;

	@IsOptional()
	@IsString()
	nonce: string;

	@IsNotEmpty()
	@IsEnum(TYPEFONTENDLOGIN)
	type: TYPEFONTENDLOGIN;
}


export class FontEndSendOtpDto {
	@IsNotEmpty()
	@IsString()
    @Matches(/^\+[1-9]\d{1,14}$/)
	phone: string;

	@IsNotEmpty()
	@IsEnum(TYPEFONTENDLOGIN)
	type: TYPEFONTENDLOGIN;
}