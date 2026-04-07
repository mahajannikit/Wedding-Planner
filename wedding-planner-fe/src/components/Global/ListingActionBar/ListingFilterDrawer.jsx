/* eslint-disable indent */
/* eslint-disable react/no-unstable-nested-components */
import React, { useEffect, useState } from "react";

import {
  Autocomplete,
  Button,
  Checkbox,
  Chip,
  Collapse,
  Divider,
  Drawer,
  FormControlLabel,
  FormGroup,
  IconButton,
  Radio,
  RadioGroup,
  Slider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { generateRandomKey } from "@src/utils/generate.utils";
import { Close, ExpandLess, ExpandMore } from "@mui/icons-material";
import { COLORS } from "@src/lib/constants/colors";
import { capitalize } from "@src/utils/commonFn";
import { styles } from "./listingActionBar.styles";
import StyledPara from "../Mui/StyledPara";

const minDistance = 10;

const RenderFilterContent = React.memo(
  ({
    label,
    keyName,
    type,
    options,
    range,
    filterValues,
    handleFilterChange,
    handleCheckboxChange,
  }) => {
    const [isExpanded, setIsExpanded] = useState(true);

    const toggleExpanded = () => {
      setIsExpanded((prev) => !prev);
    };

    const handleSliderChange = (event, newValue, activeThumb) => {
      event.stopPropagation();
      if (!Array.isArray(newValue)) {
        return;
      }

      if (newValue[1] - newValue[0] < minDistance) {
        if (activeThumb === 0) {
          const clamped = Math.min(newValue[0], range.max - minDistance);
          handleFilterChange(keyName, [clamped, clamped + minDistance]);
        } else {
          const clamped = Math.max(newValue[1], minDistance);
          handleFilterChange(keyName, [clamped - minDistance, clamped]);
        }
      } else {
        handleFilterChange(keyName, newValue);
      }
    };

    return (
      <>
        <Stack spacing={1} css={styles.filterItemWrapper} onClick={toggleExpanded}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="p5">{label}</Typography>
            {isExpanded ? <ExpandLess fontSize="small" /> : <ExpandMore fontSize="small" />}
          </Stack>
          <Collapse in={isExpanded} timeout="auto" unmountOnExit>
            {type === "radio" && (
              <RadioGroup
                name={label}
                value={filterValues[keyName]}
                onChange={(e) => {
                  e.stopPropagation();
                  handleFilterChange(keyName, e.target.value);
                }}
              >
                {options.map((option) => (
                  <FormControlLabel
                    key={option.value}
                    value={option.value}
                    control={<Radio size="small" />}
                    label={option.label}
                  />
                ))}
              </RadioGroup>
            )}
            {type === "checkbox" && (
              <FormGroup>
                {options.map((option) => (
                  <FormControlLabel
                    key={option.value}
                    control={
                      <Checkbox
                        checked={filterValues[keyName]?.includes(option.value) || false}
                        onChange={(e) =>
                          handleCheckboxChange(keyName, option.value, e.target.checked)
                        }
                        name={label}
                        value={option.value}
                        size="small"
                      />
                    }
                    label={option.label}
                  />
                ))}
              </FormGroup>
            )}
            {type === "range" && (
              <>
                <Slider
                  getAriaLabel={() => "Minimum distance shift"}
                  value={filterValues[keyName] || [range.min, range.max]}
                  onChange={handleSliderChange}
                  onFocus={(event) => event.stopPropagation()}
                  onBlur={(event) => event.stopPropagation()}
                  onClick={(event) => event.stopPropagation()}
                  valueLabelDisplay="auto"
                  getAriaValueText={() => label}
                  min={range?.min}
                  max={range?.max}
                  disableSwap
                />
                <Stack direction="row" justifyContent="space-between">
                  <StyledPara color={COLORS.GLOBAL.BLACK}>
                    <b>Min: </b>
                    {filterValues[keyName] ? filterValues[keyName][0] : range.min}
                  </StyledPara>
                  <StyledPara color={COLORS.GLOBAL.BLACK}>
                    <b>Max: </b>
                    {filterValues[keyName] ? filterValues[keyName][1] : range.max}
                  </StyledPara>
                </Stack>
              </>
            )}
            {type === "autocomplete" && (
              <Autocomplete
                multiple
                id="tags-outlined"
                value={(options || []).filter((sc) =>
                  (filterValues[keyName] || []).includes(sc.id)
                )}
                options={options}
                getOptionLabel={(option) => capitalize(option.label)}
                onFocus={(event) => event.stopPropagation()}
                onBlur={(event) => event.stopPropagation()}
                onClick={(event) => event.stopPropagation()}
                onChange={(event, newValue) => {
                  event.stopPropagation();
                  handleFilterChange(
                    keyName,
                    newValue.map((item) => item.id)
                  );
                }}
                renderTags={(value, getTagProps) =>
                  value.length > 1
                    ? [
                        <Chip
                          key={value[0].id}
                          label={value[0].label}
                          {...getTagProps({ index: 0 })}
                        />,
                        <Chip
                          key="more"
                          label={`+${value.length - 1} more`}
                          {...getTagProps({ index: 1 })}
                        />,
                      ]
                    : value.map((option, index) => (
                        <Chip key={option.id} label={option.label} {...getTagProps({ index })} />
                      ))
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label={label}
                    onFocus={(event) => event.stopPropagation()}
                    onBlur={(event) => event.stopPropagation()}
                    onClick={(event) => event.stopPropagation()}
                  />
                )}
              />
            )}
          </Collapse>
        </Stack>
        <Divider />
      </>
    );
  }
);

