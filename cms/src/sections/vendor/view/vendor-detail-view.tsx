import { useState, useEffect, useCallback } from 'react';

import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import { alpha } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { useTranslate } from 'src/locales';
import { RouterLink } from 'src/routes/components';

import { useGetVendor } from 'src/api/vendor';
import { PRODUCT_PUBLISH_OPTIONS } from 'src/_mock';

import Iconify from 'src/components/iconify';
import EmptyContent from 'src/components/empty-content';
import { useSettingsContext } from 'src/components/settings';

import { VendorDetailsSkeleton } from '../vendor-skeleton';
import VendorDetailsReview from '../vendor-details-review';
import VendorDetailsSummary from '../vendor-details-summary';
import VendorDetailsToolbar from '../vendor-details-toolbar';
import VendorDetailsCarousel from '../vendor-details-carousel';
import VendorDetailsDescription from '../vendor-details-description';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs/custom-breadcrumbs';

// ----------------------------------------------------------------------

const SUMMARY = [
    {
        title: '100% Original',
        description: 'Chocolate bar candy canes ice cream toffee cookie halvah.',
        icon: 'solar:verified-check-bold',
    },
    {
        title: '10 Day Replacement',
        description: 'Marshmallow biscuit donut dragée fruitcake wafer.',
        icon: 'solar:clock-circle-bold',
    },
    {
        title: 'Year Warranty',
        description: 'Cotton candy gingerbread cake I love sugar sweet.',
        icon: 'solar:shield-check-bold',
    },
];

// ----------------------------------------------------------------------

type Props = {
    id: string;
};

export default function VendorDetailsView({ id }: Props) {
    const { t } = useTranslate();

    const { vendor, vendorLoading, vendorError } = useGetVendor(id);

    const settings = useSettingsContext();

    const [currentTab, setCurrentTab] = useState('overview');

    const [is_active, setIsActive] = useState('');

    useEffect(() => {
        if (vendor) {
            setIsActive(vendor?.is_active);
        }
    }, [vendor]);

    const handleChangePublish = useCallback((newValue: string) => {
        setIsActive(newValue);
    }, []);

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
                return <Box >tour_list</Box>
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
                        startIcon={<Iconify icon="mingcute:add-line" />}
                    >
                        New vendor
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
