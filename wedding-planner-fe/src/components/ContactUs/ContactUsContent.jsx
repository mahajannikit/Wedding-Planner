import { Container, Grid, Stack, Typography } from "@mui/material";
import { SectionWrapper } from "@src/theme/Global.styles";
import ContactUsForm from "../Global/ContactUsForm/ContactUsForm";
// import StyledText from "../Global/Mui/StyledText";

export default function ContactUsContent() {
  return (
    <SectionWrapper>
      <Container>
        <Stack spacing={2}>
          <Typography variant="h3" color="primary" textAlign="center" textTransform="capitalize">
            Just drop your details and We&apos;ll be in touch !!
          </Typography>
          <Grid container justifyContent="center">
            <Grid item xs={12} sm={12} lg={8}>
              <ContactUsForm />
            </Grid>
            {/* <Grid item xs={12} sm={6} lg={6}>
            <Box css={styles.needHelpWrapper}>
              <Typography variant="h">Need Help?</Typography>
              <StyledText variant="p6" title="info@7vowswed.com" mt={1} />
              <StyledText
                variant="p6"
                title="+91 91098 66688"
                mt={1}
                highlights={[
                  {
                    text: "+91",
                    props: {
                      as: "span",
                      variant: "p6",
                    },
                  },
                ]}
              />
              <StyledText
                variant="p6"
                title="+91 97138 66688"
                mt={1}
                highlights={[
                  {
                    text: "+91",
                    props: {
                      as: "span",
                      variant: "p6",
                    },
                  },
                ]}
              />
              <StyledText
                variant="p6"
                title="Indore, India"
                mt={1}
                highlights={[
                  {
                    text: "Indore,",
                    props: {
                      as: "span",
                      variant: "p6",
                    },
                  },
                ]}
              />
            </Box>
          </Grid> */}
          </Grid>
        </Stack>
      </Container>
    </SectionWrapper>
  );
}
