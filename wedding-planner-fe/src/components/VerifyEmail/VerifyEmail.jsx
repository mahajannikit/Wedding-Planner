import { Button, Container, Stack, Typography } from "@mui/material";
import { SectionWrapper } from "@src/theme/Global.styles";
import { sendVerificationEmail, useEmailVerification } from "@src/services/api/users.service";
import { useRouter } from "next/router";
import { useCallback, useEffect, useState } from "react";
import { styles } from "./verifyEmail.styles";
import Loading from "../Global/Loading/Loading";

export default function VerifyEmail() {
  const router = useRouter();
  const { token } = router.query;
  const { isFetching: loading, data: emailVerifyData } = useEmailVerification(token);
  const [count, setCount] = useState(5);

  const redirectToHome = useCallback(() => {
    let timer = count;
    let minutes;
    let seconds;
    const interval = setInterval(() => {
      minutes = parseInt(timer / 60, 10);
      seconds = parseInt(timer % 60, 10);

      minutes = minutes < 10 ? `0${minutes}` : minutes;
      seconds = seconds < 10 ? `0${seconds}` : seconds;
      setCount((prev) => prev - 1);

      timer -= 1;
      if (timer === 0 && emailVerifyData) {
        clearInterval(interval);
        router.replace("/");
      }
    }, 1000);
  }, [count, emailVerifyData, router]);

  useEffect(() => {
    if (emailVerifyData) {
      redirectToHome();
    }
  }, [emailVerifyData, redirectToHome]);

  const resendVerification = async () => {
    await sendVerificationEmail();
  };

  return (
    <SectionWrapper>
      <Container>
        <Stack direction="column" justifyContent="center" alignItems="center">
          <img src="/assets/svg/verifyEmail.svg" alt="verify email" css={styles.image} />
          {emailVerifyData ? (
            <Typography variant="h4" color="primary">
              Please wait while your email is being verified......
            </Typography>
          ) : (
            <Typography variant="h4" color="primary">
              Token has either expired or there is some issue in token verification
            </Typography>
          )}
          {emailVerifyData && count > 0 && <Typography>Redirecting you in {count}</Typography>}
          {!emailVerifyData && (
            <Button
              size="small"
              variant="contained"
              css={{ marginTop: "1.5rem" }}
              onClick={resendVerification}
            >
              Send Request Again
            </Button>
          )}
        </Stack>
        {loading && <Loading />}
      </Container>
    </SectionWrapper>
  );
}
