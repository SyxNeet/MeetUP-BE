import { useFieldArray, useFormContext } from "react-hook-form";

// ----------------------------------------------------------------------

import { Button, Card, Grid, Tab, Typography } from "@mui/material";
import Stack from '@mui/material/Stack';
// ----------------------------------------------------------------------

import { RHFTextField } from "src/components/hook-form";

// ----------------------------------------------------------------------

import { TabContext, TabList, TabPanel } from "@mui/lab";
import { useCallback, useState } from "react";

// ----------------------------------------------------------------------

import { useTranslate } from "src/locales";

// ----------------------------------------------------------------------

import Iconify from "src/components/iconify";

// ----------------------------------------------------------------------

// import Iconify from "src/components/iconify";

export const RenderInfoOther = () => {
    const { t } = useTranslate();

    const tabQuestion = [
        { value: "what_should_i_bring", lable: t("what_should_i_bring") },
        { value: "do_not_bring", lable: t("do_not_bring") },
        { value: "not_matching", lable: t("not_matching") },
        { value: "knowledge_needs_to_be_equipped", lable: t("knowledge_needs_to_be_equipped") }
    ]

    const [currentTab, setCurrentTab] = useState(tabQuestion[0].value);

    const handleChangeTab = useCallback((event: React.SyntheticEvent, newValue: string) => {
        setCurrentTab(newValue);
    }, []);

    return <Grid container>
        <Grid md={4} >
            <Typography variant="h6" sx={{ mb: 0.5 }}>
                {t('tour_info_other')}
            </Typography>
        </Grid>
        <Grid xs={12} md={8}>
            <Stack spacing={3} sx={{ py: 3 }}>
                <TabContext
                    value={currentTab}
                >
                    <TabList onChange={handleChangeTab} sx={{ px: 0 }} >
                        {tabQuestion.map((tab: any, index: number) => (
                            <Tab key={index} value={tab.value} label={tab.lable} />
                        ))}
                    </TabList>
                    {
                        tabQuestion.map((tab: any, idex: number) => (
                            <TabPanel key={idex} value={tab.value} sx={{ p: 0 }} >
                                <Card>
                                    <Stack spacing={3} sx={{ p: 3 }}>
                                        <RenderInfoOtherChildren nameKey={`infoOther[${tab.value}]`} />
                                    </Stack>
                                </Card>
                            </TabPanel>
                        ))
                    }
                </TabContext >
            </Stack>
        </Grid>
    </Grid >
}
type ChildrenProps = {
    nameKey: string
}
export const RenderInfoOtherChildren = ({ nameKey }: ChildrenProps) => {
    const { t } = useTranslate();
    const {
        control,
    } = useFormContext();
    const { fields,
        //  remove,
        append } = useFieldArray({
            control,
            name: nameKey
        });
    console.log('fields' + nameKey, fields);
    return (
        <Stack spacing={1.5}>
            {
                fields.map((tab: any, idex: number) => (
                    <RHFTextField key={idex} name={`${nameKey}[${idex}]`}
                        label={t('question')} variant="outlined"
                        required />
                ))
            }
            <Stack direction="row" spacing={1} sx={{
                alignItems: "center"
            }}>
                <Button color="primary" variant="outlined" size="small"
                    onClick={() => append("")}
                >
                    <Iconify icon="mingcute:add-line" />
                    {t('add')}
                </Button>
            </Stack>
        </Stack>
    )
}