import { getEpisodes } from "@/lib/api";
import EpisodeCard from "@/components/EpisodeCard";
import Pagination from "@/components/Pagination";
import { Episode, ApiResponse } from "@/types/types";

interface EpisodesPageProps {
  searchParams: {
    page?: string;
  };
}

export default async function EpisodesPage({
  searchParams,
}: EpisodesPageProps) {
  const page = Number(searchParams.page) || 1;
  const data: ApiResponse<Episode> = await getEpisodes(page);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {data.results.map((episode: Episode) => (
          <EpisodeCard key={episode.id} episode={episode} />
        ))}
      </div>
      <Pagination
        currentPage={page}
        totalPages={data.info.pages}
        basePath="/episodes"
      />
    </div>
  );
}
