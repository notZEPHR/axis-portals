'use client'

import {useState} from "react";
import {Button} from "@/components/ui/button";
import {Spinner} from "@/components/ui/spinner";
// import {useAuth} from "@/lib/context/auth-context";
import {gooeyToast} from "@/components/ui/goey-toaster";

const Unauthorized = () => {
    const [loading, setLoading] = useState(false)
    // const { signOut } = useAuth();

    const signOut = async () => {
        return
    }

    const handleSignOut = async () => {
        setLoading(true)

        const signOutPromise = signOut()

        gooeyToast.promise(signOutPromise, {
            loading: "Signing out...",
            success: "Successfully signed out!",
            error: (error) => error instanceof Error ? error.message : "Something went wrong.",
        });
        try {
            await signOutPromise;
            window.location.href = "/sign-in";
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false)
        }
    }
    return (
        <main className="flex items-center justify-center px-4 text-center h-screen">
            <div className="space-y-6">
                <div className="space-y-4">
                    <h1 className="text-4xl font-bold text-ring">401 - Unauthorized</h1>
                    <p className="text-muted-foreground">
                        Please log out and sign in again. If the issue persist <br/> please contact support
                    </p>
                </div>
                <div>
                    <Button
                        className="cursor-pointer"
                        onClick={handleSignOut}
                        disabled={loading}
                    >
                        {loading ? (
                            <Spinner className="h-5 w-5"/>
                        ) : (
                            "Sign Out"
                        )}
                    </Button>
                </div>
            </div>
        </main>
    )
}
export default Unauthorized