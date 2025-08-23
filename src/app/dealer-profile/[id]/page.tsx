"use client"

import { useEffect, useState } from "react";
import ProfileSection from "../components/ProfileSection";
import { getDealerProfile } from "@/lib/api";  // Import the API function

export default function DealerProfile() {
  const [dealerData, setDealerData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch dealer profile when the component mounts
    const fetchDealerData = async () => {
      try {
        const data = await getDealerProfile();  // Get the profile data
        setDealerData(data);
      } catch (err: any) {
        setError("Error fetching dealer data");
      } finally {
        setLoading(false);
      }
    };

    fetchDealerData();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div>
      {/* Pass the fetched dealer data as props to the ProfileSection component */}
      <ProfileSection dealer={dealerData} />
    </div>
  );
}
