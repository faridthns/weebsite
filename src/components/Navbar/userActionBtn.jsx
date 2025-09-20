import Link from "next/link"
import {authUserSession} from "@/libs/auth-libs"
import { SignIn, SignOut } from "@phosphor-icons/react/dist/ssr";


const UserActionBtn = async () => {
    const user = await authUserSession();

    const actionLabel = user ? "Sign Out" : "Sign In"
    const actionUrl = user ? "/api/auth/signout" : "/api/auth/signin"
    const actionIcon = user ? <SignOut size={24} /> : <SignIn size={24} />

    return (
        <div className="flex gap-2 justify-between items-center">
            {
                user ? <Link href="users/dashboard" className="bg-mine-dark text-mine-primary hover:text-mine-accent p-2 rounded">Dashboard</Link> : null
            }   
            
            <Link href={actionUrl} className="flex bg-mine-dark text-mine-primary hover:text-mine-accent p-2 rounded">{actionIcon}&nbsp;{actionLabel}</Link>
        </div>
    )
}

export default UserActionBtn