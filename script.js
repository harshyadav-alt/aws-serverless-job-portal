const API_BASE_URL = "https://ox8hhe2bci.execute-api.ap-south-1.amazonaws.com";

const jobsList = document.getElementById("jobsList");
const postJobForm = document.getElementById("postJobForm");
const postStatus = document.getElementById("postStatus");
const refreshBtn = document.getElementById("refreshBtn");

const applyModal = document.getElementById("applyModal");
const closeModal = document.getElementById("closeModal");
const applyForm = document.getElementById("applyForm");
const applyStatus = document.getElementById("applyStatus");

// 1. Fetch and display all jobs
async function fetchJobs() {
  jobsList.innerHTML = `<p class="muted">Loading jobs...</p>`;
  try {
    const res = await fetch(`${API_BASE_URL}/jobs`);
    const data = await res.json();
    const jobs = data.jobs || [];

    if (jobs.length === 0) {
      jobsList.innerHTML = `<p class="muted">No jobs posted yet. Be the first to post a job!</p>`;
      return;
    }

    jobsList.innerHTML = jobs
      .map(
        (job) => `
      <div class="job-item">
        <h3>${escapeHtml(job.title)}</h3>
        <div class="job-meta">
          🏢 <strong>${escapeHtml(job.company)}</strong> &nbsp;|&nbsp;
          📍 ${escapeHtml(job.location)} &nbsp;|&nbsp;
          💰 ${escapeHtml(job.salary)}
        </div>
        <p class="job-desc">${escapeHtml(job.description)}</p>
        <button class="btn-apply" onclick="openApplyModal('${job.jobId}', '${escapeJs(job.title)}')">
          Apply Now
        </button>
      </div>
    `
      )
      .join("");
  } catch (err) {
    console.error(err);
    jobsList.innerHTML = `<p class="status-msg" style="color:red;">Failed to load jobs. Check API Gateway CORS & URL.</p>`;
  }
}

// 2. Post a new job
postJobForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  postStatus.style.color = "#2563eb";
  postStatus.textContent = "Posting job...";

  const payload = {
    title: document.getElementById("title").value,
    company: document.getElementById("company").value,
    location: document.getElementById("location").value,
    salary: document.getElementById("salary").value,
    description: document.getElementById("description").value,
  };

  try {
    const res = await fetch(`${API_BASE_URL}/jobs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();

    if (res.ok) {
      postStatus.style.color = "green";
      postStatus.textContent = "✅ " + (data.message || "Job posted!");
      postJobForm.reset();
      fetchJobs();
    } else {
      throw new Error(data.message || "Error posting job");
    }
  } catch (err) {
    postStatus.style.color = "red";
    postStatus.textContent = "❌ " + err.message;
  }
});

// 3. Apply Modal logic
window.openApplyModal = function (jobId, jobTitle) {
  document.getElementById("applyJobId").value = jobId;
  document.getElementById("applyJobTitle").value = jobTitle;
  document.getElementById("modalJobTitle").textContent = jobTitle;
  applyStatus.textContent = "";
  applyForm.reset();
  applyModal.classList.remove("hidden");
};

closeModal.addEventListener("click", () => {
  applyModal.classList.add("hidden");
});

applyForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  applyStatus.style.color = "#2563eb";
  applyStatus.textContent = "Submitting application...";

  const payload = {
    jobId: document.getElementById("applyJobId").value,
    jobTitle: document.getElementById("applyJobTitle").value,
    name: document.getElementById("applicantName").value,
    email: document.getElementById("applicantEmail").value,
    resumeLink: document.getElementById("resumeLink").value,
  };

  try {
    const res = await fetch(`${API_BASE_URL}/apply`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();

    if (res.ok) {
      applyStatus.style.color = "green";
      applyStatus.textContent = "✅ " + (data.message || "Application submitted!");
      setTimeout(() => applyModal.classList.add("hidden"), 1500);
    } else {
      throw new Error(data.message || "Error submitting application");
    }
  } catch (err) {
    applyStatus.style.color = "red";
    applyStatus.textContent = "❌ " + err.message;
  }
});

// Helpers
function escapeHtml(str = "") {
  return str.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

function escapeJs(str = "") {
  return str.replace(/'/g, "\\'");
}

refreshBtn.addEventListener("click", fetchJobs);
fetchJobs();
