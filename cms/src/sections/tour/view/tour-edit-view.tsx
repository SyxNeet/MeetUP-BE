import Container from '@mui/material/Container';

import { useGetTour } from 'src/api/tour';

// ----------------------------------------------------------------------

import { useSettingsContext } from 'src/components/settings';

// ----------------------------------------------------------------------

import TourNewEditForm from '../tour-new-edit-form';

// ----------------------------------------------------------------------

type Props = {
  id: string;
};

export default function TourEditView({ id }: Props) {
  const settings = useSettingsContext();

  const { tour } = useGetTour(id);

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <TourNewEditForm currentTour={tour as any} />
    </Container>
  );
}
