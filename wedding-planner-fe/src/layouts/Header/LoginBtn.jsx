import { useRouter } from "next/router";
import {
  Avatar,
  Button,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Paper,
  Stack,
  Tooltip,
  Typography,
  useMediaQuery,
} from "@mui/material";
import {
  selectIsAuthenticated,
  selectUserData,
  selectUserRole,
} from "@src/store/slices/auth.slice";
import ReviewsIcon from "@mui/icons-material/Reviews";
import DraftsIcon from "@mui/icons-material/Drafts";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ROUTES } from "@src/lib/constants/routes";
import { transformImagePath } from "@src/utils/commonFn";
import { KeyboardArrowDown, Logout, Person } from "@mui/icons-material";
import { signOutThunk } from "@src/store/thunk/auth.thunk";
import { userType } from "@src/lib/constants/auth.constants";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { styles } from "./header.styles";

function LoginBtn() {
  const lgUp = useMediaQuery((theme) => theme.breakpoints.up("lg"));
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectUserData);
  const userRole = useSelector(selectUserRole);
  const dispatch = useDispatch();

  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    event.stopPropagation();
    if (lgUp) setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const redirectToLogin = () => {
    router.push(ROUTES.HOME.LOGIN);
  };

  const redirectToProfile = () => {
    router.push(ROUTES.HOME.PROFILE);
  };

  const getProfileImage = () => {
    if (user?.profileImage) {
      return transformImagePath(user.profileImage);
    }
    return "/assets/images/user.png";
  };

  const getName = () => {
    if (user?.businessName) {
      return user?.businessName;
    }
    return user?.firstName;
  };

  const redirectToDashboard = () => {
    router.push(userRole === userType.ADMIN ? ROUTES.ADMIN.INDEX : ROUTES.VENDOR_PANEL.INDEX);
  };

  const redirectToWishlist = () => {
    router.push(ROUTES.HOME.WISHLIST);
  };
  const redirectToEnquiry = () => {
    router.push(ROUTES.HOME.ENQUIRY);
  };
  const redirectToReviews = () => {
    router.push(ROUTES.HOME.REVIEWS);
  };

  const handleLogout = async () => {
    dispatch(signOutThunk());
    router.push("/");
  };

  return isAuthenticated ? (
    <>
      <Tooltip title="Account settings">
        <IconButton
          onClick={handleClick}
          size="small"
          aria-controls={open ? "account-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={open ? "true" : undefined}
        >
          <Stack
            css={styles.avatar}
            component={Paper}
            direction="row"
            alignItems="center"
            justifyContent="center"
            spacing={1}
            elevation={2}
            className="avatar-wrapper"
          >
            <Avatar src={getProfileImage()} sx={{ width: 30, height: 30 }} />
            <Stack direction="column" elevation={2}>
              <Typography variant="p6">{getName()}</Typography>
            </Stack>
            {lgUp && <KeyboardArrowDown fontSize="small" />}
          </Stack>
        </IconButton>
      </Tooltip>
      <Menu
        anchorEl={anchorEl}
        id="account-menu"
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        css={styles.profileMenu}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        {userRole === userType.ADMIN || userRole === userType.VENDOR ? (
          <MenuItem onClick={redirectToDashboard}>
            <ListItemIcon>
              <Person fontSize="small" />
            </ListItemIcon>
            Insights
          </MenuItem>
        ) : (
          <>
            <MenuItem onClick={redirectToProfile}>
              <ListItemIcon>
                <Person fontSize="small" />
              </ListItemIcon>
              <StyledPara>Profile</StyledPara>
            </MenuItem>
            <MenuItem onClick={redirectToWishlist}>
              <ListItemIcon>
                <FavoriteIcon fontSize="small" />
              </ListItemIcon>
              <StyledPara>My Wishlist</StyledPara>
            </MenuItem>
            <MenuItem onClick={redirectToEnquiry}>
              <ListItemIcon>
                <DraftsIcon fontSize="small" />
              </ListItemIcon>
              <StyledPara>My Enquiry</StyledPara>
            </MenuItem>
            <MenuItem onClick={redirectToReviews}>
              <ListItemIcon>
                <ReviewsIcon fontSize="small" />
              </ListItemIcon>
              <StyledPara>My Reviews</StyledPara>
            </MenuItem>
          </>
        )}

        <MenuItem onClick={handleLogout}>
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          <StyledPara>Logout</StyledPara>
        </MenuItem>
      </Menu>
    </>
  ) : (
    <Button
      variant="contained"
      css={[styles.commonButton, styles.loginBtn]}
      onClick={redirectToLogin}
    >
      <Typography variant="p5">Login</Typography>
    </Button>
  );
}

export default LoginBtn;
