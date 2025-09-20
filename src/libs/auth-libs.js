import { getServerSession } from "next-auth"
import { option } from "@/app/api/auth/[...nextauth]/route"

export const authUserSession = async () => {
    const session = await getServerSession(option)
    return session?.user
}