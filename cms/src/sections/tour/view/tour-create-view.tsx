import Container from '@mui/material/Container';

import { useSettingsContext } from 'src/components/settings';

// ----------------------------------------------------------------------

import TourNewEditForm from '../tour-new-edit-form';


// ----------------------------------------------------------------------

export default function TourCreateView() {
    const settings = useSettingsContext();

    return (
        <Container maxWidth={settings.themeStretch ? false : 'lg'}>
            <TourNewEditForm />
        </Container>
    );
}
