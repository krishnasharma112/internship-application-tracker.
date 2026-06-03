const cardsContainer = document.getElementById("cardsContainer");
const searchInput = document.getElementById("searchInput");
const clearBtn = document.getElementById("clearBtn");
const serviceModal = document.getElementById("serviceModal");
const closeModal = document.getElementById("closeModal");
const modalBody = document.getElementById("modalBody");
const totalCount = document.getElementById("totalCount");

totalCount.textContent = services.length;

function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word[0])
    .join("")
    .toUpperCase();
}

function renderCards(list) {
  cardsContainer.innerHTML = "";

  if (!list.length) {
    cardsContainer.innerHTML = `<div class="empty">No organization found. Try another organization or service name.</div>`;
    return;
  }

  list.forEach(item => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-top">
        <div class="logo-badge">${initials(item.company)}</div>
        <h3>${item.company}</h3>
        <div class="service-name">${item.service}</div>
      </div>
      <div class="card-actions">
        <button class="card-btn" onclick="openService(${item.id})">Services</button>
        <a class="website-btn" href="${item.website}" target="_blank" rel="noopener">Official Website ↗</a>
      </div>
    `;
    cardsContainer.appendChild(card);
  });
}

function openService(id) {
  const item = services.find(service => service.id === id);
  if (!item) return;

  modalBody.innerHTML = `
    <h2 class="modal-title">${item.company}</h2>
    <p class="modal-subtitle">${item.service}</p>
    <div class="detail-grid">
      <div class="detail-item"><strong>What they provide</strong><span>${item.description}</span></div>
      <div class="detail-item"><strong>Target Users</strong><span>${item.targetUsers}</span></div>
      <div class="detail-item"><strong>How users can search</strong><span>${item.usage}</span></div>
      <div class="detail-item"><strong>Revenue / Business Model</strong><span>${item.businessModel}</span></div>
      <div class="detail-item"><strong>Competitors</strong><span>${item.competitors}</span></div>
    </div>
    <a class="modal-link" href="${item.website}" target="_blank" rel="noopener">Visit Official Website ↗</a>
  `;
  serviceModal.classList.add("show");
}

function filterServices() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = services.filter(item => {
    return `${item.company} ${item.service} ${item.description} ${item.targetUsers} ${item.usage} ${item.businessModel} ${item.competitors}`
      .toLowerCase()
      .includes(query);
  });
  renderCards(filtered);
}

searchInput.addEventListener("input", filterServices);
clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  renderCards(services);
});

closeModal.addEventListener("click", () => serviceModal.classList.remove("show"));
serviceModal.addEventListener("click", event => {
  if (event.target === serviceModal) serviceModal.classList.remove("show");
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") serviceModal.classList.remove("show");
});

renderCards(services);
