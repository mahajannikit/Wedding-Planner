// import ErrorService from "@src/services/errorService";

export function useShareLink({ postUrl, description }) {
  const shareViaEmail = () => {
    const postText = `🌟 Discover interesting content and connect with like-minded people on GetAI! Check out this post: ${postUrl} 🌐 #getAiLife #DiscoverMore`;

    const subject = encodeURIComponent("Check out this post!");
    const body = encodeURIComponent(postText);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&tf=1&su=${subject}&body=${body}`;
    const windowFeatures =
      "width=640,height=480,left=600,top=200,resizable=yes,scrollbars=yes,status=yes";
    window.open(gmailUrl, "_blank", windowFeatures);
  };

  const shareViaFacebook = () => {
    const url = encodeURIComponent(postUrl);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank");
  };

  const shareViaTwitter = () => {
    const postText = description.slice(0, 100);
    const url = encodeURIComponent(postUrl);
    const text = encodeURIComponent(postText);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, "_blank");
  };

  const shareViaWhatsApp = () => {
    const encodedPostUrl = encodeURIComponent(postUrl);
    window.open(`https://wa.me/?text=${encodedPostUrl}`, "_blank");
    // if (navigator.userAgent.indexOf("WhatsApp") !== -1) {
    //   window.location.href = whatsappUrl;
    // } else {
    //   ErrorService.sendErrorMessage("Please install WhatsApp first.");
    // }
  };

  return {
    shareViaEmail,
    shareViaFacebook,
    shareViaTwitter,
    shareViaWhatsApp,
  };
}
