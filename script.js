const photographs = [
  {
    title: "Where the mountains meet",
    category: "Nature",
    location: "Dolomites, Italy",
    image: "photo-1470770841072-f978cf4d019e",
    alt: "A mountain reflected in a still alpine lake at sunset",
    shape: "portrait"
  },
  {
    title: "A quiet kind of green",
    category: "Nature",
    location: "Olympic National Park, USA",
    image: "photo-1441974231531-c6227db76b6e",
    alt: "Sunlight filtering through a dense green forest"
  },
  {
    title: "Lines in the sky",
    category: "Architecture",
    location: "Copenhagen, Denmark",
    image: "photo-1487958449943-2429e8be8625",
    alt: "Minimal white modern architecture against a pale sky"
  },
  {
    title: "A softer wilderness",
    category: "Animals",
    location: "The countryside",
    image: "photo-1474511320723-9a56873867b5",
    alt: "A fox looking toward the camera in its natural habitat",
    shape: "portrait"
  },
  {
    title: "The long way around",
    category: "Travel",
    location: "The Dolomites, Italy",
    image: "photo-1464822759023-fed622ff2c3b",
    alt: "Dramatic snow-capped mountain peaks beneath a blue sky"
  },
  {
    title: "A study in detail",
    category: "Technology",
    location: "Objects & ideas",
    image: "photo-1518770660439-4636190af475",
    alt: "Close-up of intricate electronic circuit board components",
    shape: "portrait"
  },
  {
    title: "Room to breathe",
    category: "Nature",
    location: "Lago di Braies, Italy",
    image: "photo-1501785888041-af3ef285b470",
    alt: "A calm mountain lake surrounded by green alpine slopes"
  },
  {
    title: "The shape of a city",
    category: "Architecture",
    location: "City studies",
    image: "photo-1511818966892-d7d671e672a2",
    alt: "A striking geometric building facade viewed from below"
  },
  {
    title: "Eyes in the wild",
    category: "Animals",
    location: "Wildlife study",
    image: "photo-1543466835-00a7907e9de1",
    alt: "A curious dog looking directly at the camera"
  },
  {
    title: "Somewhere, slowly",
    category: "Travel",
    location: "A mountain pass",
    image: "photo-1500530855697-b586d89ba3ee",
    alt: "A scenic landscape stretching toward distant mountains",
    shape: "portrait"
  },
  {
    title: "Work in progress",
    category: "Technology",
    location: "Creative studio",
    image: "photo-1519389950473-47ba0277781c",
    alt: "A team collaborating around a computer in a bright studio"
  },
  {
    title: "Old soul, new light",
    category: "Architecture",
    location: "European streets",
    image: "photo-1518005020951-eccb494ad742",
    alt: "A contemporary architectural facade with repeating curves",
    shape: "portrait"
  },
  {
    title: "A little bit of wild",
    category: "Animals",
    location: "A quiet afternoon",
    image: "photo-1425082661705-1834bfd09dca",
    alt: "A small animal nestled among leaves and natural textures"
  },
  {
    title: "Chasing the last light",
    category: "Travel",
    location: "Somewhere on the coast",
    image: "photo-1473116763249-2faaef81ccda",
    alt: "Golden evening light falling across a dramatic landscape",
    shape: "portrait"
  },
  {
    title: "Future, in focus",
    category: "Technology",
    location: "The everyday",
    image: "photo-1516321318423-f06f85e504b3",
    alt: "A laptop and digital tools on a clean modern desk"
  }
];

const imageUrl = (image, width = 900) =>
  `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=85`;

const grid = document.querySelector("#gallery-grid");
const searchInput = document.querySelector("#gallery-search");
const clearSearchButton = document.querySelector(".clear-search");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const resetGalleryButton = document.querySelector("#reset-gallery");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxCategory = document.querySelector(".lightbox-category");
const lightboxTitle = document.querySelector(".lightbox-title");
const lightboxLocation = document.querySelector(".lightbox-location");
const lightboxCounter = document.querySelector(".lightbox-counter");
const closeLightboxButton = document.querySelector(".lightbox-close");
const previousButton = document.querySelector(".lightbox-prev");
const nextButton = document.querySelector(".lightbox-next");
const backToTopButton = document.querySelector("#back-to-top");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

let activeCategory = "All";
let visiblePhotographs = [];
let currentLightboxIndex = 0;
let returnFocusElement = null;

function getVisiblePhotographs() {
  const searchTerm = searchInput.value.trim().toLocaleLowerCase();

  return photographs.filter((photograph) => {
    const matchesCategory =
      activeCategory === "All" || photograph.category === activeCategory;
    const searchableText = [
      photograph.title,
      photograph.category,
      photograph.location
    ]
      .join(" ")
      .toLocaleLowerCase();

    return matchesCategory && searchableText.includes(searchTerm);
  });
}

function updateCategoryCounts() {
  const counts = photographs.reduce(
    (result, photograph) => {
      result.All += 1;
      result[photograph.category] += 1;
      return result;
    },
    {
      All: 0,
      Nature: 0,
      Architecture: 0,
      Animals: 0,
      Travel: 0,
      Technology: 0
    }
  );

  document.querySelectorAll("[data-count]").forEach((count) => {
    count.textContent = counts[count.dataset.count];
  });
}

