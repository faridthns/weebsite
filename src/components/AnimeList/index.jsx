import Image from "next/image";
import Link from "next/link";

const AnimeList = ({api}) => {
    return (
        <div className="grid md:grid-cols-5 sm:grid-cols-3 grid-cols-2 gap-4 gap-y-10 px-4">
            {api.data?.map((anime, index) => {
                return (
                    <Link href={`/anime/${anime.mal_id}`} className="cursor-pointer text-mine-primary hover:text-mine-accent transition-all" key={index}>
                        <Image src={anime.images.webp.image_url} alt="..." width={350} height={350} className="w-full max-h-64 object-cover rounded"/>
                        <h3 className="font-bold md:text-xl text-md p-4">{anime.title}</h3>
                        {anime.popularity ? <h6 className="text-sm px-4"> Popularity: {anime.popularity}</h6> : null }
                        {anime.score ? <h6 className="text-sm px-4"> Score: ⭐ {anime.score}</h6> : null }
                        {anime.status ? <h6 className="text-sm px-4"> Status: {anime.status}</h6> : null }
                    </Link>
                )
            })}
            
        </div>
    )
}

export default AnimeList;