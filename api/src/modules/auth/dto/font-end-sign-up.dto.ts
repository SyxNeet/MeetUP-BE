import {
	IsEmail,
	IsEnum,
	IsNotEmpty,
	IsString,
	IsStrongPassword,
	MaxLength,
} from 'class-validator';

export enum TYPEFONTENDLOGIN {
	FireBase_Facebook = 'firebase-facebook',
	FireBase_Google = 'firebase-google',
	Client_Google = 'client-google',
}

export class FontEndSignUpDto {
	@IsNotEmpty()
	@IsString()
	token: string;

	@IsNotEmpty()
	@IsEnum(TYPEFONTENDLOGIN)
	type: TYPEFONTENDLOGIN;
}
