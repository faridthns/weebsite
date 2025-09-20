"use client"

import React, {useState, useEffect} from 'react'
import HeaderMenu from '@/components/Utilitize/headerMenu';
import Pagination from '@/components/Utilitize/pagination';
import AnimeList from '@/components/AnimeList';
import { GetAnimeFetch } from '@/libs/api-libs';

const page = () => {
    const [page, setPage] = useState(1)
    const [topAnime, setTopAnime] = useState([])
    
    const fetchData = async() => {
        const populerAnime = await GetAnimeFetch("top/anime", `filter=bypopularity&page=${page}`)
        setTopAnime(populerAnime)
    }

    useEffect(() => {
      fetchData()
    }, [page])
    


    return (
        <>
            <HeaderMenu title={`Popular Anime Page ${page}`}/> 
            <AnimeList api={topAnime}/>
            <Pagination page={page} lastPage={topAnime.pagination?.last_visible_page} setPage={setPage}/> 
        </>
  )
}

export default page