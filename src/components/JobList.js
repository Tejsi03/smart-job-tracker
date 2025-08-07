import React from "react";

const JobList = ({ jobs, onDelete }) => {
  return (
    <div className="job-table">
      <div className="job-header">
        <div>Title</div>
        <div>Company</div>
        <div>Status</div>
        <div>Action</div>
      </div>
      {jobs.map((job) => (
        <div key={job._id} className="job-row">
          <div>{job.title}</div>
          <div>{job.company}</div>
          <div className={`status ${job.status.toLowerCase()}`}>{job.status}</div>
          <button onClick={() => onDelete(job._id)}>🗑 Delete</button>
        </div>
      ))}
    </div>
  );
};

export default JobList;
