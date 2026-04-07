import "./dotenv";
import SendGrid from "@sendgrid/mail";
import { EMAIL_CONSTANTS } from "../lib/email.constants";

const sendGridApiKey = process.env.SENDGRID_API_KEY?.trim();
const sendGridEnabled = Boolean(sendGridApiKey);

const messageStruct = {
  to: "", // This is empty, which is causing the error
  from: process.env.CLIENT_EMAIL?.trim() || "no-reply@example.com",
  templateId: "",
  dynamicTemplateData: {
    platform_name: EMAIL_CONSTANTS.PLATFORM_NAME,
    vendor_name: "",
    user_name: "",
    user_email: "",
    user_subject: "",
    user_message: "",
    login_time: "",
    reset_password_link: "",
    verification_link: "",
    end_time: "",
    vendors_list: "",
    business_Name: "",
    user_phone_number: "",
    subscription_EndDate: "",
    attachment: "",
    vendor_dashboard_link: EMAIL_CONSTANTS.VENDOR_DASHBOARD_LINK,
  },
  html: "",
  subject: "",
};

if (sendGridEnabled) {
  SendGrid.setApiKey(sendGridApiKey);
} else {
  // eslint-disable-next-line no-console
  console.warn(
    "SendGrid disabled: missing environment variables (SENDGRID_API_KEY)"
  );
}

