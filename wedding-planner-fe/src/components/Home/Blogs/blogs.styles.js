import { SPACING } from "@src/lib/constants/spacing";

export const styles = {
  blogsCardWrapper: {
    marginTop: SPACING.SIZE_32,
  },
  gridItem: {
    "&:not(:last-child)": {
      // paddingRight: SPACING.SIZE_16,
    },
  },
};
