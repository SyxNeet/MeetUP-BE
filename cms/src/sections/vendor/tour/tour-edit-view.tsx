import Container from '@mui/material/Container';

import { useSettingsContext } from 'src/components/settings';

// ----------------------------------------------------------------------

import { useGetTour } from 'src/api/tour';

// ----------------------------------------------------------------------

import TourNewEditForm from './components/tour-new-edit-form';

// ----------------------------------------------------------------------

type Props = {
  id: string;
  vendorId: string
};

export default function VendorTourEditView({ id, vendorId }: Props) {
  const settings = useSettingsContext();

  const { tour } = useGetTour(id);

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <TourNewEditForm currentTour={tour as any} vendorId={vendorId} />
    </Container>
  );
}
