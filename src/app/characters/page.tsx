import { getCharacters } from "@/lib/api";
import CharacterCard from "@/components/CharacterCard";
import Pagination from "@/components/Pagination";
import { Character } from "@/types/types";
import { ApiResponse } from "@/types/types";

interface CharactersPageProps {
  searchParams: {
    page?: string;
  };
}

export default async function CharactersPage({
  searchParams,
}: CharactersPageProps) {
  const page = Number(searchParams.page) || 1;
  const data: ApiResponse<Character> = await getCharacters(page);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {data.results.map((character: Character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>
      <Pagination
        currentPage={page}
        totalPages={data.info.pages}
        basePath="/characters"
      />
    </div>
  );
}
