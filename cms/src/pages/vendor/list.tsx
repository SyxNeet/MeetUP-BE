import { Helmet } from 'react-helmet-async';

import { VendorListView } from 'src/sections/vendor/view';

// ----------------------------------------------------------------------

export default function ShopPage() {
  return (
    <>
      <Helmet>
        <title> Product: Vendor</title>
      </Helmet>

      <VendorListView />
    </>
  );
}
