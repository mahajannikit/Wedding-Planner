/* eslint-disable indent */
/* eslint-disable no-shadow */
import NextLink from "next/link";
import { Box, ButtonBase, Collapse, Stack, Typography } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import React, { useState } from "react";
import { generateRandomKey } from "@src/utils/generate.utils";
import { styles } from "./sidebar.styles";

function SideBarItem({
  active = false,
  disabled,
  external,
  icon,
  path,
  title,
  subItems,
  depth = 0,
  handleClick = () => {},
}) {
  const [isOpen, setIsOpen] = useState(false);
  const haveSubItems = subItems && subItems.length > 0;

  let linkProps = {};
  if (path) {
    linkProps = external
      ? {
          component: "a",
          href: path,
          target: "_blank",
          rel: "noopener noreferrer",
        }
      : {
          component: NextLink,
          href: path,
        };
  }

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <React.Fragment key={path}>
      <li>
        <ButtonBase
          css={[styles.listItem, active ? styles.listItemActive : {}]}
          {...linkProps}
          onClick={haveSubItems ? toggleMenu : handleClick}
        >
          {icon && (
            <Box component="span" css={[styles.listItemIcon, active && styles.listItemIconActive]}>
              {icon}
            </Box>
          )}
          <Typography
            variant="body1"
            css={[
              styles.listItemText,
              active && styles.listItemTextActive,
              disabled && styles.listItemDisabled,
            ]}
          >
            {title}
          </Typography>
          {haveSubItems && (
            <Box component="span" css={[styles.listItemIcon, styles.downUpIcon]}>
              {isOpen ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
            </Box>
          )}
        </ButtonBase>
      </li>
      <Collapse in={isOpen} timeout="auto" unmountOnExit>
        <Stack
          spacing={1}
          component="ul"
          css={[styles.listItemWrapperUl, styles.subListItemWrapper]}
        >
          {subItems?.map((subItem) => (
            <SideBarItem key={generateRandomKey()} depth={depth + 1} {...subItem} />
          ))}
        </Stack>
      </Collapse>
    </React.Fragment>
  );
}

export default SideBarItem;
