
// components/Breadcrumbs.js
import React from "react";
import { Breadcrumbs as MuiBreadcrumbs, Link, Typography, Container } from "@mui/material";
import { useRouter } from "next/router";
import HomeIcon from "@mui/icons-material/Home";
import { SubSectionWrapper } from "@src/theme/Global.styles";
import { capitalize } from "@src/utils/commonFn";

function Breadcrumbs() {
  const router = useRouter();
  const { asPath } = router;

  // Decode the path and remove query parameters and `%` characters
  const pathWithoutQuery = decodeURIComponent(asPath.split("?")[0]);
  const cleanedPath = pathWithoutQuery.split("%")[0]; // Remove any part after %

  // Generate path segments, excluding empty segments
  const pathnames = cleanedPath.split("/").filter((x) => x);

  const handleBreadcrumbClick = (pathname) => {
    router.push(`/${pathname}`);
  };

  return (
    <SubSectionWrapper pb="0 !important">
      <Container>
        <MuiBreadcrumbs aria-label="breadcrumb">
          <Link
            underline="hover"
            color="inherit"
            href="/"
            onClick={() => handleBreadcrumbClick("")}
            sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
            Home
          </Link>
          {pathnames.map((value, index) => {
            const last = index === pathnames.length - 1;
            const to = `/${pathnames.slice(0, index + 1).join("/")}`;

            return last ? (
              <Typography color="text.primary" key={to}>
                {capitalize(value)}
              </Typography>
            ) : (
              <Link
                underline="hover"
                color="inherit"
                href={to}
                onClick={() => handleBreadcrumbClick(to)}
                key={to}
              >
                {capitalize(value)}
              </Link>
            );
          })}
        </MuiBreadcrumbs>
      </Container>
    </SubSectionWrapper>
  );
}

export default Breadcrumbs;
