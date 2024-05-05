import { Card, Grid, Typography, ListItemText } from '@mui/material';
import { Box, Stack } from '@mui/system';
import Iconify from 'src/components/iconify';
import { useTranslate } from 'src/locales';
import { fNumber } from 'src/utils/format-number';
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
        md: 'repeat(2, 1fr)',
      }}
    >
      {[
        {
          label: t("vendor_type"),
          value: `1234124`, // `${fDate(available.startDate)} - ${fDate(available.endDate)}`
          icon: <Iconify icon="solar:calendar-date-bold" />,
        },
        {
          label: t("vendor_service"),
          value: "8456",
          icon: <Iconify icon="solar:user-rounded-bold" />,
        },
        {
          label: t("vendor_code"),
          value: "12341",
          icon: <Iconify icon="solar:clock-circle-bold" />,
        },
        {
          label: t("vendor_created"),
          value: "12341",
          icon: <Iconify icon="solar:phone-bold" />,
        },
        {
          label: t("vendor_email"),
          value: `1234124`, // `${fDate(available.startDate)} - ${fDate(available.endDate)}`
          icon: <Iconify icon="solar:calendar-date-bold" />,
        },
        {
          label: t("phone"),
          value: `1234124`, // `${fDate(available.startDate)} - ${fDate(available.endDate)}`
          icon: <Iconify icon="solar:calendar-date-bold" />,
        },
        {
          label: t("vendor_address"),
          value: `1234124`, // `${fDate(available.startDate)} - ${fDate(available.endDate)}`
          icon: <Iconify icon="solar:calendar-date-bold" />,
        },
        {
          label: t("vendor_accommodation"),
          value: `1234124`, // `${fDate(available.startDate)} - ${fDate(available.endDate)}`
          icon: <Iconify icon="solar:calendar-date-bold" />,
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
    <>
      <Grid container spacing={0} mt={3} gap={3}>
        <Grid flex={1}>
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
        <Grid flex={1}>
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
        <Grid flex={1}>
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
        <Grid flex={1}>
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


      <Grid xs={12} md={8} mt={3}>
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

      <Grid xs={12} md={8} mt={3}>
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
    </>
  );
}
