import { useState } from 'react'

import "./App.css";
import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import SearchBar from "./components/SearchBar";
import JobForm from "./components/JobForm";
import JobList from "./components/JobList";

function App() {
  const [jobs, setJobs] = useState([{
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
    status: 'Assessment requested',
    dateApplied: '10/4/2026',
  },
  {
    id: 3,
    role: 'Junior Software Developer',
    company: 'F1',
    location: 'London(on site)',
    status: 'Interviewing',
    dateApplied: '1/4/2026',
  }
]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");

  return (
    <>
      <Header />
      <StatsCards jobs={jobs} />
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
      />

      <div className="bottom-section">
        <JobForm />
        <JobList jobs={jobs} />
      </div>
    </>
  );
}

export default App;
