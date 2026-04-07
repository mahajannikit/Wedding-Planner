import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material";
import useStyles from "../../../hooks/useStyles";
import { styles } from "./card.styles";
// import { Swiper, SwiperSlide } from "swiper/react";
export default function MediaCard({ data }) {
  const theme = useTheme();
  const classes = useStyles(styles);

  return (
    <>
      {data.map(({ id, title, img, para }) => (
        <Card key={id} className={classes.card}>
          <CardMedia sx={{ height: 200, borderRadius: "5px" }} image={img} title="green iguana" />
          <CardContent sx={{ padding: "5px" }}>
            <Typography
              gutterBottom
              variant="h6"
              component="div"
              color={theme.palette.primary.main}
            >
              {title}
            </Typography>
            <Typography variant="p7" color="text.secondary" lineHeight="0">
              {para}
            </Typography>
            <Typography
              variant="p8"
              color={theme.palette.primary.light}
              sx={{ textDecoration: "underline", display: "block", cursor: "pointer" }}
            >
              Read More
            </Typography>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
