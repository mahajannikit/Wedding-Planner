import { Edit } from "@mui/icons-material";
import { Avatar, CircularProgress, IconButton, Stack } from "@mui/material";
import "react-image-crop/dist/ReactCrop.css";
import { styles } from "./mui.styles";

function UserAvatar({
  handleImageChange,
  imagePreview,
  isReadOnly,
  isCircle = true,
  customStyles,
  isLoading,
}) {
  const fallBackImageUrl = "/assets/images/user.png";

  return (
    <Stack justifyContent="center" alignItems="center">
      {!isReadOnly ? (
        <IconButton color="primary" aria-label="upload picture" component="label">
          <input hidden accept="image/*" type="file" onChange={handleImageChange} />
          <Stack css={styles.userAvatarWrapper}>
            <Avatar
              src={imagePreview || fallBackImageUrl}
              css={[styles.userAvatar, isCircle && styles.userAvatarCircle, customStyles]}
              className="imagePreview"
            />
            {isLoading ? (
              <CircularProgress color="inherit" css={styles.loadingIcon} />
            ) : (
              <Edit css={styles.userAvatarEditIcon} />
            )}
          </Stack>
        </IconButton>
      ) : (
        <Avatar src={imagePreview || fallBackImageUrl} css={styles.userAvatar} />
      )}
    </Stack>
  );
}

export default UserAvatar;
