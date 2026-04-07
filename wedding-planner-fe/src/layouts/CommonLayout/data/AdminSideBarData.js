/* eslint-disable react/jsx-filename-extension */
import BarChartIcon from "@mui/icons-material/BarChart";
import LocationCity from "@mui/icons-material/LocationCity";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import CategoryIcon from "@mui/icons-material/Category";
import TuneIcon from "@mui/icons-material/Tune";
import TagIcon from "@mui/icons-material/Tag";
import PlaylistAddIcon from "@mui/icons-material/PlaylistAdd";
import GroupIcon from "@mui/icons-material/Group";
import PersonIcon from "@mui/icons-material/Person";
import BookIcon from "@mui/icons-material/Book";
import ReviewsIcon from "@mui/icons-material/Reviews";
import DraftsIcon from "@mui/icons-material/Drafts";
import CakeIcon from "@mui/icons-material/Cake";
import LiveHelpIcon from "@mui/icons-material/LiveHelp";
// import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
// import SettingsIcon from "@mui/icons-material/Settings";
import { CardGiftcard, LocationOn } from "@mui/icons-material";
import { ROUTES } from "@src/lib/constants/routes";

export const adminSideBarData = [
  {
    title: "Home",
    path: ROUTES.ADMIN.INDEX,
    icon: <BarChartIcon />,
  },
  {
    title: "Master",
    icon: <AdminPanelSettingsIcon />,
    subItems: [
      {
        title: "Categories",
        icon: <CategoryIcon />,
        subItems: [
          {
            title: "Vendor Categories",
            path: ROUTES.ADMIN.CATEGORIES_VENDOR_CATEGORIES,
            icon: <PlaylistAddIcon />,
          },
          {
            title: "Blog Categories",
            path: ROUTES.ADMIN.CATEGORIES_BLOG_CATEGORIES,
            icon: <PlaylistAddIcon />,
          },
          {
            title: "Wedding Theme",
            path: ROUTES.ADMIN.CATEGORIES_WEDDING_THEME,
            icon: <PlaylistAddIcon />,
          },
          {
            title: "Wedding Culture",
            path: ROUTES.ADMIN.CATEGORIES_WEDDING_CULTURE,
            icon: <PlaylistAddIcon />,
          },
        ],
      },
      {
        title: "Enquiries",
        path: ROUTES.ADMIN.ENQUIRIES,
        icon: <DraftsIcon />,
      },
      {
        title: "Filters",
        path: ROUTES.ADMIN.FILTERS,
        icon: <TuneIcon />,
      },
      {
        title: "Questions",
        path: ROUTES.ADMIN.QUESTIONS,
        icon: <LiveHelpIcon />,
      },
      {
        title: "Reviews",
        path: ROUTES.ADMIN.REVIEWS,
        icon: <ReviewsIcon />,
      },
      {
        title: "Tags",
        path: ROUTES.ADMIN.TAGS,
        icon: <TagIcon />,
      },
      {
        title: "Invites",
        path: ROUTES.ADMIN.INVITES,
        icon: <CardGiftcard />,
      },
      {
        title: "Locations",
        icon: <LocationCity />,
        subItems: [
          {
            title: "States",
            path: ROUTES.ADMIN.LOCATIONS_STATES,
            icon: <LocationOn />,
          },
          {
            title: "Cities",
            path: ROUTES.ADMIN.LOCATIONS_CITIES,
            icon: <LocationOn />,
          },
        ],
      },
    ],
  },
  {
    title: "Users",
    icon: <GroupIcon />,
    subItems: [
      {
        title: "Vendors",
        path: ROUTES.ADMIN.USERS_VENDORS,
        icon: <PersonIcon />,
      },
      {
        title: "Customers",
        path: ROUTES.ADMIN.USERS_CUSTOMERS,
        icon: <PersonIcon />,
      },
    ],
  },

  {
    title: "Blogs",
    path: ROUTES.ADMIN.BLOG,
    icon: <BookIcon />,
  },
  {
    title: "Real Weddings",
    path: ROUTES.ADMIN.WEDDING_TALES,
    icon: <CakeIcon />,
  },
  // {
  //   title: "Transactions",
  //   path: ROUTES.ADMIN.TRANSACTIONS,
  //   icon: <AccountBalanceIcon />,
  // },
  // {
  //   title: "Settings",
  //   path: ROUTES.ADMIN.SETTINGS,
  //   icon: <SettingsIcon />,
  // },
];
