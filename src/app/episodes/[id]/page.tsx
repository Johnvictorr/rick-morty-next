import { getEpisode } from "@/lib/api";
import Link from "next/link";
import { Episode } from "@/types/types";
import { getManyCharacters } from "@/lib/api";

interface EpisodePageProps {
  params: {
    id: string;
  };
}

export default async function EpisodePage({ params }: EpisodePageProps) {
  const episode: Episode = await getEpisode(params.id);

  const characterIds = episode.characters.map((url: string) => {
    const id = url.split("/").pop();
    return id ? parseInt(id) : null;
  });

  const characters = await getManyCharacters(characterIds);

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-sm font-bold mb-2">{episode.name}</h1>
      <p className="text-sm mb-4">{episode.episode}</p>
      <p className="mb-6">
        <span className="font-semibold">Release Date:</span> {episode.air_date}
      </p>

      <div>
        <h2 className="text-sm font-bold mb-4">Characters</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {characters.map(
            (character: any) =>
              characters && (
                <Link
                  key={character.id}
                  href={`/characters/${character.id}`}
                  className="block p-4 border-2 border-green-600 rounded-md hover:bg-green-600 hover:scale-103 transition duration-300 ease-in-out"
                >
                  <img
                    src={character.image}
                    alt={character.name}
                    className="w-full h-auto mb-2 rounded"
                  />
                  <h3 className="text-sm font-semibold">{character.name}</h3>
                </Link>
              )
          )}
        </div>
      </div>
    </div>
  );
}
