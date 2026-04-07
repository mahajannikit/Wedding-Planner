/* eslint-disable react/jsx-filename-extension */
import BarChartIcon from "@mui/icons-material/BarChart";
import { Email, Person, Reviews, Payment, EventAvailable } from "@mui/icons-material";
import { ROUTES } from "@src/lib/constants/routes";

export const vendorSideBarData = [
  {
    title: "Personal Info",
    path: ROUTES.VENDOR_PANEL.PERSONAL_INFO,
    icon: <Person />,
  },
  {
    title: "Insights",
    path: ROUTES.VENDOR_PANEL.INDEX,
    icon: <BarChartIcon />,
  },

  {
    title: "Subscription",
    path: ROUTES.VENDOR_PANEL.SUBSCRIPTION,
    icon: <Payment />,
  },
  {
    title: "Reviews",
    path: ROUTES.VENDOR_PANEL.REVIEWS,
    icon: <Reviews />,
  },
  {
    title: "Enquiries",
    path: ROUTES.VENDOR_PANEL.ENQUIRIES,
    icon: <Email />,
  },
  {
    title: "Wedding plans",
    path: ROUTES.VENDOR_PANEL.WEDDING_PLANS,
    icon: <EventAvailable />,
  },
];
