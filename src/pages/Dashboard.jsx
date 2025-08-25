import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import LogoutButton from "../components/LogoutButton";
import ReportTable from "../components/ReportTable";
import ReportChart from "../components/ReportChart";

const Dashboard = ({ user }) => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchReports = async () => {
      const { data, error } = await supabase
        .from("reports")
        .select("*")
        .order("created_at", { ascending: false }); // change to correct column
      if (error) {
        console.error("Error fetching reports:", error.message);
      } else {
        setReports(data);
      }
      setLoading(false);
    };

    fetchReports();

    // Realtime subscription (v2)
    const subscription = supabase
      .channel("public:reports")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "reports" },
        (payload) => {
          console.log("Realtime change:", payload);
          fetchReports(); // reload on any change
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, [user]);

  if (loading) return <h2 className="text-center mt-20 text-xl">Loading reports...</h2>;

  return (
    <div className="container mx-auto p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <LogoutButton />
      </header>

      <section className="mb-6">
        <ReportChart reports={reports} />
      </section>

      <section>
        <ReportTable reports={reports} />
      </section>
    </div>
  );
};

export default Dashboard;
