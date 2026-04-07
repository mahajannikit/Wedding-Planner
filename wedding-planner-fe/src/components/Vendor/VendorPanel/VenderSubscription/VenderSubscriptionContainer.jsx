/* eslint-disable no-unused-vars */
import React, { useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/router";
import { useVenderAuthenticatedAction } from "@src/hooks/useAuth";
import { removeRazorpayOverlay } from "@src/utils/commonFn";
import { selectTags } from "@src/store/slices/siteGlobals";
import { selectUserData, updateUserSubscriptionState } from "@src/store/slices/auth.slice";
import { useCreateSubscriptionOrder } from "@src/services/api/orders.service";
import { PAYMENT_STATUS } from "@src/lib/constants/invites.constants";
import { makePayment } from "../../../../services/razorpayConfig";
import VenderSubscriptionCard from "./VenderSubscriptionCard";

function VenderSubscriptionContainer({
  setPaymentDetails,
  changePaymentStatusHandler,
  paymentDetails,
}) {
  const router = useRouter();
  const dispatch = useDispatch();
  const { mutateAsync: createOrder } = useCreateSubscriptionOrder();
  const user = useSelector(selectUserData);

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

  const onSuccessHandler = (response) => {
    setPaymentDetails((prev) => ({
      ...prev,
      customerId: user._id,
      orderId: response.razorpay_order_id,
      transactionId: response.razorpay_payment_id,
    }));

    const isSubscriptionActive = true;

    dispatch(updateUserSubscriptionState({ isSubscriptionActive }));

    changePaymentStatusHandler(PAYMENT_STATUS.SUCCESS);
    removeRazorpayOverlay();
  };

  const onFailureHandler = (data) => {
    const { error } = data;
    setPaymentDetails({
      ...paymentDetails,
      customerId: user._id,
      orderId: error?.metadata?.order_id,
      transactionId: error?.metadata?.payment_id,
    });
    const isSubscriptionActive = false;
    dispatch(updateUserSubscriptionState({ isSubscriptionActive }));

    changePaymentStatusHandler(PAYMENT_STATUS.FAILURE);
    removeRazorpayOverlay();
  };

  const handleSubscribe = useVenderAuthenticatedAction(async (plan) => {
    const payload = {
      customerId: user._id,
      planName: plan.title,
      totalPrice: parseFloat(plan.price.replace("Rs ", "")),
    };

    const result = await createOrder(payload);
    if (result) {
      setPaymentDetails({
        amount: result.amount / 100,
        planName: plan.title,
      });
      result.phoneNumber = user.phoneNumber;

      // eslint-disable-next-line no-undef
      await makePayment(result, plan, onSuccessHandler, onFailureHandler);
    }
  });

  const plans = [
    {
      name: "Yearly Subscription Plan",
      CardId: "premium-plan",
      title: "Yearly",
      price: "Rs 500000",
      features: ["Feature 1", "Feature 2", "Feature 3", "Feature 4"],
    },
    {
      name: " Monthly Subscription Plan",
      CardId: "basic-plan",
      title: "Monthly",
      price: "Rs 99",
      features: ["Feature 1", "Feature 2", "Feature 3", "Feature 4"],
    },
  ];

  return (
    <div style={{ display: "flex", gap: "2.5rem", justifyContent: "center", marginTop: "2rem" }}>
      {plans.map((plan, index) => (
        <VenderSubscriptionCard
          // eslint-disable-next-line react/no-array-index-key
          key={index}
          title={plan.title}
          price={plan.price}
          features={plan.features}
          onSubscribe={() => handleSubscribe(plan)}
        />
      ))}
    </div>
  );
}

export default VenderSubscriptionContainer;
