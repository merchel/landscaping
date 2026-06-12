const services = [
  {
    title: "Lawn Care",
    icon: "LC",
    summary: "Healthy mowing, edging, feeding, and seasonal turf care for polished curb appeal.",
    description: "A complete care plan for lawns that need consistent attention, better color, cleaner edges, and healthier growth through the changing Washington seasons.",
    process: ["Walk the lawn and note soil, shade, drainage, and weed pressure", "Set a mowing, edging, feeding, and aeration rhythm", "Tune care based on season, weather, and turf response"],
    included: ["Professional mowing and line trimming", "Clean edging along beds and hardscape", "Seasonal fertilization guidance", "Weed pressure reduction", "Clipping cleanup and property blow-off"],
    timeline: "Weekly, biweekly, or seasonal plans",
    price: "Starting at $145 per visit",
    benefits: ["Sharper curb appeal", "Healthier turf density", "Less weekend maintenance", "Cleaner transitions around beds and paths"]
  },
  {
    title: "Landscape Design",
    icon: "LD",
    summary: "Custom planting, layout, privacy, and outdoor living plans for Northwest homes.",
    description: "A design-first service for homeowners who want a more useful, balanced, and beautiful yard without guessing which plants or materials belong together.",
    process: ["On-site consultation and measurements", "Sun, soil, drainage, and use-pattern review", "Concept plan with plant, material, and phasing recommendations"],
    included: ["Design consultation", "Plant palette", "Bed and pathway layout", "Material recommendations", "Project phasing plan"],
    timeline: "1-3 weeks for design and estimate",
    price: "Design packages from $650",
    benefits: ["Clear project direction", "Better plant performance", "Premium curb appeal", "A yard that fits daily life"]
  },
  {
    title: "Mulch Installation",
    icon: "MI",
    summary: "Fresh mulch, precise bed shaping, and soil protection with a clean finish.",
    description: "A fast, high-impact refresh that improves moisture retention, suppresses weeds, and gives garden beds the finished look of a well-maintained property.",
    process: ["Clear debris and weeds", "Define bed edges", "Install premium mulch at proper depth", "Clean hard surfaces and review finish"],
    included: ["Bed prep", "Edging touch-ups", "Mulch delivery and installation", "Plant-safe depth control", "Final cleanup"],
    timeline: "1-2 days for most homes",
    price: "Starting at $850",
    benefits: ["Instant visual upgrade", "Improved soil moisture", "Reduced weed growth", "Protected plant roots"]
  },
  {
    title: "Seasonal Cleanup",
    icon: "SC",
    summary: "Spring and fall cleanup for leaves, beds, pruning, weeds, and debris.",
    description: "A full-property reset that prepares your yard for the season ahead and restores order after heavy growth, storms, or leaf drop.",
    process: ["Assess priority zones", "Remove leaves, weeds, and debris", "Prune and shape as appropriate", "Refresh beds and haul away material"],
    included: ["Leaf removal", "Debris haul-away", "Bed cleanup", "Light pruning", "Hard surface blow-off"],
    timeline: "One day to one week depending on property size",
    price: "Starting at $475",
    benefits: ["Faster seasonal reset", "Cleaner beds and walkways", "Improved plant health", "Ready-to-enjoy outdoor spaces"]
  },
  {
    title: "Irrigation Services",
    icon: "IS",
    summary: "Efficient watering support for lawns, beds, containers, and new plantings.",
    description: "Smart watering plans and repairs that help landscapes survive dry summer stretches without wasting water or overwatering shaded areas.",
    process: ["Inspect water access and coverage", "Identify dry spots and overspray", "Repair, adjust, or plan efficient zones", "Test and teach seasonal settings"],
    included: ["System inspection", "Head adjustments", "Drip recommendations", "Controller scheduling", "Basic repair options"],
    timeline: "2-8 hours for inspection and adjustments",
    price: "Starting at $325",
    benefits: ["Reduced water waste", "Healthier plants", "Better summer performance", "Less hand watering"]
  },
  {
    title: "Garden Bed Design",
    icon: "GB",
    summary: "Layered, Northwest-friendly beds with texture, color, and year-round structure.",
    description: "Garden beds designed for visual rhythm and realistic maintenance, using plant combinations that suit the property, soil, and available sunlight.",
    process: ["Review bed shape and sightlines", "Select shrubs, perennials, grasses, and seasonal color", "Prepare soil and install with spacing for mature growth"],
    included: ["Bed layout", "Plant sourcing", "Soil amendment", "Installation", "Mulch finish"],
    timeline: "2-5 days for most residential beds",
    price: "Starting at $1,250",
    benefits: ["Year-round interest", "Better plant compatibility", "Natural texture and color", "Lower maintenance planning"]
  },
  {
    title: "Hardscape Features",
    icon: "HF",
    summary: "Paths, edging, stepping stones, gravel areas, and small outdoor features.",
    description: "Durable hardscape details that give the yard structure, improve movement, and make planted spaces feel intentional.",
    process: ["Plan traffic flow and material style", "Prepare base and drainage", "Install stones, gravel, edging, or small features", "Blend with plantings and mulch"],
    included: ["Material planning", "Base prep", "Pathway or border installation", "Gravel or stone placement", "Finish grading"],
    timeline: "2-7 days depending on scope",
    price: "Starting at $1,900",
    benefits: ["Better yard access", "More defined design", "Durable outdoor structure", "Cleaner transitions"]
  }
];

