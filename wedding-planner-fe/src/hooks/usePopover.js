import { useCallback, useLayoutEffect, useRef, useState } from "react";

function usePopover() {
  const anchorRef = useRef(null);
  const [open, setOpen] = useState(false);

  const handleOpen = useCallback(() => {
    setOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setOpen(false);
  }, []);

  const handleToggle = useCallback(() => {
    setOpen((prevState) => !prevState);
  }, []);

  return {
    anchorRef,
    handleClose,
    handleOpen,
    handleToggle,
    open,
  };
}

export function useBodyPaddingAdjustment(open) {
  useLayoutEffect(() => {
    if (open) {
      // Save the original body padding
      const originalPaddingRight = document.body.style.paddingRight;
      // Set a custom property to restore later
      document.body.style.setProperty("--original-padding-right", originalPaddingRight);
      document.body.style.paddingRight = "0px";
    } else {
      // Restore the original body padding
      const originalPaddingRight = document.body.style.getPropertyValue("--original-padding-right");
      document.body.style.paddingRight = originalPaddingRight;
    }
  }, [open]);
}

export default usePopover;
