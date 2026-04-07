export const initializeRazorpay = () =>
  new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";

    script.onload = () => {
      resolve(true);
    };
    script.onerror = () => {
      resolve(false);
    };

    document.body.appendChild(script);
  });

export const makePayment = async (orderData, plan, onSuccessHandler, onFailureHandler) => {
  const res = await initializeRazorpay();

  if (!res) {
    // eslint-disable-next-line no-console
    console.error("Razorpay SDK failed to load");
    return;
  }

  const options = {
    key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    currency: orderData?.currency,
    amount: orderData?.amount,
    order_id: orderData?.id,
    notes: {
      orderId: orderData?.receipt,
    },
    name: plan?.name || "AC WEDDING INVITES",
    description: "Lorem ipsum doler sit amet mi amor",
    prefill: {
      contact: orderData?.phoneNumber,
    },
    modal: { confirm_close: true, escape: false },
    handler: (response) => {
      onSuccessHandler(response);
    },
  };

  const paymentObject = new window.Razorpay(options);
  paymentObject.open();

  paymentObject.on("payment.failed", (data) => {
    paymentObject.close();
    if (onFailureHandler) onFailureHandler(data);
  });
};
