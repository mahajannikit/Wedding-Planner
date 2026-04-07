import {
  Button,
  Card,
  InputAdornment,
  OutlinedInput,
  Stack,
  SvgIcon,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export function Search({ searchPlaceholder, value, onChangeHandler, searchHandler }) {
  return (
    <Card sx={{ p: 2, width: "100%" }}>
      <Stack direction="row" spacing={2} alignItems="center">
        <OutlinedInput
          defaultValue=""
          fullWidth
          value={value}
          placeholder={searchPlaceholder}
          onChange={(e) => onChangeHandler(e.target.value)}
          startAdornment={
            <InputAdornment position="start">
              <SvgIcon color="action" fontSize="small">
                <SearchIcon />
              </SvgIcon>
            </InputAdornment>
          }
        />
        <Button variant="contained" onClick={searchHandler}>
          <Typography>Search</Typography>
        </Button>
      </Stack>
    </Card>
  );
}
