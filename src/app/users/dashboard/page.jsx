
import React from 'react'
import {authUserSession} from '@/libs/auth-libs'
import Image from 'next/image'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'

const Page = async () => {
    const user = await authUserSession()

    return (
        <div className='text-mine-primary mt-8 flex flex-col justify-center items-center'>
            <h5 className='text-2xl font-bold'>Welcome, {user?.name}</h5>
            <Image className='rounded-full my-2' src={user.image} alt="..." width={250} height={250} />
            <div className='flex flex-wrap gap-4 py-8'>
                <Link href="/users/dashboard/collection" className='bg-mine-secondary font-bold px-3 py-2 text-xl hover:scale-[1.02] transition-transform duration-300 hover:text-mine-accent '>My Collection</Link>
                <Link href="/users/dashboard/comment" className='bg-mine-secondary font-bold px-3 py-2 text-xl hover:scale-[1.02] transition-transform duration-300 hover:text-mine-accent'>My Comment</Link>
            </div>
        </div>
    )
}

export default Page