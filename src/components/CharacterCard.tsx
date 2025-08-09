import Link from "next/link";
import { Character } from "../types/types";

interface CharacterCardProps {
  character: Character;
}

export default function CharacterCard({ character }: CharacterCardProps) {
  return (
    <Link href={`/characters/${character.id}`}>
      <div className="shadow-md rounded-md overflow-hidden bg-white hover:bg-green-600 hover:scale-103 transition duration-300 ease-in-out">
        {/* Seção da imagem */}
        <div className="w-full h-64 relative">
          <img
            src={character.image}
            alt={character.name}
            className="w-full h-64 object-cover"
          />
        </div>
        <div className="p-4 border-x-2 border-b-2 rounded-b-md border-green-600">
          <h3 className="text-sm text-black bg-white hover:bg-yellow-300 py-1 px-3 rounded-md font-semibold hover:-translate-y-1 transition duration-300 ease-in-out">
            {character.name}
          </h3>
          <div className="text-sm flex items-center mt-2 text-black bg-white hover:bg-blue-300 py-1 px-3 rounded-md hover:-translate-y-1 transition duration-300 ease-in-out">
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
          <p className="text-sm mt-2 text-black bg-white hover:bg-yellow-950 hover:text-white py-1 px-3 rounded-md hover:-translate-y-1 transition duration-300 ease-in-out">
            <span className="font-semibold text-sm">Location:</span>{" "}
            <span className="text-sm">{character.location.name}</span>
          </p>
        </div>
      </div>
    </Link>
  );
}
