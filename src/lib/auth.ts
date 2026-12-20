import { betterAuth } from "better-auth";
import { createAuthMiddleware, APIError } from "better-auth/api";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const uri = process.env.MongoDB_URI;
if (!uri) throw new Error("MongoDB_URI is not set");

//google-login
const googleClientId = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;

if (!googleClientId || !googleClientSecret) {
  throw new Error("Google OAuth credentials are not set");
}

const client = new MongoClient(uri);
const db = client.db("next-donor");

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const ALLOWED_ROLES = ["donor", "volunteer"];

const fail = (message: string) => {
  throw new APIError("BAD_REQUEST", { message });
};

export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),

  // email and password
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
  },

  // google-login
  socialProviders: {
    google: {
      clientId: googleClientId,
      clientSecret: googleClientSecret,
    },
  },

  // additional fields
  user: {
    additionalFields: {
      bloodGroup: { type: "string", required: false },
      district: { type: "string", required: false},
      upazila: { type: "string", required: false },
      role: { type: "string", required: true, defaultValue: "donor" },
    },
  },

  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;

      const { password, role, bloodGroup, district, upazila } = (ctx.body ??
        {}) as Record<string, string>;

      if (!ALLOWED_ROLES.includes(role)) fail("Invalid role.");
      if (!BLOOD_GROUPS.includes(bloodGroup)) fail("Invalid blood group.");
      if (!district || !upazila) fail("District and upazila are required.");

      if (
        !/[A-Z]/.test(password) ||
        !/[a-z]/.test(password) ||
        !/[0-9]/.test(password)
      ) {
        fail("Password must include uppercase, lowercase and a number.");
      }
    }),
  },
});
