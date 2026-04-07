import moment from "moment";
import { Box, Stack, Typography } from "@mui/material";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import { StyledLink } from "@src/theme/Global.styles";
import { East } from "@mui/icons-material";
import { styles } from "./weddingTalesInfoBox.styles";

function WeddingTalesInfoBox({ title, city, date, href, customBoxStyle }) {
  return (
    <Stack
      direction="column"
      alignItems="center"
      justifyContent="center"
      css={[styles.infoWrapper, customBoxStyle]}
      p={2}
      spacing={2}
    >
      <Box>
        <Typography textAlign="center" variant="h5" color="primary" fontWeight="500">
          {title}
        </Typography>
        <StyledPara textAlign="center" variant="p6" opacity="0.5">
          {city}
        </StyledPara>
      </Box>
      <img src="/assets/svg/heartLine.svg" alt="" />
      {date && <StyledPara>{moment(date, "DD/MM?YYYY").format("MMMM Do YYYY")}</StyledPara>}
      {href && (
        <StyledLink href={href} css={styles.link}>
          <Stack direction="row" spacing={1} alignItems="center">
            <StyledPara variant="p6">Read Full Story</StyledPara>
            <East fontSize="small" />
          </Stack>
        </StyledLink>
      )}
    </Stack>
  );
}

export default WeddingTalesInfoBox;
