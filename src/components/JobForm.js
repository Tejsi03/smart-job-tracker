import React, { useState } from "react";
import axios from "axios";

const JobForm = ({ onJobAdded }) => {
  const [form, setForm] = useState({
    title: "",
    company: "",
    status: "Applied",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/jobs", form);
    setForm({ title: "", company: "", status: "Applied" });
    onJobAdded();
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input name="title" value={form.title} onChange={handleChange} placeholder="Job Title" />
      <input name="company" value={form.company} onChange={handleChange} placeholder="Company Name" />
      <select name="status" value={form.status} onChange={handleChange}>
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Rejected">Rejected</option>
        <option value="Offer">Offer</option>
      </select>
      <button type="submit">✨ Add Job ✨</button>
    </form>
  );
};

export default JobForm;
