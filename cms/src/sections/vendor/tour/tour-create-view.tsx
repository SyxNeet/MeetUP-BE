import Container from '@mui/material/Container';

// import { paths } from 'src/routes/paths';

import { useSettingsContext } from 'src/components/settings';

import TourNewEditForm from './components/tour-new-edit-form';

// ----------------------------------------------------------------------

type Props = {
    vendorId: string
};

export default function TourCreateView({ vendorId }: Props) {
    const settings = useSettingsContext();

    return (
        <Container maxWidth={settings.themeStretch ? false : 'lg'}>
            <TourNewEditForm vendorId={vendorId} />
        </Container>
    );
}
