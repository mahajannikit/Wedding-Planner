import { Share } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import React, { useState } from "react";
import ErrorService from "@src/services/errorService";
import { styles } from "./shareButton.styles";
import ShareModal from "./ShareModal";

function ShareButton({ postUrl, description = "" }) {
  const [openModal, setOpenModal] = useState(false);
  const handleModal = (modalStatus = false) => {
    setOpenModal(() => modalStatus);
  };
  const copyLinkToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(postUrl);
      ErrorService.sendOkMessage("Link has been copied to your clipboard !!");
    } catch (err) {
      ErrorService.sendErrorMessage("Failed to copy link !!");
    }
    handleModal();
  };

  const shareViaEmail = () => {
    const postText = `🌟 Discover interesting content and connect with like-minded people on GetAI! Check out this post: ${postUrl} 🌐 #getAiLife #DiscoverMore`;

    const subject = encodeURIComponent("Check out this post!");
    const body = encodeURIComponent(postText);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&tf=1&su=${subject}&body=${body}`;
    const windowFeatures =
      "width=640,height=480,left=600,top=200,resizable=yes,scrollbars=yes,status=yes";

    window.open(gmailUrl, "_blank", windowFeatures);
    handleModal();
  };

  const shareViaFacebook = () => {
    const url = encodeURIComponent(postUrl);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank");
    handleModal();
  };

  const shareViaTwitter = () => {
    const postText = description;

    const url = encodeURIComponent(postUrl);
    const text = encodeURIComponent(postText);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, "_blank");
    handleModal();
  };
  const shareViaWhatsApp = () => {
    // Encode the post URL to ensure compatibility with WhatsApp's URL format
    const encodedPostUrl = encodeURIComponent(postUrl);

    // Construct the WhatsApp share URL with the encoded post URL
    window.open(`https://wa.me/?text=${encodedPostUrl}`, "_blank");

    // Check if WhatsApp is installed on the user's device
    // if (navigator.userAgent.indexOf("WhatsApp") !== -1) {
    //   // If WhatsApp is installed, redirect the user to the WhatsApp share URL
    //   window.location.href = whatsappUrl;
    // } else {
    //   // If WhatsApp is not installed, display a message indicating this
    //   ErrorService.sendErrorMessage("Please install WhatsApp first.");
    // }
    handleModal();
  };

  return (
    <>
      {openModal && (
        <ShareModal
          isOpen={openModal}
          shareLink={postUrl}
          handleClose={handleModal}
          copyUrl={copyLinkToClipboard}
          handleEmail={shareViaEmail}
          handleWhatsApp={shareViaWhatsApp}
          handleFacebook={shareViaFacebook}
          handleTwitter={shareViaTwitter}
        />
      )}
      <IconButton
        aria-label="share"
        size="small"
        css={styles.shareIcon}
        onClick={() => handleModal(true)}
      >
        <Share fontSize="small" />
      </IconButton>
    </>
  );
}

export default ShareButton;
