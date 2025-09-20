import React from 'react'

export const GetAnimeFetch = async (resource, query) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/${resource}?${query}`)
    const anime = await response.json()
    return anime
}

export const GetNestedAnimeResponse = async (resource, objProp) => {
    const response = await GetAnimeFetch(resource)
    return response.data.flatMap(item => item[objProp])
}

export const Reproduce = (data, gap) => {
    const first = ~~(Math.random() * (data.length - gap) + 1)
    const last = first + gap
    
    const response = {
        data: data.slice(first, last)
    }

    return response
}
