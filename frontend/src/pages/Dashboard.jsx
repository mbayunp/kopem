// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Card from "../components/Card";
import api from "../api/axios";

export default function Dashboard() {
  const [stats, setStats] = useState({ users: 0, programs: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const usersRes = await api.get("/users/count");
        const programsRes = await api.get("/programs/count");
        setStats({ users: usersRes.data.count, programs: programsRes.data.count });
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <Navbar />
      <div className="p-6 flex gap-4">
        <Card title="Users" value={stats.users} />
        <Card title="Programs" value={stats.programs} />
      </div>
    </div>
  );
}
