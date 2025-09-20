"use client"

import React from 'react'

const CollectionBtn = ({ anime_mal_id, user_email }) => {

    const handleCollection = async (event) => {
        event.preventDefault()

        const data = {anime_mal_id, user_email}
        console.log(data);
        

        const response = await fetch("/api/v1/collection" , {
            method: "POST",
            headers: {
                    "Content-Type": "application/json"
                },
            body: JSON.stringify(data)
        })

        const collection = await response.json()
        console.log({collection});
        
    }

    return (
        <button onClick={handleCollection} className='px-2 py-1 bg-mine-accent'>Add To Collection</button>
    )
}

export default CollectionBtn