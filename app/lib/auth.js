// import { betterAuth } from "better-auth";
// import { MongoClient } from "mongodb";
// import { mongodbAdapter } from "@better-auth/mongo-adapter";
// import { jwt } from "better-auth/plugins";

// const uri = process.env.MONGODB_URI;

// if (!uri) {
//   throw new Error("Missing MONGO_URI environment variable");
// }

// const client = new MongoClient(uri, {
//   maxPoolSize: 10,
// });

// const clientPromise = client.connect();

// const db = 
// (await clientPromise).db("shopsher");

// export const auth = betterAuth({
//   database: mongodbAdapter(db, {
//     client: client,
//   }),

//    secret: process.env.BETTER_AUTH_SECRET,

//   emailAndPassword: { 
//     enabled: true, 
//   }, 
//   socialProviders: {
//         github: { 
//             clientId: process.env.GITHUB_CLIENT_ID, 
//             clientSecret: process.env.GITHUB_CLIENT_SECRET
//         }, 
//     },
//     session: {
//     cookieCache: {
//       enabled: true,
//       maxAge: 7 * 24 * 60 * 60,
//     },
//   },
//   plugins: [
//     jwt(), 
//   ],

//   user: {
//     additionalFields: {
//       role: {
//         type: "string",
//         required: false,
//         defaultValue: "buy", // buy | sell (admin শুধু DB থেকে ম্যানুয়ালি সেট)
//       },
//       premium: {
//         type: "boolean",
//         required: false,
//         defaultValue: false,
//         input: false, // কেউ API কল করে নিজেকে premium বানাতে পারবে না
//       },
//     },
//   },

//   // রেজিস্ট্রেশনের সময় role স্যানিটাইজ: শুধু buy/sell গ্রহণযোগ্য
//   databaseHooks: {
//     user: {
//       create: {
//         before: async (user) => {
//           const allowedRoles = ["buy", "sell"];
//           const safeRole = allowedRoles.includes(user.role)
//             ? user.role
//             : "buy";

//           return {
//             data: {
//               ...user,
//               role: safeRole,
//               premium: false,
//             },
//           };
//         },
//       },
//     },
//   },

// });

import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";
import { createAuthMiddleware, APIError } from "better-auth/api";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("Missing MONGO_URI environment variable");
}

const client = new MongoClient(uri, { maxPoolSize: 10 });
const clientPromise = client.connect();
const db = (await clientPromise).db("shopsher");

export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),

  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,

  emailAndPassword: {
    enabled: true,
    autoSignIn: false, // Buyer frontend থেকে signIn করবে; Seller লগইন করবে না
  },

  // socialProviders: {
  //   github: {
  //     clientId: process.env.GITHUB_CLIENT_ID,
  //     clientSecret: process.env.GITHUB_CLIENT_SECRET,
  //   },
  // },

  session: {
    cookieCache: {
      enabled: true,
      maxAge: 7 * 24 * 60 * 60,
    },
  },

  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "buyer",
        returned: true,
      },
      premium: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false,
        returned: true,
      },
      approvalStatus: {
        type: "string",
        required: false,
        defaultValue: "pending",
        input: false,
        returned: true,
      },
    },
  },

  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const allowedRoles = ["buyer", "seller"];
          const safeRole = allowedRoles.includes(user.role) ? user.role : "buyer";

          return {
            data: {
              ...user,
              role: safeRole,
              premium: false,
              approvalStatus: safeRole === "seller" ? "pending" : "approved",
            },
          };
        },
      },
      update: {
        before: async (data) => {
          // updateUser দিয়ে কেউ role/premium/approvalStatus বদলাতে পারবে না
          const safe = { ...data };
          delete safe.role;
          delete safe.premium;
          delete safe.approvalStatus;
          return { data: safe };
        },
      },
    },
  },

  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path === "/sign-in/email") {
        const rawEmail = String(ctx.body?.email || "").trim();
        const email = rawEmail.toLowerCase();

        let userDoc = null;
        if (email) {
          userDoc = await db.collection("user").findOne({ email });
          if (!userDoc && rawEmail !== email) {
            userDoc = await db.collection("user").findOne({ email: rawEmail });
          }
        }

        if (
          userDoc &&
          userDoc.role === "seller" &&
          userDoc.approvalStatus !== "approved"
        ) {
          throw new APIError("FORBIDDEN", {
            message: "Your seller account is pending admin approval.",
          });
        }
      }
    }),
  },

 plugins: [
  jwt({
    definePayload: ({ user }) => ({
      role: user.role || "buyer",
      approvalStatus: user.approvalStatus || "pending",
      premium: Boolean(user.premium),
      email: user.email,
      name: user.name,
    }),
  }),
],
});