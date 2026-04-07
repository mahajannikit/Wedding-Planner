import { Stack, Typography } from "@mui/material";
import { styles } from "./testimonials.styles";

function TestimonialCard({ review, author }) {
  return (
    <Stack direction="column" alignItems="center" css={styles.cardWrapper} spacing={4}>
      <Typography variant="p4" css={styles.reviewMsg}>
        {review}
      </Typography>
      <Typography variant="p5" css={styles.authorName}>
        -{author}
      </Typography>
    </Stack>
  );
}

export default TestimonialCard;
