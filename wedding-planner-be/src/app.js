// @ Config Imports (no DB side-effect — connect in server.js via config/db.js)
import "./config/dotenv";
import "./config/passportConfig";
import "./config/awsS3Config";

// @ Packages Imports
import moment from "moment-timezone";
import express, { urlencoded } from "express";
import { json } from "body-parser";
import cors from "cors";
import compression from "compression";
import helmet from "helmet";
import morgan from "morgan";
import passport from "passport";
import session from "express-session";
import { join } from "path";
import { schedule } from "node-cron";

// @ Routes Imports
import adminRoutes from "./routes/admin.routes";
import vendorRoutes from "./routes/vendor.routes";
import userRoutes from "./routes/user.routes";
import reviewRoutes from "./routes/review.routes";
import queryRoutes from "./routes/query.routes";
import blogRoutes from "./routes/blog.routes";
import realWeddingRoutes from "./routes/realWedding.routes";
import tagRoutes from "./routes/tags.routes";
import categoryRoutes from "./routes/category.routes";
import locationRoutes from "./routes/location.routes";
import filterRoutes from "./routes/filter.routes";
import questionRoutes from "./routes/question.routes";
import inviteRoutes from "./routes/invite.routes";
import viewRoutes from "./routes/view.routes";
import assetRoutes from "./routes/assets.routes";
import wishlistRoutes from "./routes/wishlist.routes";
import uploadRoutes from "./routes/upload.routes";
import { updateVendorSubscription } from "./services/vendor.service";
import inviteOrderRoutes from "./routes/inviteOrders.routes";
import siteGlobalRoutes from "./routes/siteGlobal.routes";
import budgetWeddingRoutes from "./routes/budgetwedding.routes";
import venderSubscription from "./routes/subscriptionOrder.routes";
import planRoutes from "./routes/plan.routes";
import bookingRoutes from "./routes/booking.routes";
import stateRoutes from "./routes/state.routes";
import cityRoutes from "./routes/city.routes";

import { subscriptionReminderController } from "./controllers/admin.controller";

const app = express();

const sessionSecret = process.env.EXPRESS_SESSION_SECRET?.trim();
if (!sessionSecret) {
  // eslint-disable-next-line no-console
  console.warn(
    "Missing environment variable EXPRESS_SESSION_SECRET. Falling back to dev_session_secret for local startup."
  );
}

// @ Setting up Middlewares and App Config
app.use(
  express.static(join(__dirname, "../public"), {
    setHeaders(res, _path) {
      res.set("x-timestamp", Date.now().toString());
    },
  })
);

app.use(helmet());
app.use(
  morgan("common", {
    skip: (req) => req.originalUrl.startsWith("/socket"),
  })
);

app.use(cors());

app.use(urlencoded({ extended: false }));
app.use(json());

app.use(compression());

app.use(
  session({
    secret: sessionSecret || "dev_session_secret",
    resave: false,
    saveUninitialized: true,
  })
);
app.use("/state", stateRoutes);
app.use("/city", cityRoutes);

schedule("0 0 * * *", async () => {
  try {
    const currentDate = moment().tz("Asia/Kolkata").toDate();
    await updateVendorSubscription(currentDate);
    await subscriptionReminderController();
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error);
  }
});

// @ Passport.js Routes for google auth
app.get("/auth/google", passport.authenticate("google", { scope: ["profile", "email"] }));
app.get(
  "/auth/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/login",
    successRedirect: "/dashboard",
  })
);

// @Test Route
app.get("/", (req, res) => res.status(200).send("Api is working"));

app.use("/vendor", vendorRoutes);
app.use("/review", reviewRoutes);
app.use("/admin", adminRoutes);
app.use("/blog", blogRoutes);
app.use("/wedding-tale", realWeddingRoutes);
app.use("/query", queryRoutes);
app.use("/tags", tagRoutes);
app.use("/category", categoryRoutes);
app.use("/filter", filterRoutes);
app.use("/location", locationRoutes);
app.use("/user", userRoutes);
app.use("/question", questionRoutes);
app.use("/invite", inviteRoutes);
app.use("/view", viewRoutes);

app.use("/asset", assetRoutes);
app.use("/wishlist", wishlistRoutes);
app.use("/uploads", uploadRoutes);
app.use("/order", inviteOrderRoutes);
app.use("/siteglobal", siteGlobalRoutes);
app.use("/budgetwedding", budgetWeddingRoutes);
app.use("/venderSubscription", venderSubscription);
app.use("/plans", planRoutes);
app.use("/booking", bookingRoutes);

// Unknown route handler (must be last)
app.use((req, res) => {
  if (req.path === "/favicon.ico") {
    res.status(204).end();
    return;
  }
  res.status(500).json({
    code: false,
    message: "Invalid Api.",
  });
});

export default app;