const projects = [
  {
    title: "Front Yard Refresh",
    before: "https://images.unsplash.com/photo-1599685315640-5bf4f2bb9fa2?auto=format&fit=crop&w=900&q=78",
    after: "https://images.unsplash.com/photo-1626837651337-5e3f23c27358?auto=format&fit=crop&w=900&q=82",
    description: "A tired front yard was reshaped with new bed lines, low-maintenance shrubs, fresh bark, and crisp lawn edging.",
    services: "Landscape Design, Mulch Installation, Lawn Care",
    timeline: "4 days",
    result: "A calmer entry experience with improved curb appeal and easier maintenance."
  },
  {
    title: "Backyard Makeover",
    before: "https://images.unsplash.com/photo-1592420114272-8e4fb10c68d2?auto=format&fit=crop&w=900&q=78",
    after: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=82",
    description: "A plain backyard became a more useful outdoor living space with garden beds, turf repair, and seating-area definition.",
    services: "Garden Bed Design, Lawn Restoration, Hardscape Features",
    timeline: "9 days",
    result: "A warm, inviting backyard with clear areas for relaxing, hosting, and play."
  },
  {
    title: "Garden Bed Installation",
    before: "https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=900&q=78",
    after: "https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=900&q=82",
    description: "Layered evergreen shrubs, grasses, perennials, and mulch added texture and four-season structure around the home.",
    services: "Garden Bed Design, Planting, Mulch Installation",
    timeline: "3 days",
    result: "A softer foundation planting with more depth, color, and natural movement."
  },
  {
    title: "Mulch & Cleanup Project",
    before: "https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&w=900&q=78",
    after: "https://images.unsplash.com/photo-1603204077779-bed963ea7d0e?auto=format&fit=crop&w=900&q=82",
    description: "Overgrown beds were weeded, edged, pruned, and finished with rich natural mulch for a clean seasonal reset.",
    services: "Seasonal Cleanup, Mulch Installation, Bed Edging",
    timeline: "2 days",
    result: "A tidy property that looked maintained, refreshed, and ready for summer growth."
  },
  {
    title: "Outdoor Pathway Design",
    before: "https://images.unsplash.com/photo-1601061903277-03963bb1a391?auto=format&fit=crop&w=900&q=78",
    after: "https://images.unsplash.com/photo-1611048268330-53de574cae3b?auto=format&fit=crop&w=900&q=82",
    description: "A muddy side-yard route was replaced with a natural stone pathway, gravel base, and soft planting edges.",
    services: "Hardscape Features, Drainage Prep, Planting",
    timeline: "5 days",
    result: "Cleaner access around the home with a path that feels natural and intentional."
  },
  {
    title: "Lawn Restoration",
    before: "https://images.unsplash.com/photo-1591825729269-caeb344f6df2?auto=format&fit=crop&w=900&q=78",
    after: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=82",
    description: "Patchy turf was aerated, amended, overseeded, and placed on a healthier care plan for stronger seasonal recovery.",
    services: "Lawn Care, Soil Amendment, Irrigation Adjustment",
    timeline: "6 weeks",
    result: "Fuller, greener turf with a clear maintenance plan for the months ahead."
  }
];

const reviews = [
  ["★★★★★", "Melissa Grant", "Backyard Makeover", "Evergreen Yard Design turned our muddy backyard into a calm space we actually use. The crew was tidy, patient, and very clear about every step.", "Auburn, WA"],
  ["★★★★★", "Daniel Cho", "Garden Bed Design", "They understood our shade issues immediately and chose plants that look natural around the house. The beds are beautiful without feeling fussy.", "Lakeland Hills, WA"],
  ["★★★★★", "Priya Raman", "Seasonal Cleanup", "Our yard had gotten away from us after winter. In one day they made it look intentional again and hauled everything away.", "Kent, WA"],
  ["★★★★★", "Gregory Mills", "Mulch Installation", "The edging and mulch work were extremely clean. It made the whole property feel upgraded for a fair, transparent price.", "Federal Way, WA"],
  ["★★★★★", "Amanda Pierce", "Lawn Care", "Reliable, professional, and detail-oriented. Our lawn finally has sharp edges and consistent color through the season.", "Covington, WA"],
  ["★★★★★", "Noah Bell", "Outdoor Pathway Design", "They solved a drainage problem and gave us a pathway that looks like it has always belonged here.", "Maple Valley, WA"],
  ["★★★★★", "Janet Ruiz", "Landscape Design", "The plan was thoughtful and realistic. They helped us phase the work so we could invest in the yard without feeling overwhelmed.", "Auburn, WA"],
  ["★★★★★", "Eric Watanabe", "Irrigation Services", "They adjusted our watering and fixed dry spots without pushing a bigger project than we needed. Very honest team.", "Bonney Lake, WA"]
];