export const sendMail = async ({
  template,
  recepientMail,
  vendorName = "",
  userName = "",
  userEmail = "",
  userPhoneNumber = "",
  businessName = "",
  userMessage = "",
  link = "",
  VenderList,
  dateTime = "",
  attachments = "",

  // eslint-disable-next-line no-unused-vars
  html = "",
}) => {
  if (!sendGridEnabled) {
    // eslint-disable-next-line no-console
    console.warn("SendGrid disabled: skipping email send.");
    return null;
  }

  try {
    messageStruct.to = recepientMail;

    // eslint-disable-next-line default-case
    switch (template) {
      case EMAIL_CONSTANTS.FORGET_PASSWORD:
        messageStruct.templateId = process.env.FORGET_PASSWORD_TEMPLATE;
        messageStruct.dynamicTemplateData = {
          ...messageStruct.dynamicTemplateData,
          reset_password_link: link,
          user_name: userName,
        };
        if (messageStruct.html === "") {
          delete messageStruct.html;
        }
        if (messageStruct.subject === "") {
          delete messageStruct.subject;
        }
        break;
      case EMAIL_CONSTANTS.ENQUIRY:
        messageStruct.templateId = process.env.ENQUIRY_TEMPLATE;
        messageStruct.dynamicTemplateData = {
          ...messageStruct.dynamicTemplateData,
          user_name: userName,
          user_email: userEmail,
          user_phone_number: userPhoneNumber || "-",
          user_message: userMessage,
          vendor_name: vendorName,
        };
        if (messageStruct.html === "") {
          delete messageStruct.html;
        }
        if (messageStruct.subject === "") {
          delete messageStruct.subject;
        }
        break;

      case EMAIL_CONSTANTS.ADMINENQUIRY:
        messageStruct.templateId = process.env.ADMIN_ENQUIRY_TEMPLATE;

        messageStruct.dynamicTemplateData = {
          ...messageStruct.dynamicTemplateData,
          user_name: userName,
          user_email: userEmail,
          user_phone_number: userPhoneNumber || "-",
          user_message: userMessage,
          vendor_name: vendorName,
        };

        if (messageStruct.html === "") {
          delete messageStruct.html;
        }
        if (messageStruct.subject === "") {
          delete messageStruct.subject;
        }
        break;

      case EMAIL_CONSTANTS.BOOKING:
        messageStruct.templateId = process.env.BOOKING_TEMPLATE;
        messageStruct.dynamicTemplateData = {
          ...messageStruct.dynamicTemplateData,
          user_name: userName,
          user_email: userEmail,
          user_phone_number: userPhoneNumber || "-",
          user_message: userMessage,
          vendor_name: vendorName,
        };
        if (messageStruct.html === "") {
          delete messageStruct.html;
        }
        if (messageStruct.subject === "") {
          delete messageStruct.subject;
        }
        break;

      case EMAIL_CONSTANTS.SUPPORT:
        messageStruct.templateId = process.env.SUPPORT_TEMPLATE;
        messageStruct.dynamicTemplateData = {
          ...messageStruct.dynamicTemplateData,
          user_name: userName,
          user_email: userEmail,
          user_phone_number: userPhoneNumber,
          user_message: userMessage,
        };
        if (messageStruct.html === "") {
          delete messageStruct.html;
        }
        if (messageStruct.subject === "") {
          delete messageStruct.subject;
        }
        break;

      case EMAIL_CONSTANTS.ADMIN_BUDGET_ENQUIRY:
        messageStruct.templateId = process.env.ADMIN_ENQUIRY_LIST_TEMPLATE;

        messageStruct.dynamicTemplateData = {
          ...messageStruct.dynamicTemplateData,
          user_name: userName,
          user_email: userEmail,
          user_phone_number: userPhoneNumber,
          vendors_list: VenderList,
        };
        if (messageStruct.html === "") {
          delete messageStruct.html;
        }
        if (messageStruct.subject === "") {
          delete messageStruct.subject;
        }
        break;
      case EMAIL_CONSTANTS.VERIFICATION:
        messageStruct.templateId = process.env.EMAIL_VERIFICATION_TEMPLATE;
        messageStruct.dynamicTemplateData = {
          ...messageStruct.dynamicTemplateData,
          user_name: userName,
          verification_link: link,
        };
        if (messageStruct.html === "") {
          delete messageStruct.html;
        }
        if (messageStruct.subject === "") {
          delete messageStruct.subject;
        }
        break;
      case EMAIL_CONSTANTS.ACTIVE_VENDOR:
        messageStruct.templateId = process.env.ACTIVE_VENDOR_TEMPLATE;
        messageStruct.dynamicTemplateData = {
          ...messageStruct.dynamicTemplateData,
          vendor_name: vendorName,
        };
        if (messageStruct.html === "") {
          delete messageStruct.html;
        }
        if (messageStruct.subject === "") {
          delete messageStruct.subject;
        }
        break;
      case EMAIL_CONSTANTS.INACTIVE_VENDOR:
        messageStruct.templateId = process.env.INACTIVE_VENDOR_TEMPLATE;
        messageStruct.dynamicTemplateData = {
          ...messageStruct.dynamicTemplateData,
          vendor_name: vendorName,
        };
        if (messageStruct.html === "") {
          delete messageStruct.html;
        }
        if (messageStruct.subject === "") {
          delete messageStruct.subject;
        }
        break;
      case EMAIL_CONSTANTS.VENDOR_SIGNUP:
        messageStruct.templateId = process.env.VENDOR_SIGNUP_TEMPLATE;
        messageStruct.dynamicTemplateData = {
          ...messageStruct.dynamicTemplateData,
          vendor_name: vendorName,
        };
        if (messageStruct.html === "") {
          delete messageStruct.html;
        }
        if (messageStruct.subject === "") {
          delete messageStruct.subject;
        }
        break;
      case EMAIL_CONSTANTS.USER_SIGNUP:
        messageStruct.templateId = process.env.USER_SIGNUP_TEMPLATE;
        messageStruct.dynamicTemplateData = {
          ...messageStruct.dynamicTemplateData,
          user_name: userName,
        };
        if (messageStruct.html === "") {
          delete messageStruct.html;
        }
        if (messageStruct.subject === "") {
          delete messageStruct.subject;
        }
        break;
      case EMAIL_CONSTANTS.CAREER:
        messageStruct.templateId = process.env.CAREER_TEMPLATE;
        messageStruct.dynamicTemplateData = {
          user_name: userName,
          user_email: userEmail,
          user_phone_number: userPhoneNumber,
          user_message: userMessage,
        };

        if (attachments && attachments.length > 0) {
          messageStruct.attachments = attachments;
        }
        if (messageStruct.html === "") {
          delete messageStruct.html;
        }
        if (messageStruct.subject === "") {
          delete messageStruct.subject;
        }
        break;

      case EMAIL_CONSTANTS.USER_SIGNUP_ADMIN:
        messageStruct.templateId = process.env.USER_SIGNUP_ADMIN_TEMPLATE;

        messageStruct.to = recepientMail;

        messageStruct.dynamicTemplateData = {
          ...messageStruct.dynamicTemplateData,
          user_name: userName,
          login_time: dateTime,
        };

        if (!messageStruct.html) {
          delete messageStruct.html;
        }
        if (!messageStruct.subject) {
          delete messageStruct.subject;
        }

        break;
      case EMAIL_CONSTANTS.USER_SUBSCRIPTIONEND_SOON:
        messageStruct.templateId = process.env.USER_SUBSCRIPTIONEND_SOON;

        messageStruct.to = recepientMail;

        messageStruct.dynamicTemplateData = {
          business_Name: businessName,
          subscription_EndDate: dateTime,
        };

        if (!messageStruct.html) {
          delete messageStruct.html;
        }
        if (!messageStruct.subject) {
          delete messageStruct.subject;
        }
        break;
      case EMAIL_CONSTANTS.VENDER_SUBSCRIPTIONEND_SOON:
        messageStruct.templateId = process.env.VENDER_SUBSCRIPTIONEND_SOON;

        messageStruct.to = recepientMail;

        messageStruct.dynamicTemplateData = {
          business_Name: businessName,
          subscription_EndDate: dateTime,
        };

        if (!messageStruct.html) {
          delete messageStruct.html;
        }
        if (!messageStruct.subject) {
          delete messageStruct.subject;
        }
        break;
    }

    if (!messageStruct.templateId) {
      // eslint-disable-next-line no-console
      console.warn(
        "SendGrid email skipped: missing template env var (templateId is empty)."
      );
      return null;
    }

    const response = await SendGrid.send(messageStruct);
    return response;
  } catch (error) {
    return error;
  }
};
