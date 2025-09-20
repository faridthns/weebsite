"use client"

import { MagnifyingGlass } from "@phosphor-icons/react"
import { useRouter } from "next/navigation"
import { useRef } from "react"

const inputSearch = () => {
    const searchRef = useRef()
    const router = useRouter()
    
    const handleSearch = (event) => {
        const keyword = searchRef.current.value;
        if (keyword && !keyword.trim() == "") {
            if (event.key === "Enter" || event.type === "click") {
                event.preventDefault()
                router.push(`/search/${keyword}`)
            }
        }
    }
    return (
        <div className="relative md:w-3/5">
            <input placeholder="Search Anime" className="w-full p-2 border-solid border-2 border-mine-primary rounded" ref={searchRef} onKeyDown={handleSearch}/>
            <button className="absolute top-2 end-1" onClick={handleSearch}>
                <MagnifyingGlass size={24} />
            </button>
        </div>
    )

}

export default inputSearch