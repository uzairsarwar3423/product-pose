// src/hooks/use-auth.ts

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { authClient } from '@/lib/auth/client'
import { useRouter } from 'next/navigation'

export function useAuth() {
    const queryClient = useQueryClient()
    const router = useRouter()

    const { data: session, isLoading } = useQuery({
        queryKey: ['auth', 'session'],
        queryFn: async () => {
            const res = await authClient.getSession()
            return res.data
        },
    })

    const loginMutation = useMutation({
        mutationFn: async (credentials: { email: string; password: string }) => {
            const res = await authClient.signIn.email({
                ...credentials,
                callbackURL: "/dashboard",
            })
            if (res.error) {
                // Check if error is related to email verification
                const errorMessage = res.error.message || ""
                if (res.error.status === 403 || errorMessage.toLowerCase().includes("verify")) {
                    router.push(`/verify-email?email=${encodeURIComponent(credentials.email)}`)
                    return
                }
                throw new Error(errorMessage || "An error occurred during sign in")
            }
            return res.data
        },
        onSuccess: (data) => {
            if (!data) return // Already handled redirection in mutationFn for unverified
            queryClient.invalidateQueries({ queryKey: ['auth', 'session'] })
            router.push('/dashboard')
        }
    })

    const logoutMutation = useMutation({
        mutationFn: async () => {
            await authClient.signOut()
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['auth', 'session'] })
            router.push('/login')
        }
    })

    return {
        user: session?.user,
        session,
        isLoading,
        isAuthenticated: !!session,
        login: loginMutation.mutate,
        isLoggingIn: loginMutation.isPending,
        loginError: loginMutation.error,
        logout: logoutMutation.mutate,
        isLoggingOut: logoutMutation.isPending,
    }
}
