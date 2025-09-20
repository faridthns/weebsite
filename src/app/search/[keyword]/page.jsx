import { GetAnimeFetch } from "@/libs/api-libs";
import AnimeList from "@/components/AnimeList";
import Header from "@/components/AnimeList/header";
import Link from "next/link";

const Page = async ({params}) => {
    const keyword = params.keyword;

    const decoded_keyword = decodeURI(keyword)
    const searchAnime = await GetAnimeFetch("anime", `q=${decoded_keyword}`)

    return (
        <>
        <section>
            <Header title={`Search for "${decoded_keyword}..."`} />
            <AnimeList api={searchAnime}/>
        </section>
        </>
    );
}

export default Page;
