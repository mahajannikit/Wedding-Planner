import {
  Box,
  Button,
  Container,
  ImageList,
  ImageListItem,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useRouter } from "next/router";
import { ROUTES } from "@src/lib/constants/routes";
import { SectionWrapper } from "@src/theme/Global.styles";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import StyledText from "@src/components/Global/Mui/StyledText";
import { styles } from "./areYouVendor.styles";

const itemData = [
  {
    img: "/assets/images/areYouVendor1.jpg",
    title: "Wedding",
  },
  {
    img: "/assets/images/areYouVendor3.jpg",
    title: "Photography",
  },
  {
    img: "/assets/images/areYouVendor5.jpg",
    title: "Venues",
  },
  {
    img: "/assets/images/areYouVendor4.jpg",
    title: "Dj Night",
  },
  {
    img: "/assets/images/areYouVendor2.jpg",
    title: "Mehndi",
  },
  {
    img: "/assets/images/areYouVendor6.jpg",
    title: "Haldi",
  },
  {
    img: "/assets/images/areYouVendor7.jpg",
    title: "Catering",
  },
  {
    img: "/assets/images/areYouVendor8.jpg",
    title: "Hotel",
  },
  {
    img: "/assets/images/areYouVendor9.jpg",
    title: "sangeet",
  },
];

function AreYouVendor({ noBackground }) {
  const router = useRouter();
  const isMdUp = useMediaQuery((theme) => theme.breakpoints.up("md"));

  const handleRedirectToVendorSignUp = () => {
    router.push(`${ROUTES.VENDOR.LOGIN}?authType=signup`);
  };

  return (
    <SectionWrapper css={!noBackground && styles.wrapper}>
      <Container>
        <Stack direction="row" alignItems="center" gap={4} css={styles.boxWrapper}>
          <Stack
            direction="column"
            alignItems="flex-start"
            spacing={isMdUp ? 3 : 2}
            css={styles.contentWrapper}
          >
            <Box>
              <StyledPara opacity="0.5" variant="p4" textTransform="uppercase" css={styles.caption}>
                Are You A Vendor ?
              </StyledPara>
              <Typography variant="h3" fontWeight={400} css={styles.subTitle}>
                Showcase your business
              </Typography>
            </Box>
            <Box css={styles.title}>
              <StyledText
                variant="p2"
                fontWeight={500}
                title="Be part of the largest, <br/> most trusted marketplace"
                className="title"
                gutterBottom
                highlights={[
                  {
                    text: "most trusted",
                    props: {
                      as: "span",
                      variant: "p2",
                      fontWeight: 500,
                    },
                  },
                ]}
              />
              <StyledPara>
                With 1000+ expertise and million monthly visitors- the largest network anywhere-
                we&apos;ll help you create the connection that grows your business
              </StyledPara>
            </Box>
            <Button variant="contained" onClick={handleRedirectToVendorSignUp}>
              <Typography variant="button">Are You a vendor?</Typography>
            </Button>
          </Stack>
          <Box flex={1} position="relative">
            <ImageList css={styles.imageListWrapper} variant="masonry" gap={16}>
              {itemData.map((item) => (
                <ImageListItem key={item.img} css={styles.imageListItem}>
                  <img
                    srcSet={`${item.img}?w=248&fit=crop&auto=format&dpr=2 2x`}
                    src={`${item.img}?w=248&fit=crop&auto=format`}
                    alt={item.title}
                    loading="lazy"
                  />
                </ImageListItem>
              ))}
            </ImageList>
            {/* <Stack css={styles.avatarChip} justifyContent="center" alignItems="center">
              <Avatar src="https://source.unsplash.com/random?user" />
            </Stack>
            <Stack
              direction="row"
              css={styles.avatar2}
              alignItems="center"
              justifyContent="center"
              spacing={1}
            >
              <Avatar src="https://source.unsplash.com/random?user" />
              <Stack direction="column" spacing={1}>
                <Box css={styles.dummyLoading} />
                <Box css={styles.dummyLoading} className="loading2" />
              </Stack>
            </Stack>
            <Stack
              direction="row"
              css={[styles.avatar2, styles.avatar3]}
              alignItems="center"
              justifyContent="center"
              spacing={1}
            >
              <Avatar src="https://source.unsplash.com/random?user" />
              <Typography variant="p6">Showcase your talent</Typography>
            </Stack> */}
          </Box>
        </Stack>
      </Container>
    </SectionWrapper>
  );
}

export default AreYouVendor;
