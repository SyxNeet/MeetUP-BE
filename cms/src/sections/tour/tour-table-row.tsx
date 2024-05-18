import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import { GridCellParams } from '@mui/x-data-grid';
import ListItemText from '@mui/material/ListItemText';
import LinearProgress from '@mui/material/LinearProgress';

import { fCurrency } from 'src/utils/format-number';
import { fTime, fDate } from 'src/utils/format-time';

// ----------------------------------------------------------------------

import { isNumber, isObject } from 'lodash';

// ----------------------------------------------------------------------

import Label from 'src/components/label';

// ----------------------------------------------------------------------

import { useTranslate } from 'src/locales';

// ----------------------------------------------------------------------

type ParamsProps = {
  params: GridCellParams;
  lang?: string
};

export function RenderCellPrice({ params }: any) {
  return <>{isNumber(params) ? fCurrency(params) : fCurrency(0)}</>;
}

export function RenderCellPublish({ params }: any) {
  const { t } = useTranslate();
  return (
    <Label variant="soft" color={(params.row.is_active === "approved" ? 'info' : 'warning') || 'default'}>
      {t(params.row.is_active)}
    </Label>
  );
}

export function RenderCellCreatedAt({ params }: any) {
  return (
    <ListItemText
      primary={fDate(params.row.createdAt)}
      secondary={fTime(params.row.createdAt)}
      primaryTypographyProps={{ typography: 'body2', noWrap: true }}
      secondaryTypographyProps={{
        mt: 0.5,
        component: 'span',
        typography: 'caption',
      }}
    />
  );
}

export function RenderCellStock({ params }: any) {
  return (
    <Stack sx={{ typography: 'caption', color: 'text.secondary' }}>
      <LinearProgress
        value={(params.row.available * 100) / params.row.quantity}
        variant="determinate"
        color={
          (params.row.inventoryType === 'out of stock' && 'error') ||
          (params.row.inventoryType === 'low stock' && 'warning') ||
          'success'
        }
        sx={{ mb: 1, height: 6, maxWidth: 80 }}
      />
      {!!params.row.available && params.row.available} {params.row.inventoryType}
    </Stack>
  );
}

export function RenderCellNameImage({ params, lang = 'en' }: ParamsProps) {
  let content = null;
  if (isObject(params.row?.content)) {
    content = isObject(params.row?.content[lang]) ? params.row?.content[lang] : Object.values(params.row?.content)[0];
  }
  let avatar = null;
  if (params.row.images.length > 0) {
    if (params.row.images[0]) {
      const image = params.row.images[0]
      if (image.storage.type === "s3") {
        avatar = image.storage.domain + image.path;
      }
    }
  }
  return (
    <Stack direction="row" alignItems="center" sx={{ py: 2, width: 1 }}>
      <Avatar
        alt={content?.name ? content?.name : 'No Name'}
        src={avatar}
        variant="rounded"
        sx={{ width: 48, height: 48, mr: 2 }}
      />

      <ListItemText
        disableTypography
        primary={
          <Link
            noWrap
            color="inherit"
            variant="subtitle2"
            onClick={params.row.onViewRow}
            sx={{ cursor: 'pointer' }}
          >
            {content?.name ? content?.name : 'No Name'}
          </Link>
        }
        sx={{ display: 'flex', flexDirection: 'column' }}
      />
    </Stack>
  );
}


export function RenderCellBuyed({ params }: any) {
  return <>{params.row?.tour_buyed ? params.row?.tour_buyed : 0}</>;
}

export function RenderCellNumber({ params }: any) {
  return <>{isNumber(params) ? params : 0}</>;
}