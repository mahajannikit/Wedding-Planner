import { Stack } from "@mui/material";
import HeroSection from "@src/components/Global/HeroSection/HeroSection";
import StyledChip from "@src/components/Global/Mui/StyledChip";
import { INVITES_TYPE } from "@src/lib/constants/invites.constants";
import { ROUTES } from "@src/lib/constants/routes";
import { useRouter } from "next/router";
import React from "react";

function InvitesHeroSection() {
  const router = useRouter();

  const handleRedirectToInviteType = (subRoute) => {
    router.push(`${ROUTES.INVITES.INDEX}/${subRoute}`);
  };

  return (
    <HeroSection
      title="Begin Your Journey with the Perfect Invitation"
      titleHighlight="Perfect Invitation"
      subTitle="Craft an unforgettable first impression with our exclusive wedding invites."
      caption="Discover the perfect invite to reflect your dream wedding style."
    >
      <Stack
        direction="row"
        flexWrap="wrap"
        gap={2}
        alignItems="center"
        justifyContent="center"
        pt={2}
      >
        <StyledChip
          label="Static Card"
          onClickHandler={() => handleRedirectToInviteType(INVITES_TYPE.WEDDING_CARD)}
        />
        <StyledChip
          label="Save The Date"
          onClickHandler={() => handleRedirectToInviteType(INVITES_TYPE.SAVE_THE_DATE)}
        />
        <StyledChip
          label="Video Invitations"
          onClickHandler={() => handleRedirectToInviteType(INVITES_TYPE.VIDEO_CARD)}
        />
      </Stack>
    </HeroSection>
  );
}

export default InvitesHeroSection;
