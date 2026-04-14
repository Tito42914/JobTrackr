import JobCard from "./JobCard";

function JobList() {
  return (
    <section>
      {/* Job list area.
          Matches the right/lower section in Figma.
          This will later display multiple saved job cards. */}
      <h2>Job List</h2>
      <JobCard />
      <JobCard />
    </section>
  );
}

export default JobList;