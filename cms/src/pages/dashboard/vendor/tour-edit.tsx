import { Helmet } from 'react-helmet-async';

import { useParams } from 'src/routes/hooks';

import VendorTourEditView from 'src/sections/vendor/tour/tour-edit-view';

// ----------------------------------------------------------------------

export default function VendorTourEditPage() {
    const params = useParams();

    const { vendorId, id } = params;

    return (
        <>
            <Helmet>
                <title> Dashboard: Vendor Tour Edit</title>
            </Helmet>

            <VendorTourEditView id={`${id}`} vendorId={`${vendorId}`} />
        </>
    );
}
