import { IconButton } from "@mui/material";
import { useEffect, useState } from "react";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import {
  useAddToWishlist,
  useRemoveFromWishlist,
} from "@src/services/api/wishlistService";
import { useAuthenticatedAction } from "@src/hooks/useAuth";
import Loading from "../Loading/Loading";

export default function WishlistButton({ isWishlisted, itemId, itemType, customCss }) {
  const [wishlisted, setWishlisted] = useState(isWishlisted || false);
  const { mutateAsync: addToWishlist, isPending: addLoading } = useAddToWishlist();
  const { mutateAsync: removeFromWishlist, isPending: removeLoading } = useRemoveFromWishlist();

  useEffect(() => {
    setWishlisted(Boolean(isWishlisted));
  }, [isWishlisted]);

  const handleWishlistToggle = useAuthenticatedAction(async () => {
    if (wishlisted) {
      const res = await removeFromWishlist({ itemId, itemType });
      if (res) setWishlisted(false);
    } else {
      const res = await addToWishlist({ itemId, itemType });
      if (res) setWishlisted(true);
    }
  });
  const wishlistLoading = addLoading || removeLoading;
  return (
    <>
      <IconButton
        size="small"
        css={customCss}
        aria-label="add to favorites"
        onClick={(e) => {
          e.stopPropagation();
          handleWishlistToggle();
        }}
      >
        {wishlisted ? <FavoriteIcon /> : <FavoriteBorderIcon />}
      </IconButton>
      {wishlistLoading && <Loading isOpen={wishlistLoading} />}
    </>
  );
}
