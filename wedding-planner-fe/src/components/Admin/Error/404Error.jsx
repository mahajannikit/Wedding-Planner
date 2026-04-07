/* eslint-disable @next/next/no-img-element */
import React from "react";
import NextLink from "next/link";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import { Box, Button, Container, Typography } from "@mui/material";
import { SectionWrapper } from "@src/theme/Global.styles";
import { ROUTES } from "@src/lib/constants/routes";

function ErrorPageNotFound({ redirectLink = ROUTES.ADMIN.INDEX }) {
  return (
    <SectionWrapper>
      <Box
        component="main"
        sx={{
          alignItems: "center",
          display: "flex",
          flexGrow: 1,
          minHeight: "100%",
        }}
      >
        <Container maxWidth="md">
          <Box
            sx={{
              alignItems: "center",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Box
              sx={{
                mb: 3,
                textAlign: "center",
              }}
            >
              <img
                alt="Under development"
                src="/assets/errors/error-404.png"
                style={{
                  display: "inline-block",
                  maxWidth: "100%",
                  width: 400,
                }}
              />
            </Box>
            <Typography align="center" sx={{ mb: 3 }} variant="h3">
              404: The page you are looking for isn’t here
            </Typography>
            <Typography align="center" color="text.secondary" variant="body1">
              You either tried some shady route or you came here by mistake. Whichever it is, try
              using the navigation
            </Typography>
            <Button
              component={NextLink}
              href={redirectLink}
              startIcon={<KeyboardBackspaceIcon />}
              sx={{ mt: 3 }}
              variant="contained"
            >
              Go back to dashboard
            </Button>
          </Box>
        </Container>
      </Box>
    </SectionWrapper>
  );
}

export default ErrorPageNotFound;
