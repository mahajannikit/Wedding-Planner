import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";

export const styles = {
  shareIcon: {
    border: `1px solid ${COLORS.GLOBAL.PRIMARY1}`,
    "& svg": {
      fill: COLORS.GLOBAL.PRIMARY1,
    },
  },
  shareStackWrapper: {
    "& .icon-button": {
      border: `1px solid ${COLORS.PRIMARY.main}`,
    },
    "& svg": {
      width: "20px",
      color: COLORS.GLOBAL.PRIMARY2,

      [MQ.S]: {
        width: "30px",
      },
    },
    "& img": {
      width: "20px",
      [MQ.S]: {
        width: "30px",
      },
    },
  },
};
