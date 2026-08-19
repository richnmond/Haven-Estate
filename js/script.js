const properties = [
  {
    id: 1,
    title: "The Oak Residence",
    type: "Detached Duplex",
    location: "Lekki Phase 1, Lagos",
    price: 185000000,
    beds: 5,
    baths: 5,
    area: "620 sqm",
    status: "Available",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    description: "A beautifully designed detached duplex with generous living spaces, private parking, modern finishes and a peaceful outdoor area. Ideal for a family looking for comfort and privacy in a prime Lagos location."
  },
  {
    id: 2,
    title: "Azure Heights Apartment",
    type: "Luxury Apartment",
    location: "Ikoyi, Lagos",
    price: 125000000,
    beds: 3,
    baths: 3,
    area: "210 sqm",
    status: "Available",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    description: "A refined three-bedroom apartment offering contemporary interiors, excellent natural light and access to premium residential amenities in the heart of Ikoyi."
  },
  {
    id: 3,
    title: "Palm Court Villa",
    type: "Luxury Villa",
    location: "Banana Island, Lagos",
    price: 320000000,
    beds: 6,
    baths: 6,
    area: "900 sqm",
    status: "Available",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
    description: "A statement family villa with elegant architecture, spacious bedrooms, multiple living areas and premium finishes. Designed for luxury living and entertaining."
  },
  {
    id: 4,
    title: "Cedar Garden Home",
    type: "Terrace Duplex",
    location: "Ajah, Lagos",
    price: 78000000,
    beds: 4,
    baths: 4,
    area: "350 sqm",
    status: "Available",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85",
    description: "A modern terrace duplex with functional spaces, stylish finishes and a private garden. A practical choice for families seeking a contemporary home."
  },
  {
    id: 5,
    title: "Greenview Residence",
    type: "Detached Duplex",
    location: "Gwarinpa, Abuja",
    price: 95000000,
    beds: 4,
    baths: 4,
    area: "540 sqm",
    status: "Available",
    image: "https://images.unsplash.com/photo-1600566753051-2c7e0c5c5e1c?auto=format&fit=crop&w=1200&q=85",
    description: "A spacious detached residence in a serene neighbourhood, offering comfortable family living, ample parking and a well-planned outdoor space."
  },
  {
    id: 6,
    title: "The Meridian",
    type: "Serviced Apartment",
    location: "Wuse 2, Abuja",
    price: 55000000,
    beds: 2,
    baths: 2,
    area: "145 sqm",
    status: "Available",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    description: "A stylish serviced apartment designed for modern city living, with a bright open-plan interior and easy access to business, dining and entertainment."
  }
];

const propertyGrid = document.getElementById("propertyGrid");
const emptyState = document.getElementById("emptyState");
const locationFilter = document.getElementById("locationFilter");
const typeFilter = document.getElementById("typeFilter");
const priceFilter = document.getElementById("priceFilter");
const searchForm = document.getElementById("searchForm");

const modal = document.getElementById("propertyModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalType = document.getElementById("modalType");
const modalLocation = document.getElementById("modalLocation");
const modalPrice = document.getElementById("modalPrice");
const modalSpecs = document.getElementById("modalSpecs");
const modalDescription = document.getElementById("modalDescription");
const modalWhatsApp = document.getElementById("modalWhatsApp");

function formatPrice(price) {  
  return `₦${new Intl.NumberFormat("en-NG").format(price)}`;
}

function populateFilters() {
  const locations = [...new Set(properties.map(property => property.location))];
  const types = [...new Set(properties.map(property => property.type))];

  locations.forEach(location => {
    const option = document.createElement("option");
    option.value = location;
    option.textContent = location;
    locationFilter.appendChild(option);
  });

  types.forEach(type => {
    const option = document.createElement("option");
    option.value = type;
    option.textContent = type;
    typeFilter.appendChild(option);
  });
}

function propertyCard(property) {
  return `
    <article class="property-card">
      <div class="property-image">
        <img src="${property.image}" alt="${property.title}" loading="lazy">
        <span class="property-tag">${property.type}</span>
        <span class="property-status">${property.status}</span>
      </div>
      <div class="property-body">
        <h3>${property.title}</h3>
        <p class="property-location">⌖ ${property.location}</p>
        <div class="property-price">${formatPrice(property.price)}</div>
        <div class="property-meta">
          <span><strong>${property.beds}</strong> Beds</span>
          <span><strong>${property.baths}</strong> Baths</span>
          <span><strong>${property.area}</strong></span>
        </div>
        <div class="property-footer">
          <span class="text-link">Available now</span>
          <button class="text-link view-property" data-id="${property.id}" type="button">View details →</button>
        </div>
      </div>
    </article>
  `;
}

function renderProperties(list = properties) {
  propertyGrid.innerHTML = list.map(propertyCard).join("");
  emptyState.classList.toggle("hidden", list.length !== 0);

  document.querySelectorAll(".view-property").forEach(button => {
    button.addEventListener("click", () => openModal(Number(button.dataset.id)));
  });
}

function filterProperties() {
  const location = locationFilter.value;
  const type = typeFilter.value;
  const priceRange = priceFilter.value;

  let filtered = properties.filter(property => {
    const locationMatch = location === "all" || property.location === location;
    const typeMatch = type === "all" || property.type === type;

    let priceMatch = true;
    if (priceRange !== "all") {
      const [min, max] = priceRange.split("-").map(Number);
      priceMatch = property.price >= min && property.price <= max;
    }

    return locationMatch && typeMatch && priceMatch;
  });

  renderProperties(filtered);

  if (document.getElementById("properties").getBoundingClientRect().top > window.innerHeight) {
    document.getElementById("properties").scrollIntoView({ behavior: "smooth" });
  }
}

function openModal(id) {
  const property = properties.find(item => item.id === id);
  if (!property) return;

  modalImage.src = property.image;
  modalImage.alt = property.title;
  modalType.textContent = property.type;
  modalTitle.textContent = property.title;
  modalLocation.textContent = `⌖ ${property.location}`;
  modalPrice.textContent = formatPrice(property.price);
  modalSpecs.innerHTML = `
    <span>${property.beds} Bedrooms</span>
    <span>${property.baths} Bathrooms</span>
    <span>${property.area}</span>
  `;
  modalDescription.textContent = property.description;
  modalWhatsApp.href = `https://wa.me/2348012345678?text=${encodeURIComponent(
    `Hello Haven Estate, I'm interested in ${property.title} in ${property.location}, listed at ${formatPrice(property.price)}.`
  )}`;

  modal.classList.remove("hidden");
  document.body.classList.add("modal-open");
}

function closeModal() {
  modal.classList.add("hidden");
  document.body.classList.remove("modal-open");
}

searchForm.addEventListener("submit", event => {
  event.preventDefault();
  filterProperties();
});

document.getElementById("clearFilters").addEventListener("click", () => {
  locationFilter.value = "all";
  typeFilter.value = "all";
  priceFilter.value = "all";
  renderProperties();
});

document.getElementById("modalClose").addEventListener("click", closeModal);
document.querySelector("[data-close-modal]").addEventListener("click", closeModal);

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
  }
});

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const message = document.getElementById("formMessage");
  message.textContent = "Thanks! Your enquiry has been prepared. Connect this form to a backend or email service when you're ready for production.";
  event.target.reset();
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

populateFilters();
renderProperties();
