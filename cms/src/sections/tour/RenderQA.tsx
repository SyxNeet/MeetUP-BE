import { Controller, useFieldArray, useFormContext } from "react-hook-form";

// ----------------------------------------------------------------------

import { Button, Card, Chip, Grid, Tab, Tabs, Typography } from "@mui/material";
import Stack from '@mui/material/Stack';
// ----------------------------------------------------------------------

import { RHFAutocomplete, RHFEditor, RHFMultiCheckbox, RHFTextField, RHFUpload } from "src/components/hook-form";

// ----------------------------------------------------------------------

import { useTranslate } from "src/locales";
import Iconify from "src/components/iconify";
import { useCallback, useEffect, useState } from "react";
import { TabContext, TabPanel, TabList } from "@mui/lab";
import RHFEditorTinyMCE from "src/components/hook-form/rhf-editor-tinymce";

// ----------------------------------------------------------------------

// import Iconify from "src/components/iconify";


export const defaultQuestion =
{
    question: "",
    answer: ""
}

export const RenderQAndA = () => {
    const { t } = useTranslate();
    const [currentTab, setCurrentTab] = useState("0");
    const {
        control,
        watch,
        setValue,
        formState: { isSubmitSuccessful },
    } = useFormContext();
    const { fields,
        //  remove,
        append } = useFieldArray({
            control,
            name: `QandA`
        });
    const values = watch();

    const handleChangeTab = useCallback((event: React.SyntheticEvent, newValue: string) => {
        setCurrentTab(newValue);
    }, []);

    return <Grid container>
        <Grid md={4} >
            <Typography variant="h6" sx={{ mb: 0.5 }}>
                {t('frequently_asked_questions')}
            </Typography>
            <Button color="primary" variant="outlined" size="small"
                onClick={() => append(defaultQuestion)}
            >
                <Iconify icon="mingcute:add-line" />
                {t('add_question')}
            </Button>
        </Grid>
        <Grid xs={12} md={8}>
            <Stack spacing={3} sx={{ py: 3 }}>
                <TabContext
                    value={currentTab}
                >
                    <TabList onChange={handleChangeTab} >
                        {values.QandA.map((tab: any, index: number) => (
                            <Tab key={index} value={index.toString()} label={`${t("sentence")} ${index + 1} `} />
                        ))}
                    </TabList>
                    {
                        values.QandA.map((tab: any, idex: number) => (
                            <TabPanel key={idex} value={idex.toString()} sx={{ p: 0 }} >
                                <Card>
                                    <Stack spacing={3} sx={{ p: 3 }}>
                                        <Stack spacing={1.5}>
                                            <RHFTextField name={`QandA[${idex}].question`}
                                                label={t('question')} variant="outlined"
                                                required />
                                            <RHFTextField name={`QandA[${idex}].answer`}
                                                label={t('answer')} variant="outlined"
                                                required />
                                        </Stack>
                                    </Stack>
                                </Card>
                            </TabPanel>
                        ))
                    }
                </TabContext >
            </Stack>
        </Grid>
    </Grid>
}