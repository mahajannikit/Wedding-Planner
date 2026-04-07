import WeddingTalesContainer from "@src/components/WeddingTales/WeddingTalesContainer/WeddingTales.container";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import { getAllWeddingTales } from "@src/services/api/weddingTales.service";
import { wrapper } from "@src/store";
import Head from "next/head";

export const getServerSideProps = wrapper.getServerSideProps((store) => async (context) => {
  const { cities, weddingThemes, weddingCultures } = store.getState().siteGlobals;
  const { query } = context;
  let city = null;
  let weddingTheme = null;
  let weddingCulture = null;

  if (query?.city) {
    city = cities.find((cityData) => cityData.name.toLowerCase() === query.city);
  }

  if (query?.weddingTheme) {
    weddingTheme = weddingThemes.find(
      (weddingThemeData) => weddingThemeData.categorySlug === query.weddingTheme
    );
  }

  if (query?.weddingCulture) {
    weddingCulture = weddingCultures.find(
      (weddingCultureData) => weddingCultureData.categorySlug === query.weddingCulture
    );
  }

  const props = {
    latestWeddingTales: [],
    latestWeddingTalesCount: 0,
    weddingCulture: null,
    weddingTheme: null,
    city: null,
    error: null,
  };

  const response = await getAllWeddingTales({
    queryParams: {
      limit: 10,
      page: 1,
    },
    body: {
      ...(city?._id ? { weddingCities: [city._id] } : {}),
      ...(weddingTheme?._id ? { weddingThemes: [weddingTheme._id] } : {}),
      ...(weddingCulture?._id ? { weddingCultures: [weddingCulture._id] } : {}),
    },
  });

  if (!response?.code) {
    props.error = response;
    return { props };
  }

  props.latestWeddingTales = response?.result?.data || [];
  props.latestWeddingTalesCount = response?.result?.totalCount || 0;
  props.weddingCulture = weddingCulture;
  props.weddingTheme = weddingTheme;
  props.city = city;

  return { props };
});

function WeddingTalesPage(props) {
  return (
    <>
      <Head>
        <title>Wedding Tales</title>
      </Head>
      <WeddingTalesContainer {...props} />
    </>
  );
}

WeddingTalesPage.getLayout = (page) => <UserLayoutContainer>{page}</UserLayoutContainer>;

export default WeddingTalesPage;
