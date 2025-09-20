"use client"

import { FileSearch } from '@phosphor-icons/react/dist/ssr'
import { useRouter } from 'next/navigation'
import React from 'react'

const Page = () => {
  const router = useRouter()
  return (
    <div className='text-mine-primary flex justify-center items-center min-h-screen'>
      <div className='text-4xl flex justify-center flex-col text-center'>
        <FileSearch className='mx-auto'/>
        <h1>404 | Not Found</h1>
        <button onClick={() => router.back()} className='hover:text-mine-accent'>Go Back</button>
      </div>
    </div>
  )
}

export default Page