// src/lib/auth/client.ts

import { createAuthClient } from "better-auth/react"
import { emailOTPClient } from "better-auth/client/plugins"

export const authClient = createAuthClient({
    baseURL: process.env.NEXT_PUBLIC_APP_URL,
    plugins: [
        emailOTPClient()
    ]
})

export const { useSession, signIn, signOut, signUp } = authClient
