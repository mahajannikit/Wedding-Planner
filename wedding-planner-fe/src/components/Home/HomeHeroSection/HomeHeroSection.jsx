/* eslint-disable indent */
/* eslint-disable @next/next/no-img-element */
import * as material from "@mui/material";
import { ArrowRightAlt } from "@mui/icons-material";
import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/router";
import SearchIcon from "@assets/icons/search.svg";
import { selectSiteGlobals } from "@src/store/slices/siteGlobals";
import ErrorService from "@src/services/errorService";
import { ROUTES } from "@src/lib/constants/routes";
import { capitalize } from "@src/utils/commonFn";
import { ImageSrc } from "@src/theme/Global.styles";
import StyledText from "@src/components/Global/Mui/StyledText";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import styles from "./homeHeroSection.styles";

function HomeHeroSection() {
  const router = useRouter();
  const isTabletOrLarger = material.useMediaQuery((theme) => theme.breakpoints.up("md"));
  const isSDown = material.useMediaQuery((theme) => theme.breakpoints.down("sm"));

  const [searchData, setSearchData] = useState({
    category: "",
    city: "",
    state: "",
  });

  const siteGlobals = useSelector(selectSiteGlobals);

  const vendorCategories = useMemo(
    () =>
      siteGlobals.vendorCategories.map((data) => ({
        value: data._id,
        label: data.categoryName,
        slug: data.categorySlug,
      })),
    [siteGlobals]
  );

  const indianCitiesAndStates = useMemo(
    () =>
      siteGlobals.cities
        .map((data) => {
          const stateName = Array.isArray(data?.state)
            ? data.state?.[0]?.name || ""
            : data?.state?.name || "";

          if (!data?.name) return null;

          return {
            label: stateName ? `${data.name}, ${stateName}` : data.name,
            value: data._id,
            cityName: data.name,
            stateName,
          };
        })
        .filter(Boolean),
    [siteGlobals]
  );

  const handleSearch = () => {
    if (searchData.category) {
      const searchUrl = `${ROUTES.VENDOR.INDEX}${searchData.category}${
        searchData.city || searchData.state
          ? `?${searchData.city ? `cityName=${searchData.city}` : ""}${
              searchData.city && searchData.state ? "&" : ""
            }${searchData.state ? `stateName=${searchData.state}` : ""}`
          : ""
      }`;
      router.push(searchUrl);
    } else {
      ErrorService.sendErrorMessage("Please enter vendor category or city");
    }
  };

  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <material.Box component="section" css={styles.wrapper}>
      {!isTabletOrLarger && (
        <material.Box css={styles.mobileFrameWrapper}>
          <ImageSrc
            sx={{
              backgroundImage: "url('/assets/images/heroImage.jpg')",
              backgroundPosition: "center",
            }}
          />
        </material.Box>
      )}
      <material.Container className="container">
        <material.Stack
          direction={isTabletOrLarger ? "row" : "column"}
          css={styles.heroWrapper}
          justifyContent="space-between"
        >
          {isTabletOrLarger && (
            <material.Box css={styles.frameWrapper}>
              <material.Box css={styles.frame}>
                {!imageLoaded && (
                  <material.Skeleton
                    variant="rectangular"
                    width="100%"
                    height="100%"
                    sx={{ position: "absolute" }}
                  />
                )}
                <img
                  src="/assets/images/heroImage.jpg"
                  alt="heroImage"
                  style={imageLoaded ? {} : { display: "none" }}
                  onLoad={() => setImageLoaded(true)}
                />
              </material.Box>
            </material.Box>
          )}

          <material.Stack
            direction="column"
            css={styles.contentWrapper}
            spacing={{ xs: 2 }}
            justifyContent="center"
          >
            <StyledText
              title="Embark on Your Dream Wedding Journey"
              variant="h1"
              lineHeight={1}
              textTransform="capitalize"
              highlights={[
                {
                  text: "Dream Wedding",
                  props: {
                    as: "span",
                    variant: "h1",
                  },
                },
              ]}
            />

            <StyledPara>
              Your Love Story, Perfectly Planned. Begin the journey to your dream celebration.
            </StyledPara>

            {isSDown ? (
              <material.Stack spacing={1} alignItems="center" pt={2}>
                <material.Autocomplete
                  css={styles.autoComplete}
                  options={vendorCategories}
                  fullWidth
                  getOptionLabel={(option) => capitalize(option.label)}
                  noOptionsText="vendor categories not found"
                  onChange={(event, value) => {
                    setSearchData((prev) => ({ ...prev, category: value?.slug || "" }));
                  }}
                  value={vendorCategories.find((item) => item.slug === searchData.category)}
                  renderInput={(params) => (
                    <material.TextField
                      {...params}
                      css={styles.autoCompleteTextField}
                      placeholder="Select Vendor Category"
                    />
                  )}
                />
                <material.Autocomplete
                  fullWidth
                  css={styles.autoComplete}
                  options={indianCitiesAndStates}
                  getOptionLabel={(option) => capitalize(option.label)}
                  noOptionsText="city or state not found"
                  onChange={(event, value) => {
                    setSearchData((prev) => ({
                      ...prev,
                      city: value?.cityName || "",
                      state: value?.stateName || "",
                    }));
                  }}
                  value={indianCitiesAndStates.find((item) => item.cityName === searchData.city)}
                  renderInput={(params) => (
                    <material.TextField
                      {...params}
                      css={styles.autoCompleteTextField}
                      placeholder="Enter city or state"
                    />
                  )}
                />

                <material.Button variant="contained" onClick={handleSearch}>
                  <material.Stack direction="row" spacing={1} alignItems="center">
                    <material.Typography>Search</material.Typography>
                    <SearchIcon css={{ color: "white", height: "16px", width: "16px" }} />
                  </material.Stack>
                </material.Button>
              </material.Stack>
            ) : (
              <material.Stack css={styles.inputWrapper} flexDirection="row" alignItems="center">
                <material.Autocomplete
                  css={styles.textField}
                  options={vendorCategories}
                  getOptionLabel={(option) => capitalize(option.label)}
                  noOptionsText="vendor categories not found"
                  onChange={(event, value) => {
                    setSearchData((prev) => ({ ...prev, category: value?.slug || "" }));
                  }}
                  value={vendorCategories.find((item) => item.slug === searchData.category)}
                  renderInput={(params) => (
                    <material.TextField
                      {...params}
                      variant="standard"
                      InputProps={{
                        ...params.InputProps,
                        startAdornment: (
                          <material.InputAdornment position="start">
                            <SearchIcon css={styles.searchIcon} />
                          </material.InputAdornment>
                        ),
                        disableUnderline: true,
                      }}
                      placeholder="Select Vendor Category"
                    />
                  )}
                />
                <material.Divider orientation="vertical" css={styles.divider} />
                <material.Autocomplete
                  css={styles.textField}
                  options={indianCitiesAndStates}
                  getOptionLabel={(option) => capitalize(option.label)}
                  noOptionsText="city or state not found"
                  onChange={(event, value) => {
                    setSearchData((prev) => ({
                      ...prev,
                      city: value?.cityName || "",
                      state: value?.stateName || "",
                    }));
                  }}
                  value={indianCitiesAndStates.find((item) => item.cityName === searchData.city)}
                  renderInput={(params) => (
                    <material.TextField
                      {...params}
                      variant="standard"
                      InputProps={{
                        ...params.InputProps,
                        endAdornment: (
                          <material.InputAdornment position="end">
                            <material.Box css={styles.forwardIconWrapper} onClick={handleSearch}>
                              <material.Box css={styles.forwardIcon}>
                                <ArrowRightAlt sx={{ color: "white" }} />
                              </material.Box>
                            </material.Box>
                          </material.InputAdornment>
                        ),
                        disableUnderline: true,
                      }}
                      placeholder="Enter city or state"
                    />
                  )}
                />
              </material.Stack>
            )}
            <material.Box>
              {!imageLoaded && (
                <material.Skeleton
                  variant="rectangular"
                  width="40%"
                  height={150}
                  sx={{ position: "absolute" }}
                />
              )}
              <img
                src="/assets/svg/illustration1.svg"
                alt="illustration1"
                style={imageLoaded ? {} : { display: "none" }}
                onLoad={() => setImageLoaded(true)}
                css={styles.downIllustration}
              />
            </material.Box>
          </material.Stack>
        </material.Stack>
      </material.Container>
    </material.Box>
  );
}

export default HomeHeroSection;
