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

export const RenderExtraService = () => {
    const { t } = useTranslate();
    const { control } = useFormContext();

    const { fields,
        //  remove,
        append } = useFieldArray({
            control,
            name: `extra_service`
        });
    return <>
        {
            fields.map((item, k) => (
                <Stack key={k} direction="row" spacing={1} sx={{
                    alignItems: "center"
                }}>
                    <RHFTextField name={`extra_service[${k}].name`}
                        label={t('extra_service_name')} variant="outlined"
                        required />
                    <RHFTextField name={`extra_service[${k}].amount`}
                        label={t('price')} variant="outlined"
                        type="number"

                        required />
                    <RHFTextField name={`extra_service[${k}].unit`}
                        label={t('unit')} variant="outlined"
                        required />
                </Stack>
            ))
        }
        <Stack direction="row" spacing={1} sx={{
            alignItems: "center"
        }}>
            <Button color="primary" variant="outlined" size="small"
                onClick={() => append(defaultExtraService)}
            >
                <Iconify icon="mingcute:add-line" />
                {t('add')}
            </Button>
        </Stack >
    </>
}
