import * as React from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { Box, Grid } from '@mui/material';
import { debounce } from '@mui/material/utils';
import TextField from '@mui/material/TextField';
import Autocomplete, { AutocompleteProps } from '@mui/material/Autocomplete';

import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

// import parse from 'autosuggest-highlight/parse';

// ----------------------------------------------------------------------

import { vendorListApi } from 'src/api';

// ----------------------------------------------------------------------

interface Props<
    T,
    Multiple extends boolean | undefined,
    DisableClearable extends boolean | undefined,
    FreeSolo extends boolean | undefined,
> extends AutocompleteProps<T, Multiple, DisableClearable, FreeSolo> {
    name: string;
    label?: string;
    placeholder?: string;
    type?: 'country' | string;
    helperText?: React.ReactNode;
}

export default function RHFAutocompleteVendor<
    T,
    Multiple extends boolean | undefined,
    DisableClearable extends boolean | undefined,
    FreeSolo extends boolean | undefined,
>({
    name,
    label,
    type,
    helperText,
    placeholder,
    options,
    ...other
}: Omit<Props<T, Multiple, DisableClearable, FreeSolo>, 'renderInput'>) {
    const { control
        , setValue
    } = useFormContext();

    const { multiple, value } = other;

    const [inputValue, setInputValue] = React.useState('');
    const [optionsGoogleMap, setOptions] = React.useState<any>([]);

    const fetchGoogleMap = React.useMemo(
        () =>
            debounce(
                async (
                    request: { query: string },
                    callback: (results?: any) => void,
                ) => {
                    const { data } = await vendorListApi(
                        request.query,
                        '5', '0'
                    );
                    callback((data as any)?.items || [])
                },
                400,
            ),
        [],
    );

    React.useEffect(() => {
        let active = true;

        if (inputValue === '') {
            setOptions([]);
            return undefined;
        }

        fetchGoogleMap({
            query: inputValue,
        }, (results?: any) => {
            if (active) {
                let newOptions: any = [];

                if (results) {
                    newOptions = [...newOptions, ...results.map((item: any) => (
                        {
                            _id: item._id,
                            name: item.name,
                            phone: item.phone,
                            email: item.email,
                        }
                    ))];
                }

                setOptions(newOptions);
            }
        });

        return () => {
            active = false;
        };
    }, [value, inputValue, fetchGoogleMap]);

    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState: { error } }) => (

                <Autocomplete
                    {...field}
                    id={`vendor-autocomplete-${name}`}
                    getOptionLabel={(option: any) =>
                        typeof option === 'string' ? option : option.name
                    }
                    filterOptions={(x) => x}
                    autoComplete
                    includeInputInList
                    filterSelectedOptions
                    noOptionsText="No vendor"
                    options={optionsGoogleMap}
                    onChange={(event: any, newValue: any) => {
                        setValue(name, newValue, { shouldValidate: true })
                    }}
                    isOptionEqualToValue={(option: any, _value: any) => option._id === _value._id}
                    onInputChange={(event, newInputValue) => {
                        setInputValue(newInputValue);
                        // searchMap(newInputValue);
                    }}
                    renderInput={(params) => {
                        const baseField = {
                            ...params,
                            label,
                            placeholder,
                            error: !!error,
                            helperText: error ? error?.message : helperText,
                            inputProps: {
                                ...params.inputProps,
                                autoComplete: 'new-password',
                            },
                        };

                        if (multiple) {
                            return <TextField {...baseField} />;
                        }
                        return (
                            <TextField
                                {...baseField}
                                InputProps={{
                                    ...params.InputProps,
                                    // startAdornment: (
                                    //   <InputAdornment
                                    //     position="start"
                                    //     sx={{
                                    //       ...(!country.code && {
                                    //         display: 'none',
                                    //       }),
                                    //     }}
                                    //   >
                                    //     <Iconify
                                    //       icon={`circle-flags:${country.code?.toLowerCase()}`}
                                    //       sx={{ mr: -0.5, ml: 0.5 }}
                                    //     />
                                    //   </InputAdornment>
                                    // ),
                                }}
                            />
                        );
                        // return <TextField {...params} label="Add a location" fullWidth />
                    }}
                    renderOption={(props, option: any) => <li
                        key={option?._id}
                        {...props}
                    >
                        <Grid container alignItems="center">
                            <Grid item sx={{ display: 'flex', width: 44 }}>
                                <Iconify
                                    icon="mdi:location"
                                    sx={{ mr: 1 }}
                                />

                            </Grid>
                            <Grid item sx={{ width: 'calc(100% - 44px)', wordWrap: 'break-word' }}>
                                <Box
                                    component="span"
                                    sx={{ fontWeight: 'regular' }}
                                >
                                    {option.name}
                                </Box>

                                {/* <Typography variant="body2" color="text.secondary">
                                    {option.formatted_address}
                                </Typography> */}
                            </Grid>
                        </Grid>
                    </li>
                    }
                    {...other}
                />
            )}
        />
    );
}