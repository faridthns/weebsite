"use client"

import React, { useState } from 'react'
import Youtube from "react-youtube"
import { X } from "@phosphor-icons/react"

const VideoPlayer = ({ytId}) => {
    const [isOpen, setIsOpen] = useState(false)

    const handleVideoPlayer = () => {
        setIsOpen((prevState) => !prevState)
    }

    const options = {
        width: "300",
        height: "250"
    }

    const Player = () => {
        return (
            <div className='fixed bottom-2 right-2'>
                <button className='text-mine-primary float-right bg-mine-secondary px-3 mb-1 rounded' onClick={handleVideoPlayer}><X size={24}/></button>
                <Youtube 
                    videoId={ytId} 
                    onReady={(event) => event.target.pauseVideo()}
                    opts={options}
                />
            </div>
        )
    }

    const ButtonOpen = () => {
        return (
            <button className='fixed bottom-5 right-5 w-32 bg-mine-primary text-dark rounded hover:bg-mine-accent transition-all border border-2 border-mine-secondary animate-bounce' onClick={handleVideoPlayer}>Trailer
            </button>
        )
    }

  return isOpen ? <Player /> : <ButtonOpen />
}

export default VideoPlayer