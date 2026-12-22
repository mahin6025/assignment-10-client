import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Missing MONGO_URI environment variable");
}

const client = new MongoClient(uri, {
  maxPoolSize: 10,
});

const clientPromise = client.connect();

const db = 
(await clientPromise).db("shopsher");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client: client,
  }),

   secret: process.env.BETTER_AUTH_SECRET,

  emailAndPassword: { 
    enabled: true, 
  }, 
  socialProviders: {
        github: { 
            clientId: process.env.GITHUB_CLIENT_ID, 
            clientSecret: process.env.GITHUB_CLIENT_SECRET
        }, 
    },
    session: {
    cookieCache: {
      enabled: true,
      maxAge: 7 * 24 * 60 * 60,
    },
  },
  plugins: [
    jwt(), 
  ],

  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "buy", // buy | sell (admin শুধু DB থেকে ম্যানুয়ালি সেট)
      },
      premium: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false, // কেউ API কল করে নিজেকে premium বানাতে পারবে না
      },
    },
  },

  // রেজিস্ট্রেশনের সময় role স্যানিটাইজ: শুধু buy/sell গ্রহণযোগ্য
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const allowedRoles = ["buy", "sell"];
          const safeRole = allowedRoles.includes(user.role)
            ? user.role
            : "buy";

          return {
            data: {
              ...user,
              role: safeRole,
              premium: false,
            },
          };
        },
      },
    },
  },

});