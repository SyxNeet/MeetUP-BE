import { Helmet } from 'react-helmet-async';

import TourListView from 'src/sections/tour/view/tour-list-view';

// ----------------------------------------------------------------------

export default function TourListPage() {
    return (
        <>
            <Helmet>
                <title> Dashboard: Tour List</title>
            </Helmet>

            <TourListView />
        </>
    );
}
