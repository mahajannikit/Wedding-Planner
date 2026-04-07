import { Stack, Typography } from "@mui/material";
import React from "react";
import { useRouter } from "next/router";
import { ROUTES } from "@src/lib/constants/routes";
import { styles } from "./BudgetWedding.styles";

function BudgetWeddingCard({ priceTitle, subTitle, caption, bgUrl, budget }) {
  const router = useRouter()
  const redirectToBudgetWedding = ()=>{
    router.push(`${ROUTES.BUDGET_WEDDING.INDEX}?budget=${budget}`)
  }
  return (
    <Stack direction="column" alignItems="center" css={styles.cardWrapper} onClick={redirectToBudgetWedding} >
      <img src={bgUrl} alt="budget-wedding-card" className="bg-image" />
      <Stack
        direction="column"
        alignItems="center"
        justifyContent="center"
        css={styles.contentWrapper}
      >
        <Typography variant="p3" color="white">
          {priceTitle}
        </Typography>
        <Typography variant="p5" color="white">
          {subTitle}
        </Typography>
        <Typography variant="p6" color="white">
          {caption}
        </Typography>
        <img src="/assets/images/bottomIllustration.png" alt="bottom-illustration" />
      </Stack>
    </Stack>
  );
}

export default BudgetWeddingCard;
