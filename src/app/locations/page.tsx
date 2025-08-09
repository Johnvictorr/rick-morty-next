import { getLocations } from "@/lib/api";
import LocationCard from "@/components/LocationCard";
import Pagination from "@/components/Pagination";
import { Location, ApiResponse } from "@/types/types";

interface LocationsPageProps {
  searchParams: {
    page?: string;
  };
}

export default async function LocationsPage({
  searchParams,
}: LocationsPageProps) {
  const page = Number(searchParams.page) || 1;
  const data: ApiResponse<Location> = await getLocations(page);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {data.results.map((location: Location) => (
          <LocationCard key={location.id} location={location} />
        ))}
      </div>
      <Pagination
        currentPage={page}
        totalPages={data.info.pages}
        basePath="/locations"
      />
    </div>
  );
}
