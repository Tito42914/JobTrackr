function StatsCards({ jobs }) {
  // Derived counts based on the current jobs array.
  const totalJobs = jobs.length;
  const interviewingJobs = jobs.filter((job) => job.status === "Interviewing").length;
  const offeredJobs = jobs.filter((job) => job.status === "Offer").length;
  const rejectedJobs = jobs.filter((job) => job.status === "Rejected").length;

  return (
    <section className="stats-section">
      {/* Summary stats row */}
      <div className="stats-grid">
        <div className="stat-card">
          <p>Total Jobs</p>
          <p>{totalJobs}</p>
        </div>
        <div className="stat-card">
          <p>Interviewing</p>
          <p>{interviewingJobs}</p>
        </div>
        <div className="stat-card">
          <p>Offers</p>
          <p>{offeredJobs}</p>
        </div>
        <div className="stat-card">
          <p>Rejected</p>
          <p>{rejectedJobs}</p>
        </div>
      </div>      
    </section>
  );
}

export default StatsCards;
