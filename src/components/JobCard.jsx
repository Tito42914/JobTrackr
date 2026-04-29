function JobCard({ job, deleteJob }) {
  return (
    <article className="job-card">
      {/* Single job entry with a delete action */}
      <h3>{job.role}</h3>
      <p>{job.company}</p>
      <p>{job.location}</p>
      <p>{job.status}</p>
      <p>{job.dateApplied}</p>
      <button className="delete-button" onClick={() => deleteJob(job.id)}>Delete</button>
    </article>  
  );
}

export default JobCard;
