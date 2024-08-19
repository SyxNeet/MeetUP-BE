import {
    IsArray,
    IsEnum,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsString,
    Min,
    ValidateIf
} from 'class-validator';

export enum APP_TOUR_FILTER_SETTING {
    MAINTENANCE_MODE = "default",
    AUTOCOMPLATE_MODE = "search"
}

export class SearchAutoCompalteDto {
    protected readonly generateGroups? = () => {
        const groups = [];
        if (Object.values(APP_TOUR_FILTER_SETTING).includes(this.type)) {
            groups.push(this.type);
        }
        return groups;
    };

    @IsNotEmpty()
    @IsEnum(APP_TOUR_FILTER_SETTING, { always: true })
    type: APP_TOUR_FILTER_SETTING;

    @ValidateIf(o => o.type === APP_TOUR_FILTER_SETTING.AUTOCOMPLATE_MODE)
    // @IsBoolean({ groups: [APP_SETTING.MAINTENANCE_MODE] })
    @IsNotEmpty()
    @IsString()
    keyword: string;

    // @ValidateIf(o => o.type === APP_TOUR_FILTER_SETTING.AUTOCOMPLATE_MODE)
    // // @IsBoolean({ groups: [APP_SETTING.MAINTENANCE_MODE] })
    // @IsNotEmpty()
    // @IsString()
    // lat: string;

    // @ValidateIf(o => o.type === APP_TOUR_FILTER_SETTING.AUTOCOMPLATE_MODE)
    // @IsNotEmpty()
    // @IsString()
    // long: string;
}

export class QuerySettingFilter {
    @IsOptional()
    type: string;
}