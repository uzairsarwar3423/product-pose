import { betterAuth } from "better-auth"
import { Pool } from "pg"
import { emailOTP } from "better-auth/plugins"
import { sendOTP } from "@/lib/mail"

export const auth = betterAuth({
    database: new Pool({
        connectionString: process.env.DATABASE_URL!,
    }),

    emailAndPassword: {
        enabled: true,
        requireEmailVerification: true,
    },

    plugins: [
        emailOTP({
            sendVerificationOnSignUp: true,
            sendVerificationOTP: async ({ email, otp, type }) => {
                if (type === "email-verification" || type === "sign-in") {
                    await sendOTP(email, otp);
                }
            }
        })
    ],

    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            redirectURI: `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/callback/google`,
        },
        github: {
            clientId: process.env.GITHUB_CLIENT_ID!,
            clientSecret: process.env.GITHUB_CLIENT_SECRET!,
            redirectURI: `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/callback/github`,
        },
    },

    session: {
        expiresIn: 60 * 60 * 24 * 7, // 7 days
        updateAge: 60 * 60 * 24, // refresh daily
    },

    user: {
        additionalFields: {
            credits: {
                type: "number",
                defaultValue: 10,
            },
            avatar_url: {
                type: "string",
                required: false,
            },
        },
    },
})
