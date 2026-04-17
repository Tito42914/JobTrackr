import JobCard from "./JobCard";

function JobList() {
  return (
    <section>
      <div>
        <h2>Job List</h2>
        <JobCard />
        <JobCard />
        <JobCard />
      </div>      
    </section>
  );
}

export default JobList;