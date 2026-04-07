import { Box, Tab, Tabs, useMediaQuery } from "@mui/material";
import { generateRandomKey } from "@src/utils/generate.utils";
import React, { useEffect, useRef } from "react";
import { styles } from "./mui.styles";

function StyledTabs({
  ref,
  tabs,
  tabValue,
  handleTabChange,
  areaLabel,
  customTabWrapperStyles,
  intersectionObserverHandler,
  ...props
}) {
  const tabsRef = useRef();
  function a11yProps(index) {
    return {
      id: `${areaLabel}-tab-${index}`,
      "aria-controls": `${areaLabel}-tabpanel-${index}`,
    };
  }
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (intersectionObserverHandler) {
          intersectionObserverHandler(entry.isIntersecting);
        }
      },
      {
        // Setting the rootMargin as per the sticky offset
        // For example, if your sticky header has 48px height, you might want to set this to '-48px'
        rootMargin: "-48px 0px 0px 0px",
        threshold: [1], // Trigger when fully in and out of view
      }
    );

    if (tabsRef.current) {
      observer.observe(tabsRef.current);
    }

    return () => observer.disconnect();
  }, [intersectionObserverHandler]);

  return (
    <Box ref={tabsRef} css={[styles.tabWrapper, customTabWrapperStyles]}>
      <Tabs value={tabValue} onChange={handleTabChange} aria-label={`${areaLabel}`} {...props}>
        {tabs.map((tab, _idx) => (
          <Tab
            css={isSDown ? styles.tabStyle : {}}
            key={generateRandomKey(tab.label)}
            label={tab.label}
            {...a11yProps(_idx)}
            icon={tab?.icon || null}
            iconPosition="start"
          />
        ))}
      </Tabs>
    </Box>
  );
}

export default StyledTabs;
