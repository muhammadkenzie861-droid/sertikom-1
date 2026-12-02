function showOnLoad(element) {
    if (element) {
        requestAnimationFrame(() => element.classList.add("show"));
    }
}

showOnLoad(document.getElementById("heroTitle"));
showOnLoad(document.getElementById("hero-text"));
showOnLoad(document.querySelector(".eyebrow-hero"));
showOnLoad(document.querySelector(".hero-location"));
showOnLoad(document.querySelector(".hero-butt-all"));



const navbarContainer = document.querySelector('.navbar .container-fluid');

function navbarcolor(scroll) {
  if (scroll >= 500) {
    navbarContainer.style.backgroundColor = 'rgba(8, 24, 38, .92)';
  } else {
    navbarContainer.style.backgroundColor = 'rgba(8, 24, 38, .62)';
  }
}

window.addEventListener('scroll', () => navbarcolor(window.scrollY), { passive: true });
navbarcolor(window.scrollY);

      const currentSlide = document.querySelector('.current-slide');
      const totalSlides = document.querySelector('.total-slides');
      const progressTrack = document.querySelector('.progress-track');
      const progressFill = document.querySelector('.progress-fill');
      const slides = Array.from(document.querySelectorAll('.swiper-slide'));
      const slideCount = slides.length;
      let swiper;

      slides.forEach((slide) => {
        const duplicate = slide.cloneNode(true);
        duplicate.setAttribute('aria-hidden', 'true');
        slide.parentElement.appendChild(duplicate);
      });

      

      function updateSlideCount(swiper) {
        const slideNumber = (swiper.realIndex % slideCount) + 1;
        const progress = slideNumber / slideCount;
        currentSlide.textContent = String(slideNumber).padStart(2, '0');
        progressFill.style.transform = `scaleX(${progress})`;
        progressTrack.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
      }

var carousel = function carousel() {
      swiper = new Swiper('.mySwiper', {
        centeredSlides: true,
        // Keep enough slides visible for loop mode with four destinations.
        slidesPerView: 1.5,
        loop: true,
        spaceBetween: 20,
        speed: 700,
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
        breakpoints: {
          900: {
            slidesPerView: 2,
          },
        },
        on: {
          init(swiper) {
            updateSlideCount(swiper);
          },
          slideChange(swiper) {
            updateSlideCount(swiper);
          },
        },
      })};

      carousel();

const packageModal = document.getElementById("packageModal");

packageModal.addEventListener("show.bs.modal", (event) => {
  const packageCard = event.relatedTarget ? event.relatedTarget.closest(".package-card") : null;
  if (!packageCard) return;

  const cardImage = packageCard.querySelector(".package-img");
  const detailLines = (packageCard.dataset.detail || "").split("\n");
  const modalImage = document.getElementById("packageModalImage");

  modalImage.src = cardImage.getAttribute("src");
  modalImage.alt = cardImage.getAttribute("alt") || packageCard.querySelector(".package-title").textContent;
  document.getElementById("packageModalDestination").textContent =
    packageCard.dataset.destination || "Indonesia";
  document.getElementById("packageModalTitle").textContent =
    packageCard.querySelector(".package-title").textContent;
  document.getElementById("packageModalDuration").textContent =
    packageCard.querySelector(".package-durasi").textContent;
  document.getElementById("packageModalDescription").textContent =
    packageCard.querySelector(".package-description").textContent.trim();
  document.getElementById("packageModalItinerary").textContent =
    detailLines[0] || "";
  document.getElementById("packageModalIncluded").textContent =
    (detailLines[1] || "").replace(/^Termasuk:\s*/i, "");
  document.getElementById("packageModalExcluded").textContent =
    (detailLines[2] || "").replace(/^Tidak termasuk:\s*/i, "");
  document.getElementById("packageModalPrice").textContent =
    packageCard.querySelector(".package-harga").textContent;
});

const galleryModal = document.getElementById("galleryModal");

if (galleryModal) {
  galleryModal.addEventListener("show.bs.modal", (event) => {
    const trigger = event.relatedTarget;
    if (!trigger) return;

    const modalImg = document.getElementById("galleryModalImage");
    modalImg.src = trigger.dataset.img || "";
    modalImg.alt = trigger.dataset.title || "Foto galeri JelajahNusa";
    document.getElementById("galleryModalTitle").textContent = trigger.dataset.title || "";
    document.getElementById("galleryModalLocation").textContent = trigger.dataset.location || "";
    document.getElementById("galleryModalCaption").textContent = trigger.dataset.caption || "";
  });
}

