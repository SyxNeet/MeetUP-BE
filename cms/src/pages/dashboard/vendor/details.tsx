import { Helmet } from 'react-helmet-async';

import { useParams } from 'src/routes/hooks';

import VendorDetailsView from 'src/sections/vendor/view/vendor-detail-view';

// ----------------------------------------------------------------------

export default function ProductDetailsPage() {
  const params = useParams();

  const { id } = params;

  return (
    <>
      <Helmet>
        <title> Dashboard: Product Details</title>
      </Helmet>

      <VendorDetailsView id={`${id}`} />
    </>
  );
}
