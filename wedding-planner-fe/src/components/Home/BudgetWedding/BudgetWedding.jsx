import { Container, Stack, useMediaQuery } from "@mui/material";
import StyledText from "@src/components/Global/Mui/StyledText";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";

import BudgetWeddingCard from "./BudgetWeddingCard";
import { styles } from "./BudgetWedding.styles";

const budgetWeddingCardData = [
  {
    priceTitle: "10 Lakh",
    subTitle: "Modern Reception Design",
    caption: "Decor, photography, Music",
    bgUrl: "/assets/images/budgetWeddingImg1.jpg",
    budget: 1000000,
  },
  {
    priceTitle: "20 Lakh",
    subTitle: "Modern Reception Design",
    caption: "Decor, photography, Music",
    bgUrl: "/assets/images/budgetWeddingImg2.jpg",
    budget: 2000000,
  },
  {
    priceTitle: "30 Lakh",
    subTitle: "Modern Reception Design",
    caption: "Decor, photography, Music",
    bgUrl: "/assets/images/budgetWeddingImg3.jpg",
    budget: 3000000,
  },
];

function BudgetWedding() {
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  // const redirectToBudgetWedding = () => {
  //   // Redirect to the services page or any other URL
  //   window.location.href = "/services";
  // };

  return (
    <SectionWrapper component="section" css={styles.wrapper}>
      <Container>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent={isSDown ? "flex-start" : "center"}
          gap={isSDown ? 1 : 2}
          width="100%"
          css={globalStyles.headingWrapper}
        >
          {!isSDown && <img src="/assets/svg/headingArrowLeft.svg" alt="leftArrow" />}
          <StyledText
            variant="h2"
            title="Elegant Weddings, Smart Budgets"
            highlights={[
              {
                text: "Smart Budgets",
                props: {
                  as: "span",
                  variant: "h2",
                },
              },
            ]}
            showArrow={isSDown}
          />
          {!isSDown && <img src="/assets/svg/headingArrowRight.svg" alt="rightArrow" />}
        </Stack>
        <StyledPara textAlign={isSDown ? "left" : "center"} mt={1}>
          Luxury Meets Affordability. Plan a stunning wedding within your budget.
        </StyledPara>
        <Stack
          direction={{ xs: "column", md: "row" }}
          css={styles.cardSection}
          justifyContent="space-between"
          spacing={4}
        >
          {budgetWeddingCardData.map((item) => (
            <BudgetWeddingCard key={item.priceTitle} {...item} />
          ))}

          {/* Custom Budget Card */}
          {/* <Stack
            direction="column"
            alignItems="flex-start"
            justifyContent="space-between"
            css={[styles.cardWrapper, styles.customBudgetCard]}
            p={4}
          >
            <Typography variant="body1" lineHeight="200%">
              Customize your budget based on your preference
            </Typography>
            <Button
              variant="contained"
              onClick={redirectToBudgetWedding}
              endIcon={<ArrowRightAlt />}
            >
              View All Services
            </Button>
          </Stack> */}
        </Stack>
      </Container>
    </SectionWrapper>
  );
}

export default BudgetWedding;
