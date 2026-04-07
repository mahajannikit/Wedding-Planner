import { Container, Divider, Grid, Stack } from "@mui/material";
import { SectionWrapper } from "@src/theme/Global.styles";
import { ROUTES } from "@src/lib/constants/routes";
import { useSelector } from "react-redux";
import { selectSiteGlobals } from "@src/store/slices/siteGlobals";
import { useMemo } from "react";
import FooterLinksSection from "./FooterLinksSection";
import FooterLogoContactSection from "./FooterLogoContactSection";
import FooterBottomSection from "./FooterBottomSection";
import FooterCopyRightSection from "./FooterCopyRightSection";
import { styles } from "./footer.Styles";

function Footer() {
  const tagData = useSelector(selectSiteGlobals).tags?.slice(0, 5);
  const FinalTagData = tagData.map((item) => ({
    label: `#${item.tagLabel}`,
    href: `${ROUTES.GALLERY.INDEX}${item.tagSlug || ""}`,
  }));
  const linksData = useMemo(
    () => [
      {
        heading: "Home",
        links: [
          {
            label: "About Us",
            href: "/about-us",
          },
          {
            label: "Contact Us",
            href: "/contact-us",
          },
          {
            label: "Careers",
            href: "/careers",
          },
        ],
      },
      {
        heading: "Quick Links",
        links: [
          {
            label: "Search by Vendors",
            href: ROUTES.VENDOR.INDEX,
          },
          {
            label: "Search by Venues",
            href: ROUTES.VENDOR.VENUES,
          },
          {
            label: "Wedding plans",
            href: ROUTES.PLANS.INDEX,
          },
        ],
      },
      {
        heading: "Wedding Journey",
        links: [
          {
            label: "Wedding Blogs",
            href: ROUTES.BLOG.INDEX,
          },
          {
            label: "Wedding Gallery",
            href: ROUTES.GALLERY.INDEX,
          },
          {
            label: "Wedding Tales",
            href: ROUTES.WEDDING_TALES.INDEX,
          },
        ],
      },
      {
        heading: "Trending Tags",
        links: FinalTagData,
      },

      {
        heading: "Wedding Invites",
        links: [
          {
            label: "Save the Date Cards",
            href: ROUTES.INVITES.SAVE_THE_DATE,
          },
          {
            label: "Video Cards",
            href: ROUTES.INVITES.VIDEO_TEMPLATES,
          },
          {
            label: "Invitation Cards",
            href: ROUTES.INVITES.WEDDING_CARD,
          },
        ],
      },
    ],
    [FinalTagData]
  );
  return (
    <SectionWrapper css={styles.footerWrapper}>
      <Container>
        <Stack direction="column" spacing={6}>
          <FooterLogoContactSection />
          <Divider css={styles.divider} />
          <Grid container gap={3} justifyContent="space-between">
            {linksData.map((data) => (
              <Grid item xs="6" md="2" key={data.heading}>
                <FooterLinksSection {...data} />
              </Grid>
            ))}
          </Grid>
          <FooterBottomSection />
        </Stack>
      </Container>
      <FooterCopyRightSection />
     
    </SectionWrapper>
  );
}

export default Footer;
