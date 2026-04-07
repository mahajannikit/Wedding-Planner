import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { typography } from "@src/lib/constants/typography";

export const styles = {
  wrapper: {
    background: COLORS.GLOBAL.SECONDARY2,
  },
  imageListWrapper: {
    "&.MuiImageList-root": {
      columnCount: "2 !important",

      [MQ.M]: {
        columnCount: "3 !important",
      },

      [MQ.L]: {
        columnCount: "4 !important",
      },
    },
  },
  imageListItem: {
    borderRadius: RADIUS.RADIUS_20,

    "& .MuiImageListItem-img": {
      borderRadius: RADIUS.RADIUS_20,
    },
  },
  avatarChip: {
    width: "50px",
    height: "50px",
    borderRadius: RADIUS.CIRCLE,
    background: COLORS.GLOBAL.WHITE,
    position: "absolute",
    bottom: -20,
    left: 0,
    [MQ.S]: {
      left: -30,
      bottom: 0,
    },
  },
  avatar2: {
    padding: SPACING.SIZE_08,
    background: COLORS.GLOBAL.WHITE,
    borderRadius: RADIUS.RADIUS_20,
    position: "absolute",
    top: "2%",
    left: -5,
    [MQ.S]: {
      top: "2%",
      left: "-5%",
    },
    [MQ.M]: {
      top: "-5%",
      left: "-5%",
    },
  },
  avatar3: {
    top: "unset !important",
    left: "unset !important",
    bottom: "30%",
    right: -5,
    [MQ.S]: {
      right: "-6%",
    },
    [MQ.M]: {
      bottom: "15%",
    },
  },
  dummyLoading: {
    width: "80px",
    borderRadius: RADIUS.RADIUS_20,
    height: "10px",
    background: COLORS.GLOBAL.GRAY_10,

    "&.loading2": {
      width: "60px",
    },
  },
  boxWrapper: {
    flexDirection: "column",
    [MQ.M]: {
      flexDirection: "row",
    },
  },
  contentWrapper: {
    flex: 0.6,
    [MQ.L]: {
      flex: 0.5,
    },
  },
  caption: [
    typography.bodyCopy,
    {
      [MQ.M]: typography.bodyLabel,
    },
  ],
  subTitle: typography.tertiaryHeadline,
  title: {
    "& p.title": [
      typography.bodyMedium,

      {
        "& span": typography.bodyMedium,
        [MQ.M]: [
          typography.bodyLarge,
          {
            "& span": typography.bodyLarge,
          },
        ],
      },
    ],
  },
};
