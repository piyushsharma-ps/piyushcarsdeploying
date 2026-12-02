const CARS = [
  {
    id: "porsche-911-gt3",
    name: "Porsche 911 GT3",
    year: 2024,
    category: "Coupe",
    image: "assets/cars/porsche-911-gt3.jpg",
    rentDay: 690,
    buyPrice: 224500,
    power: "502 hp",
    zeroSixty: "3.2s",
    engine: "4.0L Flat-6",
    drive: "RWD · PDK"
  },
  {
    id: "mercedes-amg-gt",
    name: "Mercedes-AMG GT 63",
    year: 2024,
    category: "Coupe",
    image: "assets/cars/mercedes-amg-gt.jpg",
    rentDay: 580,
    buyPrice: 178900,
    power: "577 hp",
    zeroSixty: "3.1s",
    engine: "4.0L V8 Biturbo",
    drive: "4MATIC+ AWD"
  },
  {
    id: "porsche-taycan-gts",
    name: "Porsche Taycan GTS",
    year: 2023,
    category: "Electric",
    image: "assets/cars/porsche-taycan-gts.jpg",
    rentDay: 420,
    buyPrice: 141200,
    power: "590 hp",
    zeroSixty: "3.5s",
    engine: "Dual-Motor EV",
    drive: "AWD · 800V"
  },
  {
    id: "bmw-m4-competition",
    name: "BMW M4 Competition",
    year: 2024,
    category: "Coupe",
    image: "assets/cars/bmw-m4.jpg",
    rentDay: 360,
    buyPrice: 96400,
    power: "503 hp",
    zeroSixty: "3.6s",
    engine: "3.0L Twin-Turbo I6",
    drive: "M xDrive"
  },
  {
    id: "audi-rs-etron-gt",
    name: "Audi RS e-tron GT",
    year: 2023,
    category: "Electric",
    image: "assets/cars/audi-rs-etron-gt.jpg",
    rentDay: 390,
    buyPrice: 147100,
    power: "637 hp",
    zeroSixty: "3.1s",
    engine: "Dual-Motor EV",
    drive: "Quattro AWD"
  },
  {
    id: "lamborghini-huracan",
    name: "Lamborghini Huracan",
    year: 2023,
    category: "Supercar",
    image: "assets/cars/lamborghini-huracan.jpg",
    rentDay: 1150,
    buyPrice: 268000,
    power: "602 hp",
    zeroSixty: "2.9s",
    engine: "5.2L V10",
    drive: "AWD · LDF"
  }
];

const VIDEO_CLIPS = {
  tokyo: {
    src: "assets/video/tokyo-drive.webm",
    poster: "assets/cars/porsche-911-gt3.jpg"
  },
  fpv: {
    src: "assets/video/fpv-ferrari.webm",
    poster: "assets/cars/lamborghini-huracan.jpg"
  }
};

const state = {
  mode: "rent",
  filter: "all",
  activeCar: CARS[0],
  modalMode: "rent"
};

const fleetGrid = document.getElementById("fleetGrid");
const modeButtons = document.querySelectorAll(".mode-btn");
const filterButtons = document.querySelectorAll(".filter-pill");

const heroVideo = document.getElementById("heroVideo");
const showcaseVideo = document.getElementById("showcaseVideo");
const clipPills = document.querySelectorAll(".clip-pill");
const reelButtons = document.querySelectorAll(".reel-btn");
const videoToggleBtn = document.getElementById("videoToggleBtn");

const modal = document.getElementById("carModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const openQuickInquiry = document.getElementById("openQuickInquiry");
const modalTabs = document.querySelectorAll(".modal-tab");
const rentFields = document.getElementById("rentFields");
const buyFields = document.getElementById("buyFields");
const pickupDateInput = document.getElementById("pickupDate");
const returnDateInput = document.getElementById("returnDate");
const buyPlanSelect = document.getElementById("buyPlan");
const bookingForm = document.getElementById("bookingForm");
const formFeedback = document.getElementById("formFeedback");

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(amount);
}