const morePackages = document.getElementById("morePackages");
const togglePackagesButton = document.getElementById("togglePackagesButton");

if (morePackages && togglePackagesButton) {
  // Keep the button label and fade state in sync with Bootstrap's collapse events.
  morePackages.addEventListener("show.bs.collapse", () => {
    togglePackagesButton.textContent = "Tampilkan Lebih Sedikit";
    requestAnimationFrame(() => morePackages.classList.add("is-open"));
    morePackages.classList.remove("is-closed");
  });

  morePackages.addEventListener("hide.bs.collapse", () => {
    togglePackagesButton.textContent = "Lihat Semua";
    morePackages.classList.remove("is-open");
    requestAnimationFrame(() => morePackages.classList.add("is-closed"));
  });
}

const formBooking = document.getElementById("formBooking");
const bookingModal = document.getElementById("exampleModal");
const invoiceModal = document.getElementById("hasilbooking");
const tombolBookingPaket = document.getElementById("openBookingButton");

const inputNama = document.getElementById("nama");
const inputContact = document.getElementById("bookingContact");
const inputPaket = document.getElementById("paket");
const inputJumlah = document.getElementById("jumlah");
const inputDate = document.getElementById("berangkat");
const namaError = document.getElementById("namaError");
const contactError = document.getElementById("bookingContactError");
const paketError = document.getElementById("paketError");
const jumlahError = document.getElementById("jumlahError");
const berangkatError = document.getElementById("berangkatError");

const outNama = document.getElementById("outNama");
const outContact = document.getElementById("outContact");
const outPaket = document.getElementById("outPaket");
const outBerangkat = document.getElementById("outBerangkat");
const outDurasi = document.getElementById("outDurasi");
const outPeserta = document.getElementById("outPeserta");
const outHarga = document.getElementById("outHarga");
const outTotal = document.getElementById("outTotal");

const bookingFields = [
  { input: inputNama, error: namaError },
  { input: inputContact, error: contactError },
  { input: inputPaket, error: paketError },
  { input: inputJumlah, error: jumlahError },
  { input: inputDate, error: berangkatError }
];

function setFieldError(input, errorElement, message) {
  errorElement.textContent = message;
  errorElement.classList.toggle("d-block", Boolean(message));
  if (message) {
    input.setAttribute("aria-invalid", "true");
  } else {
    input.removeAttribute("aria-invalid");
  }
}

function getContactMethodError(value) {
  const contact = value.trim();
  if (!contact) return "Email/Notelp wajib diisi.";

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const digitCount = (contact.match(/\d/g) || []).length;
  const validPhone = /^[\d+\-\s()]{8,20}$/.test(contact) && digitCount >= 8;

  return validEmail || validPhone
    ? ""
    : "Masukkan email atau nomor telepon yang valid.";
}

function getBookingFieldError(input) {
  if (input === inputNama) {
    if (input.value.trim() === "") return "Nama pemesan wajib diisi.";
    if (input.value.trim().length < 3) return "Nama pemesan minimal 3 karakter.";
  }

  if (input === inputContact) return getContactMethodError(input.value);

  if (input === inputPaket && input.value === "") {
    return "Silakan pilih paket wisata.";
  }

  if (input === inputJumlah) {
    const jumlah = Number(input.value);
    if (input.value === "") return "Jumlah orang wajib diisi.";
    if (!Number.isInteger(jumlah) || jumlah < 1) {
      return "Jumlah orang harus bilangan bulat minimal 1.";
    }
    if (jumlah > 20) return "Jumlah orang tidak boleh lebih dari 20.";
  }

  if (input === inputDate) {
    if (input.value === "") return "Tanggal berangkat wajib diisi.";
    if (input.value < getTanggalHariIni()) {
      return "Tanggal berangkat tidak boleh sebelum hari ini.";
    }
  }

  return "";
}

function clearBookingErrors() {
  bookingFields.forEach(({ input, error }) => setFieldError(input, error, ""));
}

bookingFields.forEach(({ input, error }) => {
  const eventName = input.type === "date" || input.tagName === "SELECT" ? "change" : "input";
  input.addEventListener(eventName, function () {
    const message = getBookingFieldError(input);
    if (!message) setFieldError(input, error, "");
  });
});

tombolBookingPaket.addEventListener("click", function () {
  const selectedPaket = document.getElementById("packageModalTitle").textContent.trim();
  inputPaket.value = selectedPaket;
  clearBookingErrors();

  if (typeof resPaket !== "undefined" && resPaket) {
    resPaket.value = selectedPaket;
    updateReservasiSummary();
  }

  packageModal.addEventListener("hidden.bs.modal", function () {
    bootstrap.Modal.getOrCreateInstance(bookingModal).show();
  }, { once: true });

  bootstrap.Modal.getOrCreateInstance(packageModal).hide();
});