function ListingFilterDrawer({
  appliedFilter,
  filterData,
  handleApplyFilters,
  drawerOpen,
  toggleDrawer,
  handleStateSelection,
}) {
  const [filterValues, setFilterValues] = useState(appliedFilter);

  useEffect(() => {
    if ("states" in filterValues) {
      handleStateSelection(filterValues.states);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterValues]);

  const handleFilterChange = (label, value) => {
    setFilterValues((prev) => ({
      ...prev,
      [label]: value,
    }));
  };

  const handleCheckboxChange = (label, optionValue, checked) => {
    setFilterValues((prev) => ({
      ...prev,
      [label]: checked
        ? [...(prev[label] || []), optionValue]
        : (prev[label] || []).filter((v) => v !== optionValue),
    }));
  };

  const handleApply = (event) => {
    handleApplyFilters(filterValues);
    toggleDrawer(false)(event);
  };

  const handleClear = (event) => {
    if (Object.keys(filterValues)?.length) {
      setFilterValues({});
      handleApplyFilters({});
    }
    toggleDrawer(false)(event);
  };

  return (
    <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
      <Stack
        spacing={2}
        css={styles.filterDrawerWrapper}
        role="presentation"
        // onKeyDown={toggleDrawer(false)}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          css={styles.filterHeadingWrapper}
        >
          <Typography variant="h4">Filters</Typography>
          <IconButton onClick={toggleDrawer(false)}>
            <Close />
          </IconButton>
        </Stack>
        <Divider />
        <Stack spacing={2} css={styles.filtersWrapper}>
          {filterData?.length ? (
            filterData.map((filter) => (
              <RenderFilterContent
                key={generateRandomKey(filter.label)}
                handleFilterChange={handleFilterChange}
                handleCheckboxChange={handleCheckboxChange}
                filterValues={filterValues}
                {...filter}
              />
            ))
          ) : (
            <StyledPara>No Filters Available</StyledPara>
          )}
        </Stack>
        {/* Action buttons */}
        {filterData?.length ? (
          <Stack direction="row" spacing={1}>
            <Button variant="outlined" fullWidth onClick={handleClear}>
              Clear
            </Button>
            <Button variant="contained" fullWidth onClick={handleApply}>
              Apply
            </Button>
          </Stack>
        ) : null}
      </Stack>
    </Drawer>
  );
}

export default ListingFilterDrawer;
