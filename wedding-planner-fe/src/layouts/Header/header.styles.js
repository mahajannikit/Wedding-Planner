import { alpha } from "@mui/system";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { FONT_SIZES } from "@src/lib/constants/typography";
import emotionStyled from "@emotion/styled";
import { Box } from "@mui/material";
import { MQ } from "@src/lib/constants/breakpoints";

export const styles = {
  wrapper: {
    backgroundColor: COLORS.GLOBAL.PRIMARY1,
    height: "65px",
    display: "flex",
    top: -2,

    [MQ.S]: {
      height: "80px",
    },
  },
  container: {
    height: "100%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logoWrapper: {
    cursor: "pointer",
    width: 100,
    height: "100%",

    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },
  },
  navLinkWrapper: {
    height: "100%",
    position: "relative",
    flex: 1,
  },
  linkBoxWrapper: {
    cursor: "pointer",
    height: "100%",
    "& a": {
      textDecoration: "none",
    },
    "& p": {
      color: COLORS.SECONDARY.contrastText,
    },
    "&:hover  div.mega-menu": {
      // Show MegaMenu on hover
      display: "block",
    },

    "&:hover div.link-box-container::after": {
      display: "block",
    },

    "&:hover div.link-box-container svg": {
      transform: "rotate(180deg)",
    },
  },
  linkBoxContainer: {
    cursor: "pointer",
    height: "100%",
    position: "relative",

    "& svg": {
      width: 20,
      color: COLORS.SECONDARY.contrastText,
    },
    "&::after": {
      content: "''",
      display: "none",
      position: "absolute",
      width: "100%",
      height: 3,
      backgroundColor: COLORS.GLOBAL.WHITE,
      bottom: 0,
      left: "50%",
      transform: "translateX(-50%)",
    },
  },
  commonButton: {
    backgroundColor: COLORS.GLOBAL.SECONDARY2,

    "&:hover,&:focus": {
      backgroundColor: COLORS.GLOBAL.SECONDARY2,
      opacity: "0.9",
    },
    "& svg": {
      width: 20,
      height: 20,
      color: COLORS.PRIMARY.main,
    },
  },
  loginBtn: {
    "& p": {
      color: COLORS.PRIMARY.main,
    },
  },
  megaMenu: {
    width: "120%",
    display: "none", // Initially hidden
    position: "absolute",
    backgroundColor: COLORS.GLOBAL.WHITE,
    left: "50%",
    top: "100%",
    transform: "translateX(-50%)",
    zIndex: 10,
    padding: SPACING.SIZE_16,
    borderBottomLeftRadius: RADIUS.RADIUS_20,
    borderBottomRightRadius: RADIUS.RADIUS_20,
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",

    [MQ.XL]: {
      width: "100%",
    },
  },
  megaMenuContentWrapper: {
    maxHeight: "500px",
    overflowY: "auto",
  },
  venuesMegaMenuImageGrid: {
    flex: 1,
    height: 400,
    overflowY: "scroll",

    "& ul": {
      margin: 0,
      paddingTop: SPACING.SIZE_16,
    },
  },
  venueMegaMenuImageItem: {
    overflow: "hidden",
    transition: "transform 0.3s ease-in-out",
    cursor: "pointer",

    "&:hover": {
      "& img": {
        transition: "transform .3s ease-in-out",
        transform: "scale(1.2)",
      },
      "& p": {
        textDecoration: "underline",
      },
    },

    "& .MuiImageListItemBar-root": {
      borderTopLeftRadius: RADIUS.RADIUS_20,
      borderTopRightRadius: RADIUS.RADIUS_20,
    },

    "& .MuiImageListItemBar-titleWrap": {
      padding: `${SPACING.SIZE_08} 0`,
    },
  },
  venuesMegaMenuImageGridTitle: {
    background: alpha(COLORS.SECONDARY.main, 0.75),
    textAlign: "center",
    // filter: "blur(10px)",
    "& p": {
      color: COLORS.GLOBAL.WHITE,
    },
  },
  venuesMegaMenuListHeading: {
    borderLeft: "2px solid",
    borderColor: COLORS.GLOBAL.PRIMARY1,
    paddingLeft: SPACING.SIZE_08,
    fontSize: FONT_SIZES.small,
    fontWeight: 400,
    color: `${COLORS.PRIMARY.main} !important`,

    "&:hover": {
      borderColor: COLORS.GLOBAL.PRIMARY2,
    },
  },
  venuesMegaMenuListLinks: {
    paddingLeft: SPACING.SIZE_08,
    "& a": {
      fontSize: FONT_SIZES.small,
    },
  },
  joinUsCard: {
    flex: 1,
    minWidth: "200px",
    borderRadius: RADIUS.RADIUS_20,
    background: COLORS.GLOBAL.SECONDARY2,

    "& p": {
      color: COLORS.PRIMARY.main,
    },
    "&:hover": {
      "& p": {
        textDecoration: "underline",
      },
    },
  },
  vendorsMegaMenuListWrapper: {
    flex: 1,
  },
  megaMenuListWrapper: {
    minHeight: "min-content",
  },
  profileMenu: {
    "& .MuiPaper-root": {
      overflow: "visible",
      filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
      marginTop: SPACING.SIZE_08,
      "&::before": {
        content: '""',
        display: "block",
        position: "absolute",
        top: 0,
        right: 14,
        width: 10,
        height: 10,
        backgroundColor: COLORS.GLOBAL.WHITE,
        transform: "translateY(-50%) rotate(45deg)",
        zIndex: 0,
      },
    },
  },
  avatar: {
    background: COLORS.GLOBAL.SECONDARY2,
    color: COLORS.GLOBAL.PRIMARY1,
    borderRadius: RADIUS.PILL,
    padding: `${SPACING.SIZE_04} ${SPACING.SIZE_08}`,
  },
  tag: {
    background: COLORS.GLOBAL.PRIMARY1,
    padding: `${SPACING.SIZE_02} ${SPACING.SIZE_08}`,
    borderRadius: RADIUS.RADIUS_20,
    textAlign: "center",

    "& p": {
      fontSize: FONT_SIZES.xSmall,
      color: COLORS.GLOBAL.WHITE,
    },
  },
  styledImage: {
    height: "300px",
    cursor: "pointer",
  },
  hamburgerWrapper: {
    width: "30px",
    height: "30px",
  },
  badgeStyle: {
    cursor: "pointer",
    "& svg":{
      color:COLORS.GLOBAL.ACCENT1
    }
  },
};

export const HamBurgerMenuLineOne = emotionStyled(Box)`
  width: 120%;
  height: 3px;
  transition: all 0.3s ease;
  background: ${COLORS.GLOBAL.SECONDARY2};
  opacity:1;
  display:block;
  transform: ${({ open }) => open && "rotate(45deg) translateX(20px)"};
`;

export const HamBurgerMenuLineTwo = emotionStyled(HamBurgerMenuLineOne)`
  width: 90%;
  display: ${({ open }) => (open ? "none" : "block")};
  opacity: ${({ open }) => (open ? "0" : "1")};
`;

export const HamBurgerMenuLineThree = emotionStyled(HamBurgerMenuLineOne)`
  transform: ${({ open }) => open && "rotate(-45deg) translateX(20px)"};
`;