const dataPaket = {
  "Bali Escape": { durasi: "3 Hari 2 Malam", harga: 2450000 },
  "Bromo Sunrise Trip": { durasi: "2 Hari 1 Malam", harga: 1350000 },
  "Raja Ampat Discovery": { durasi: "4 Hari 3 Malam", harga: 5750000 },
  "Labuan Bajo Explorer": { durasi: "3 Hari 2 Malam", harga: 3950000 },
  "Bali Highland & Temple": { durasi: "2 Hari 1 Malam", harga: 1850000 },
  "Bromo & Kawah Ijen": { durasi: "3 Hari 2 Malam", harga: 2250000 },
  "Raja Ampat Wayag Trip": { durasi: "5 Hari 4 Malam", harga: 6900000 },
  "Padar & Flores Sailing": { durasi: "4 Hari 3 Malam", harga: 4650000 },
  "Yogyakarta Heritage": { durasi: "3 Hari 2 Malam", harga: 2150000 },
  "Lombok Island Escape": { durasi: "3 Hari 2 Malam", harga: 2750000 },
  "Dieng Sunrise Escape": { durasi: "2 Hari 1 Malam", harga: 1650000 },
  "Karimunjawa Paradise": { durasi: "3 Hari 2 Malam", harga: 3250000 }
};

function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

