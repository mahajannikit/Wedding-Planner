import { Chip } from "@mui/material";
import React from "react";
import { styles } from "./mui.styles";

function StyledChip({
  label,
  onClickHandler = null,
  deleteHandler = null,
  isSelected = false,
  customStyles,
  customActiveStyles,
  className,
  ...props
}) {
  return (
    <Chip
      className={className}
      css={[
        styles.subCatChip,
        isSelected && styles.activeChip,
        customStyles,
        isSelected && customActiveStyles,
      ]}
      label={label}
      onClick={onClickHandler}
      onDelete={deleteHandler}
      {...props}
    />
  );
}

export default StyledChip;
