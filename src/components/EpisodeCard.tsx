import Link from "next/link";
import { Episode } from "../types/types";

interface EpisodeCardProps {
  episode: Episode;
}

export default function EpisodeCard({ episode }: EpisodeCardProps) {
  return (
    <Link href={`/episodes/${episode.id}`}>
      <div className="border-2 border-green-600 hover:bg-green-600 rounded-md hover:scale-103 shadow-md p-4 transition duration-300 ease-in-out">
        <h3 className="text-sm text-black bg-yellow-200 hover:bg-yellow-300 py-1 px-3 rounded-md font-semibold hover:-translate-y-1 transition duration-300 ease-in-out">
          {episode.name}
        </h3>
        <p className="text-sm flex items-center mt-2 text-black bg-blue-200 hover:bg-blue-300 py-1 px-3 rounded-md hover:-translate-y-1 transition duration-300 ease-in-out">
          {episode.episode}
        </p>
        <p className="text-sm mt-2 text-white bg-yellow-900 hover:bg-yellow-950 py-1 px-3 rounded-md hover:-translate-y-1 transition duration-300 ease-in-out">
          Release Date: {episode.air_date}
        </p>
      </div>
    </Link>
  );
}
