import Link from "next/link";
import { Location } from "../types/types";

interface LocationCardProps {
  location: Location;
}

export default function LocationCard({ location }: LocationCardProps) {
  return (
    <Link href={`/locations/${location.id}`}>
      <div className="border-2 border-green-600 hover:bg-green-600 rounded-md hover:scale-103 shadow-md p-4 transition duration-300 ease-in-out">
        <h3 className="text-sm text-black bg-yellow-200 hover:bg-yellow-300 py-1 px-3 rounded-md font-semibold hover:-translate-y-1 transition duration-300 ease-in-out">
          {location.name}
        </h3>
        <p className="text-sm flex items-center mt-2 text-black bg-blue-200 hover:bg-blue-300 py-1 px-3 rounded-md hover:-translate-y-1 transition duration-300 ease-in-out">
          Type: {location.type}
        </p>
        <p className="text-sm mt-2 text-white bg-yellow-900 hover:bg-yellow-950 py-1 px-3 rounded-md hover:-translate-y-1 transition duration-300 ease-in-out">
          Dimension: {location.dimension}
        </p>
      </div>
    </Link>
  );
}
