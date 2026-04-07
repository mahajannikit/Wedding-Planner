import { Box, Button, Stack, TextField, Typography, useMediaQuery } from "@mui/material";
import { Email } from "@mui/icons-material";
// import StyledText from "@src/components/Global/Mui/StyledText";
import { useRouter } from "next/router";
import * as Yup from "yup";
import StyledText from "@src/components/Global/Mui/StyledText";
import { ROUTES } from "@src/lib/constants/routes";
import { useSupportQuery } from "@src/services/api/query.service";
import { useFormik } from "formik";
import ErrorService from "@src/services/errorService";
import { styles } from "./footer.Styles";

const contactUsSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("email is required"),
});
function FooterLogoContactSection() {
  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: contactUsSchema,
    onSubmit: () => {},
  });
  const router = useRouter();
  const isTabletOrLarger = useMediaQuery((theme) => theme.breakpoints.up("md"));
  const handleAllServiceClick = () => router.push(`${ROUTES.VENDOR.INDEX}`);
  const handleVendorBtnClick = () => router.push(`${ROUTES.VENDOR.LOGIN}?authType=signup`);
  const { mutateAsync: raiseQuery, isPending: raiseQueryLoading } = useSupportQuery();
  const submitForm = async (event) => {
    event.preventDefault();
    formik.submitForm().then(async () => {
      if (Object.keys(formik.errors).length !== 0) {
        return ErrorService.sendErrorMessage("Please fill up the form correctly");
      }
      if (Object.keys(formik.errors).length === 0) {
        // perform api action
        const payload = {
          queryType: "support",
          queryData: {
            message: "The user with this email wants to contact 7VowsWed, please look into it.",
          },
          userInfo: {
            email: formik.values.email,
          },
        };
        const data = await raiseQuery(payload);
        if (data && !raiseQueryLoading) {
          formik.resetForm();
        }
      }
      return null;
    });
  };
  return (
    <Stack
      direction={isTabletOrLarger ? "row" : "column"}
      justifyContent="space-between"
      alignItems={isTabletOrLarger ? "center" : "stretch"}
      spacing={isTabletOrLarger ? 0 : 2}
    >
      <Stack flex={1} direction="column" spacing={1} css={styles.footerLogoWrapper}>
        <img src="/assets/images/logo/logoCircle.png" alt="logo" />
        {/* <Typography variant="p6" paddingRight={6}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, alias?
        </Typography> */}
        <Box css={styles.footerNeedHelpWrapper}>
          <Typography variant="h4">Need Help?</Typography>
          {/* <StyledText
            variant="p6"
            title="+91 12 12 23 43 23"
            mt={2}
            highlights={[
              {
                text: "+91",
                props: {
                  as: "span",
                  variant: "p6",
                },
              },
            ]}
          /> */}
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
      </Stack>
      <Stack flex={1} justifyContent="center" spacing={2} css={styles.footerEmailUsWrapper}>
        <Typography variant="h2">Let&apos;s Plan your wedding</Typography>
        <Stack spacing={3}>
          <Stack direction="row" spacing={2} alignItems="flex-start">
            <TextField
              name="email"
              variant="filled"
              label="Enter your email"
              value={formik.values.email}
              onChange={formik.handleChange}
              error={formik.touched.email && !!formik.errors.email}
              helperText={formik.touched.email && formik.errors.email}
              fullWidth
              css={styles.textField}
            />
            <Button
              type="submit"
              variant="contained"
              size="small"
              css={styles.contactButton}
              onClick={submitForm}
              disabled={raiseQueryLoading}
            >
              <Email />
            </Button>
          </Stack>
          <Stack direction="row" spacing={2}>
            <Button
              variant="contained"
              size={isTabletOrLarger ? "medium" : "small"}
              onClick={handleAllServiceClick}
            >
              Hire Vendor
            </Button>
            <Button
              variant="outlined"
              size={isTabletOrLarger ? "medium" : "small"}
              onClick={handleVendorBtnClick}
            >
              Register as Vendor
            </Button>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
}

export default FooterLogoContactSection;
