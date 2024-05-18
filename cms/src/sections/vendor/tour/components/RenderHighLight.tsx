import { useFieldArray, useFormContext } from "react-hook-form";

// ----------------------------------------------------------------------

import { Button } from "@mui/material";
import Stack from '@mui/material/Stack';
// ----------------------------------------------------------------------

import { RHFTextField } from "src/components/hook-form";

// ----------------------------------------------------------------------

import { useTranslate } from "src/locales";

// ----------------------------------------------------------------------

import Iconify from "src/components/iconify";

export const defaultExtraService = {
    name: "",
    amount: 1,
    unit: ""
}

export const RenderHighLight = () => {
    const { t } = useTranslate();
    const { control } = useFormContext();

    const { fields,
        //  remove,
        append } = useFieldArray({
            control,
            name: `highlight`
        });
    return <>
        {
            fields.map((item, k) => (
                <Stack key={k} direction="row" spacing={1} sx={{
                    alignItems: "center"
                }}>
                    <RHFTextField name={`highlight[${k}]`}
                        label={t('import_highlight')} variant="outlined"
                    />
                </Stack>
            ))
        }
        <Stack direction="row" spacing={1} sx={{
            alignItems: "center"
        }}>
            <Button color="primary" variant="outlined" size="small"
                onClick={() => append("")}
            >
                <Iconify icon="mingcute:add-line" />
                {t('add_highlight')}
            </Button>
        </Stack >
    </>
}
