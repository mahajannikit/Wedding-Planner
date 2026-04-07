import {
  Badge,
  Box,
  Button,
  Divider,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Slide,
  Stack,
  Typography,
} from "@mui/material";
import {
  ArrowBackIosNew,
  ChevronRight,
  East,
  Logout,
  Person,
  ShoppingCartOutlined,
} from "@mui/icons-material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ReviewsIcon from "@mui/icons-material/Reviews";
import DraftsIcon from "@mui/icons-material/Drafts";
import { useState } from "react";
import { generateRandomKey } from "@src/utils/generate.utils";
import StyledImageWithText from "@src/components/Global/Mui/StyledImageWithText";
import { useRouter } from "next/router";
import Lists from "@src/components/Global/Lists/Lists";
import { useDispatch, useSelector } from "react-redux";
import { signOutThunk } from "@src/store/thunk/auth.thunk";
import { selectIsAuthenticated, selectUserRole } from "@src/store/slices/auth.slice";
import { userType } from "@src/lib/constants/auth.constants";
import { ROUTES } from "@src/lib/constants/routes";
import { styles } from "./mobileMegaMenu.styles";
import { useMobileMenuData } from "./useMobileMenuData";

function MobileMegaMenuContent({ toggleMobileMenu, queryList, toggleDrawer }) {
  const router = useRouter();
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const userRole = useSelector(selectUserRole);
  const mainMenuItems = useMobileMenuData();
  const [menuStack, setMenuStack] = useState([{ label: "Main Menu", items: mainMenuItems }]);
  const [transitionDirection, setTransitionDirection] = useState("left");
  const [parentMenuLabel, setParentMenuLabel] = useState("");
  const restrictedUserRole = userRole === userType.VENDOR || userRole === userType.ADMIN;
  const navigateToSubMenu = (item, parentLabel) => {
    setTransitionDirection("left");
    setParentMenuLabel(() => parentLabel);
    setMenuStack(() => [...menuStack, item]);
  };

  const navigateBack = () => {
    setParentMenuLabel("");
    setTransitionDirection("right");
    setMenuStack(menuStack.slice(0, menuStack.length - 1));
  };

  const redirectTo = (href) => {
    toggleMobileMenu();
    router.push(href);
  };

  const handleLogout = () => {
    toggleMobileMenu();
    dispatch(signOutThunk());
    router.push("/");
  };

  const redirectToDashboard = () => {
    router.push(userRole === userType.ADMIN ? ROUTES.ADMIN.INDEX : ROUTES.VENDOR_PANEL.INDEX);
  };

  const redirectToProfile = () => {
    router.push(ROUTES.HOME.PROFILE);
  };
  const redirectToLogin = () => {
    router.push(ROUTES.HOME.LOGIN);
  };

  const renderMenuItems = (items, href) => (
    <Slide in direction={transitionDirection} mountOnEnter unmountOnExit>
      <Box>
        {parentMenuLabel && (
          <Stack
            direction="row"
            px={2}
            py={1}
            justifyContent="space-between"
            alignItems="center"
            onClick={() => redirectTo(href)}
          >
            <Typography variant="h5" fontWeight={500} color="primary" css={styles.parentMenuLabel}>
              {parentMenuLabel}
            </Typography>
            <IconButton color="primary">
              <East fontSize="small" />
            </IconButton>
          </Stack>
        )}
        <List>
          {items.map((item, index) =>
            item.links || item.imageCardData ? (
              <Stack direction="row" px={2} py={1} justifyContent="flex-start" key={item.label}>
                {item.imageCardData ? (
                  <Stack direction="column">
                    <Typography
                      variant="p5"
                      fontWeight="bold"
                      css={styles.venuesMegaMenuListHeading}
                    >
                      {item.label}
                    </Typography>
                    <Box
                      css={styles.styledImage}
                      py={2}
                      onClick={() => redirectTo(item.imageCardData.href)}
                    >
                      <StyledImageWithText
                        imageSrc={item.imageCardData.imageSrc}
                        overlayText={item.imageCardData.label}
                      />
                    </Box>
                  </Stack>
                ) : (
                  <Lists
                    heading={item.label}
                    headingLink={item?.href}
                    links={item.links}
                    customHeadingStyles={styles.venuesMegaMenuListHeading}
                    customLinkStyles={styles.venuesMegaMenuListLinks}
                  />
                )}
              </Stack>
            ) : (
              <>
                <ListItemButton
                  key={generateRandomKey()}
                  onClick={() => item.items && navigateToSubMenu(item, item.label)}
                >
                  <ListItemText primary={item.label} />
                  {item.items && <ChevronRight color="primary" />}
                </ListItemButton>
                {items.length - 1 !== index && <Divider />}
              </>
            )
          )}
        </List>
      </Box>
    </Slide>
  );
  const redirectToWishlist = () => {
    router.push(ROUTES.HOME.WISHLIST);
  };
  const redirectToEnquiry = () => {
    router.push(ROUTES.HOME.ENQUIRY);
  };
  const redirectToReviews = () => {
    router.push(ROUTES.HOME.REVIEWS);
  };
  return (
    <Stack direction="column" justifyContent="space-between" css={styles.wrapper}>
      <Stack>
        {menuStack.length > 1 && (
          <Button
            css={styles.backButton}
            size="small"
            variant="text"
            startIcon={<ArrowBackIosNew fontSize="small" />}
            onClick={navigateBack}
          >
            Back to main menu
          </Button>
        )}
        {renderMenuItems(
          menuStack[menuStack.length - 1].items,
          menuStack[menuStack.length - 1].href
        )}
      </Stack>
      {menuStack.length === 1 && (
        <Box>
          <List>
            {
              // eslint-disable-next-line no-nested-ternary
              isAuthenticated ? (
                userRole === userType.ADMIN || userRole === userType.VENDOR ? (
                  <ListItemButton onClick={redirectToDashboard}>
                    <ListItemIcon>
                      <Person fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Dashboard" />
                  </ListItemButton>
                ) : (
                  <ListItemButton onClick={redirectToProfile}>
                    <ListItemIcon>
                      <Person fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Profile" />
                  </ListItemButton>
                )
              ) : (
                <ListItemButton onClick={redirectToLogin}>
                  <ListItemIcon>
                    <Person fontSize="small" />
                  </ListItemIcon>
                  <ListItemText primary="Login" />
                </ListItemButton>
              )
            }
            {isAuthenticated && (
              <>
                {!restrictedUserRole && (
                  <>
                    <ListItemButton onClick={toggleDrawer}>
                      <ListItemIcon>
                        <Badge badgeContent={queryList.length || 0} color="secondary">
                          <ShoppingCartOutlined />
                        </Badge>
                      </ListItemIcon>
                      <ListItemText primary="Vendor Enquiry List" />
                    </ListItemButton>
                    <ListItemButton onClick={redirectToWishlist}>
                      <ListItemIcon>
                        <FavoriteIcon fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary="My Wishlist" />
                    </ListItemButton>
                    <ListItemButton onClick={redirectToEnquiry}>
                      <ListItemIcon>
                        <DraftsIcon fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary="My Enquires" />
                    </ListItemButton>
                    <ListItemButton onClick={redirectToReviews}>
                      <ListItemIcon>
                        <ReviewsIcon fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary="My Reviews" />
                    </ListItemButton>
                  </>
                )}
                <ListItemButton onClick={handleLogout}>
                  <ListItemIcon>
                    <Logout />
                  </ListItemIcon>
                  <ListItemText primary="Logout" />
                </ListItemButton>
              </>
            )}
          </List>
        </Box>
      )}
    </Stack>
  );
}

export default MobileMegaMenuContent;
