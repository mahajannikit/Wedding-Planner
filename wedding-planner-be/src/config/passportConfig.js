import { Strategy as GoogleStrategy } from "passport-google-oauth20";

import { sign } from "jsonwebtoken";
import express from "express";
import passport from "passport";
import UserModel from "../mongoDB/models/userModel";
import { generatePassword } from "../utils/commonFunctions";

const app = express();

app.use(passport.initialize());
app.use(passport.session());

const googleClientId = process.env.GOOGLE_CLIENT_ID?.trim();
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();

if (!googleClientId || !googleClientSecret) {
  // eslint-disable-next-line no-console
  console.warn(
    "Google OAuth disabled: missing environment variables (GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET)"
  );
} else {
  passport.use(
    new GoogleStrategy(
      {
        clientID: googleClientId,
        clientSecret: googleClientSecret,
        callbackURL: "/auth/google/callback",
        scope: ["profile", "email"],
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          let user = await UserModel.findOne({
            googleId: profile.id,
          });
          if (!user) {
            user = new UserModel({
              firstName: profile.name.givenName,
              lastName: profile.name.familyName,
              email: profile.emails[0].value,
              password: generatePassword(),
              phoneNumber: null,
              googleId: profile.id,
            });
            await user.save();
          }
          const jwtAccessToken = sign(
            { _id: user._id.toString() },
            process.env.SECRET_KEY
          );
          return done(null, {
            result: {
              userData: user,
              jwtAccessToken,
            },
          });
        } catch (error) {
          return done(error);
        }
      }
    )
  );
}

passport.serializeUser((user, done) => {
  done(null, user);
});
passport.deserializeUser((user, done) => {
  done(null, user);
});
