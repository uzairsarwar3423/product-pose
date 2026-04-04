// src/app/register/page.tsx

import { RegisterForm } from "@/components/auth/register-form"

export default function RegisterPage() {
    return (
        <main className="min-h-screen flex items-center justify-center p-6 bg-background relative selection:bg-primary/30">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(108,92,231,0.15),transparent_50%)] pointer-events-none" />
            <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
            <RegisterForm />
        </main>
    )
}