function createGalleryCard(photograph, index) {
  const card = document.createElement("button");
  card.className = "gallery-card";
  card.type = "button";
  card.setAttribute(
    "aria-label",
    `View ${photograph.title}, ${photograph.category}, ${photograph.location}`
  );
  card.style.animationDelay = `${Math.min(index * 35, 280)}ms`;

  const image = document.createElement("img");
  image.className = "is-loading";
  image.src = imageUrl(photograph.image, 850);
  image.alt = photograph.alt;
  image.loading = "lazy";
  image.decoding = "async";
  image.addEventListener("load", () => {
    image.classList.remove("is-loading");
    image.classList.add("is-loaded");
  });
  image.addEventListener("error", () => {
    image.classList.remove("is-loading");
    card.classList.add("image-failed");
  });

  const overlay = document.createElement("span");
  overlay.className = "card-overlay";
  overlay.setAttribute("aria-hidden", "true");

  const copy = document.createElement("span");
  copy.className = "card-copy";

  const category = document.createElement("span");
  category.className = "card-category";
  category.textContent = photograph.category;

  const title = document.createElement("span");
  title.className = "card-title";
  title.textContent = photograph.title;

  const location = document.createElement("span");
  location.className = "card-location";
  location.textContent = photograph.location;

  const openIcon = document.createElement("span");
  openIcon.className = "card-open";
  openIcon.textContent = "↗";

  copy.append(category, title, location);
  overlay.append(copy, openIcon);
  card.append(image, overlay);
  card.addEventListener("click", () => openLightbox(index, card));

  return card;
}

function renderGallery() {
  visiblePhotographs = getVisiblePhotographs();
  const fragment = document.createDocumentFragment();

  visiblePhotographs.forEach((photograph, index) => {
    fragment.append(createGalleryCard(photograph, index));
  });

  grid.replaceChildren(fragment);
  resultsCount.textContent = visiblePhotographs.length;
  emptyState.hidden = visiblePhotographs.length > 0;
  grid.hidden = visiblePhotographs.length === 0;
  clearSearchButton.hidden = searchInput.value.length === 0;
}

function showLightboxImage() {
  const photograph = visiblePhotographs[currentLightboxIndex];
  if (!photograph) return;

  lightboxImage.classList.remove("is-loaded");
  lightboxImage.src = imageUrl(photograph.image, 1800);
  lightboxImage.alt = photograph.alt;
  lightboxCategory.textContent = photograph.category;
  lightboxTitle.textContent = photograph.title;
  lightboxLocation.textContent = photograph.location;
  lightboxCounter.textContent = `${String(currentLightboxIndex + 1).padStart(2, "0")} / ${String(visiblePhotographs.length).padStart(2, "0")}`;
  previousButton.disabled = visiblePhotographs.length < 2;
  nextButton.disabled = visiblePhotographs.length < 2;
}

function openLightbox(index, trigger) {
  currentLightboxIndex = index;
  returnFocusElement = trigger;
  showLightboxImage();
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
  closeLightboxButton.focus();
}

function closeLightbox() {
  if (!lightbox.classList.contains("is-open")) return;

  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
  if (returnFocusElement) returnFocusElement.focus();
}

function moveLightbox(direction) {
  if (visiblePhotographs.length < 2) return;

  currentLightboxIndex =
    (currentLightboxIndex + direction + visiblePhotographs.length) %
    visiblePhotographs.length;
  showLightboxImage();
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    renderGallery();
  });
});

searchInput.addEventListener("input", renderGallery);
clearSearchButton.addEventListener("click", () => {
  searchInput.value = "";
  searchInput.focus();
  renderGallery();
});

resetGalleryButton.addEventListener("click", () => {
  activeCategory = "All";
  searchInput.value = "";
  filterButtons.forEach((button) => {
    const isActive = button.dataset.category === "All";
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  renderGallery();
});

lightboxImage.addEventListener("load", () => {
  lightboxImage.classList.add("is-loaded");
});
closeLightboxButton.addEventListener("click", closeLightbox);
previousButton.addEventListener("click", () => moveLightbox(-1));
nextButton.addEventListener("click", () => moveLightbox(1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("is-open")) return;

  if (event.key === "Escape") {
    closeLightbox();
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    moveLightbox(-1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    moveLightbox(1);
  } else if (event.key === "Tab") {
    const focusableControls = [
      closeLightboxButton,
      previousButton,
      nextButton
    ];
    const firstControl = focusableControls[0];
    const lastControl = focusableControls[focusableControls.length - 1];

    if (event.shiftKey && document.activeElement === firstControl) {
      event.preventDefault();
      lastControl.focus();
    } else if (!event.shiftKey && document.activeElement === lastControl) {
      event.preventDefault();
      firstControl.focus();
    }
  }
});

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute(
    "aria-label",
    isExpanded ? "Open navigation" : "Close navigation"
  );
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    primaryNav.classList.remove("is-open");
  });
});

backToTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener(
  "scroll",
  () => {
    backToTopButton.classList.toggle("is-visible", window.scrollY > 420);
  },
  { passive: true }
);

document.querySelector("#current-year").textContent = new Date().getFullYear();
updateCategoryCounts();
renderGallery();
