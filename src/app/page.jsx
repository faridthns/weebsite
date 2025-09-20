import AnimeList from "@/components/AnimeList";
import Header from "@/components/AnimeList/header";
import { GetAnimeFetch, GetNestedAnimeResponse, Reproduce } from "@/libs/api-libs";

const Page = async () => {
  const topAnime = await GetAnimeFetch('top/anime', 'limit=8')
  const topAiringAnime = await GetAnimeFetch('top/anime', 'filter=bypopularity&limit=8')
  const seasonAnime =  await GetAnimeFetch('seasons/now', 'limit=10')
  let recAnime = await GetNestedAnimeResponse('recommendations/anime', 'entry')
  recAnime = Reproduce(recAnime, 4)

  return (
    <>
      <section>
        <Header title="Most Popular" linkTitle="See All " linkHref="/popular"/>
        <AnimeList api={topAiringAnime}/>
      </section>
      
      <section>
        <Header title="Top Anime By Score"/>
        <AnimeList api={topAnime}/>
      </section>
    </>
  );
}

export default Page;
