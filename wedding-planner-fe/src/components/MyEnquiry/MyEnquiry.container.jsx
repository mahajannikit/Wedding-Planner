import { Container, Divider, Stack, useMediaQuery } from "@mui/material";
import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";
import { useError } from "@src/hooks/useError";
import StyledText from "../Global/Mui/StyledText";
import MyEnquiryTabContainer from "./MyEnquiryTabContainer";

function MyEnquiryContainer(props) {
  useError(props?.error);
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  return (
    <SectionWrapper>
      <Container maxWidth="xl">
        <Stack spacing={{xs:2,md:5}}>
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
              title="my enquiries"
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
          <MyEnquiryTabContainer  {...props} />
          <Divider />
        </Stack>
      </Container>
    </SectionWrapper>
  );
}
export default MyEnquiryContainer;
