/* eslint-disable react/no-array-index-key */

import React from "react";
import { Card, CardContent, Typography, Button } from "@mui/material";
import { subscribedCardStyles } from "./subscribedCard.styles"; // Import styles

function VenderSubscriptionCard({ title, price, features, onSubscribe }) {
  return (
    <Card css={[subscribedCardStyles.cardWrapper]}>
      <CardContent css={subscribedCardStyles.cardContent}>
        <Typography variant="h5">{title}</Typography>
        <div css={subscribedCardStyles.priceWrapper}>
          <span>{price}</span>
        </div>
        <ul css={subscribedCardStyles.featuresList}>
          {features.map((feature, index) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>
        <Button variant="contained" onClick={onSubscribe}>
          Subscribe
        </Button>
      </CardContent>
    </Card>
  );
}

export default VenderSubscriptionCard;
