import { Box } from "@mui/material";
import dynamic from "next/dynamic";

import withoutAuth from "@src/hocs/withoutAuth";
import QueryListDrawer from "@src/components/Global/QueryListDrawer/QueryListDrawer";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeFromQueryList,
  resetQueryList,
  selectQueryList,
} from "@src/store/slices/queryList.slice";

import { useRaiseQueryAdmin } from "@src/services/api/query.service";
import { selectUserData } from "@src/store/slices/auth.slice";
import { ROUTES } from "@src/lib/constants/routes";
import Loading from "@src/components/Global/Loading/Loading";
import Header from "../Header/Header";

const Footer = dynamic(() => import("../Footer/Footer"), {
  ssr: false,
});

function UserLayoutContainer({ children, hideFooter }) {
  const { mutateAsync: raiseAdminQuery, isPending: loading } = useRaiseQueryAdmin();
  const userData = useSelector(selectUserData);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const queryList = useSelector(selectQueryList);
  const dispatch = useDispatch();

  const deleteVendorFromList = (_id) => {
    const updatedList = queryList.filter((query) => query?._id !== _id);
    dispatch(removeFromQueryList([...updatedList]));
  };
  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };
  const clearQueryList = () => {
    dispatch(resetQueryList());
    toggleDrawer(!toggleDrawer);
  };
  const raiseAllQuery = async () => {
    const payload = {
      queryType: "budgetWedding",
      queryData: {
        message: `${userData.firstName} ${userData.lastName} has raised budget wedding enquiry for the listed vendors.`,
      },
      userInfo: {
        userId: userData?._id,
        email: userData.email,
        communicationPreference: "number",
        phoneNumber: `+91${userData?.phoneNumber}`,
      },
      budgetWeddingVendors: queryList.map((vendor) => vendor._id),
    };

    const vendorList = queryList.map((queryVendor) => ({
      vendorName: queryVendor?.businessName,
      vendorDetailUrl: `${ROUTES.VENDOR.DETAILS}/${queryVendor.vendorSlug}`,
    }));

    await raiseAdminQuery({
      vendorList,
      payload,
    });
    clearQueryList();
  };
  return (
    <Box component="main">
      <Header queryList={queryList} toggleDrawer={toggleDrawer} />
      <Box marginTop={{ xs: "65px", sm: "80px" }}>{children}</Box>
      {!hideFooter && <Footer />}
      <QueryListDrawer
        isOpen={drawerOpen}
        queryList={queryList || []}
        toggleDrawer={toggleDrawer}
        deleteFromList={deleteVendorFromList}
        clearQueryList={clearQueryList}
        loading={loading}
        raiseQuery={raiseAllQuery}
      />
      {loading && <Loading isOpen={loading} />}
    </Box>
  );
}

export default UserLayoutContainer;

export const UserLayoutWithoutAuthContainer = withoutAuth((props) => {
  const { children, hideFooter } = props;

  return <UserLayoutContainer hideFooter={hideFooter}>{children}</UserLayoutContainer>;
});
