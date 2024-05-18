import { Box, Stack } from '@mui/system';
import { Card, Grid, SvgIcon, Typography, ListItemText } from '@mui/material';

// ----------------------------------------------------------------------

import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

import { fNumber } from 'src/utils/format-number';

// ----------------------------------------------------------------------

import { useTranslate } from 'src/locales';

// ----------------------------------------------------------------------

import BankingBalanceStatistics from '../overview/banking/banking-balance-statistics';
// ----------------------------------------------------------------------

type Props = {
  detail: Object;
};

export default function VendorDetailsDescription({ detail }: Props) {
  const { t } = useTranslate();

  const renderOverview = (
    <Box
      flex={1}
      gap="12px"
      display="grid"
      gridTemplateColumns={{
        xs: 'repeat(1, 1fr)',
        sm: 'repeat(2, 1fr)',
        md: 'repeat(2, 1fr)',
      }}
    >
      {[
        {
          label: t("vendor_type"),
          value: `1234124`, // `${fDate(available.startDate)} - ${fDate(available.endDate)}`
          icon: <Iconify icon="fluent:camera-dome-16-filled" />,
        },
        {
          label: t("vendor_service"),
          value: "8456",
          icon: <Iconify icon="fluent:compass-northwest-16-filled" />,
        },
        {
          label: t("vendor_code"),
          value: "12341",
          icon: <Iconify icon="fluent:luggage-24-filled" />,
        },
        {
          label: t("vendor_created"),
          value: "12341",
          icon: <Iconify icon="solar:calendar-date-bold" />,
        },
        {
          label: t("vendor_email"),
          value: `1234124`, // `${fDate(available.startDate)} - ${fDate(available.endDate)}`
          icon: <Iconify icon="mdi:email" />,
        },
        {
          label: t("phone"),
          value: `1234124`, // `${fDate(available.startDate)} - ${fDate(available.endDate)}`
          icon: <Iconify icon="solar:phone-bold" />,
        },
        {
          label: t("vendor_address"),
          value: `1234124`, // `${fDate(available.startDate)} - ${fDate(available.endDate)}`
          icon: <Iconify icon="fluent:location-12-filled" />,
        },
        {
          label: t("vendor_accommodation"),
          value: `1234124`, // `${fDate(available.startDate)} - ${fDate(available.endDate)}`
          icon: <SvgIcon>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clipPath="url(#clip0_283_40109)">
                <path fillRule="evenodd" clipRule="evenodd" d="M2.50008 4.1665C2.70419 4.16653 2.9012 4.24147 3.05372 4.3771C3.20625 4.51273 3.3037 4.69963 3.32758 4.90234L3.33341 4.99984V10.8332H9.16675V6.6665C9.16678 6.46239 9.24171 6.26539 9.37734 6.11286C9.51298 5.96033 9.69987 5.86288 9.90258 5.839L10.0001 5.83317H15.8334C16.4711 5.83314 17.0847 6.07677 17.5486 6.51424C18.0126 6.95171 18.2918 7.54993 18.3293 8.1865L18.3334 8.33317V14.9998C18.3332 15.2122 18.2519 15.4165 18.106 15.571C17.9602 15.7254 17.761 15.8184 17.5489 15.8308C17.3369 15.8433 17.1281 15.7743 16.9652 15.6379C16.8023 15.5016 16.6977 15.3083 16.6726 15.0973L16.6667 14.9998V12.4998H3.33341V14.9998C3.33318 15.2122 3.25185 15.4165 3.10604 15.571C2.96023 15.7254 2.76095 15.8184 2.54892 15.8308C2.33688 15.8433 2.1281 15.7743 1.96522 15.6379C1.80234 15.5016 1.69767 15.3083 1.67258 15.0973L1.66675 14.9998V4.99984C1.66675 4.77882 1.75455 4.56686 1.91083 4.41058C2.06711 4.2543 2.27907 4.1665 2.50008 4.1665ZM6.25008 5.83317C6.80262 5.83317 7.33252 6.05266 7.72322 6.44336C8.11392 6.83407 8.33342 7.36397 8.33342 7.9165C8.33342 8.46904 8.11392 8.99894 7.72322 9.38964C7.33252 9.78034 6.80262 9.99984 6.25008 9.99984C5.69755 9.99984 5.16764 9.78034 4.77694 9.38964C4.38624 8.99894 4.16675 8.46904 4.16675 7.9165C4.16675 7.36397 4.38624 6.83407 4.77694 6.44336C5.16764 6.05266 5.69755 5.83317 6.25008 5.83317Z" fill="#637381" />
              </g>
              <defs>
                <clipPath id="clip0_283_40109">
                  <rect width="20" height="20" fill="white" />
                </clipPath>
              </defs>
            </svg>

          </SvgIcon>,
        },
      ].map((item) => (
        <Stack key={item.label} spacing={1.5} direction="row">
          {item.icon}
          <ListItemText
            primary={item.label}
            secondary={item.value}
            primaryTypographyProps={{
              typography: 'body2',
              color: 'text.secondary',
              mb: 0.5,
            }}
            secondaryTypographyProps={{
              typography: 'subtitle2',
              color: 'text.primary',
              component: 'span',
            }}
          />
        </Stack>
      ))}
    </Box>
  );

  return (
    <Grid container mt={3} rowSpacing={3}>
      <Grid container spacing={3} >
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ display: 'flex', alignItems: 'center', p: 3 }} >
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h3" gutterBottom>
                {fNumber(12312)}
              </Typography>

              <Box component="span" sx={{ color: 'text.secondary', typography: 'body2' }}>
                {t('count_sale')}
              </Box>
            </Box>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ display: 'flex', alignItems: 'center', p: 3 }} >
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h3" gutterBottom>
                ${fNumber(12312)}
              </Typography>

              <Box component="span" sx={{ color: 'text.secondary', typography: 'body2' }}>
                {t('sales')}
              </Box>
            </Box>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ display: 'flex', alignItems: 'center', p: 3 }} >
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h3" gutterBottom>
                ${fNumber(12312)}
              </Typography>

              <Box component="span" sx={{ color: 'text.secondary', typography: 'body2' }}>
                {t('sale_afilicate')}
              </Box>
            </Box>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ display: 'flex', alignItems: 'center', p: 3 }} >
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h3" gutterBottom>
                ${fNumber(12312)}
              </Typography>

              <Box component="span" sx={{ color: 'text.secondary', typography: 'body2' }}>
                {t('sale_afilicate')}
              </Box>
            </Box>
          </Card>
        </Grid>
      </Grid>

      <Grid item xs={12} md={12}>
        <Stack spacing={3}>
          <BankingBalanceStatistics
            title={t("analytic")}
            subheader="Tăng 43% so với năm trước"
            seriesDefault="Month"
            chart={{
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
              series: [
                {
                  type: 'Week',
                  data: [
                    {
                      name: 'Số lượng bán',
                      data: [10, 41, 35, 151, 49, 62, 69, 91, 48],
                    },
                    {
                      name: 'Số lượng huỷ',
                      data: [10, 34, 13, 56, 77, 88, 99, 77, 45],
                    },
                  ],
                },
                {
                  type: 'Month',
                  data: [
                    {
                      name: 'Số lượng bán',
                      data: [148, 91, 69, 62, 49, 51, 35, 41, 10],
                    },
                    {
                      name: 'Số lượng huỷ',
                      data: [45, 77, 99, 88, 77, 56, 13, 34, 10],
                    },
                  ],
                },
                {
                  type: 'Year',
                  data: [
                    {
                      name: 'Số lượng bán',
                      data: [76, 42, 29, 41, 27, 138, 117, 86, 63],
                    },
                    {
                      name: 'Số lượng huỷ',
                      data: [80, 55, 34, 114, 80, 130, 15, 28, 55],
                    },
                  ],
                },
              ],
            }}
          />
        </Stack>
      </Grid >

      <Grid item xs={12} md={12}>
        <Card sx={{ display: 'flex', p: 3, flexDirection: "column" }} >
          <Typography variant="h6" gutterBottom>
            {t('vendor_description')}
          </Typography>
          {renderOverview}

          <Box mt="32px">
            <Typography variant="h6" gutterBottom>
              {t('description')}
            </Typography>

            <Box component="p" color="#637381">
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet. Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.
            </Box>
          </Box>
        </Card>
      </Grid>
    </Grid>
  );
}
