function JobForm() {
  return (
    <section>
      <form>
        <div>
          <h2>Job Form</h2>
          <label htmlFor="company">Company:
            <input
              type="text"
              id="company"
              name="company"
              placeholder=""
            />
          </label>
          <label htmlFor="role">Role:
            <input
              type="text"
              id="role"
              name="role"
              placeholder=""            
            />
          </label>
          <label htmlFor="location">Location:
            <input
              type="text"
              id="location"
              name="location"
              placeholder=""            
            />
          </label>
          <label htmlFor="date-applied">Date applied:
            <input
              type="date"
              id="date-applied"
              name="date-applied"         
            />
          </label>
          <label htmlFor="status">Status:
            <select id="status" name="status">
              <option></option>
              <option></option>
              <option></option>
            </select>
          </label>
          <label htmlFor="link">Link:
            <input
              type="url"
              id="link"
              name="link"
              placeholder=""            
            />
          </label>
          <label htmlFor="notes">Notes:
            <textarea></textarea>            
          </label>
          <button type="submit">Add job</button>   
        </div>               
      </form>     
    </section>
  );
}

export default JobForm;