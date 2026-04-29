import { useState } from "react";

function JobForm({ addJob }) {
  // Local form state used to build a new job before sending it up to App.
  const [formData, setFormData] = useState({
    company: "",
    role: "",
    location: "",
    dateApplied: "",
    status: "Applied",
    link: "",
    notes: "",
  });

  // Updates the matching form field whenever the user types or selects a value.
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  // Prevents page refresh, adds the job, then resets the form.
  const handleSubmit = (event) => {
    event.preventDefault();
    addJob(formData);
    setFormData({
    company: "",
    role: "",
    location: "",
    dateApplied: "",
    status: "Applied",
    link: "",
    notes: "",
    });
  };

  return (
    <section className="job-form-section">
      <form className="job-form" onSubmit={handleSubmit}>
        {/* Form fields for creating a new job entry */}
        <div className="job-form-fields">
          <h2>Job Form</h2>
          <div className="form-field">
            <label htmlFor="company">Company:
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
              />
            </label>
          </div>
          <div className="form-field">
            <label htmlFor="role">Role:
              <input
                type="text"
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}            
              />
            </label>
          </div>
          <div className="form-field">
            <label htmlFor="location">Location:
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}            
              />
            </label>
          </div>
          <div className="form-field">
            <label htmlFor="date-applied">Date applied:
              <input
                type="date"
                id="date-applied"
                name="dateApplied"  
                value={formData.dateApplied}
                onChange={handleChange}       
              />
            </label>
          </div>
          <div className="form-field">
            <label htmlFor="status">Status:
              <select 
              id="status" 
              name="status"
              value={formData.status}
              onChange={handleChange}
              >
                <option>Applied</option>
                <option>Interviewing</option>
                <option>Offer</option>
                <option>Rejected</option>
              </select>
            </label>
          </div>
          <div className="form-field">
            <label htmlFor="link">Link:
              <input
                type="url"
                id="link"
                name="link"
                value={formData.link}
                onChange={handleChange}          
              />
            </label>
          </div>
          <div className="form-field">
            <label htmlFor="notes">Notes:
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange} 
              ></textarea>            
            </label>
          </div>
          <button type="submit">Add job</button>   
        </div>               
      </form>     
    </section>
  );
}

export default JobForm;
