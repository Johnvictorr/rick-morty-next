import { getCharacter } from "@/lib/api";
import Link from "next/link";

interface CharacterPageProps {
  params: {
    id: string;
  };
}

export default async function CharacterPage({ params }: CharacterPageProps) {
  const character = await getCharacter(params.id);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-1/3">
          <img
            src={character.image}
            alt={character.name}
            className="rounded-lg w-full"
          />
        </div>
        <div className="w-full md:w-2/3">
          <h1 className="text-sm font-bold mb-4">{character.name}</h1>
          <div className="space-y-4">
            <div className="flex items-center">
              <span
                className={`inline-block w-3 h-3 rounded-full mr-2 ${
                  character.status === "Alive"
                    ? "bg-green-500"
                    : character.status === "Dead"
                    ? "bg-red-500"
                    : "bg-gray-500"
                }`}
              ></span>
              <p>
                {character.status} - {character.species}
              </p>
            </div>
            <p>
              <span className="font-semibold">Gender:</span> {character.gender}
            </p>
            <p>
              <span className="font-semibold">Origin:</span>{" "}
              {character.origin.name}
            </p>
            <p>
              <span className="font-semibold">Location:</span>{" "}
              {character.location.name}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-sm font-bold mb-4">Episodes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {character.episode.map((episodeUrl: string) => {
            const episodeId = episodeUrl.split("/").pop();
            return (
              <Link
                key={episodeId}
                href={`/episodes/${episodeId}`}
                className="border-2 border-green-600 p-4 rounded-md hover:bg-green-600 hover:scale-103 transition duration-300 ease-in-out"
              >
                Episode {episodeId}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
