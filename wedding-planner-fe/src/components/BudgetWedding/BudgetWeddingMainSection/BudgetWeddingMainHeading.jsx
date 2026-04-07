/* eslint-disable indent */
import { Box, Stack, useMediaQuery } from "@mui/material";
import StyledText from "@src/components/Global/Mui/StyledText";
import { COLORS } from "@src/lib/constants/colors";
import { globalStyles } from "@src/theme/Global.styles";
import { formatPrice } from "@src/utils/commonFn";
import { useMemo } from "react";

function BudgetWeddingMainHeading({ range }) {
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  const title = useMemo(
    () =>
      parseInt(range?.maxRange, 10) > 0
        ? `Wedding Vendors from ₹${range?.minRange} to ${formatPrice(
            range?.maxRange
          )}`.toLowerCase()
        : "Find the Perfect Wedding Vendors for Your Special Day".toLowerCase(),
    [range]
  );
  const highlights = useMemo(() => {
    const temp = [];

    // if (range.maxRange) {
    //   temp.push(
    //     {
    //       color: COLORS.GLOBAL.SECONDARY2,
    //       text: `₹${range?.minRange}`,
    //       props: {
    //         as: "span",
    //         variant: "h4",
    //         textTransform: "capitalize",
    //       },
    //     },
    //     {
    //       color: COLORS.GLOBAL.SECONDARY2,
    //       text: `${formatPrice(range?.maxRange)}`,
    //       props: {
    //         as: "span",
    //         variant: "h4",
    //         textTransform: "capitalize",
    //       },
    //     }
    //   );
    //   return temp;
    // }
    temp.push({
      color: COLORS.GLOBAL.SECONDARY2,
      text: "Your Special Day" || " ",
      props: {
        as: "span",
        variant: "h4",
        textTransform: "capitalize",
      },
    });
    return temp;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [range]);

  return (
    <Box>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="center"
        gap={isSDown ? 1 : 2}
        width="100%"
        css={globalStyles.headingWrapper}
      >
        <StyledText
          variant="h4"
          textTransform="capitalize"
          title={title}
          color={COLORS.GLOBAL.WHITE}
          textAlign="center"
          highlights={highlights}
        />
      </Stack>
    </Box>
  );
}

export default BudgetWeddingMainHeading;
