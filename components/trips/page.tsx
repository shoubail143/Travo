import { createClient } from "@/lib/supabase/server";

export default async function TripsPage() {
  const supabase = await createClient();

  // Fetch trips from your table
  const { data: trips, error } = await supabase.from("trips").select("*");

  if (error) {
    return <div>Error loading trips: {error.message}</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">My Trips</h1>
      {trips?.length === 0 ? (
        <p>No trips found. Create one!</p>
      ) : (
        <ul className="space-y-4">
          {trips?.map((trip) => (
            <li key={trip.id} className="border p-4 rounded shadow-sm">
              {/* Assuming you have a 'name' or 'title' column */}
              <h2 className="text-xl font-semibold">
                {trip.name || "Unnamed Trip"}
              </h2>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
