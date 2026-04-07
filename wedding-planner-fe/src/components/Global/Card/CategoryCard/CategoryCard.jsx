import { IconButton, Stack, useMediaQuery } from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import { useRouter } from "next/router";

import {
  Image,
  ImageBackdrop,
  ImageButton,
  ImageMarked,
  ImageSrc,
  StyledTypo,
  styles,
} from "./categoryCard.styles";

function CategoryCard({
  id,
  src,
  title,
  href,
  openSubCat = null,
  isSubCategoryOpen,
  isActive,
  customClickHandler,
}) {
  const router = useRouter();
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  const handleClick = () => {
    if (customClickHandler) {
      customClickHandler({
        id,
        href,
      });
    } else {
      router.push(href);
    }
  };

  return (
    <ImageButton
      className={isActive ? "active" : ""}
      focusRipple
      onClick={(e) => (openSubCat ? openSubCat(e) : handleClick(e))}
    >
      <ImageSrc sx={{ backgroundImage: `url(${src})` }} />
      <ImageBackdrop className="MuiImageBackdrop-root" />
      <Image>
        <StyledTypo variant={isSDown ? "p5" : "p4"} color="inherit">
          {openSubCat ? (
            <Stack direction="row" alignItems="center" justifyContent="center">
              {" "}
              {title}
              <IconButton css={styles.arrowIconButton}>
                {isSubCategoryOpen ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
              </IconButton>
            </Stack>
          ) : (
            title && title.toLowerCase()
          )}
          <ImageMarked className="MuiImageMarked-root" />
        </StyledTypo>
      </Image>
    </ImageButton>
  );
}

export default CategoryCard;
