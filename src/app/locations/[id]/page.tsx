import { getLocation, getManyCharacters } from "@/lib/api";
import Link from "next/link";
import { Location } from "@/types/types";

interface LocationPageProps {
  params: {
    id: string;
  };
}

export default async function LocationPage({ params }: LocationPageProps) {
  const location: Location = await getLocation(params.id);

  const residentIds = location.residents.map((url: string) => {
    const id = url.split("/").pop();
    return id ? parseInt(id) : null;
  });

  const residentsData = await getManyCharacters(
    residentIds.filter(Boolean) as number[]
  );

  // Garantir que sempre seja array
  const residents = Array.isArray(residentsData)
    ? residentsData
    : residentsData
    ? [residentsData]
    : [];

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-sm font-bold mb-2">{location.name}</h1>
      <p className="text-sm mb-1">
        <span className="font-semibold">Type:</span> {location.type}
      </p>
      <p className="mb-6">
        <span className="font-semibold">Dimension:</span> {location.dimension}
      </p>

      <div>
        <h2 className="text-sm font-bold mb-4">Residents</h2>
        {residents.length === 0 ? (
          <p>No residents found</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {residents.map(
              (resident: any) =>
                resident && (
                  <Link
                    key={resident.id}
                    href={`/characters/${resident.id}`}
                    className="block p-4 border-2 border-green-600 rounded-md hover:bg-green-600 hover:scale-103 transition duration-300 ease-in-out"
                  >
                    <img
                      src={resident.image}
                      alt={resident.name}
                      className="w-full h-auto mb-2 rounded"
                    />
                    <h3 className="text-sm font-semibold">{resident.name}</h3>
                  </Link>
                )
            )}
          </div>
        )}
      </div>
    </div>
  );
}
