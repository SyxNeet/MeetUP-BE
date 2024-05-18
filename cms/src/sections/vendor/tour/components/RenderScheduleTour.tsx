import { useState, useCallback } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";

// ----------------------------------------------------------------------

import { TabList, TabPanel, TabContext } from "@mui/lab";
import { Tab, Grid, Card, Chip, Stack, Button, Typography } from "@mui/material";

// ----------------------------------------------------------------------

import { useTranslate } from "src/locales";

// ----------------------------------------------------------------------

import Iconify from "src/components/iconify";

// ----------------------------------------------------------------------

import RHFEditorTinyMCE from "src/components/hook-form/rhf-editor-tinymce";
import {
    RHFUpload,
    RHFTextField,
    RHFAutocomplete,
    RHFMultiCheckbox,
    RHFAutocompleteCountry
} from "src/components/hook-form";

// ----------------------------------------------------------------------

// import Iconify from "src/components/iconify";

export const tourStyleOption = [
    'day_tour',
    'long_tour',
]

export const defaultPriceChildren = {
    number: 1,
    amount: 0
}

const defaultSchedule = {
    time: "",
    name: "",
    description: "",
    images: [],
    hotel: [],
    transport: [],
    activities: []
}

export const RenderScheduleTour = () => {
    const { t } = useTranslate();
    const {
        control,
        watch,
    } = useFormContext();

    const { fields,
        //  remove,
        append } = useFieldArray({
            control,
            name: `schedules`
        });
    const values = watch();
    return <Grid container>
        <Grid md={4} >
            <Typography variant="h6" sx={{ mb: 0.5 }}>
                {t('tour_schedule')}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {t('tour_schedule_info')}
            </Typography>
            <Button color="primary" variant="outlined" size="small"
                onClick={() => append(defaultSchedule)}
            >
                <Iconify icon="mingcute:add-line" />
                {t('tour_schedule_add')}
            </Button>
        </Grid>
        <Grid xs={12} md={8}>
            <Stack spacing={3} sx={{ py: 3 }}>
                <RHFAutocomplete
                    name="tour_style"
                    label={t('select_tour_style')}
                    // type="country"
                    options={tourStyleOption}
                    getOptionLabel={(option) => t(option)}
                />
                <RenderScheduleTourOption {...{ fields, values }} />
            </Stack>
        </Grid>
    </Grid>
}



export const RenderScheduleTourOption = ({ fields, values }: any) => {
    const { t } = useTranslate();
    const [currentTab, setCurrentTab] = useState("0");
    const {
        setValue,
    } = useFormContext();

    const handleChangeTab = useCallback((event: React.SyntheticEvent, newValue: string) => {
        setCurrentTab(newValue);
    }, []);

    // useEffect(() => {
    //     if (currentTab >= fields.length || currentTab < 0) {
    //         setCurrentTab(0)
    //     }
    // }, [fields])
    const handleDrop = useCallback(
        (acceptedFiles: File[], name: string) => {
            const files = values.images || [];

            const newFiles = acceptedFiles.map((file) =>
                Object.assign(file, {
                    preview: URL.createObjectURL(file),
                })
            );
            setValue(name, [...files, ...newFiles], { shouldValidate: true });
        },
        [setValue, values.images]
    );
    const handleRemoveFile = useCallback(
        (inputFile: File | string, name: string) => {
            const filtered = values.images && values.images?.filter((file: any) => file !== inputFile);
            setValue(name, filtered);
        },
        [setValue, values.images]
    );

    const handleRemoveAllFiles = useCallback((name: string) => {
        setValue(name, []);
    }, [setValue]);

    const TOUR_TRANSPORT_OPTIONS = [
        { value: 'motorbike', label: t('motorbike') },
        { value: 'bus', label: t('bus') },
        { value: 'ship', label: t('ship') },
        { value: 'car', label: t('car') },
        { value: 'plane', label: t('plane') },
    ]

    return (
        <TabContext value={currentTab} >
            <TabList onChange={handleChangeTab} >
                {values.schedules.map((tab: any, index: number) => (
                    <Tab key={index} value={index.toString()} label={tab?.time ? t(tab?.time) : 'unknown'} />
                ))}
            </TabList>
            {
                values.schedules.map((tab: any, idex: number) => (
                    <TabPanel key={`schedules-${idex}`} value={idex.toString()} sx={{ p: 0 }} >
                        <Card>
                            <Stack spacing={3} sx={{ p: 3 }}>
                                <Stack spacing={1.5}>
                                    <RHFTextField name={`schedules[${idex}].time`}
                                        label={t('tour_schedule_time')} variant="outlined"
                                        required />
                                    <RHFTextField name={`schedules[${idex}].name`}
                                        label={t('tour_schedule_name')} variant="outlined"
                                        required />
                                    <RHFEditorTinyMCE
                                        name={`schedules[${idex}].description`}
                                    />

                                    <RHFUpload
                                        multiple
                                        thumbnail
                                        name={`schedules[${idex}].images`}
                                        maxSize={3145728}
                                        onDrop={(e) => handleDrop(e, `schedules[${idex}].images`)}
                                        onRemove={(e) => handleRemoveFile(e, `schedules[${idex}].images`)}
                                        onRemoveAll={() => handleRemoveAllFiles(`schedules[${idex}].images`)}
                                        onUpload={() => console.info('ON UPLOAD')}
                                    />

                                    <RHFAutocompleteCountry
                                        name={`schedules[${idex}].hotel`}
                                        label={t('input_hotel')}
                                        disableCloseOnSelect
                                        multiple
                                        freeSolo
                                        type="country"
                                        options={[]}
                                    />
                                    <Typography variant="subtitle2">{`${t('transport')}`}</Typography>
                                    <RHFMultiCheckbox
                                        name={`schedules[${idex}].transport`}
                                        options={TOUR_TRANSPORT_OPTIONS}
                                        sx={{
                                            display: 'grid',
                                            gridTemplateColumns: 'repeat(2, 1fr)',
                                        }}
                                    />
                                    <RHFAutocomplete
                                        name={`schedules[${idex}].activities`}
                                        placeholder={`${t('activities')}`}
                                        multiple
                                        freeSolo
                                        options={[]}
                                        // options={_tags.map((option) => option)}
                                        // getOptionLabel={(option) => option}
                                        // renderOption={(props, option) => (
                                        //   <li {...props} key={option}>
                                        //     {option}
                                        //   </li>
                                        // )}
                                        renderTags={(selected, getTagProps) =>
                                            selected.map((option, index) => (
                                                <Chip
                                                    {...getTagProps({ index })}
                                                    key={option}
                                                    label={option}
                                                    size="small"
                                                    color="info"
                                                    variant="soft"
                                                />
                                            ))
                                        }
                                    />
                                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                        {t('activities_note')}
                                    </Typography>
                                </Stack>
                            </Stack>
                        </Card>
                    </TabPanel>
                ))
            }
        </TabContext >
    );
}