/* eslint-disable no-unused-vars */
import { AppBar, Badge, Box, Container, Drawer, IconButton, Stack } from "@mui/material";
import { useState } from "react";
import { useRouter } from "next/router";
import {
  HamBurgerMenuLineOne,
  HamBurgerMenuLineThree,
  HamBurgerMenuLineTwo,
  styles,
} from "../header.styles";
import LoginBtn from "../LoginBtn";
import MobileMegaMenuContent from "./MobileMegaMenuContent";

function MobileHeader({ queryList = [], toggleDrawer = () => {} }) {
  const router = useRouter();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };
  const toggleCartDrawer = () => {
    toggleMobileMenu();
    toggleDrawer();
  };
  const redirectToHome = () => {
    router.push("/");
  };

  return (
    <AppBar
      css={styles.wrapper}
      position="fixed"
      sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
    >
      <Container css={styles.container}>
        <IconButton size="large">
          <Stack
            direction="column"
            alignItems="flex-start"
            justifyContent="space-between"
            css={styles.hamburgerWrapper}
            onClick={toggleMobileMenu}
          >
            <HamBurgerMenuLineOne open={isMobileMenuOpen} />
            <HamBurgerMenuLineTwo open={isMobileMenuOpen} />
            <HamBurgerMenuLineThree open={isMobileMenuOpen} />
          </Stack>
        </IconButton>
        <Box css={styles.logoWrapper} onClick={redirectToHome}>
          <img src="/assets/images/logo/logo.png" alt="logo" />
        </Box>
        <Stack direction="row" alignItems="center" justifyContent="center" spacing={2}>
          {/* <IconButton disableRipple css={styles.commonButton}>
            <LocationOn />
          </IconButton> */}

          <LoginBtn handleLoginClick={toggleMobileMenu} />
        </Stack>
      </Container>
      <Drawer
        anchor="left"
        open={isMobileMenuOpen}
        onClose={toggleMobileMenu}
        PaperProps={{
          sx: {
            // backgroundColor: COLORS.GLOBAL.SECONDARY2,
            width: "300px",
          },
        }}
      >
        <MobileMegaMenuContent
          toggleMobileMenu={toggleMobileMenu}
          toggleDrawer={toggleCartDrawer}
          queryList={queryList}
        />
      </Drawer>
    </AppBar>
  );
}

export default MobileHeader;
