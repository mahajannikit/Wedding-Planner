import {
  Box,
  Button,
  Divider,
  List,
  ListItem,
  ListItemText,
  Popover,
  Stack,
  Typography,
} from "@mui/material";
import { useBodyPaddingAdjustment } from "@src/hooks/usePopover";
import { styles } from "./nav.styles";

function NotificationPopover({
  anchorEl,
  handleClose,
  notifications,
  handleListItemClick,
  clearNotifications,
}) {
  const isOpen = Boolean(anchorEl);
  const id = isOpen ? "notification-popover" : undefined;
  useBodyPaddingAdjustment(isOpen);

  return (
    <Popover
      id={id}
      open={isOpen}
      anchorEl={anchorEl}
      onClose={handleClose}
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "left",
      }}
    >
      <Stack direction="row" alignItems="center" justifyContent="space-between" p={2}>
        <Typography variant="h6">Notifications</Typography>
        <Button variant="text" onClick={clearNotifications} size="small">
          Clear Notifications
        </Button>
      </Stack>
      <Divider />
      <List css={styles.listWrapper}>
        {notifications.map((notification) => (
          <Box key={notification.id}>
            <ListItem button onClick={() => handleListItemClick(notification)}>
              <ListItemText
                primary={notification.message}
                secondary={`${notification.time} minutes ago`}
              />
            </ListItem>
            <Divider component="li" />
          </Box>
        ))}
        {notifications.length === 0 && (
          <ListItem>
            <ListItemText primary="No new notifications" />
          </ListItem>
        )}
      </List>
    </Popover>
  );
}

export default NotificationPopover;
