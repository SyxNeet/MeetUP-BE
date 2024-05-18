import { useState, useCallback } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";

// ----------------------------------------------------------------------

import { TabList, TabPanel, TabContext } from "@mui/lab";
import { Tab, Card, Grid, Stack, Button, Typography } from "@mui/material";
// ----------------------------------------------------------------------

import { RHFTextField } from "src/components/hook-form";

// ----------------------------------------------------------------------

import { useTranslate } from "src/locales";

// ----------------------------------------------------------------------

import Iconify from "src/components/iconify";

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
        // setValue,
        // formState: { isSubmitSuccessful },
    } = useFormContext();
    const {
        // fields,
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