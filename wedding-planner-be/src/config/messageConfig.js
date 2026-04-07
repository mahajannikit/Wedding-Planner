import axios from "axios";

const options = {
  method: "POST",
  url: process.env.MSG_REQUEST_URI,
  headers: {
    authkey: process.env.MSG_AUTHKEY,
    accept: "application/json",
    "content-type": "application/JSON",
  },
  data: {
    template_id: "664f4f92d6fc05151a2a8593",
    recipients: [
      {
        mobiles: "918770843055",
        user_name: "Akshat",
        otp: "911232",
      },
    ],
  },
};

export const sendMessage = async (messageData) => {
  try {
    options.data = messageData;
    const response = await axios.request(options);
    return response;
  } catch (error) {
    return error;
  }
};
