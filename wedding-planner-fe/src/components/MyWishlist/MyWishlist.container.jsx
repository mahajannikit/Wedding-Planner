import { Container, Stack, useMediaQuery } from "@mui/material";
import { SectionWrapper, globalStyles } from "@src/theme/Global.styles";
import { useError } from "@src/hooks/useError";
import StyledText from "../Global/Mui/StyledText";
import MyWishlistTabsContainer from "./MyWishlistTabsContainer";

function MyWishlistContainer(props) {
  useError(props?.error);
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  return (
    <SectionWrapper>
      <Container>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent={isSDown ? "flex-start" : "center"}
          gap={isSDown ? 1 : 2}
          width="100%"
          css={globalStyles.headingWrapper}
          mb={4}
        >
          {!isSDown && <img src="/assets/svg/headingArrowLeft.svg" alt="leftArrow" />}
          <StyledText
            variant="h2"
            title="my wishlist"
            textTransform="capitalize"
            textAlign="center"
            highlights={[
              {
                text: "wishlist",
                props: {
                  as: "span",
                  variant: "h2",
                  textAlign: "center",
                },
              },
            ]}
            showArrow={isSDown}
          />
          {!isSDown && <img src="/assets/svg/headingArrowRight.svg" alt="rightArrow" />}
        </Stack>
        <MyWishlistTabsContainer {...props} />
      </Container>
    </SectionWrapper>
  );
}

export default MyWishlistContainer;
