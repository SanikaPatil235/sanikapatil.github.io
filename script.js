// ---------- Initialization ----------
document.getElementById("year").textContent = new Date().getFullYear();
AOS.init({ duration: 1000, once: true });

// ---------- Theme Toggle ----------
const toggleBtn = document.getElementById("themeToggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  toggleBtn.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});

// ---------- Admin Lock ----------
let adminMode = false;
const adminBtn = document.getElementById("adminLockBtn");
const lockIcon = document.getElementById("lockIcon");
const addProjectBtn = document.getElementById("addProjectBtn");
const addInternBtn = document.getElementById("addInternBtn");
const addCertBtn = document.getElementById("addCertBtn");

adminBtn.addEventListener("click", () => {
  if (!adminMode) {
    const password = prompt("Enter admin password:");
    if (password === "admin123") {
      adminMode = true;
      lockIcon.classList.replace("fa-lock", "fa-unlock");
      [addProjectBtn, addInternBtn, addCertBtn].forEach(btn => btn.classList.remove("d-none"));
      alert("Admin mode enabled.");
    } else {
      alert("Incorrect password.");
    }
  } else {
    adminMode = false;
    lockIcon.classList.replace("fa-unlock", "fa-lock");
    [addProjectBtn, addInternBtn, addCertBtn].forEach(btn => btn.classList.add("d-none"));
    alert("Admin mode disabled.");
  }
});

// ---------- Data ----------
let projects = [
  {
    title: "Cohort Intelligence-Based Web Security System",
    desc: "Developed a cyber defense model using Cohort Intelligence to detect SQL injection attacks.",
    tech: "Python, SQL, Cohort Intelligence",
    github: "https://github.com/",
    demo: ""
  },
  {
    title: "EduKeyTrack",
    desc: "Ethical keylogger system for educational analytics with AES encryption and privacy control.",
    tech: "Python, SQLite, AES",
    github: "https://github.com/",
    demo: ""
  }
];

let internships = [
  {
    title: "Fundamentals of Cyber Security",
    desc: "Worked with network security, vulnerability assessment, and Linux-based threat mitigation.",
    tech: "Linux, Threat Analysis",
    date: "June 2024"
  },
  {
    title: "Web Developer Intern - Amplifier Electronics",
    desc: "Developed responsive UIs using Bootstrap and JavaScript for client projects.",
    tech: "HTML, CSS, JS, Bootstrap",
    date: "July–Aug 2022"
  }
];

let certificates = [
  { title: "AWS Academy Cloud Foundation", pdf: "./assets/AWS_Certificate.pdf" },
  { title: "Cisco: Introduction to Cyber Security", pdf: "./assets/Cisco_Cybersecurity.pdf" },
  { title: "Cloud Computing - NPTEL", pdf: "./assets/NPTEL_Cloud.pdf" }
];

// ---------- Render ----------
function renderCards(data, containerId, type) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  data.forEach((item) => {
    let html = "";
    if (type === "project") {
      html = `
        <div class="col-md-4 col-sm-6" data-aos="fade-up">
          <div class="card h-100 shadow-sm">
            <div class="card-body">
              <h5 class="fw-bold">${item.title}</h5>
              <p class="text-muted small">${item.tech}</p>
              <p>${item.desc}</p>
              <div class="d-flex gap-2 mt-2">
                ${item.github ? `<a href="${item.github}" target="_blank" class="btn btn-sm btn-outline-dark">GitHub</a>` : ""}
                ${item.demo ? `<a href="${item.demo}" target="_blank" class="btn btn-sm btn-outline-primary">Live</a>` : ""}
              </div>
            </div>
          </div>
        </div>`;
    }

    if (type === "internship") {
      html = `
        <div class="col-md-4 col-sm-6" data-aos="fade-up">
          <div class="card h-100 shadow-sm">
            <div class="card-body">
              <h5 class="fw-bold">${item.title}</h5>
              <p class="text-muted small">${item.date}</p>
              <p>${item.desc}</p>
              <span class="badge bg-primary">${item.tech}</span>
            </div>
          </div>
        </div>`;
    }

    if (type === "cert") {
      html = `
        <div class="col-md-4 col-sm-6" data-aos="fade-up">
          <a href="${item.pdf}" target="_blank" class="text-decoration-none text-dark">
            <div class="card h-100 shadow-sm text-center p-3">
              <i class="fa-solid fa-file-pdf fa-3x text-danger mb-3"></i>
              <p class="fw-semibold">${item.title}</p>
              <p class="small text-muted">View Certificate (PDF)</p>
            </div>
          </a>
        </div>`;
    }

    container.innerHTML += html;
  });
}

// ---------- Render Default ----------
renderCards(projects, "projectsRow", "project");
renderCards(internships, "internshipsRow", "internship");
renderCards(certificates, "certsRow", "cert");

// ---------- GUI Add Forms ----------
function showAddModal(type) {
  const modal = document.createElement("div");
  modal.className = "modal fade";
  modal.id = "addModal";
  modal.innerHTML = `
    <div class="modal-dialog">
      <div class="modal-content p-3">
        <h5>Add New ${type.charAt(0).toUpperCase() + type.slice(1)}</h5>
        <form id="addForm">
          <input class="form-control my-2" placeholder="Title" id="title" required>
          ${type !== "cert" ? `<textarea class="form-control my-2" placeholder="Description" id="desc" required></textarea>` : ""}
          ${type !== "cert" ? `<input class="form-control my-2" placeholder="Tech Used" id="tech" required>` : ""}
          ${type === "internship" ? `<input class="form-control my-2" placeholder="Date / Duration" id="date">` : ""}
          ${type === "project" ? `
            <input class="form-control my-2" placeholder="GitHub Link" id="github">
            <input class="form-control my-2" placeholder="Demo Link (optional)" id="demo">
          ` : ""}
          ${type === "cert" ? `<input class="form-control my-2" placeholder="PDF Link (./assets/...)" id="pdf" required>` : ""}
          <div class="text-end mt-2">
            <button type="button" class="btn btn-secondary btn-sm" data-bs-dismiss="modal">Cancel</button>
            <button type="submit" class="btn btn-primary btn-sm">Add</button>
          </div>
        </form>
      </div>
    </div>`;
  document.getElementById("addModals").innerHTML = "";
  document.getElementById("addModals").appendChild(modal);

  const bsModal = new bootstrap.Modal(modal);
  bsModal.show();

  const form = document.getElementById("addForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = form.querySelector("#title").value;
    if (type === "project") {
      projects.push({
        title,
        desc: form.querySelector("#desc").value,
        tech: form.querySelector("#tech").value,
        github: form.querySelector("#github").value,
        demo: form.querySelector("#demo").value
      });
      renderCards(projects, "projectsRow", "project");
    }
    if (type === "internship") {
      internships.push({
        title,
        desc: form.querySelector("#desc").value,
        tech: form.querySelector("#tech").value,
        date: form.querySelector("#date").value
      });
      renderCards(internships, "internshipsRow", "internship");
    }
    if (type === "cert") {
      certificates.push({
        title,
        pdf: form.querySelector("#pdf").value
      });
      renderCards(certificates, "certsRow", "cert");
    }
    bsModal.hide();
  });
}

// ---------- Event Listeners ----------
addProjectBtn.addEventListener("click", () => adminMode ? showAddModal("project") : alert("Enable Admin mode first."));
addInternBtn.addEventListener("click", () => adminMode ? showAddModal("internship") : alert("Enable Admin mode first."));
addCertBtn.addEventListener("click", () => adminMode ? showAddModal("cert") : alert("Enable Admin mode first."));
