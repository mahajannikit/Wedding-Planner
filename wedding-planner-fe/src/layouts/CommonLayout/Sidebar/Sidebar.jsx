import { Box, Divider, Drawer, Stack, useMediaQuery } from "@mui/material";
import NextLink from "next/link";
import { usePathname } from "next/navigation";

// import { Scrollbar } from "@components/Global/ScrollBar/Scrollbar";
import { Key, Launch, MeetingRoom } from "@mui/icons-material";
import { ROUTES } from "@src/lib/constants/routes";
import { useDispatch, useSelector } from "react-redux";
import {
  selectUserData,
  selectUserRole,
  toggleChangePasswordModal,
} from "@src/store/slices/auth.slice";
import { resetVendorData } from "@src/store/slices/vendorsData.slice";
import { useRouter } from "next/router";
import { userType } from "@src/lib/constants/auth.constants";
import ErrorService from "@src/services/errorService";
import { signOutThunk } from "@src/store/thunk/auth.thunk";
import { useCallback } from "react";
import SidebarItem from "./SidebarItem";
import { styles } from "./sidebar.styles";

export default function SideBar(props) {
  const { open, onClose, sideBarData } = props;
  const pathname = usePathname();
  const router = useRouter();

  const user = useSelector(selectUserData);
  const userRole = useSelector(selectUserRole);

  const dispatch = useDispatch();
  const lgUp = useMediaQuery((theme) => theme.breakpoints.up("lg"));
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  const OpenCustomerView = () => {
    if (user?.activeStatus === "active") {
      window.open(`${ROUTES.VENDOR.DETAILS}/${user.vendorSlug}`, "_blank");
    } else {
      ErrorService.sendWarnMessage("Your profile is not active, can't check customer view");
    }
  };
  const openChangePasswordModal = () => {
    dispatch(toggleChangePasswordModal(true));
  };

  const handleSignOut = useCallback(async () => {
    if (userRole === userType.VENDOR) {
      dispatch(resetVendorData());
    }
    dispatch(signOutThunk());

    router.push(userRole === userType.ADMIN ? ROUTES.ADMIN.LOGIN : ROUTES.VENDOR.LOGIN);
  }, [dispatch, router, userRole]);

  const isNavigationActive = (itemPath) =>
    pathname === itemPath || pathname.endsWith(`${itemPath}/`);

  const mobileSidebarData = [
    {
      ...(userRole === userType.VENDOR && {
        title: "Customer View",
        handleClick: OpenCustomerView,
        icon: <Launch />,
      }),
    },
    {
      title: "Change Password",
      handleClick: openChangePasswordModal,
      icon: <Key />,
    },
    {
      title: "Logout",
      handleClick: handleSignOut,
      icon: <MeetingRoom />,
    },
  ];

  const content = (
    <Stack height="100%">
      <Box css={styles.logoWrapper}>
        <Box
          component={NextLink}
          href="/"
          sx={{
            display: "inline-flex",
          }}
        >
          <img src="/assets/images/logo/logoText.png" alt="logo" />
        </Box>
      </Box>
      <Divider />
      <Box component="nav" css={styles.listItemWrapper}>
        <Stack component="ul" spacing={0.5} css={styles.listItemWrapperUl}>
          {sideBarData.map((item) => {
            const active = isNavigationActive(item?.path);

            return (
              <SidebarItem
                active={active}
                disabled={item.disabled}
                external={item.external}
                icon={item.icon}
                key={item.title}
                path={item.path ? `${item.path}` : null}
                title={item.title}
                subItems={item.subItems}
              />
            );
          })}
        </Stack>
        {isSDown && (
          <Stack component="ul" spacing={0.5} css={styles.listItemWrapperUl}>
            {mobileSidebarData.map((item) => {
              const active = item.path ? pathname.includes(item.path) : false;

              return (
                <SidebarItem
                  active={active}
                  disabled={item.disabled}
                  external={item.external}
                  icon={item.icon}
                  key={item.title}
                  path={item.path ? `${item.path}` : null}
                  title={item.title}
                  subItems={item.subItems}
                  handleClick={item.handleClick}
                />
              );
            })}
          </Stack>
        )}
      </Box>
    </Stack>
  );

  if (lgUp) {
    return (
      <Drawer
        anchor="left"
        open
        PaperProps={{
          sx: {
            backgroundColor: "primary.main",
            color: "common.white",
            width: 280,
          },
        }}
        variant="permanent"
      >
        {content}
      </Drawer>
    );
  }

  return (
    <Drawer
      anchor="left"
      onClose={onClose}
      open={open}
      PaperProps={{
        sx: {
          backgroundColor: "primary.main",
          color: "common.white",
          width: 280,
        },
      }}
      sx={{ zIndex: (theme) => theme.zIndex.appBar + 100 }}
      variant="temporary"
    >
      {content}
    </Drawer>
  );
}
