import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { SPACING } from "@src/lib/constants/spacing";
import { FONT_SIZES } from "@src/lib/constants/typography";

export const styles = {
  tag: {
    cursor: "auto",
    height: "auto",
    "&:hover, &:focus": {
      background: COLORS.GLOBAL.SECONDARY2,
      "& .MuiChip-label": {
        color: COLORS.GLOBAL.PRIMARY1,
      },
      "& svg": {
        color: COLORS.GLOBAL.PRIMARY1,
      },
    },
  },
  dividerWrapper: {
    marginBottom: SPACING.SIZE_32,
  },
  sectionWrapper: {
    position: "sticky",
    top: "65px",
    zIndex: 1100,
    backgroundColor: COLORS.GLOBAL.WHITE,

    [MQ.S]: {
      top: "78px",
    },
  },
  searchTextField: {
    width: "100%",
    [MQ.M]: {
      width: "65%",
    },
    [MQ.L]: {
      width: "40%",
    },
  },
  sortByTextField: {
    width: "100%",
    [MQ.M]: {
      width: "40%",
    },
  },
  drawerWrapper: {
    padding: SPACING.SIZE_16,
    marginTop: "65px",
    height: "auto",

    [MQ.XS]: {
      width: 312,
    },
    [MQ.S]: {
      marginTop: "80px",
    },
    [MQ.M]: {
      width: 350,
    },
    [MQ.L]: {
      width: 400,
    },
  },
  HeadingWrapper: {
    "& h4": {
      color: COLORS.GLOBAL.PRIMARY1,
    },
  },
  queryListWrapper: {},
  ItemWrapper: {
    cursor: "pointer",
    "& p": {
      color: COLORS.GLOBAL.PRIMARY2,
    },
    "& .MuiFormGroup-root .MuiFormControlLabel-root .MuiTypography-root": {
      opacity: 0.7,
      fontSize: FONT_SIZES.small,
    },
  },
  closeButton: {
    "&:hover": {
      background: COLORS.GLOBAL.PRIMARY1,
      color: COLORS.GLOBAL.WHITE,
    },
  },
  queryCardDelete: {
    "&:hover": {
      backgroundColor: COLORS.PRIMARY.light,
      "& svg": {
        color: COLORS.PRIMARY.contrastText,
      },
    },
  },
  cardContent: {
    padding: `${SPACING.SIZE_16} !important`,
  },
  buttonStack: {
    position: "sticky",
    bottom: 0,
    // padding:SPACING.SIZE_04,
    paddingBottom: SPACING.SIZE_16,
    backgroundColor: COLORS.GLOBAL.WHITE,
  },
};
