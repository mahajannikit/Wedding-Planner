import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Link,
  Stack,
  Typography,
} from "@mui/material";
import React, { useMemo } from "react";
import {
  formatPrice,
  // removeRazorpayOverlay,
  transformImagePath,
} from "@src/utils/commonFn";
import { East, Photo } from "@mui/icons-material";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import { ROUTES } from "@src/lib/constants/routes";
import { generateRandomKey } from "@src/utils/generate.utils";
import { useSelector } from "react-redux";
import { selectTags } from "@src/store/slices/siteGlobals";
// import { makePayment } from "@src/services/razorpayConfig";
// import { useCreateOrder } from "@src/services/api/orders.service";
// import { useAuthenticatedAction } from "@src/hooks/useAuth";
// import { selectUserData } from "@src/store/slices/auth.slice";
// import { PAYMENT_STATUS } from "@src/lib/constants/invites.constants";
import WishlistButton from "@src/components/Global/WishlistButton/WishlistButton";
import { selectUserData } from "@src/store/slices/auth.slice";
import { styles } from "./inviteCard.styles";

function InviteCard({
  assets,
  title,
  description,
  price,
  customWrapperStyles,
  inviteSlug,
  _id,
  wishlist = [],
  // paymentDetails,
  // setPaymentDetails,
  // changePaymentStatusHandle,
  fromWishlist = false,
}) {
  const user = useSelector(selectUserData);
  // const { mutateAsync: createOrder } = useCreateOrder();
  // const userInfo = useSelector(selectUserData);
  // TODO please get this tag data from backend with assets
  const tags = useSelector(selectTags);
  const allTags = useMemo(() => {
    const temp = [];
    tags.forEach((tag) => {
      temp.push(tag);
      if (tag.subTags.length > 0) {
        tag.subTags.forEach((subTag) => {
          temp.push({
            tagLabel: subTag.subTagLabel,
            _id: subTag._id,
          });
        });
      }
    });
    return temp;
  }, [tags]);

  const handleRedirectToDetailsPage = (event) => {
    event.stopPropagation();
    window.open(`${ROUTES.INVITES.INVITE_DETAILS}/${inviteSlug}`, "_blank");
  };
  // const onSuccessHandler = (response) => {
  //   setPaymentDetails({
  //     ...paymentDetails,
  //     orderId: response.razorpay_order_id,
  //     transactionId: response.razorpay_payment_id,
  //     inviteTitle: title,
  //     inviteUrl: `${ROUTES.INVITES.INVITE_DETAILS}/${inviteSlug}`,
  //   });
  //   changePaymentStatusHandle(PAYMENT_STATUS.SUCCESS);
  //   removeRazorpayOverlay();
  // };
  // const onFailureHandler = (data) => {
  //   const { error } = data;
  //   setPaymentDetails({
  //     ...paymentDetails,
  //     orderId: error?.metadata?.order_id,
  //     transactionId: error?.metaData?.payment_id,
  //     inviteTitle: title,
  //     inviteUrl: `ROUTES.INVITES.INVITE_DETAILS}/${inviteSlug}`,
  //     paymentFailedMessage: error?.description,
  //   });
  //   changePaymentStatusHandle(PAYMENT_STATUS.FAILURE);
  //   removeRazorpayOverlay();
  // };
  // const handlePaymentClick = useAuthenticatedAction(async () => {
  //   const payload = {
  //     customerId: userInfo._id,
  //     inviteId: _id,
  //     pricePerUnit: 1,
  //     totalPrice: price,
  //   };
  //   const result = await createOrder(payload);
  //   if (result) {
  //     setPaymentDetails({
  //       amount: result.amount / 100,
  //     });
  //   }
  //   result.phoneNumber = userInfo.phoneNumber;
  //   await makePayment(result, onSuccessHandler, onFailureHandler);
  // });

  const thumbnailImage = useMemo(() => {
    if (assets.length) {
      return assets[0].assetUrl || null;
    }
    return null;
  }, [assets]);

  const assetTags = useMemo(() => {
    if (assets?.length > 0) {
      const tagIds = assets[0].tags || [];
      const tagData = allTags
        .filter((item) => tagIds.includes(item?._id))
        .map((item) => item.tagLabel);
      return tagData;
    }
    return [];
  }, [allTags, assets]);
  const isWishlist = useMemo(() => {
    if (!fromWishlist) {
      if (wishlist.length > 0) {
        return wishlist[0].userId === user?._id;
      }
      return false;
    }
    return fromWishlist;
  }, [wishlist, fromWishlist,user]);

  return (
    <Card css={[styles.cardWrapper, customWrapperStyles]} onClick={handleRedirectToDetailsPage}>
      <Stack position="relative" overflow="hidden">
        <CardMedia
          component="img"
          image={transformImagePath(thumbnailImage)}
          alt="Hero Image"
          css={styles.imgWrapper}
        />
        <WishlistButton
          customCss={styles.whishList}
          isWishlisted={isWishlist}
          itemId={_id}
          itemType="invite"
        />
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="center"
          spacing={1}
          css={styles.photoIcon}
        >
          <StyledPara variant="p6">{assets.length}</StyledPara>
          <Photo fontSize="small" />
        </Stack>
      </Stack>
      <CardContent css={styles.cardContent}>
        <Stack direction="column" spacing={2}>
          <Box>
            <Typography variant="h5" gutterBottom>
              {title}
            </Typography>
            <StyledPara opacity="0.5">
              {description.length > 30 ? (
                <span>{description.substring(0, 20)}...</span>
              ) : (
                <span>{description}</span>
              )}
              {description.length > 30 && (
                <Link href="/" component="button" variant="p6">
                  Read More
                </Link>
              )}
            </StyledPara>
          </Box>
          <Typography variant="h4" lineHeight={1} color="primary" py={1}>
            {formatPrice(price)}
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" rowGap={1}>
            {assetTags && (
              <>
                {assetTags?.slice(0, 3)?.map((tag) => (
                  <Box css={styles.tag} key={generateRandomKey(tag)}>
                    <Typography variant="p6">{tag}</Typography>
                  </Box>
                ))}
                {assetTags?.length > 3 && (
                  <Link href="/" component="button" variant="p6">
                    +{assetTags.length - 3}
                  </Link>
                )}
              </>
            )}
          </Stack>
        </Stack>
      </CardContent>
      <CardActions>
        <Stack
          width="100%"
          direction={{ xs: "column", lg: "row" }}
          spacing={{ xs: 2, lg: 0 }}
          justifyContent="space-between"
          pb={2}
        >
          {/* <Button
            variant="contained"
            onClick={(e) => {
              e.stopPropagation();
              handlePaymentClick();
            }}
          >
            Buy Now
          </Button> */}
          <Button
            variant="outlined"
            endIcon={<East fontSize="small" />}
            onClick={handleRedirectToDetailsPage}
          >
            Explore Details
          </Button>
        </Stack>
      </CardActions>
    </Card>
  );
}

export default InviteCard;
