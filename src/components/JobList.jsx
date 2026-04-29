import JobCard from "./JobCard";

function JobList({ jobs, deleteJob }) {
  return (
    <section className="job-list-section">
      {/* Job list wrapper and empty-state fallback */}
      <div className="job-list">
        <h2>Job List</h2>
        {jobs.length === 0 ? (
          <p className="empty-state">No jobs match your current search or filter.</p>
        ) : (
          jobs.map((job) => <JobCard key={job.id} job={job} deleteJob={deleteJob} />)
        )} 

      </div>
    </section>
  );

}

export default JobList;
