import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useMemo, useEffect, useCallback } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';

import { Box } from '@mui/system';
import Chip from '@mui/material/Chip';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import { debounce } from '@mui/material/utils';
import { Button, SvgIcon } from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import FormControlLabel from '@mui/material/FormControlLabel';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { useResponsive } from 'src/hooks/use-responsive';

import { TOUR_SERVICE_OPTIONS } from 'src/_mock';

import { useSnackbar } from 'src/components/snackbar';
import FormProvider, {
  RHFEditor,
  RHFUpload,
  RHFTextField,
  RHFRadioGroup,
  RHFAutocomplete,
  RHFMultiCheckbox,
  RHFAutocompleteCountry,
} from 'src/components/hook-form';

// ----------------------------------------------------------------------

import { useGetLangs } from 'src/api/lang';
import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

import { useGetTravelStyles } from 'src/api/travel_style';
import { tourApiCreate, tourApiUpdate, uploadFileApi } from 'src/api';

// ----------------------------------------------------------------------

import { ITourItem, ITourChildren } from 'src/types/tour';

// ----------------------------------------------------------------------

import RHFAutocompleteVendor from './RenderVendor';
import { RenderInfoOther } from './RenderInfoOther';
import { RenderHighLight } from './RenderHighLight';
import { RenderQAndA, defaultQuestion } from './RenderQA';
import { RenderExtraService } from './RenderExtraService';
import { RenderPriceChildren } from './RenderPriceChildren';
import { tourStyleOption, RenderScheduleTour } from './RenderScheduleTour';



// ----------------------------------------------------------------------

type Props = {
  currentTour?: ITourItem;
};

const defaultPrice = {
  name: "",
  price: 0,
  children: [] as ITourChildren[]
}

export const START_DAY_REPLAY_OPTIONS = [
  { value: 'Week', label: 'Week' },
  { value: 'Monday', label: 'Monday' },
  { value: 'Tuesday', label: 'Tuesday' },
  { value: 'Wednesday', label: 'Wednesday' },
  { value: 'Thursday', label: 'Thursday' },
  { value: 'Friday', label: 'Friday' },
  { value: 'Saturday', label: 'Saturday' },
  { value: 'Sunday', label: 'Sunday' },
];

