import { useCallback } from "react";
import { useRouter } from "next/router";
import { Box, Divider, MenuItem, MenuList, Popover, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import {
  selectUserData,
  selectUserRole,
  toggleChangePasswordModal,
} from "@src/store/slices/auth.slice";
import { userType } from "@src/lib/constants/auth.constants";
import { ROUTES } from "@src/lib/constants/routes";
import { resetVendorData } from "@src/store/slices/vendorsData.slice";
import { signOutThunk } from "@src/store/thunk/auth.thunk";

function AccountPopover(props) {
  const { anchorEl, onClose, open } = props;
  const userRole = useSelector(selectUserRole);
  const userData = useSelector(selectUserData);
  const router = useRouter();
  const dispatch = useDispatch();
  const openChangePasswordModal = () => {
    dispatch(toggleChangePasswordModal(true));
  };

  const handleSignOut = useCallback(async () => {
    onClose?.();
    if (userRole === userType.VENDOR) {
      dispatch(resetVendorData());
    }
    dispatch(signOutThunk());
    router.push(userRole === userType.ADMIN ? ROUTES.ADMIN.LOGIN : ROUTES.VENDOR.LOGIN);
  }, [onClose, dispatch, router, userRole]);

  const getName = () => {
    if (userData?.businessName) {
      return userData?.businessName;
    }
    return userData?.firstName;
  };

  return (
    <Popover
      anchorEl={anchorEl}
      anchorOrigin={{
        horizontal: "left",
        vertical: "bottom",
      }}
      onClose={onClose}
      open={open}
      PaperProps={{ sx: { width: 200 } }}
    >
      <Box
        sx={{
          py: 1.5,
          px: 2,
        }}
      >
        <Typography variant="overline">Account</Typography>
        <Typography color="text.secondary" variant="body2">
          {getName()}
        </Typography>
      </Box>
      <Divider />
      <MenuList
        disablePadding
        dense
        sx={{
          p: "8px",
          "& > *": {
            borderRadius: 1,
          },
        }}
      >
        <MenuItem onClick={openChangePasswordModal}>Change Password</MenuItem>
      </MenuList>
      <Divider />
      <MenuList
        disablePadding
        dense
        sx={{
          p: "8px",
          "& > *": {
            borderRadius: 1,
          },
        }}
      >
        <MenuItem onClick={handleSignOut}>Sign out</MenuItem>
      </MenuList>
    </Popover>
  );
}

export default AccountPopover;
