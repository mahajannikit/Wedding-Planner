import { Button, CircularProgress } from "@mui/material";

function LoadingButton(loading, children, ...props) {
  return <Button {...props}>{loading ? <CircularProgress color="inherit" /> : children}</Button>;
}

export default LoadingButton;
