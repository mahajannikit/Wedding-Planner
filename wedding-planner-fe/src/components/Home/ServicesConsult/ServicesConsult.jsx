import { useRouter } from "next/router";
import {
  Box,
  Button,
  Typography,
  Container,
  Stack,
  TextField,
  useMediaQuery,
} from "@mui/material";
import { ArrowRightAlt, Mail } from "@mui/icons-material";
import { SectionWrapper } from "@src/theme/Global.styles";
import { ROUTES } from "@src/lib/constants/routes";
import * as Yup from "yup";
import { useFormik } from "formik";
import ErrorService from "@src/services/errorService";
import { useSupportQuery } from "@src/services/api/query.service";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import { styles } from "./servicesConsult.styles";

const contactUsSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("email is required"),
});
function ServicesConsult() {
  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: contactUsSchema,
    onSubmit: () => {},
  });
  const router = useRouter();
  const isLgUp = useMediaQuery((theme) => theme.breakpoints.up("lg"));
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  const handleAllServiceClick = () => router.push(`${ROUTES.VENDOR.INDEX}`);
  const handleWeddingInvitesClick = () => router.push(`${ROUTES.INVITES.INDEX}`);
  const handleVendorBtnClick = () => router.push(`${ROUTES.VENDOR.LOGIN}?authType=signup`);
  const { mutateAsync: raiseQuery, isPending: raiseQueryLoading } = useSupportQuery();
  const submitForm = async (event) => {
    event.preventDefault();
    formik.submitForm().then(async () => {
      if (Object.keys(formik.errors).length !== 0) {
        return ErrorService.sendErrorMessage("Please fill up the form correctly");
      }
      if (Object.keys(formik.errors).length === 0) {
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
    <SectionWrapper as="section" css={styles.wrapper}>
      <Container>
        <Stack
          display="flex"
          flexDirection={isLgUp ? "row" : "column"}
          justifyContent="space-between"
          gap={4}
        >
          <Stack
            direction={isSDown ? "column" : "row"}
            justifyContent="space-between"
            flex={1}
            gap={4}
          >
            <Stack css={styles.cardBox} className="rightBox" onClick={handleWeddingInvitesClick}>
              <Stack direction="row" justifyContent="flex-start" gap={2} className="content">
                <Typography variant="p3" fontWeight={300}>
                  500+ <br />
                  Weddings <br />
                  Invites
                </Typography>
                <img src="/assets/svg/thumbnail.svg" alt="thumbnail" />
              </Stack>
            </Stack>

            <Box css={styles.cardBox} onClick={handleAllServiceClick}>
              <Stack direction="column" gap={2} className="image-box">
                <img alt="box" src="/assets/svg/img1wedd.svg" />
                <Stack direction="row" gap={1}>
                  <img src="/assets/svg/img2wedd.svg" width="50%" alt="box" />
                  <img src="/assets/svg/img3wedd.svg" width="50%" alt="box" />
                </Stack>
              </Stack>
              <Stack direction="row" justifyContent="center" gap={2} mt={3}>
                <Typography variant="p3" fontWeight={300} lineHeight={1}>
                  All services in <br />
                  one place
                </Typography>
                <Box css={styles.forwardIconWrapper}>
                  <Box css={styles.forwardIcon}>
                    <ArrowRightAlt />
                  </Box>
                </Box>
              </Stack>
            </Box>
          </Stack>
          <Stack flex={1}>
            <Stack
              flex={1}
              css={styles.inputBoxWrapper}
              direction="column"
              justifyContent="center"
              alignItems="center"
              p={2}
            >
              <Typography variant="h4">Your Dream Wedding Awaits.</Typography>
              <StyledPara variant="p5">Book your consultation today.</StyledPara>

              <Stack width="100%" direction="row" alignItems="flex-start" spacing={2}>
                <TextField
                  name="email"
                  label="Enter your Email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  error={formik.touched.email && !!formik.errors.email}
                  helperText={formik.touched.email && formik.errors.email}
                  css={styles.textField}
                  autoComplete="false"
                />
                <Button
                  variant="outlined"
                  onClick={submitForm}
                  css={styles.contactButton}
                  disabled={raiseQueryLoading}
                >
                  <Mail />
                </Button>
              </Stack>
            </Stack>
            <Stack
              display="flex"
              justifyContent="space-between"
              flexDirection="row"
              mt={4}
              gap={2}
              css={styles.buttonWrapper}
            >
              <Button
                variant="outlined"
                onClick={handleAllServiceClick}
                size={isSDown ? "small" : "medium"}
              >
                Book Your Perfect Vendor
              </Button>
              <Button
                variant="contained"
                onClick={handleVendorBtnClick}
                size={isSDown ? "small" : "medium"}
              >
                Register as vendor
              </Button>
            </Stack>
          </Stack>
        </Stack>
      </Container>
    </SectionWrapper>
  );
}

export default ServicesConsult;
