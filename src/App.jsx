import { useEffect, useState } from 'react'

import "./App.css";
import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import SearchBar from "./components/SearchBar";
import JobForm from "./components/JobForm";
import JobList from "./components/JobList";

function App() {
  // Starter jobs used when there is nothing saved in localStorage yet.
  const starterJobs = [{
    id: 1,
    role: 'Junior Software Engineer',
    company: 'William Reed',
    location: 'London(hybrid)',
    status: 'Applied',
    dateApplied: '17/4/2026',
  },
  {
    id: 2,
    role: 'Graduate Software Engineer',
    company: 'Motorrola',
    location: 'London(hybrid)',
    status: 'Offer',
    dateApplied: '10/4/2026',
  },
  {
    id: 3,
    role: 'Junior Software Developer',
    company: 'F1',
    location: 'London(on site)',
    status: 'Interviewing',
    dateApplied: '1/4/2026',
  }]

  // Main jobs state. It loads saved jobs first, then falls back to starter data.
  const [jobs, setJobs] = useState(() => {
    const savedJobs = localStorage.getItem("jobs");

    if (!savedJobs) {
      return starterJobs;
    }

    try {
      return JSON.parse(savedJobs);
    } catch (error) {
      console.error("Failed to parse saved jobs:", error);
      return starterJobs;
    }
  });

  // Persist jobs to localStorage whenever the jobs array changes.
  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs))
  }, [jobs]);

  // Search and filter state used to narrow the visible job list.
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");

  // Adds a new job to state and assigns it a unique id.
  const addJob = (newJob) => {
    const jobWithId = {
      ...newJob,
      id: Date.now(),
    };
    setJobs((currentJobs) => [...currentJobs, jobWithId]);
  }

  // Removes a job from state by id.
  const deleteJob = (id) => {
    setJobs((currentJobs) => currentJobs.filter((job) => job.id !== id));
  };

  // Derived jobs list based on the current search text and status filter.
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = job.role.toLowerCase().includes(searchTerm.toLowerCase()) || job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All statuses" ? true : job.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <>
      {/* Top-level app sections */}
      <Header />
      <StatsCards jobs={jobs} />
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
      />

      <div className="bottom-section">
        {/* Lower app layout: input form on the left, job list on the right */}
        <JobForm addJob={addJob} />
        <JobList jobs={filteredJobs} deleteJob={deleteJob} />
      </div>
    </>
  );
}

export default App;
