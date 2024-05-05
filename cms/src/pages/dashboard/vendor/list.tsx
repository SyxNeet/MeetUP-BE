import { Helmet } from 'react-helmet-async';

import { VendorListView } from 'src/sections/vendor/view';

// ----------------------------------------------------------------------

export default function ProductListPage() {
  return (
    <>
      <Helmet>
        <title> Dashboard: Vendor List</title>
      </Helmet>

      <VendorListView />
    </>
  );
}
