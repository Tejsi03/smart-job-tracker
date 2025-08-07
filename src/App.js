// App.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import JobForm from "./components/JobForm";
import JobList from "./components/JobList";
import "./App.css";

const App = () => {
  const [jobs, setJobs] = useState([]);
  const [filter, setFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const fetchJobs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/jobs");
      setJobs(res.data.reverse());
    } catch (error) {
      console.error("Error fetching jobs:", error);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter(
    (job) =>
      (job.title?.toLowerCase().includes(filter.toLowerCase()) ||
        job.company?.toLowerCase().includes(filter.toLowerCase())) &&
      (statusFilter ? job.status === statusFilter : true)
  );

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/jobs/${id}`);
      fetchJobs();
    } catch (error) {
      console.error("Error deleting job:", error);
    }
  };

  return (
    <div className="app" style={{ minHeight: "100vh" }}>
      <div className="header">
        <h1 style={{ width: "100%", textAlign: "center", fontSize: "2.5rem", color: "#d63384" }}>
          💼 SMART JOB TRACKER 💼
        </h1>
      </div>

      <JobForm onJobAdded={fetchJobs} />

      <div className="filters">
        <input
          type="text"
          placeholder="Search by title/company"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Rejected">Rejected</option>
          <option value="Offer">Offer</option>
        </select>
      </div>

      <JobList jobs={filteredJobs} onDelete={handleDelete} />
    </div>
  );
};

export default App;
