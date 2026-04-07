import { Star } from "@mui/icons-material";
import { Grid, LinearProgress, Stack, Tooltip, Typography } from "@mui/material";
import ReviewStar from "@src/components/Global/ReviewCount/ReviewCount";
import { styles } from "./vendorDetailsReviews.styles";

function RatingDistribution({ rating, reviewCount, distribution }) {
  return (
    <Grid container>
      <Grid item xs={6}>
        <Stack direction="column" alignItems="flex-start" justifyContent="center" spacing={1}>
          <Typography variant="h1">{rating}</Typography>
          <ReviewStar
            rating={rating}
            reviewCount={reviewCount}
            direction="column"
            alignItems="flex-start"
            spacing={1}
          />
        </Stack>
      </Grid>
      <Grid item xs={6} pb={3}>
        <Stack direction="column-reverse" justifyContent="center" spacing={1}>
          {Object.entries(distribution).map(([star, count]) => (
            <Stack direction="row" key={star} alignItems="center" spacing={2}>
              <Stack direction="row" spacing={0.5}>
                <Star fontSize="small" color="primary" />
                <Typography variant="body1">{star}</Typography>
              </Stack>
              <Tooltip title={`${count} reviews`} placement="top" arrow>
                <LinearProgress
                  variant="determinate"
                  color="secondary"
                  value={(count / reviewCount) * 100}
                  css={styles.userReviewCountBar}
                />
              </Tooltip>
            </Stack>
          ))}
        </Stack>
      </Grid>
    </Grid>
  );
}

export default RatingDistribution;
