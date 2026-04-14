import { useState } from 'react'

import "./App.css";
import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import SearchBar from "./components/SearchBar";
import JobForm from "./components/JobForm";
import JobList from "./components/JobList";

function App() {
  return (
    <>
      <Header />
      <StatsCards />
      <SearchBar />

      <div className="bottom-section">
        <JobForm />
        <JobList />
      </div>
    </>
  );
}

export default App;