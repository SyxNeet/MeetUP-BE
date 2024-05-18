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

type Props = {
    index: number,
}

export const defaultPriceChildren = {
    number: 1,
    amount: 0
}

export const RenderPriceChildren = ({ index }: Props) => {
    const { t } = useTranslate();
    const { control } = useFormContext();

    const { fields,
        //  remove,
        append } = useFieldArray({
            control,
            name: `prices[${index}].children`
        });
    return <>
        {
            fields.map((item, k) => (
                <Stack key={k} direction="row" spacing={1} sx={{
                    alignItems: "center"
                }}>
                    <RHFTextField name={`prices[${index}].children[${k}].number`}
                        label={t('many_people')} variant="outlined"
                        type="number"
                        required />
                    <RHFTextField name={`prices[${index}].children[${k}].price`}
                        label={t('price')} variant="outlined"
                        type="number"
                        required />
                </Stack>
            ))
        }
        <Stack direction="row" spacing={1} sx={{
            alignItems: "center"
        }}>
            <Button color="primary" variant="outlined" size="small"
                onClick={() => append(defaultPriceChildren)}
            >
                <Iconify icon="mingcute:add-line" />
                {t('add')}
            </Button>
        </Stack>
    </>
}
