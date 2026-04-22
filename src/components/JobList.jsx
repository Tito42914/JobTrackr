import JobCard from "./JobCard";

function JobList({ jobs }) {
  return (
    <section>
      <div>
        <h2>Job List</h2>
        {jobs.map((job) => <JobCard key={job.id} job={job} />)}

      </div>
    </section>
  );

}

export default JobList;
