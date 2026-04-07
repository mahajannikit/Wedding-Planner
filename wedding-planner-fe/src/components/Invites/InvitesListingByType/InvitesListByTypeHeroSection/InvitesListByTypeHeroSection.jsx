import HeroSection from "@src/components/Global/HeroSection/HeroSection";
import { INVITES_TYPE } from "@src/lib/constants/invites.constants";

const content = {
  [INVITES_TYPE.WEDDING_CARD]: {
    title: "Unveil Elegance with Our Wedding Card Invitations",
    highlight: "Wedding Card",
    subtitle: "Elegant designs that set the stage for your special day",
  },
  [INVITES_TYPE.SAVE_THE_DATE]: {
    title: "Mark Your Calendar with Our Save the Date Invitations",
    highlight: "Save the Date",
    subtitle: "Ensure your guests save the date with style and grace",
  },
  [INVITES_TYPE.VIDEO_CARD]: {
    title: "Experience Innovation with Our Video Card Invitations",
    highlight: "Video Card",
    subtitle: "Modern invitations that bring your announcement to life",
  },
  default: {
    title: "Explore Our Premium Invitation Collections",
    highlight: "Premium Invitation",
    subtitle:
      "Delve into our exquisite collection, where each design is crafted to not only meet but exceed your expectations. ",
  },
};

function InvitesListByTypeHeroSection({ inviteType = "default" }) {
  return (
    <HeroSection
      title={content[inviteType]?.title || ""}
      titleHighlight={content[inviteType]?.highlight || ""}
      subTitle={content[inviteType]?.subtitle || ""}
    />
  );
}

export default InvitesListByTypeHeroSection;
