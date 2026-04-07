import { Stack, Typography } from "@mui/material";
import { styles } from "./styledTag.styles";

function StyledTag({ customStyles, label, Icon, textProps }) {
  return (
    <Stack direction="row" alignItems="center" spacing={0.5} css={[styles.tag, customStyles]}>
      {Icon && <Icon fontSize="small" />}
      <Typography variant="p6" {...textProps}>
        {label}
      </Typography>
    </Stack>
  );
}

export default StyledTag;