function estimateMonthlyFinance(price) {
  const principal = price * 0.8;
  const monthlyRate = 0.059 / 12;
  const months = 60;
  return (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
}

function renderFleet() {
  const filtered = state.filter === "all"
    ? CARS
    : CARS.filter((car) => car.category === state.filter);

  fleetGrid.innerHTML = filtered
    .map((car) => {
      const primaryPrice = state.mode === "rent"
        ? `${formatCurrency(car.rentDay)} / day`
        : formatCurrency(car.buyPrice);

      const subPrice = state.mode === "rent"
        ? `${formatCurrency(car.rentDay * 6)} weekly rate`
        : `Est. ${formatCurrency(estimateMonthlyFinance(car.buyPrice))}/mo`;

      const ctaLabel = state.mode === "rent" ? "Rent Car" : "Buy Car";

      return `
        <article class="car-card" data-car-id="${car.id}" tabindex="0" role="button" aria-label="View ${car.name}">
          <div class="car-media">
            <img src="${car.image}" alt="${car.year} ${car.name}" loading="lazy" />
            <span class="car-tag">${car.category}</span>
          </div>
          <div class="car-body">
            <div class="car-title-row">
              <h3 class="car-name">${car.name}</h3>
              <span class="car-year">${car.year}</span>
            </div>
            <p class="car-specs">${car.engine} · ${car.power} · ${car.zeroSixty} 0–60</p>
            <div class="car-footer">
              <div class="car-price">
                <strong>${primaryPrice}</strong>
                <span>${subPrice}</span>
              </div>
              <span class="car-cta">${ctaLabel}</span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function setMode(nextMode) {
  state.mode = nextMode;
  modeButtons.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.mode === nextMode);
  });
  renderFleet();
}

function setFilter(nextFilter) {
  state.filter = nextFilter;
  filterButtons.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.filter === nextFilter);
  });
  renderFleet();
}

function setDefaultDates() {
  const today = new Date();
  const returnDay = new Date(today);
  returnDay.setDate(today.getDate() + 3);

  const toIso = (date) => date.toISOString().split("T")[0];
  pickupDateInput.min = toIso(today);
  pickupDateInput.value = toIso(today);
  returnDateInput.min = toIso(today);
  returnDateInput.value = toIso(returnDay);
}

function updateSummary() {
  const car = state.activeCar;
  const summaryLabel = document.getElementById("summaryLabel");
  const summaryAmount = document.getElementById("summaryAmount");
  const submitBtn = document.getElementById("submitBookingBtn");

  if (state.modalMode === "rent") {
    const start = new Date(pickupDateInput.value);
    const end = new Date(returnDateInput.value);
    const diffDays = Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)) || 1);
    summaryLabel.textContent = `Rental Total (${diffDays} ${diffDays === 1 ? "day" : "days"})`;
    summaryAmount.textContent = formatCurrency(diffDays * car.rentDay);
    submitBtn.textContent = "Confirm Rental";
  } else if (buyPlanSelect.value === "finance") {
    summaryLabel.textContent = "Est. Monthly (60 mos, 20% down)";
    summaryAmount.textContent = `${formatCurrency(estimateMonthlyFinance(car.buyPrice))} / mo`;
    submitBtn.textContent = "Request Financing";
  } else {
    summaryLabel.textContent = "Direct Purchase Price";
    summaryAmount.textContent = formatCurrency(car.buyPrice);
    submitBtn.textContent = "Reserve to Buy";
  }
}

function setModalMode(mode) {
  state.modalMode = mode;
  modalTabs.forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.modalMode === mode);
  });
  rentFields.hidden = mode !== "rent";
  buyFields.hidden = mode !== "buy";
  pickupDateInput.required = mode === "rent";
  returnDateInput.required = mode === "rent";
  updateSummary();
}

function openModal(car) {
  state.activeCar = car;
  document.getElementById("modalCarImage").src = car.image;
  document.getElementById("modalCarImage").alt = `${car.year} ${car.name}`;
  document.getElementById("modalCarCategory").textContent = `${car.category} · ${car.year}`;
  document.getElementById("modalCarTitle").textContent = car.name;

  document.getElementById("modalCarSpecs").innerHTML = `
    <div class="spec-item"><span>Powertrain</span><strong>${car.engine}</strong></div>
    <div class="spec-item"><span>Output</span><strong>${car.power}</strong></div>
    <div class="spec-item"><span>0–60 mph</span><strong>${car.zeroSixty}</strong></div>
    <div class="spec-item"><span>Drivetrain</span><strong>${car.drive}</strong></div>
  `;

  formFeedback.hidden = true;
  setModalMode(state.mode);
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function swapVideoSource(videoEl, clipKey) {
  const clip = VIDEO_CLIPS[clipKey];
  if (!clip) return;
  const source = videoEl.querySelector("source");
  if (source.getAttribute("src") === clip.src) return;
  videoEl.poster = clip.poster;
  source.setAttribute("src", clip.src);
  videoEl.load();
  videoEl.play().catch(() => {});
}

// Event bindings
modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => setMode(btn.dataset.mode));
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => setFilter(btn.dataset.filter));
});

fleetGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".car-card");
  if (!card) return;
  const car = CARS.find((item) => item.id === card.dataset.carId);
  if (car) openModal(car);
});

fleetGrid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".car-card");
  if (!card) return;
  event.preventDefault();
  const car = CARS.find((item) => item.id === card.dataset.carId);
  if (car) openModal(car);
});

clipPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    clipPills.forEach((item) => item.classList.toggle("is-active", item === pill));
    swapVideoSource(heroVideo, pill.dataset.clip);
    videoToggleBtn.textContent = "Pause Motion";
  });
});

reelButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    reelButtons.forEach((item) => item.classList.toggle("is-active", item === btn));
    swapVideoSource(showcaseVideo, btn.dataset.reel);
  });
});

videoToggleBtn.addEventListener("click", () => {
  if (heroVideo.paused) {
    heroVideo.play().catch(() => {});
    videoToggleBtn.textContent = "Pause Motion";
  } else {
    heroVideo.pause();
    videoToggleBtn.textContent = "Play Motion";
  }
});

openQuickInquiry.addEventListener("click", () => openModal(CARS[0]));
closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) closeModal();
});

modalTabs.forEach((tab) => {
  tab.addEventListener("click", () => setModalMode(tab.dataset.modalMode));
});

[pickupDateInput, returnDateInput, buyPlanSelect].forEach((input) => {
  input.addEventListener("change", updateSummary);
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("customerName").value.trim() || "Guest";
  const actionText = state.modalMode === "rent" ? "rental reservation" : "purchase inquiry";
  formFeedback.textContent = `Confirmed, ${name}. Your ${state.activeCar.name} ${actionText} has been received.`;
  formFeedback.hidden = false;
});

// Subtle Ambient Neon Motion Canvas (low-contrast cyan & violet light waves)
function initAmbientNeonCanvas() {
  const canvas = document.getElementById("neonMotionCanvas");
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let tick = 0;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function drawWave(yOffset, amplitude, speed, color, lineWidth) {
    ctx.beginPath();
    for (let x = 0; x <= width; x += 24) {
      const y =
        yOffset +
        Math.sin(x * 0.0028 + tick * speed) * amplitude +
        Math.cos(x * 0.0014 - tick * speed * 0.6) * (amplitude * 0.45);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    drawWave(height * 0.28, 36, 0.012, "rgba(94, 234, 212, 0.08)", 1.4);
    drawWave(height * 0.56, 48, 0.009, "rgba(139, 149, 246, 0.07)", 1.2);
    drawWave(height * 0.82, 28, 0.015, "rgba(94, 234, 212, 0.05)", 1);
    tick += 1;
    requestAnimationFrame(animate);
  }

  resize();
  window.addEventListener("resize", resize);
  animate();
}

setDefaultDates();
renderFleet();
initAmbientNeonCanvas();
