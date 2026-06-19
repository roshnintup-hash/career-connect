
import {useState} from "react";
import "./App.css";
import axios from "axios";

const fetchJobs = async (query, location) => {
  const options = {
    method: "GET",
    url: "https://jsearch.p.rapidapi.com/search",
    params: {
      query: '${query} in ${location}',
      page: "1",
      num_pages: "1",
      country: "in",
      location: location,
    },
    headers: {
      "X-RapidAPI-Key": "f142f5fb9cmsh8eac37f58da50c3p14db74jsn144339ac3bd5",
      "X-RapidAPI-Host": "jsearch.p.rapidapi.com",
    },
  };

  const response = await axios.request(options);
  return response.data.data;
};

const jobsData = [
  {
    id: 1,
    role: "Frontend Developer",
    company: "TechNova",
    location: "Chennai"
  },
  {
    id: 2,
    role: "Backend Developer",
    company: "CodeCraft",
    location: "Bangalore"
  },
  {
    id: 3,
    role: "UI/UX Designer",
    company: "DesignHub",
    location: "Hyderabad"
  },
  {
  id: 4,
  role: "React Developer",
  company: "Infosys",
  location: "Chennai"
},
{
  id: 5,
  role: "Java Developer",
  company: "TCS",
  location: "Bangalore"
},
{
  id: 6,
  role: "Python Developer",
  company: "Wipro",
  location: "Hyderabad"
},
{
  id: 7,
  role: "Full Stack Developer",
  company: "Accenture",
  location: "Chennai"
},
{
  id: 8,
  role: "Data Analyst",
  company: "Cognizant",
  location: "Bangalore"
},
{
  id: 9,
  role: "AI Engineer",
  company: "Zoho",
  location: "Chennai"
},
{
  id: 10,
  role: "DevOps Engineer",
  company: "HCL",
  location: "Hyderabad"
},
{
  id: 11,
  role: "Software Engineer",
  company: "IBM",
  location: "Chennai"
},
{
  id: 12,
  role: "Cloud Engineer",
  company: "Capgemini",
  location: "Bangalore"
},
{
  id: 13,
  role: "QA Tester",
  company: "Mindtree",
  location: "Hyderabad"
},
{
  id: 14,
  role: "Angular Developer",
  company: "LTIMindtree",
  location: "Chennai"
},
{
  id: 15,
  role: "Node.js Developer",
  company: "Zoho",
  location: "Chennai"
},
{
  id: 16,
  role: "Mobile App Developer",
  company: "Freshworks",
  location: "Bangalore"
},
{
  id: 17,
  role: "Data Scientist",
  company: "Amazon",
  location: "Hyderabad"
},
{
  id: 18,
  role: "Business Analyst",
  company: "Deloitte",
  location: "Chennai"
},
{
  id: 19,
  role: "Product Manager",
  company: "PayPal",
  location: "Bangalore"
},
{
  id: 20,
  role: "Machine Learning Engineer",
  company: "Google",
  location: "Hyderabad"
},
{
  id: 21,
  role: "Cyber Security Analyst",
  company: "Infosys",
  location: "Chennai"
},
{
  id: 22,
  role: "System Engineer",
  company: "TCS",
  location: "Bangalore"
},
{
  id: 23,
  role: "Network Engineer",
  company: "Wipro",
  location: "Hyderabad"
},
{
  id: 24,
  role: "Database Administrator",
  company: "Oracle",
  location: "Chennai"
},
{
  id: 25,
  role: "Technical Support Engineer",
  company: "HCL",
  location: "Bangalore"
},
{
  id: 26,
  role: "Frontend Engineer",
  company: "Microsoft",
  location: "Hyderabad"
},
{
  id: 27,
  role: "Backend Engineer",
  company: "Adobe",
  location: "Chennai"
},
{
  id: 28,
  role: "AI Developer",
  company: "OpenText",
  location: "Bangalore"
},
{
  id: 29,
  role: "Big Data Engineer",
  company: "SAP",
  location: "Hyderabad"
},
{
  id: 30,
  role: "Full Stack Engineer",
  company: "Accenture",
  location: "Chennai"
}
];

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [location,setLocation] = useState("All");
  const [savedJobs,setSavedJobs] =useState([]);
  const [selectedJob,setSelectedJob] =useState(null);
  const [activePage, setActivePage] =useState("home");
  const [jobs,setJobs] =useState(jobsData);
  const handleSearch = async () => {
    try {
      const data = await 
      fetchJobs(searchTerm, location);
      console.log(data[0]);
      setJobs(
  data.map((job, index) => ({
    id: index + 1,
    role: job.job_title,
    company: job.employer_name,
    location: job.job_city || "India",
  }))
);
      setActivePage("jobs");
    } catch(error){
      console.log("API Error:",error);
    }
};
  
  const handleBookmark = (job) => {
  const alreadySaved = savedJobs.find(
    (savedJob) => savedJob.id === job.id
  );

  if (!alreadySaved) {
    setSavedJobs([...savedJobs, job]);
  }
};
const handleRemove = (id) => {
  setSavedJobs(
    savedJobs.filter((job) => job.id !== id)
  );
};
  const filteredJobs = jobs.filter((job) => {
  const matchesSearch = job.role
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesLocation =
    location === "All" || job.location === location;

  return matchesSearch && matchesLocation;
});
  return (
    
      <div className="container">
      <nav className="navbar">
        <h1>🚀 Career Connect</h1>
        <ul>
          <li onClick={() => setActivePage("home")}>Home</li>

<li onClick={() => setActivePage("jobs")}>Jobs</li>

<li onClick={() => setActivePage("saved")}>
  Saved Jobs ({savedJobs.length})
</li>
        </ul>
      </nav>
      <img
  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
  className="hero-banner"
/>
      {activePage === "home" && (
        
      
      <section className="hero">
  <h2>Launch Your Career with Confidence</h2>

  <p>
    Discover top opportunities, explore companies, and save your
    dream jobs in one place.
  </p>
<div className="hero-controls">
  <input
  type="text"
  placeholder="Search jobs by role..."
  className="search-box"
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>
<select
  className="location-filter"
  value={location}
  onChange={(e) => setLocation(e.target.value)}
>
  <option value="All">🌍 All Locations</option>
  <option value="Chennai">Chennai</option>
  <option value="Bangalore">Bangalore</option>
  <option value="Hyderabad">Hyderabad</option>
</select>
<button
    className="search-btn"
    onClick={ handleSearch}>
       Search Jobs
    
  </button>

  
  </div>
  
</section>


      )}
      {activePage === "jobs" && (
<section className="jobs-section">
  <h2>Latest Job Openings</h2>
  <p>Total Jobs: {jobs.length}</p>

  <div className="job-container">
    {filteredJobs.map((job) => (
      <div className="job-card" key={job.id}>
  <h3>{job.role}</h3>
  <p>{job.company}</p>
  <p>{job.location}</p>

  <button
    className="remove-btn"
    onClick={() => handleRemove(job.id)}
  >
    Remove
  </button>


        <button className="apply-btn"
        onClick={() =>setSelectedJob(job)}>
          View Details
        </button>
        <button
  className="bookmark-btn"
  onClick={() => handleBookmark(job)}
>
  ⭐ Bookmark
</button>
      </div>
    ))}
  </div>
</section>
      )}
      {activePage === "saved" && (
<section className="saved-section">
  <h2>Saved Jobs</h2>

  <div className="job-container">
    {savedJobs.map((job) => (
      <div className="job-card" key={job.id}>
        <h3>{job.role}</h3>
        <p>{job.company}</p>
        <p>{job.location}</p>
      </div>
    ))}
  </div>
</section>
      )}
{selectedJob && (
  <div className="modal-overlay">
    <div className="modal">

      <h2>{selectedJob.role}</h2>

      <p>
        <strong>Company:</strong> {selectedJob.company}
      </p>

      <p>
        <strong>Location:</strong> {selectedJob.location}
      </p>

      <p>
        <strong>Salary:</strong> ₹6 LPA
      </p>

      <p>
        <strong>Skills:</strong> React, JavaScript, CSS
      </p>

      <p>
        Looking for a passionate developer to join our growing team.
      </p>

      <button
        className="close-btn"
        onClick={() => setSelectedJob(null)}
      >
        Close
      </button>

    </div>
  </div>
)}
    </div>
  );
}

export default App;