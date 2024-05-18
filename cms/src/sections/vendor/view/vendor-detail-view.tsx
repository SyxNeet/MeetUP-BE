import { useState, useCallback } from 'react';

import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';

// ----------------------------------------------------------------------

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

// ----------------------------------------------------------------------

import { useTranslate } from 'src/locales';

// ----------------------------------------------------------------------

import { useGetVendor } from 'src/api/vendor';

// ----------------------------------------------------------------------

import Iconify from 'src/components/iconify';
import EmptyContent from 'src/components/empty-content';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs/custom-breadcrumbs';

// ----------------------------------------------------------------------

import { TourListView } from '../tour';
import { VendorDetailsSkeleton } from '../vendor-skeleton';
import VendorDetailsDescription from '../vendor-details-description';

// ----------------------------------------------------------------------

type Props = {
    id: string;
};

export default function VendorDetailsView({ id }: Props) {
    const { t } = useTranslate();

    const { vendor, vendorLoading, vendorError } = useGetVendor(id);

    const settings = useSettingsContext();

    const [currentTab, setCurrentTab] = useState('overview');

    // const [is_active, setIsActive] = useState('');

    // useEffect(() => {
    //     if (vendor) {
    //         setIsActive(vendor?.is_active);
    //     }
    // }, [vendor]);

    // const handleChangePublish = useCallback((newValue: string) => {
    //     setIsActive(newValue);
    // }, []);

    const handleChangeTab = useCallback((event: React.SyntheticEvent, newValue: string) => {
        setCurrentTab(newValue);
    }, []);

    const renderSkeleton = <VendorDetailsSkeleton />;

    const renderError = (
        <EmptyContent
            filled
            title={`${vendorError?.message}`}
            action={
                <Button
                    component={RouterLink}
                    href={paths.dashboard.vendor.root}
                    startIcon={<Iconify icon="eva:arrow-ios-back-fill" width={16} />}
                    sx={{ mt: 3 }}
                >
                    Back to List
                </Button>
            }
            sx={{ py: 10 }}
        />
    );

    const renderTabContent = () => {
        switch (currentTab) {
            case 'overview':
                return <VendorDetailsDescription detail={vendor} />
            case 'hotel_list':
                return <Box >review</Box>
            case 'tour_list':
                return <TourListView vendorId={id} />
            case 'contact':
                return <Box >contact</Box>
            default:
                return <VendorDetailsDescription detail={vendor} />
        }

    }

    const renderVendor = vendor && (
        <>

            <CustomBreadcrumbs
                heading="Vendor"
                links={[
                    { name: 'Dashboard', href: paths.dashboard.root },
                    { name: 'Vendor', href: paths.dashboard.vendor.root },
                    { name: t('details') }
                ]}
                action={
                    <Button
                        component={RouterLink}
                        href={paths.dashboard.vendor.edit(id)}
                        variant="contained"
                        startIcon={<Iconify icon="mingcute:edit-line" />}
                    >
                        {t('edit')}
                    </Button>
                }
                sx={{
                    mb: {
                        xs: 3,
                        md: 5,
                    },
                }}
            />
            <Tabs
                value={currentTab}
                onChange={handleChangeTab}
            >
                {[
                    {
                        value: 'overview',
                        label: t('overview'),
                    },
                    {
                        value: 'hotel_list',
                        label: t('hotel_list'),
                    },
                    {
                        value: 'tour_list',
                        label: t('tour_list'),
                    },
                    {
                        value: 'contact',
                        label: t('contact'),
                    },
                ].map((tab) => (
                    <Tab key={tab.value} value={tab.value} label={tab.label} />
                ))}
            </Tabs>

            {renderTabContent()}
        </>
    );

    return (
        <Container maxWidth={settings.themeStretch ? false : 'lg'}>
            {vendorLoading && renderSkeleton}

            {vendorError && renderError}

            {vendor && renderVendor}
        </Container>
    );
}