function formatTanggal(value) {
  const [tahun, bulan, hari] = value.split("-").map(Number);
  const tanggal = new Date(tahun, bulan - 1, hari);
  return tanggal.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

function getTanggalHariIni() {
  const hariIni = new Date();
  const offset = hariIni.getTimezoneOffset();
  return new Date(hariIni.getTime() - offset * 60 * 1000).toISOString().split("T")[0];
}

inputDate.min = getTanggalHariIni();

formBooking.addEventListener("submit", function (event) {
  event.preventDefault();

  const nama = inputNama.value.trim();
  const paket = inputPaket.value;
  const jumlah = Number(inputJumlah.value);
  const tanggal = inputDate.value;
  let firstInvalidField = null;

  bookingFields.forEach(({ input, error }) => {
    const message = getBookingFieldError(input);
    setFieldError(input, error, message);
    if (message && !firstInvalidField) firstInvalidField = input;
  });

  if (firstInvalidField) {
    firstInvalidField.focus();
    return;
  }

  const detail = dataPaket[paket];
  const total = detail.harga * jumlah;

  outNama.textContent = nama;
  outContact.textContent = inputContact.value.trim();
  outPaket.textContent = paket;
  outBerangkat.textContent = formatTanggal(tanggal);
  outDurasi.textContent = detail.durasi;
  outPeserta.textContent = jumlah + " orang";
  outHarga.textContent = formatRupiah(detail.harga);
  outTotal.textContent = formatRupiah(total);

  clearBookingErrors();
  bookingModal.addEventListener("hidden.bs.modal", function () {
    bootstrap.Modal.getOrCreateInstance(invoiceModal).show();
  }, { once: true });
  bootstrap.Modal.getOrCreateInstance(bookingModal).hide();
});

const kontakForm = document.querySelector(".kontak-form");
const kontakFields = [
  { input: document.getElementById("kontakNama"), error: document.getElementById("kontakNamaError"), label: "Nama lengkap" },
  { input: document.getElementById("kontakContact"), error: document.getElementById("kontakContactError"), label: "Email/Notelp" },
  { input: document.getElementById("kontakSubjek"), error: document.getElementById("kontakSubjekError"), label: "Subjek" },
  { input: document.getElementById("kontakPesan"), error: document.getElementById("kontakPesanError"), label: "Pesan" }
];

function getKontakFieldError(input, label) {
  if (input.id === "kontakContact") return getContactMethodError(input.value);
  if (input.value.trim() === "") return label + " wajib diisi.";
  if (input.id === "kontakNama" && input.value.trim().length < 3) {
    return "Nama lengkap minimal 3 karakter.";
  }
  return "";
}

kontakFields.forEach(({ input, error, label }) => {
  input.addEventListener("input", function () {
    const message = getKontakFieldError(input, label);
    if (!message) setFieldError(input, error, "");
  });
});

kontakForm.addEventListener("submit", function (event) {
  let firstInvalidField = null;

  kontakFields.forEach(({ input, error, label }) => {
    const message = getKontakFieldError(input, label);
    setFieldError(input, error, message);
    if (message && !firstInvalidField) firstInvalidField = input;
  });

  if (firstInvalidField) {
    event.preventDefault();
    firstInvalidField.focus();
  }
});

const formReservasi = document.getElementById("formReservasi");
const resNama = document.getElementById("resNama");
const resContact = document.getElementById("resContact");
const resPaket = document.getElementById("resPaket");
const resJumlah = document.getElementById("resJumlah");
const resBerangkat = document.getElementById("resBerangkat");
const resCatatan = document.getElementById("resCatatan");
const reservasiStatus = document.getElementById("reservasiStatus");

const resSummaryPaket = document.getElementById("resSummaryPaket");
const resSummaryTotal = document.getElementById("resSummaryTotal");

const reservasiFields = [
  { input: resNama, error: document.getElementById("resNamaError") },
  { input: resContact, error: document.getElementById("resContactError") },
  { input: resPaket, error: document.getElementById("resPaketError") },
  { input: resJumlah, error: document.getElementById("resJumlahError") },
  { input: resBerangkat, error: document.getElementById("resBerangkatError") }
];

function updateReservasiSummary() {
  if (!resPaket || !resSummaryPaket) return;
  const paket = resPaket.value;
  const detail = dataPaket[paket];

  if (!detail) {
    resSummaryPaket.textContent = "Belum dipilih";
    resSummaryTotal.textContent = "Rp 0";
    return;
  }

  const jumlah = Number(resJumlah.value);
  const jumlahValid = Number.isInteger(jumlah) && jumlah >= 1 && jumlah <= 20;
  const total = jumlahValid ? detail.harga * jumlah : detail.harga;

  resSummaryPaket.textContent = paket + " (" + detail.durasi + ")";
  resSummaryTotal.textContent = formatRupiah(total);
}

function getReservasiFieldError(input) {
  if (input === resNama) {
    if (input.value.trim() === "") return "Nama lengkap wajib diisi.";
    if (input.value.trim().length < 3) return "Nama lengkap minimal 3 karakter.";
  }
  if (input === resContact) return getContactMethodError(input.value);
  if (input === resPaket && input.value === "") {
    return "Silakan pilih paket wisata.";
  }
  if (input === resJumlah) {
    const jumlah = Number(input.value);
    if (input.value === "") return "Jumlah peserta wajib diisi.";
    if (!Number.isInteger(jumlah) || jumlah < 1) return "Jumlah peserta minimal 1 orang.";
    if (jumlah > 20) return "Jumlah peserta maksimal 20 orang.";
  }
  if (input === resBerangkat) {
    if (input.value === "") return "Tanggal keberangkatan wajib diisi.";
    if (input.value < getTanggalHariIni()) {
      return "Tanggal keberangkatan tidak boleh sebelum hari ini.";
    }
  }
  return "";
}

if (formReservasi && resBerangkat) {
  resBerangkat.min = getTanggalHariIni();
  updateReservasiSummary();

  resPaket.addEventListener("change", updateReservasiSummary);
  resJumlah.addEventListener("input", updateReservasiSummary);

  reservasiFields.forEach(({ input, error }) => {
    const eventName = input.type === "date" || input.tagName === "SELECT" ? "change" : "input";
    input.addEventListener(eventName, function () {
      const message = getReservasiFieldError(input);
      if (!message) setFieldError(input, error, "");
    });
  });

  formReservasi.addEventListener("submit", function (event) {
    event.preventDefault();
    let firstInvalidField = null;

    reservasiFields.forEach(({ input, error }) => {
      const message = getReservasiFieldError(input);
      setFieldError(input, error, message);
      if (message && !firstInvalidField) firstInvalidField = input;
    });

    if (firstInvalidField) {
      firstInvalidField.focus();
      return;
    }

    const nama = resNama.value.trim();
    const paket = resPaket.value;
    const jumlah = Number(resJumlah.value);
    const tanggal = resBerangkat.value;
    const catatan = resCatatan.value.trim();
    const detail = dataPaket[paket];
    const total = detail.harga * jumlah;

    reservasiStatus.textContent =
      "Terima kasih, " + nama + "! Simulasi reservasi untuk paket " + paket +
      " (" + jumlah + " peserta, berangkat " + formatTanggal(tanggal) +
      ", estimasi " + formatRupiah(total) + ") berhasil dicatat." +
      (catatan ? " Catatan: " + catatan + "." : "");
    reservasiStatus.classList.remove("d-none");

    formReservasi.reset();
    resBerangkat.min = getTanggalHariIni();
    updateReservasiSummary();
  });
}


