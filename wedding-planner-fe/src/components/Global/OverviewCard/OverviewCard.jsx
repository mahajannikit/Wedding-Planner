import { Avatar, Card, CardContent, Stack, Typography } from "@mui/material";
import React from "react";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { styles } from "./overviewCard.styles";

function OverviewCard({
  icon: IconComponent,
  mainText,
  secondaryText,
  difference,
  customStyles,
  customIconStyles,
  positive,
}) {
  return (
    <Card css={[styles.cardWrapper, customStyles]}>
      <CardContent>
        <Stack alignItems="flex-start" direction="row" justifyContent="space-between" spacing={3}>
          <Stack spacing={1}>
            {secondaryText && (
              <Typography color="text.secondary" variant="overline">
                {secondaryText}
              </Typography>
            )}
            <Typography variant="h3">{mainText}</Typography>
          </Stack>
          {IconComponent && (
            <Avatar
              sx={{
                backgroundColor: "error.main",
                height: 56,
                width: 56,
              }}
              css={customIconStyles}
            >
              <IconComponent />
            </Avatar>
          )}
        </Stack>
        {difference && (
          <Stack alignItems="center" direction="row" spacing={2}>
            <Stack alignItems="center" direction="row" spacing={0.5}>
              {positive ? (
                <KeyboardArrowUpIcon color={positive ? "success" : "error"} fontSize="small" />
              ) : (
                <KeyboardArrowDownIcon color={positive ? "success" : "error"} fontSize="small" />
              )}

              <Typography color={positive ? "success.main" : "error.main"} variant="body2">
                {difference}%
              </Typography>
            </Stack>
            <Typography color="text.secondary" variant="caption">
              Since last month
            </Typography>
          </Stack>
        )}
      </CardContent>
    </Card>
  );
}

export default OverviewCard;
