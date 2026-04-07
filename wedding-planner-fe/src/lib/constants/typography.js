import { MQ } from "./breakpoints";

export const FONT_SIZES = {
  xxLarge: "39px",
  xLarge: "31px",
  large: "25px",
  medium: "20px",
  normal: "16px",
  small: "14px",
  xSmall: "10px",
};

export const LINE_HEIGHT = {
  xxLarge: "74.73px",
  xLarge: "59.48px",
  large: "47.28px",
  medium: "30.5px",
  normal: "24.4px",
  small: "19.83px",
  xSmall: "15.25px",
};

export const FONT_WEIGHT = {
  bolder: "900",
  bold: "800",
  semiBold: "600",
  medium: "500",
  regular: "400",
  light: "300",
  extraLight: "200",
};

export const FONT_FAMILY = {
  bodoniModa: "'Noto Serif', serif",
  josefinSans: "'Noto Sans', sans-serif",
};

export const fontStyles = (fontSize, lineHeight = 1.5) => ({
  fontSize: `${fontSize / 16}rem`,
  lineHeight,
});

export const typographyStyles = {
  primaryHeadline: {
    base: {
      ...fontStyles(31, 1.5),
    },
    M: {
      ...fontStyles(39, 1.5),
    },
  },
  secondaryHeadline: {
    base: {
      ...fontStyles(20, "38.13px"),
    },
    M: {
      ...fontStyles(25, "47.28px"),
    },
    L: {
      ...fontStyles(31, 1.5),
    },
  },
  tertiaryHeadline: {
    base: {
      ...fontStyles(20, "38.13px"),
    },
    M: {
      ...fontStyles(25, "47.28px"),
    },
  },
};

export const typography = {
  bodyExtraLarge: [
    fontStyles(39, 1.5),
    {
      fontFamily: "'Noto Sans', sans-serif",
      fontWeight: "normal",
    },
  ],
  bodyLarge: [
    fontStyles(31, 1.5),
    {
      fontFamily: "'Noto Sans', sans-serif",
      fontWeight: "normal",
    },
  ],
  bodyMedium: [
    fontStyles(25, 1.5),
    {
      fontFamily: "'Noto Sans', sans-serif",
      fontWeight: "normal",
    },
  ],
  bodyLabel: [
    fontStyles(20, 1.5),
    {
      fontFamily: "'Noto Sans', sans-serif",
      fontWeight: "normal",
    },
  ],
  bodyCopy: [
    fontStyles(16, 1.5),
    {
      fontFamily: "'Noto Sans', sans-serif",
      fontWeight: "normal",
    },
  ],
  eyebrow: [
    fontStyles(14, 1.5),
    {
      fontFamily: "'Noto Sans', sans-serif",
      fontWeight: "normal",
    },
  ],
  heading4: [
    fontStyles(20, "38.13px"),
    {
      fontFamily: "'Noto Serif', serif",
      fontWeight: 700,
    },
  ],
  heading5: [
    fontStyles(16, "30.5px"),
    {
      fontFamily: "'Noto Serif', serif",
      fontWeight: 700,
    },
  ],
  heading6: [
    fontStyles(14, "24.4px"),
    {
      fontFamily: "'Noto Serif', serif",
      fontWeight: 700,
    },
  ],
  primaryHeadline: [
    typographyStyles.primaryHeadline.base,
    {
      [MQ.M]: typographyStyles.primaryHeadline.M,
    },
  ],
  secondaryHeadline: [
    typographyStyles.secondaryHeadline.base,
    {
      [MQ.M]: typographyStyles.secondaryHeadline.M,
      [MQ.L]: typographyStyles.secondaryHeadline.L,
    },
  ],
  tertiaryHeadline: [
    typographyStyles.tertiaryHeadline.base,
    {
      [MQ.M]: typographyStyles.tertiaryHeadline.M,
    },
  ],
};
