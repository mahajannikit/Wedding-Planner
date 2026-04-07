# Wedding Planner Backend

## Environment Setup

This backend reads configuration from a local `.env` file.

1. Copy `.env.example` to `.env` (it’s already safe for local startup).
2. Run the server with `npm run dev`.

Notes for local development:
- `MONGODB_URI`: leave empty to disable MongoDB connection (the server will still start).
- `RAZORPAY_ID` / `RAZORPAY_SECRET`: leave empty to disable Razorpay (payments + webhook verification).
- `SENDGRID_API_KEY`: leave empty to disable SendGrid email sending.

When you add real credentials, keep the same variable names as in `.env.example`.

Full list of variables (see `.env.example`): 
`PORT`, `environment`, `EXPRESS_SESSION_SECRET`, `SECRET_KEY`, `FE_BASE_URL`, `MONGODB_URI`, `RAZORPAY_ID`, `RAZORPAY_SECRET`, `CLIENT_EMAIL`, `SENDGRID_API_KEY`, `FORGET_PASSWORD_TEMPLATE`, `ENQUIRY_TEMPLATE`, `ADMIN_ENQUIRY_TEMPLATE`, `BOOKING_TEMPLATE`, `SUPPORT_TEMPLATE`, `SENDGRID_BUDGET_ENQUIRY_TEMPLATE_ID`, `ADMIN_ENQUIRY_LIST_TEMPLATE`, `EMAIL_VERIFICATION_TEMPLATE`, `ACTIVE_VENDOR_TEMPLATE`, `INACTIVE_VENDOR_TEMPLATE`, `VENDOR_SIGNUP_TEMPLATE`, `USER_SIGNUP_TEMPLATE`, `CAREER_TEMPLATE`, `USER_SIGNUP_ADMIN_TEMPLATE`, `USER_SUBSCRIPTIONEND_SOON`, `VENDER_SUBSCRIPTIONEND_SOON`, `MSG_REQUEST_URI`, `MSG_AUTHKEY`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `AWS_REGION_ID`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_BUCKET_NAME`.

