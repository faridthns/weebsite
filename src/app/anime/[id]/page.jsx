import {GetAnimeFetch} from '@/libs/api-libs'
import React from 'react'
import Image from 'next/image'
import VideoPlayer from '@/components/Utilitize/videoPlayer'
import CollectionBtn from '@/components/AnimeList/CollectionBtn'
import { authUserSession } from '@/libs/auth-libs'

const Page = async({params: {id}}) => {
    const detail = await GetAnimeFetch(`anime/${id}`)
    const user = await authUserSession()
    

    return (
        <>
            <div className='pt-4 px-4'>
                <h3 className='text-mine-primary text-2xl'>{detail.data.title} - {detail.data.year}</h3>
                <CollectionBtn anime_mal_id={id} user_email={user?.email}/>
            </div>
            <div className='pt-4 px-4 gap-2 flex justify-center text-mine-primary overflow-x-auto'>
                <div className='w-36 flex flex-col justify-center items-center rounded border border-mine-primary p-2'>
                    <h3>Rank</h3>
                    <p>{detail.data.rank}</p>
                </div>
                <div className='w-36 flex flex-col justify-center items-center rounded border border-mine-primary p-2'>
                    <h3>Score</h3>
                    <p>⭐ {detail.data.score}</p>
                </div>
                <div className='w-36 flex flex-col justify-center items-center rounded border border-mine-primary p-2'>
                    <h3>Status</h3>
                    <p>{detail.data.status}</p>
                </div>
                <div className='w-36 flex flex-col justify-center items-center rounded border border-mine-primary p-2'>
                    <h3>Episode</h3>
                    <p>{detail.data.episodes}</p>
                </div>
            </div>
            <div className='pt-4 px-4 pb-[100px] gap-2 text-2xl text-mine-primary'>
                <Image src={detail.data.images.webp.image_url} alt={detail.data.images.jpg.image_url} width={300} height={300} className='md:float-start float-none mx-auto md:me-[35px] mb-[35px] md:mb-0'/>
                
                <h1 className='text-2xl'>{detail.data.title_japanese}</h1>
                <span className='flex text-sm mb-4'>
                    Genre: 
                    {detail.data.genres.map((name) => (
                        <p>&nbsp;{name.name},</p>
                    ))}
                </span>
                <h2>Synopsis :</h2>
                <p className='text-justify'>{detail.data.synopsis}</p>
            </div>

            <div>
                <VideoPlayer ytId={detail.data.trailer.youtube_id}/>
            </div>
        </>
    )
}

export default Page