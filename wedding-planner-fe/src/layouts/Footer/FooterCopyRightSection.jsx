import { Box, Container, Stack, Typography } from "@mui/material";
import { styles } from "./footer.Styles";

function FooterCopyRightSection() {
  return (
    <Box css={styles.footerCopyRightSection} mt={1}>
      <Container>
        <Stack direction="row" justifyContent="center" alignItems="center" py={1}>
          <Typography variant="p6">7 Vows Wed &copy;2024</Typography>
          {/* <Typography variant="p6" textAlign="right">
            Designed & maintained by&nbsp;
            <Typography variant="p6" component="a" target="_blank" href="https://amenses.com/">
              Amenses Innovation
            </Typography>
          </Typography> */}
        </Stack>
      </Container>
    </Box>
  );
}

export default FooterCopyRightSection;