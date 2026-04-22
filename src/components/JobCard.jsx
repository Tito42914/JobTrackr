function JobCard({ job }) {
  return (
    <article className="job-card">
      <h3>{job.role}</h3>
      <p>{job.company}</p>
      <p>{job.location}</p>
      <p>{job.status}</p>
      <p>{job.dateApplied}</p>
    </article>
  );
}

export default JobCard;