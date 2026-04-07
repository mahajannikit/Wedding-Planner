import { useRouter } from "next/router";
import { useState } from "react";
// import NotificationsIcon from "@mui/icons-material/Notifications";
import MenuIcon from "@mui/icons-material/Menu";
import {
  Avatar,
  // Badge,
  Box,
  Button,
  IconButton,
  Paper,
  Stack,
  SvgIcon,
  Tooltip,
  Typography,
  useMediaQuery,
} from "@mui/material";

import usePopover from "@hooks/usePopover";
import { selectUserData, selectUserRole } from "@src/store/slices/auth.slice";
import { useSelector } from "react-redux";
import { RADIUS } from "@src/lib/constants/radius";
import { KeyboardArrowDown, Launch } from "@mui/icons-material";
import { COLORS } from "@src/lib/constants/colors";
import { transformImagePath } from "@src/utils/commonFn";
import { ROUTES } from "@src/lib/constants/routes";

import AccountPopover from "./AccountPopover";
import { styles } from "./nav.styles";
import NotificationPopover from "./NotificationPopover";

const SIDE_NAV_WIDTH = 280;

const routesHeadings = {
  "/vendor-panel/insights": "Insights",
  "/vendor-panel/personal-info": "Personal Information",
  "/vendor-panel/subscription": "Subscription Details",
  "/vendor-panel/reviews": "Manage Reviews",
  "/vendor-panel/enquiries": "Customer Enquiries",
};

function getCustomHeadingForPath(currentPath) {
  return routesHeadings[currentPath] || "Default Heading";
}

function NavBar({ onNavOpen, vendorNavBar }) {
  const { asPath } = useRouter();

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      message: "New Vendor Added",
      date: new Date(),
    },
    {
      id: 2,
      message: "Vendor update request",
      date: new Date(),
    },
  ]);
  const user = useSelector(selectUserData);
  const userRole = useSelector(selectUserRole);
  const lgUp = useMediaQuery((theme) => theme.breakpoints.up("lg"));
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  const accountPopover = usePopover();

  // Your notifications
  const [notificationAnchorEl, setNotificationAnchorEl] = useState(null);

  // Handles for notification click and close
  // const handleNotificationClick = (event) => setNotificationAnchorEl(event.currentTarget);

  const handleNotificationClose = () => setNotificationAnchorEl(null);

  const handleNotificationListItemClick = (notification) => {
    // eslint-disable-next-line no-console
    console.log("notification: ", notification);
    handleNotificationClose();
  };
  const clearNotifications = () => {
    setNotifications([]);
    handleNotificationClose();
  };

  const getName = () => {
    if (user?.businessName) {
      return user?.businessName;
    }
    return user?.firstName;
  };

  const getProfileImage = () => {
    if (user?.profileImage) {
      return transformImagePath(user.profileImage);
    }
    return "/assets/images/user.png";
  };

  const heading = getCustomHeadingForPath(asPath);

  const OpenCustomerView = () => {
    window.open(`${ROUTES.VENDOR.DETAILS}/${user.vendorSlug}`, "_blank");
  };

  return (
    <>
      <Box
        component="header"
        sx={{
          backdropFilter: "blur(6px)",
          backgroundColor: COLORS.GLOBAL.WHITE,
          // backgroundColor: (theme) => alpha(theme.palette.background.default, 0.8),
          position: "sticky",
          left: {
            lg: `${SIDE_NAV_WIDTH}px`,
          },
          top: 0,
          width: {
            lg: `calc(100% - ${SIDE_NAV_WIDTH}px)`,
          },
          zIndex: (theme) => theme.zIndex.appBar,
        }}
      >
        <Stack
          alignItems="center"
          direction="row"
          justifyContent="space-between"
          spacing={2}
          css={styles.navWrapper}
        >
          <Stack alignItems="center" direction="row" spacing={2}>
            {!lgUp && (
              <IconButton onClick={onNavOpen}>
                <SvgIcon fontSize="small">
                  <MenuIcon />
                </SvgIcon>
              </IconButton>
            )}
            {vendorNavBar && (
              <Stack
                direction={{ xs: "column", sm: "row" }}
                alignItems={{ xs: "flex-start", sm: "center" }}
                spacing={2}
              >
                <Typography
                  variant={!isSDown ? "h3" : "h4"}
                  lineHeight={1}
                  fontWeight={400}
                  flex={0}
                >
                  {heading}
                </Typography>
                {!isSDown && (
                  <Tooltip
                    title={
                      user?.activeStatus === "active"
                        ? "Check how customer will see your profile"
                        : "Your profile is not active, can't check customer view"
                    }
                  >
                    <span>
                      <Button
                        disabled={user?.activeStatus !== "active"}
                        size="small"
                        variant="outlined"
                        endIcon={<Launch />}
                        onClick={OpenCustomerView}
                      >
                        Customer View
                      </Button>
                    </span>
                  </Tooltip>
                )}
              </Stack>
            )}
          </Stack>
          <Stack alignItems="center" direction="row" spacing={2}>
            {/* <Tooltip title="Notifications">
              <IconButton onClick={handleNotificationClick}>
                <Badge badgeContent={4} color="success" variant="dot">
                  <NotificationsIcon />
                </Badge>
              </IconButton>
            </Tooltip> */}
            {!isSDown && (
              <Stack
                component={Paper}
                direction="row"
                alignItems="center"
                justifyContent="center"
                spacing={1}
                elevation={2}
                p={0.5}
                borderRadius={RADIUS.RADIUS_20}
                onClick={accountPopover.handleOpen}
                ref={accountPopover.anchorRef}
                className="avatar-wrapper"
              >
                <Avatar src={getProfileImage()} />
                <Stack direction="column" elevation={2}>
                  <Typography variant="p6" gutterBottom>
                    {getName()}
                  </Typography>
                  <Box css={styles.tag}>
                    <Typography variant="p6">{userRole}</Typography>
                  </Box>
                </Stack>
                <KeyboardArrowDown fontSize="small" />
              </Stack>
            )}
          </Stack>
        </Stack>
      </Box>
      <NotificationPopover
        anchorEl={notificationAnchorEl}
        handleClose={handleNotificationClose}
        notifications={notifications}
        handleListItemClick={handleNotificationListItemClick}
        clearNotifications={clearNotifications}
      />
      {!isSDown && (
        <AccountPopover
          anchorEl={accountPopover.anchorRef.current}
          open={accountPopover.open}
          onClose={accountPopover.handleClose}
        />
      )}
    </>
  );
}

export default NavBar;
