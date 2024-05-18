import * as React from 'react';
import { Controller, useFormContext } from 'react-hook-form';

// import Chip from '@mui/material/Chip';
import { debounce } from '@mui/material/utils';
import TextField from '@mui/material/TextField';
import { Box, Grid, Typography } from '@mui/material';
// import InputAdornment from '@mui/material/InputAdornment';
import Autocomplete, { AutocompleteProps } from '@mui/material/Autocomplete';

import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

// import parse from 'autosuggest-highlight/parse';

// ----------------------------------------------------------------------

import { findPlaceByTextApi } from 'src/api';

// ----------------------------------------------------------------------

// This key was created specifically for the demo in mui.com.
// You need to create a new one for your application.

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

export default function RHFAutocompleteCountry<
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
          request: { query: string, fields: string[] },
          callback: (results?: any) => void,
        ) => {
          const { data } = await findPlaceByTextApi(request.query, "textquery");
          callback((data as any)?.results)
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
      fields: ['displayName', 'location', 'businessStatus', "formattedAddress", "id", "nationalPhoneNumber",
        "rating"
      ]
    }, (results?: any) => {
      if (active) {
        let newOptions: any = [];

        if (results) {
          newOptions = [...newOptions, ...results.map((item: any) => {
            const vali = {
              displayName: item.name,
              formatted_address: item.formatted_address,
              business_status: item.business_status,
              geometry: item.geometry,
              icon: item.icon,
              icon_background_color: item.icon_background_color,
              icon_mask_base_uri: item.icon_mask_base_uri,
              opening_hours: item.opening_hours,
              photos: item.photos,
              place_id: item.place_id,
              plus_code: item.plus_code,
              rating: item.rating,
              reference: item.reference,
              types: item.types,
              user_ratings_total: item.user_ratings_total,
            }
            return vali
          })];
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
          id={`google-map-autocomplete-${name}`}
          getOptionLabel={(option: any) =>
            typeof option === 'string' ? option : option.displayName
          }
          filterOptions={(x) => x}
          autoComplete
          includeInputInList
          filterSelectedOptions
          noOptionsText="No locations"
          options={optionsGoogleMap}
          onChange={(event: any, newValue: any) => {
            setValue(name, newValue, { shouldValidate: true })
          }}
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
            {...props}
          >
            <Grid container alignItems="center">
              <Grid item sx={{ display: 'flex', width: 44 }}>
                {option?.icon ?
                  <Box sx={{
                    p: 1
                  }}>
                    <img
                      srcSet={option.icon}
                      src={option.icon}
                      alt={option.displayName}

                      loading="lazy"
                    />
                  </Box>

                  : <Iconify
                    icon="mdi:location"
                    sx={{ mr: 1 }}
                  />
                }

              </Grid>
              <Grid item sx={{ width: 'calc(100% - 44px)', wordWrap: 'break-word' }}>
                <Box
                  component="span"
                  sx={{ fontWeight: 'regular' }}
                >
                  {option.displayName}
                </Box>
                {/* {parts.map((part, index) => (
                      <Box
                        key={index}
                        component="span"
                        sx={{ fontWeight: part.highlight ? 'bold' : 'regular' }}
                      >
                        {part.text}
                      </Box>
                    ))} */}
                <Typography variant="body2" color="text.secondary">
                  {option.formatted_address}
                </Typography>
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