const serviceGrid = document.querySelector("#serviceGrid");
const projectGrid = document.querySelector("#projectGrid");
const reviewTrack = document.querySelector("#reviewTrack");
const modal = document.querySelector("#contentModal");
const modalBody = document.querySelector("#modalBody");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".main-nav a");

function renderServices() {
  serviceGrid.innerHTML = services.map((service, index) => `
    <button class="service-card reveal" type="button" data-service="${index}">
      <span class="service-icon">${service.icon}</span>
      <span>
        <h3>${service.title}</h3>
        <p>${service.summary}</p>
      </span>
      <span class="card-link">View details</span>
    </button>
  `).join("");
}

function renderProjects() {
  projectGrid.innerHTML = projects.map((project, index) => `
    <article class="project-card reveal" tabindex="0" role="button" data-project="${index}" aria-label="Open ${project.title} project details">
      <div class="project-images">
        <div><img src="${project.before}" alt="${project.title} before landscaping" loading="lazy"><span>Before</span></div>
        <div><img src="${project.after}" alt="${project.title} after landscaping" loading="lazy"><span>After</span></div>
      </div>
      <div class="project-body">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
      </div>
    </article>
  `).join("");
}

function renderReviews() {
  reviewTrack.innerHTML = reviews.map(([stars, name, type, text, location]) => `
    <article class="review-card reveal">
      <div class="stars">${stars}</div>
      <h3>${name}</h3>
      <small>${type} · ${location}</small>
      <p>${text}</p>
    </article>
  `).join("");
}

function openModal(html) {
  modalBody.innerHTML = html;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function serviceTemplate(service) {
  return `
    <div class="modal-content">
      <p class="eyebrow">Service details</p>
      <h2 id="modalTitle">${service.title}</h2>
      <p class="lead">${service.description}</p>
      <div class="modal-meta">
        <p><strong>Timeline</strong>${service.timeline}</p>
        <p><strong>Starting Price</strong>${service.price}</p>
        <p><strong>Best For</strong>Residential yards in Auburn and nearby areas</p>
      </div>
      <div class="modal-grid">
        <div class="modal-box"><h3>Process</h3><ul>${service.process.map(item => `<li>${item}</li>`).join("")}</ul></div>
        <div class="modal-box"><h3>What is included</h3><ul>${service.included.map(item => `<li>${item}</li>`).join("")}</ul></div>
        <div class="modal-box"><h3>Benefits</h3><ul>${service.benefits.map(item => `<li>${item}</li>`).join("")}</ul></div>
        <div class="modal-box"><h3>Next step</h3><p>Share a few details about your property and we will recommend the right scope, schedule, and seasonal approach.</p><a class="btn btn-primary" href="#contact" data-close-modal>Request Estimate</a></div>
      </div>
    </div>
  `;
}

function projectTemplate(project) {
  return `
    <div class="modal-content">
      <div class="lightbox-images">
        <figure><img src="${project.before}" alt="${project.title} before"><figcaption>Before</figcaption></figure>
        <figure><img src="${project.after}" alt="${project.title} after"><figcaption>After</figcaption></figure>
      </div>
      <p class="eyebrow">Project gallery</p>
      <h2 id="modalTitle">${project.title}</h2>
      <p class="lead">${project.description}</p>
      <div class="modal-meta">
        <p><strong>Services Completed</strong>${project.services}</p>
        <p><strong>Timeline</strong>${project.timeline}</p>
        <p><strong>Result</strong>${project.result}</p>
      </div>
      <a class="btn btn-primary" href="#contact" data-close-modal>Plan A Similar Project</a>
    </div>
  `;
}

function attachCardEvents() {
  document.querySelectorAll("[data-service]").forEach(card => {
    card.addEventListener("click", () => openModal(serviceTemplate(services[card.dataset.service])));
  });

  document.querySelectorAll("[data-project]").forEach(card => {
    const open = () => openModal(projectTemplate(projects[card.dataset.project]));
    card.addEventListener("click", open);
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  });
}

function setupRevealAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

function setupNavigation() {
  menuToggle.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("nav-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      document.body.classList.remove("nav-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  const sections = [...navLinks].map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: "-42% 0px -50% 0px" });

  sections.forEach(section => navObserver.observe(section));
}

function setupForm() {
  const form = document.querySelector("#estimateForm");
  const note = document.querySelector("#formNote");

  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get("name").trim().split(" ")[0];
    note.textContent = `Thanks, ${name || "there"}. Your estimate request is ready for this static demo.`;
    form.reset();
  });
}

renderServices();
renderProjects();
renderReviews();
attachCardEvents();
setupRevealAnimations();
setupNavigation();
setupForm();

document.querySelector("#year").textContent = new Date().getFullYear();

document.addEventListener("click", event => {
  if (event.target.matches("[data-close-modal]")) {
    closeModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeModal();
  }
});