export default function TourNewEditForm({ currentTour }: Props) {
  const { t } = useTranslate();
  const router = useRouter();

  const mdUp = useResponsive('up', 'md');

  const { enqueueSnackbar } = useSnackbar();

  const { travelStyles } = useGetTravelStyles({
    limit: 100000,
    offset: 0
  })

  const { langs } = useGetLangs({
    limit: 100000,
    offset: 0
  })

  const JOB_EXPERIENCE_OPTIONS = [
    { value: false, label: t('policy_cancel_no_accpet') },
    { value: true, label: t('policy_cancel_accpet') },
  ];

  const NewTourSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    description: Yup.string().required('Description is required'),
    // content: Yup.string().required('Content is required'),
    images: Yup.array().min(1, 'Images is required'),
    prices: Yup.array().min(1, 'Prices is required'),
    extra_service: Yup.array(),
    destination: Yup.object().required('Destination is required'),
    location_go: Yup.array().min(1, 'Location Go is required'),
    min_client: Yup.number().required('Min Client is required'),
    max_client: Yup.number().required('Max Client is required'),
    numberOfDays: Yup.number().required('Number Day is required'),
    numberOfNights: Yup.number().required('Number Night is required'),
    accept_cancel: Yup.boolean().required('Accept Cancel is required'),
    travel_type: Yup.array(),
    cancel_before_day: Yup.number(),
    langs: Yup.array(),
    highlight: Yup.array().max(10),
    startDay: Yup.array(),
    schedules: Yup.array().required('Schedule is required'),
    QandA: Yup.array(),
    infoOther: Yup.object(),
    status: Yup.boolean(),
    shortVideo: Yup.array(),
  });

  const defaultValues = useMemo(
    () => ({
      name: currentTour?.name || '',
      description: currentTour?.description || '',
      content: currentTour?.content || '',
      highlight: currentTour?.highlight || [],
      images: currentTour?.images || [],
      destination: currentTour?.destination || {},
      location_go: currentTour?.location_go || [],
      prices: currentTour?.prices || [defaultPrice],
      extra_service: currentTour?.extra_service || [],
      max_client: currentTour?.max_client || 0,
      min_client: currentTour?.min_client || 0,
      numberOfDays: currentTour?.numberOfDays || 0,
      numberOfNights: currentTour?.numberOfNights || 0,
      accept_cancel: currentTour?.accept_cancel || false,
      cancel_before_day: currentTour?.cancel_before_day || 0,
      travel_type: currentTour?.travel_type || [],
      langs: currentTour?.langs || [],
      utilitiesIncluded: currentTour?.utilitiesIncluded || [],
      exclusionUtility: currentTour?.exclusionUtility || [],
      startDay: currentTour?.startDay || [],
      startDayRelay: currentTour?.startDayRelay || [],
      schedules: currentTour?.schedules || [{ time: "", name: "", description: "", transport: [] }],
      tour_style: currentTour?.tour_style || tourStyleOption[0],
      QandA: currentTour?.QandA || [defaultQuestion],
      infoOther: currentTour?.infoOther || {
        what_should_i_bring: [],
        do_not_bring: [],
        not_matching: [],
        knowledge_needs_to_be_equipped: [],
      },
      status: currentTour?.status || true,
      shortVideo: currentTour?.shortVideo || [],
      vendorId: currentTour?.vendorId || "",
      trip_advisor_url: currentTour?.trip_advisor_url || "",
      google_map_url: currentTour?.google_map_url || "",
    }),
    [currentTour]
  );


  const methods = useForm({
    resolver: yupResolver(NewTourSchema),
    defaultValues,
  });

  const {
    watch,
    reset,
    control,
    setValue,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = methods;
  console.log('errors', errors);
  const {
    fields: fieldsPrices,
    append: appendPrices,
    // prepend,
    // remove,
    // swap,
    // move,
    // insert: insertPrices,
    // replace: replacePrices
  } = useFieldArray({
    control,
    name: "prices"
  });

  const values = watch();

  useEffect(() => {
    if (currentTour) {
      reset(defaultValues);
    }
  }, [currentTour, defaultValues, reset]);

  const onSubmit = handleSubmit(async (data) => {
    try {
      if (currentTour) {
        await tourApiUpdate(currentTour?.id, data as any);
        // await new Promise((resolve) => setTimeout(resolve, 500));
      } else {
        await tourApiCreate(data as any);
      }
      enqueueSnackbar(currentTour ? 'Update success!' : 'Create success!');
      reset();
      router.push(paths.dashboard.tour.root);
    } catch (error) {
      console.error(error);
    }
  });

  const fetchUploadImage = useMemo(
    () =>
      debounce(
        async (
          request: { acceptedFiles: File[] },
          callback: (results?: any) => void,
        ) => {
          const data = request.acceptedFiles.map((file) => uploadFileApi(file))
          const newFilesArr = await Promise.all(data);
          const newFiles: any = [];
          newFilesArr.forEach(item => {
            if (item?.data) {
              newFiles.push(item?.data)
            }
          })
          callback(newFiles)
        },
        400,
      ),
    [],
  );

  const handleDrop = useCallback(
    (acceptedFiles: File[]) => {
      const files = values.images || [];
      fetchUploadImage({
        acceptedFiles,
      }, (results?: any) => {
        setValue('images', [...files, ...results], { shouldValidate: true });
      })

      // setValue(name as any, [...files, ...[{
      //   url: newFiles
      // }]], { shouldValidate: true });
    },
    [setValue, values.images, fetchUploadImage]
  );

  const handleRemoveFile = useCallback(
    (inputFile: any) => {
      const filtered = values.images && values.images?.filter((file: any) => file._id !== inputFile._id);
      setValue('images', filtered);
    },
    [setValue, values.images]
  );

  const handleRemoveAllFiles = useCallback(() => {
    setValue('images', []);
  }, [setValue]);


  const handleDropShortVideo = useCallback(
    (acceptedFiles: File[]) => {
      const files = values.shortVideo || [];
      fetchUploadImage({
        acceptedFiles,
      }, (results?: any) => {
        setValue('shortVideo', [...files, ...results], { shouldValidate: true });
      })
    },
    [setValue, values.shortVideo, fetchUploadImage]
  );

  const handleRemoveShortVideo = useCallback(
    (inputFile: any) => {
      const filtered = values.shortVideo && values.shortVideo?.filter((file: any) => file._id !== inputFile._id);
      setValue('shortVideo', filtered);
    },
    [setValue, values.shortVideo]
  );

  const handleRemoveAllShortVideo = useCallback(() => {
    setValue('shortVideo', []);
  }, [setValue]);

  const renderDetails = (
    <>
      {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" sx={{ mb: 0.5 }}>
            {t('general_information')}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {t('trip_overview')}
          </Typography>
        </Grid>
      )}

      <Grid xs={12} md={8}>
        <Card>
          {!mdUp && <CardHeader title="Details" />}

          <Stack spacing={3} sx={{ p: 3 }}>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">{t('general_information')}</Typography>
              <RHFTextField name="name"
                label={t('tour_name')} variant="outlined"
                required
              />
              <RHFAutocompleteVendor
                name="vendorId"
                label={t('vendor')}
                disableCloseOnSelect
                options={[]}
              />
              <RHFAutocompleteCountry
                name="location_go"
                label={t('location_go')}
                disableCloseOnSelect
                multiple
                freeSolo
                type="country"
                options={[]}
              // options={[]}
              // getOptionLabel={(option) => (option as any).name}
              // isOptionEqualToValue={(option, value) => option.slug === value.slug}
              // renderOption={(props, lang) => (
              //   <li {...props} key={lang.id}>
              //     {lang.name}
              //   </li>
              // )}
              // renderTags={(selected, getTagProps) =>
              //   selected.map((location_go, index) => (
              //     <Chip
              //       {...getTagProps({ index })}
              //       key={location_go}
              //       size="small"
              //       variant="soft"
              //       label={location_go}
              //     />
              //   ))
              // }
              />
              {/* <RHFAutocomplete
                name="location_go"
                label={t('location_go')}
                disableCloseOnSelect
                multiple
                freeSolo
                options={[]}
                // getOptionLabel={(option) => (option as any).name}
                // isOptionEqualToValue={(option, value) => option.slug === value.slug}
                // renderOption={(props, lang) => (
                //   <li {...props} key={lang.id}>
                //     {lang.name}
                //   </li>
                // )}
                renderTags={(selected, getTagProps) =>
                  selected.map((location_go, index) => (
                    <Chip
                      {...getTagProps({ index })}
                      key={location_go}
                      size="small"
                      variant="soft"
                      label={location_go}
                    />
                  ))
                }
              /> */}
              <RHFAutocompleteCountry
                name="destination"
                label={t('destination')}
                disableCloseOnSelect
                freeSolo
                type="country"
                options={[]}
              />
              {/* <RHFTextField name="destination"
                label={t('destination')} variant="outlined"
                required
              /> */}
              <Stack spacing={1.5}>
                <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                  <RHFTextField name="numberOfDays"
                    label={t('numberOfDays')} variant="outlined"
                    InputProps={{
                      endAdornment: <Iconify icon="solar:calendar-mark-bold-duotone" />
                    }}
                    type="number"
                    required
                  />
                  <RHFTextField name="numberOfNights"
                    label={t('numberOfNights')} variant="outlined"
                    InputProps={{
                      endAdornment: <Iconify icon="solar:calendar-mark-bold-duotone" />
                    }}
                    type="number"
                    required />
                </Stack>
              </Stack>
              <RHFAutocomplete
                name="langs"
                label={t('lang')}
                disableCloseOnSelect
                multiple
                options={langs}
                getOptionLabel={(option) => (option as any).name}
                isOptionEqualToValue={(option, value) => option.slug === value.slug}
                renderOption={(props, lang) => (
                  <li {...props} key={lang.id}>
                    {lang.name}
                  </li>
                )}
                renderTags={(selected, getTagProps) =>
                  selected.map((lang, index) => (
                    <Chip
                      {...getTagProps({ index })}
                      key={lang.id}
                      size="small"
                      variant="soft"
                      label={lang.name}
                    />
                  ))
                }
              />
              <RHFAutocomplete
                name="travel_type"
                label={t('select_travel_style')}
                disableCloseOnSelect
                multiple
                options={travelStyles || []}
                getOptionLabel={(option) => (option as any)?.name || "unknow"}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                renderOption={(props, travelStyle) => (
                  <li {...props} key={travelStyle?.id}>
                    {travelStyle?.name}
                  </li>
                )}
                renderTags={(selected, getTagProps) =>
                  selected.map((travelStyle, index) => (
                    <Chip
                      {...getTagProps({ index })}
                      key={travelStyle?.id}
                      size="small"
                      variant="soft"
                      label={travelStyle?.name}
                    />
                  ))
                }
              />
            </Stack>

            <Stack spacing={1.5}>
              <Typography variant="subtitle2">{t('tour_client_max')}</Typography>
              <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                <RHFTextField name="min_client"
                  label={t('client_min')} variant="outlined"
                  type="number"
                  required />
                <RHFTextField name="max_client"
                  label={t('client_max')} variant="outlined"
                  type="number"
                  required />
              </Stack>
            </Stack>

            <Stack spacing={1.5}>
              <Typography variant="subtitle2">{t('policy_cancel')}</Typography>
              <RHFRadioGroup row spacing={0} name="accept_cancel" options={JOB_EXPERIENCE_OPTIONS} sx={{
                display: "flex",
                justifyContent: "space-between",
                '& .MuiFormControlLabel-root': {
                  flex: 1
                },
              }} />
              <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                <Box sx={{ flex: 1 }} />
                <RHFTextField
                  sx={{ flex: 1 }}
                  name="cancel_before_day"
                  label={t('policy_cancel_days')} variant="outlined"
                />
              </Stack>
            </Stack>

            <Stack spacing={1.5}>
              <Typography variant="subtitle2">{t('iamgeAndVideo')}</Typography>
              <RHFUpload
                multiple
                thumbnail
                name="images"
                maxSize={3145728}
                onDrop={handleDrop}
                onRemove={handleRemoveFile}
                onRemoveAll={handleRemoveAllFiles}
                // onUpload={() => console.info('ON UPLOAD')}
                accept={{ 'image/*': [], 'video/mp4': [] }}
              />
            </Stack>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">{t('shortVideo')}</Typography>
              <RHFUpload
                multiple
                thumbnail
                name="shortVideo"
                onDrop={handleDropShortVideo}
                onRemove={handleRemoveShortVideo}
                onRemoveAll={handleRemoveAllShortVideo}
                // onUpload={() => console.info('ON UPLOAD')}
                accept={{ 'video/mp4': [] }}
              />
            </Stack>
            <RHFTextField name="video_url"
              placeholder={t('video_url')}
              InputProps={{
                startAdornment: <Iconify style={{ color: "#ff0000" }} icon="material-symbols:video-file" />
              }}
            />
            <RHFTextField name="trip_advisor_url"
              placeholder={t('trip_advisor_url')}
              InputProps={{
                startAdornment: <SvgIcon>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 1.5C6.20859 1.5 1.5 6.20859 1.5 12C1.5 17.7914 6.20859 22.5 12 22.5C17.7914 22.5 22.5 17.7914 22.5 12C22.5 6.20859 17.7914 1.5 12 1.5Z" fill="#00AF87" />
                    <path d="M7.5 12.75C7.5 12.3068 7.84091 12 8.25 12C8.65909 12 9 12.3068 9 12.75C9 13.1932 8.69318 13.5 8.25 13.5C7.80682 13.5 7.5 13.1591 7.5 12.75Z" fill="white" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M8.25 10.5C7.02273 10.5 6 11.4205 6 12.75C6 13.9773 6.92045 15 8.25 15C9.57955 15 10.5 14.0795 10.5 12.75C10.5 11.4205 9.47727 10.5 8.25 10.5ZM8.25 11.25C7.43182 11.25 6.75 11.8636 6.75 12.75C6.75 13.5682 7.36364 14.25 8.25 14.25C9.13636 14.25 9.75 13.6364 9.75 12.75C9.75 11.8636 9.06818 11.25 8.25 11.25Z" fill="white" />
                    <path d="M16.5 12.75C16.5 12.3068 16.1591 12 15.75 12C15.3409 12 15 12.3068 15 12.75C15 13.1932 15.3068 13.5 15.75 13.5C16.1932 13.5 16.5 13.1591 16.5 12.75Z" fill="white" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M15.75 10.5C16.9773 10.5 18 11.4205 18 12.75C18 13.9773 17.0795 15 15.75 15C14.4205 15 13.5 14.0795 13.5 12.75C13.5 11.4205 14.5227 10.5 15.75 10.5ZM15.75 11.25C16.5682 11.25 17.25 11.8636 17.25 12.75C17.25 13.5682 16.6364 14.25 15.75 14.25C14.8636 14.25 14.25 13.6364 14.25 12.75C14.25 11.8636 14.9318 11.25 15.75 11.25Z" fill="white" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M6.75 8.98785C8.13833 8.10952 10.0733 7.5 12 7.5C13.9267 7.5 15.8617 8.10952 17.25 8.98785L19.5 9L18.7008 10.4895C19.1542 11.0845 19.5 11.9283 19.5 12.75C19.5 14.8183 17.7375 16.5 15.7258 16.5C14.5358 16.5 13.4583 15.8217 12.75 15L12 16.5L11.25 15C10.5417 15.8217 9.46415 16.5 8.27415 16.5C6.26249 16.5 4.5 14.8183 4.5 12.75C4.5 11.9283 4.84582 11.0845 5.29915 10.4895L4.5 9L6.75 8.98785ZM12 12.375C12.1417 10.4767 13.7992 9.02833 15.7258 9C14.6775 8.54667 13.3317 8.25 12 8.25C10.6683 8.25 9.32249 8.54667 8.27415 9C10.2008 9.02833 11.8583 10.4767 12 12.375ZM8.27415 15.7633C6.63082 15.7633 5.25 14.3933 5.25 12.75C5.25 11.1067 6.63082 9.72452 8.27415 9.72452C9.91749 9.72452 11.2492 11.1067 11.2492 12.75C11.2492 14.365 9.91749 15.7633 8.27415 15.7633ZM15.7258 15.7633C17.3692 15.7633 18.75 14.3933 18.75 12.75C18.75 11.1067 17.3692 9.72452 15.7258 9.72452C14.0825 9.72452 12.7508 11.1067 12.7508 12.75C12.7508 14.365 14.0825 15.7633 15.7258 15.7633Z" fill="white" />
                  </svg>
                </SvgIcon>
              }}
            />
            <RHFTextField name="google_map_url"
              placeholder={t('google_map_url')}
              InputProps={{
                startAdornment: <SvgIcon>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_384_64010)">
                      <g filter="url(#filter0_di_384_64010)">
                        <path d="M20.3764 22.5877L10.9457 17.5897C10.6999 17.4592 10.4002 17.4772 10.1679 17.6347L2.95668 22.6327C2.68694 22.8202 2.57005 23.1607 2.66895 23.4742C2.76486 23.7847 3.05559 23.9992 3.38229 23.9992H20.0242C20.3674 23.9992 20.6686 23.7652 20.751 23.4292C20.8349 23.0947 20.6791 22.7482 20.3764 22.5877Z" fill="white" />
                      </g>
                      <g filter="url(#filter1_di_384_64010)">
                        <path d="M18.3143 9.5265C18.2154 9.213 17.9262 9 17.598 9H3.74643C3.39576 9 3.09154 9.2445 3.01512 9.588L0.495974 20.9325C0.430036 21.234 0.55442 21.5445 0.809181 21.717C0.935063 21.8025 1.08193 21.8445 1.22729 21.8445C1.37715 21.8445 1.52551 21.801 1.65439 21.711L18.0236 10.3665C18.2948 10.1805 18.4102 9.84 18.3143 9.5265Z" fill="#3BBCB7" />
                      </g>
                      <path d="M21.3147 11.1683C21.2607 10.9238 21.0884 10.7243 20.8561 10.6328C20.6223 10.5413 20.3601 10.5728 20.1563 10.7138L12.9435 15.7118C12.7277 15.8618 12.6063 16.1123 12.6228 16.3718C12.6378 16.6343 12.7892 16.8683 13.02 16.9898L22.4491 21.9878C22.56 22.0463 22.6799 22.0763 22.7998 22.0763C22.9601 22.0763 23.1205 22.0253 23.2539 21.9218C23.4862 21.7448 23.5956 21.4493 23.5326 21.1628L21.3147 11.1683Z" fill="white" />
                      <path opacity="0.24" d="M21.3147 11.1683C21.2607 10.9238 21.0884 10.7243 20.8561 10.6328C20.6223 10.5413 20.3601 10.5728 20.1563 10.7138L12.9435 15.7118C12.7277 15.8618 12.6063 16.1123 12.6228 16.3718C12.6378 16.6343 12.7892 16.8683 13.02 16.9898L22.4491 21.9878C22.56 22.0463 22.6799 22.0763 22.7998 22.0763C22.9601 22.0763 23.1205 22.0253 23.2539 21.9218C23.4862 21.7448 23.5956 21.4493 23.5326 21.1628L21.3147 11.1683Z" fill="#2A8582" />
                      <g filter="url(#filter2_di_384_64010)">
                        <path d="M5.24509 0C8.13738 0 10.4902 2.355 10.4902 5.25C10.4902 7.94401 6.28212 12.7155 5.80257 13.251C5.6602 13.4085 5.45789 13.5 5.24509 13.5C5.03229 13.5 4.82998 13.4085 4.68761 13.251C4.20806 12.7155 0 7.94401 0 5.25C0 2.355 2.3528 0 5.24509 0ZM5.24509 3C4.00361 3 2.99719 4.00736 2.99719 5.25C2.99719 6.49265 4.00361 7.50001 5.24509 7.50001C6.48657 7.50001 7.49299 6.49265 7.49299 5.25C7.49299 4.00736 6.48657 3 5.24509 3Z" fill="#FFAB00" />
                      </g>
                    </g>
                    <defs>
                      <filter id="filter0_di_384_64010" x="-5.36584" y="9.50293" width="50.1394" height="38.4961" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feOffset dx="8" dy="8" />
                        <feGaussianBlur stdDeviation="8" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0.770709 0 0 0 0 0.792653 0 0 0 0 0.818587 0 0 0 0.16 0" />
                        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_384_64010" />
                        <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_384_64010" result="shape" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feOffset dx="-2" dy="-2" />
                        <feGaussianBlur stdDeviation="2" />
                        <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0.717499 0 0 0 0 0.740813 0 0 0 0 0.768367 0 0 0 0.48 0" />
                        <feBlend mode="normal" in2="shape" result="effect2_innerShadow_384_64010" />
                      </filter>
                      <filter id="filter1_di_384_64010" x="-7.52148" y="1" width="49.8691" height="44.8447" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feOffset dx="8" dy="8" />
                        <feGaussianBlur stdDeviation="8" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0.470588 0 0 0 0 0.403922 0 0 0 0.16 0" />
                        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_384_64010" />
                        <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_384_64010" result="shape" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feOffset dx="-2" dy="-2" />
                        <feGaussianBlur stdDeviation="2" />
                        <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0.470588 0 0 0 0 0.403922 0 0 0 0.48 0" />
                        <feBlend mode="normal" in2="shape" result="effect2_innerShadow_384_64010" />
                      </filter>
                      <filter id="filter2_di_384_64010" x="-8" y="-8" width="42.4902" height="45.5" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feOffset dx="8" dy="8" />
                        <feGaussianBlur stdDeviation="8" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0.717647 0 0 0 0 0.431373 0 0 0 0 0 0 0 0 0.16 0" />
                        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_384_64010" />
                        <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_384_64010" result="shape" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feOffset dx="-2" dy="-2" />
                        <feGaussianBlur stdDeviation="2" />
                        <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0.717647 0 0 0 0 0.431373 0 0 0 0 0 0 0 0 0.48 0" />
                        <feBlend mode="normal" in2="shape" result="effect2_innerShadow_384_64010" />
                      </filter>
                      <clipPath id="clip0_384_64010">
                        <rect width="24" height="24" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </SvgIcon>
              }}
            />

            <Stack spacing={1.5}>
              <Typography variant="subtitle2">{t('description')}</Typography>
              <RHFEditor simple name="description" />
            </Stack>
          </Stack>
        </Card>
      </Grid>
    </>
  );

  const renderHighlight = (
    <>
      <Grid md={4}>
        <Typography variant="h6" sx={{ mb: 0.5 }}>
          {t('general_information')}
        </Typography>
      </Grid>
      <Grid xs={12} md={8}>
        <Card>
          <Stack spacing={3} sx={{ p: 3 }}>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">{`${t('highlight')} (${t('max').toLowerCase()} 10)`}</Typography>
              <RenderHighLight />
            </Stack>
          </Stack>
        </Card>
      </Grid>
    </>
  );

  const renderService = (
    <>
      <Grid md={4} >
        <Typography variant="h6" sx={{ mb: 0.5 }}>
          {t('service_in_tour_title')}
        </Typography>
      </Grid>
      <Grid xs={12} md={8}>
        <Card>
          <Stack spacing={3} sx={{ p: 3 }}>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">{`${t('Include')}`}</Typography>
              <RHFAutocomplete
                name="utilitiesIncluded"
                placeholder={`${t('import_widgets')}`}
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
              <Typography variant="subtitle2">{`${t('suggest')}`}</Typography>
              <RHFMultiCheckbox
                name="utilitiesIncluded"
                options={TOUR_SERVICE_OPTIONS}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                }}
              />
              <Typography variant="subtitle2">{`${t('no_include')}`}</Typography>
              <RHFAutocomplete
                name="exclusionUtility"
                placeholder={`${t('import_widgets')}`}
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
              <Typography variant="subtitle2">{`${t('suggest')}`}</Typography>
              <RHFMultiCheckbox
                name="exclusionUtility"
                options={TOUR_SERVICE_OPTIONS}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                }}
              />
            </Stack>
          </Stack>
        </Card>
      </Grid>
    </>
  );

  const renderStartDay = (
    <>
      <Grid md={4} >
        <Typography variant="h6" sx={{ mb: 0.5 }}>
          {t('tour_start')}
        </Typography>
      </Grid>
      <Grid xs={12} md={8}>
        <Card>
          <Stack spacing={3} sx={{ p: 3 }}>
            <Stack spacing={1.5}>
              {/* <Controller
                name="startDay"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <DatePicker
                    {...field}
                    format="dd/MM/yyyy"
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        error: !!error,
                        helperText: error?.message,
                      },
                    }}
                  />
                )}
              /> */}
              <Typography variant="subtitle2">{`${t('tour_setup_repeat')}`}</Typography>
              <RHFMultiCheckbox
                name="startDayRelay"
                options={START_DAY_REPLAY_OPTIONS}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                }}
              />
            </Stack>
          </Stack>
        </Card>
      </Grid>
    </>
  );

  const renderPrice = (
    <>
      <Grid md={4} >
        <Typography variant="h6" sx={{ mb: 0.5 }}>
          {t('tour_setup_price')}
        </Typography>
        <Button color="primary" variant="outlined" size="small"
          onClick={() => appendPrices(defaultPrice)}
        >
          <Iconify icon="mingcute:add-line" />
          {t('tour_price_add_object')}
        </Button>
      </Grid>
      <Grid xs={12} md={8}>
        <Stack spacing={3} sx={{ py: 3 }}>
          {
            fieldsPrices.map((item, index) => (
              <Card key={index}>
                <Stack spacing={3} sx={{ p: 3 }}>
                  <Stack spacing={1.5}>
                    <RHFTextField name={`prices[${index}].name`}
                      label={t('tour_price_input_object')} variant="outlined"
                      required />
                    <Stack direction="row" spacing={1} sx={{
                      alignItems: "center"
                    }}>
                      <Iconify icon="solar:user-rounded-bold" />
                      <Typography variant="subtitle2">
                        x1
                      </Typography>
                      <RHFTextField name={`prices[${index}].price`}
                        label={t('price')} variant="outlined"
                        type="number"
                        required />
                    </Stack>
                    <RenderPriceChildren index={index} />
                  </Stack>
                </Stack>
              </Card>
            ))
          }
        </Stack>
      </Grid>
    </>
  );

  const renderExtraService = (
    <>
      <Grid md={4} >
        <Typography variant="h6" sx={{ mb: 0.5 }}>
          {t('extra_service')}
        </Typography>
      </Grid>
      <Grid xs={12} md={8}>
        <Stack spacing={3} sx={{ py: 3 }}>
          <RenderExtraService />
        </Stack>
      </Grid>
    </>
  )

  const renderActions = (
    <>
      {mdUp && <Grid md={4} />}
      <Grid xs={12} md={8} sx={{ display: 'flex', alignItems: 'center' }}>
        <FormControlLabel
          name='status'
          control={<Switch defaultChecked />}
          label="Publish"
          sx={{ flexGrow: 1, pl: 3 }}
        />

        <LoadingButton
          type="submit"
          variant="contained"
          size="large"
          loading={isSubmitting}
          sx={{ ml: 2 }}
        >
          {!currentTour ? 'Create Tour' : 'Save Changes'}
        </LoadingButton>
      </Grid>
    </>
  );

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <Stack
        spacing={1.5}
        direction="row"
        sx={{
          mb: { xs: 3, md: 5 },
        }}
      >
        <Button
          component={RouterLink}
          href={paths.dashboard.tour.root}
          startIcon={<Iconify icon="eva:arrow-ios-back-fill" width={16} />}
        >
          Back
        </Button>
        <Box sx={{ flexGrow: 1 }} />
        <LoadingButton
          type="submit"
          color="inherit"
          variant="contained"
          loading={isSubmitting}
          loadingIndicator="Loading…"
          sx={{ textTransform: 'capitalize' }}
        >
          {t('save')}
        </LoadingButton>
      </Stack>

      <Grid container spacing={3}>
        {renderDetails}

        {renderHighlight}

        {renderService}

        {renderStartDay}

        {renderPrice}

        {renderExtraService}

        <RenderScheduleTour />

        <RenderQAndA />

        <RenderInfoOther />

        {renderActions}
      </Grid>
    </FormProvider>
  );
}
