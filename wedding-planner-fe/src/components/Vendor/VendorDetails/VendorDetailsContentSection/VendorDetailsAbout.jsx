import DOMPurify from "isomorphic-dompurify";
import { Divider, Grid, Stack, Typography } from "@mui/material";
import StyledText from "@src/components/Global/Mui/StyledText";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import { COLORS } from "@src/lib/constants/colors";
import { extractServiceName } from "@src/utils/commonFn";
import { generateRandomKey } from "@src/utils/generate.utils";
import { styles } from "./vendorDetailsContent.styles";

function VendorDetailsAbout({
  id,
  vendorName = "The Wedding Fellas",
  aboutContent,
  othersQAList = [],
}) {
  const sanitizedAboutHtml = DOMPurify.sanitize(aboutContent);

  return (
    <Stack id={id} direction="column" spacing={2} css={styles.contentItemWrapper}>
      <StyledText
        variant="h4"
        fontWeight="500"
        title={`Insights about ${vendorName}`}
        highlights={[
          {
            text: vendorName,
            props: {
              as: "span",
              variant: "h4",
              fontWeight: "500!important",
              color: COLORS.GLOBAL.PRIMARY3,
            },
          },
        ]}
      />
      <StyledPara dangerouslySetInnerHTML={{ __html: sanitizedAboutHtml }} />
      <Divider />
      <Grid container rowGap={2} width="100%">
        {othersQAList.map((qa) => (
          <Grid
            css={styles.questionItemWrapper}
            item
            xs={6}
            sm={3}
            md={4}
            key={generateRandomKey(qa.questionLabel)}
          >
            <Typography variant="h5" textTransform="capitalize">
              {extractServiceName(qa?.questionLabel)}
            </Typography>
            <StyledPara textTransform="capitalize">{qa.answer}</StyledPara>
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
}

export default VendorDetailsAbout;
