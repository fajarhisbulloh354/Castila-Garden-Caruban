/* =========================================================
   CASTILLA GARDEN CARUBAN
   SCRIPT.JS
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    console.log("Castilla Garden Caruban - Script aktif");

    /* =====================================================
       INITIALIZE
    ===================================================== */

    renderUnits();
    renderTestimonials();
    renderArticles();
    renderFAQ();
    renderStatistics();
    renderAdvantages();
    renderFacilities();
    renderLocation();
    initLocation();
    renderNearby();
    renderDeveloper();
    renderProject();
    renderContact();
    setupWhatsApp();
    setupUnitModal();
    setupArticleModal();
    setupSurveyForm();

});


/* =========================================================
   HELPER
========================================================= */

function getElement(id) {
    return document.getElementById(id);
}


/* =========================================================
   PROJECT
========================================================= */

function renderProject() {

    if (!CONFIG.project) return;

    const projectName = CONFIG.project.name;
    const description = CONFIG.project.description;

    const elements = [
        "projectName",
        "footerProjectName",
        "copyrightProject"
    ];

    elements.forEach(function (id) {

        const el = getElement(id);

        if (el) {
            el.textContent = projectName;
        }

    });

    const footerDescription = getElement("footerDescription");

    if (footerDescription) {
        footerDescription.textContent =
            CONFIG.project.shortDescription ||
            description;
    }

}


/* =========================================================
   DEVELOPER
========================================================= */

function renderDeveloper() {

    if (!CONFIG.developer) return;

    const developerName =
        CONFIG.developer.name || "";

    const developerTitle =
        CONFIG.developer.title || "";

    const developerDescription =
        CONFIG.developer.description || "";

    const developerVision =
        CONFIG.developer.vision || "";

    const footerDeveloper =
        getElement("footerDeveloper");

    if (footerDeveloper) {
        footerDeveloper.textContent =
            developerName;
    }

    const developerNameElement =
        getElement("developerName");

    if (developerNameElement) {
        developerNameElement.textContent =
            developerName;
    }

    const developerTitleElement =
        getElement("developerTitle");

    if (developerTitleElement) {
        developerTitleElement.textContent =
            developerTitle;
    }

    const developerDescriptionElement =
        getElement("developerDescription");

    if (developerDescriptionElement) {
        developerDescriptionElement.textContent =
            developerDescription;
    }

    const developerVisionElement =
        getElement("developerVision");

    if (developerVisionElement) {
        developerVisionElement.textContent =
            developerVision;
    }

    const missionContainer =
        getElement("missionList");

    if (
        missionContainer &&
        Array.isArray(CONFIG.developer.missions)
    ) {

        missionContainer.innerHTML = "";

        CONFIG.developer.missions.forEach(function (mission) {

            const div =
                document.createElement("div");

            div.textContent = mission;

            missionContainer.appendChild(div);

        });

    }

}


/* =========================================================
   UNITS
========================================================= */

function renderUnits() {

    const container =
        getElement("unitContainer");

    if (!container) return;

    container.innerHTML = "";

    if (
        !CONFIG.units ||
        !Array.isArray(CONFIG.units)
    ) {
        console.warn("CONFIG.units tidak ditemukan");
        return;
    }

    CONFIG.units.forEach(function (unit) {

        const card =
            document.createElement("article");

        card.className = "unit-card";

        const image =
            unit.images &&
            unit.images.length > 0
                ? unit.images[0]
                : "";

        card.innerHTML = `

            <div class="unit-image">

                <img
                    src="${image}"
                    alt="${unit.name || "Unit Rumah"}"
                    loading="lazy"
                    onerror="
                        this.style.display='none';
                        this.parentElement.classList.add('image-error');
                    "
                >

                <span class="unit-badge">
                    ${unit.badge || "HUNIAN"}
                </span>

            </div>


            <div class="unit-content">

                <span class="mini-label">
                    HUNIAN
                </span>

                <h3>
                    ${unit.name || ""}
                </h3>

                <div class="unit-price">
                    ${unit.priceText || ""}
                </div>

                <p>
                    ${unit.shortDescription || ""}
                </p>


                <div class="unit-specs">

                    <div class="unit-spec">

                        <strong>
                            ${unit.land || "-"}
                        </strong>

                        <span>
                            Luas Tanah
                        </span>

                    </div>


                    <div class="unit-spec">

                        <strong>
                            ${unit.building || "-"}
                        </strong>

                        <span>
                            Luas Bangunan
                        </span>

                    </div>


                    <div class="unit-spec">

                        <strong>
                            ${unit.bedrooms || "-"}
                        </strong>

                        <span>
                            Kamar Tidur
                        </span>

                    </div>

                </div>


                <button
                    type="button"
                    class="btn btn-primary"
                    onclick="openUnitModal('${unit.id}')"
                >
                    Lihat Detail Unit →
                </button>

            </div>

        `;

        container.appendChild(card);

    });

}


/* =========================================================
   UNIT MODAL
========================================================= */

function setupUnitModal() {

    const modal =
        getElement("unitModal");

    const closeButton =
        getElement("modalClose");

    const overlay =
        modal
            ? modal.querySelector(".modal-overlay")
            : null;

    if (closeButton) {

        closeButton.addEventListener(
            "click",
            closeUnitModal
        );

    }

    if (overlay) {

        overlay.addEventListener(
            "click",
            closeUnitModal
        );

    }

}


/* =========================================================
   OPEN UNIT MODAL
========================================================= */

function openUnitModal(unitId) {

    const modal =
        getElement("unitModal");

    if (!modal) return;

    const unit =
        CONFIG.units.find(function (item) {

            return item.id === unitId;

        });

    if (!unit) {

        console.error(
            "Unit tidak ditemukan:",
            unitId
        );

        return;
    }


    /* =========================
       NAME
    ========================= */

    const name =
        getElement("modalUnitName");

    if (name) {
        name.textContent =
            unit.name;
    }


    /* =========================
       PRICE
    ========================= */

    const price =
        getElement("modalUnitPrice");

    if (price) {
        price.textContent =
            unit.priceText || "";
    }


    /* =========================
       DESCRIPTION
    ========================= */

    const description =
        getElement("modalUnitDescription");

    if (description) {
        description.textContent =
            unit.description || "";
    }


    /* =========================
       GALLERY
    ========================= */

    const gallery =
        getElement("modalGallery");

    if (gallery) {

        gallery.innerHTML = "";

        if (
            unit.images &&
            unit.images.length
        ) {

            unit.images.forEach(
                function (image, index) {

                    const img =
                        document.createElement("img");

                    img.src = image;

                    img.alt =
                        unit.name +
                        " - Foto " +
                        (index + 1);

                    img.loading = "lazy";

                    gallery.appendChild(img);

                }
            );

        }

    }


    /* =========================
       SPECIFICATIONS
    ========================= */

    const specs =
        getElement("modalSpecifications");

    if (specs) {

        specs.innerHTML = "";

        const data = [

            ["Luas Tanah", unit.land],

            ["Luas Bangunan", unit.building],

            ["Kamar Tidur", unit.bedrooms],

            ["Kamar Mandi", unit.bathrooms],

            ["Lantai", unit.floors],

            ["Carport", unit.garage]

        ];

        data.forEach(function (item) {

            const div =
                document.createElement("div");

            div.className =
                "modal-spec-item";

            div.innerHTML = `

                <span>
                    ${item[0]}
                </span>

                <strong>
                    ${item[1] || "-"}
                </strong>

            `;

            specs.appendChild(div);

        });

    }


    /* =========================
       BUILDING DETAILS
    ========================= */

    const buildingDetails =
        getElement("buildingDetails");

    if (buildingDetails) {

        buildingDetails.innerHTML = "";

        if (unit.details) {

            Object.entries(unit.details)
                .forEach(function ([title, text]) {

                    const div =
                        document.createElement("div");

                    div.className =
                        "building-detail-item";

                    div.innerHTML = `

                        <strong>
                            ${title}
                        </strong>

                        <p>
                            ${text}
                        </p>

                    `;

                    buildingDetails.appendChild(div);

                });

        }

    }


    /* =========================
       FEATURES
    ========================= */

    const features =
        getElement("modalFeatures");

    if (features) {

        features.innerHTML = "";

        if (
            Array.isArray(unit.features)
        ) {

            unit.features.forEach(
                function (feature) {

                    const span =
                        document.createElement("span");

                    span.textContent =
                        "✓ " + feature;

                    features.appendChild(span);

                }
            );

        }

    }


    /* =========================
       FLOOR PLAN
    ========================= */

    const floorPlan =
        getElement("modalFloorPlan");

    if (floorPlan) {

        if (unit.floorPlan) {

            floorPlan.src =
                unit.floorPlan;

            floorPlan.style.display =
                "block";

        } else {

            floorPlan.style.display =
                "none";

        }

    }


    /* =========================
       WHATSAPP
    ========================= */

    const whatsapp =
        getElement("modalWhatsapp");

    if (whatsapp) {

        whatsapp.href =
            createWhatsAppLink(
                `Halo, saya tertarik dengan ${unit.name} Castilla Garden Caruban. Mohon informasi harga dan ketersediaan unit.`
            );

    }


    /* =========================
       SURVEY BUTTON
    ========================= */

    const surveyButton =
        getElement("modalSurveyButton");

    if (surveyButton) {

        surveyButton.onclick =
            function () {

                closeUnitModal();

                const survey =
                    getElement("survey");

                if (survey) {

                    survey.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            };

    }


    /* =========================
       SHOW MODAL
    ========================= */

    modal.classList.add("active");

    document.body.style.overflow =
        "hidden";

}


/* =========================================================
   CLOSE UNIT MODAL
========================================================= */

function closeUnitModal() {

    const modal =
        getElement("unitModal");

    if (!modal) return;

    modal.classList.remove("active");

    document.body.style.overflow =
        "";

}


/* =========================================================
   TESTIMONIAL
========================================================= */

function renderTestimonials() {

    const container =
        document.getElementById("testimonialContainer");

    if (!container) return;

    container.innerHTML = "";

    CONFIG.testimonials.forEach((testimonial) => {

        const card =
            document.createElement("article");

        card.className = "testimonial-card";

        card.innerHTML = `

            <div class="testimonial-photo">

                <img
                    src="${testimonial.image || "assets/customer-default.jpg"}"
                    alt="${testimonial.name}"
                    loading="lazy"
                    onerror="
                        this.src='assets/customer-default.jpg';
                    "
                >

            </div>


            <div class="testimonial-content">

                <div class="testimonial-stars">
                    ★★★★★
                </div>

                <p class="testimonial-text">
                    “${testimonial.text}”
                </p>


                <div class="testimonial-customer">

                    <strong>
                        ${testimonial.name}
                    </strong>

                    <span>
                        ${testimonial.role}
                    </span>

                </div>

            </div>

        `;

        container.appendChild(card);

    });

}


/* =========================================================
   ARTICLES
========================================================= */

function renderArticles() {

    const container =
        getElement("articleContainer");

    if (!container) return;

    container.innerHTML = "";

    if (
        !CONFIG.articles ||
        !Array.isArray(CONFIG.articles)
    ) {
        return;
    }

    CONFIG.articles.forEach(
        function (article, index) {

            const card =
                document.createElement("article");

            card.className =
                "article-card";

            const image =
                article.image || "";

            card.innerHTML = `

                <div class="article-image">

                    <img
                        src="${image}"
                        alt="${article.title || "Artikel"}"
                        loading="lazy"
                        onerror="
                            this.style.display='none';
                            this.parentElement.classList.add('image-error');
                        "
                    >

                </div>


                <div class="article-content">

                    <span class="article-category">
                        ${article.category || "PROPERTY"}
                    </span>

                    <h3>
                        ${article.title || ""}
                    </h3>

                    <small>
                        ${article.date || ""}
                    </small>

                    <p>
                        ${article.excerpt || ""}
                    </p>

                    <button
                        type="button"
                        class="text-link article-read-button"
                        onclick="openArticleModal(${index})"
                    >
                        Baca Selengkapnya →
                    </button>

                </div>

            `;

            container.appendChild(card);

        }
    );

}


/* =========================================================
   ARTICLE MODAL
========================================================= */

function setupArticleModal() {

    const closeButton =
        getElement("articleModalClose");

    const modal =
        getElement("articleModal");

    const overlay =
        modal
            ? modal.querySelector(".modal-overlay")
            : null;

    if (closeButton) {

        closeButton.addEventListener(
            "click",
            closeArticleModal
        );

    }

    if (overlay) {

        overlay.addEventListener(
            "click",
            closeArticleModal
        );

    }

}


/* =========================================================
   OPEN ARTICLE
========================================================= */

function openArticleModal(index) {

    const modal =
        getElement("articleModal");

    if (!modal) return;

    const article =
        CONFIG.articles[index];

    if (!article) return;


    const image =
        getElement("articleModalImage");

    if (image) {

        image.src =
            article.image || "";

        image.alt =
            article.title || "Artikel";

    }


    const category =
        getElement("articleModalCategory");

    if (category) {

        category.textContent =
            article.category || "PROPERTY";

    }


    const title =
        getElement("articleModalTitle");

    if (title) {

        title.textContent =
            article.title || "";

    }


    const date =
        getElement("articleModalDate");

    if (date) {

        date.textContent =
            article.date || "";

    }


    const content =
        getElement("articleModalContent");

    if (content) {

        content.innerHTML =
            article.content || "";

    }


    modal.classList.add("active");

    document.body.style.overflow =
        "hidden";

}


/* =========================================================
   CLOSE ARTICLE
========================================================= */

function closeArticleModal() {

    const modal =
        getElement("articleModal");

    if (!modal) return;

    modal.classList.remove("active");

    document.body.style.overflow =
        "";

}


/* =========================================================
   FAQ
========================================================= */

function renderFAQ() {

    const container =
        getElement("faqContainer");

    if (!container) return;

    container.innerHTML = "";

    if (
        !CONFIG.faq ||
        !Array.isArray(CONFIG.faq)
    ) {
        return;
    }

    CONFIG.faq.forEach(
        function (item, index) {

            const faqItem =
                document.createElement("div");

            faqItem.className =
                "faq-item";

            faqItem.innerHTML = `

                <button
                    type="button"
                    class="faq-question"
                    aria-expanded="false"
                >

                    <span>
                        ${item.question || ""}
                    </span>

                    <strong>
                        +
                    </strong>

                </button>


                <div class="faq-answer">

                    <p>
                        ${item.answer || ""}
                    </p>

                </div>

            `;

            const question =
                faqItem.querySelector(
                    ".faq-question"
                );

            const answer =
                faqItem.querySelector(
                    ".faq-answer"
                );

            const icon =
                question.querySelector(
                    "strong"
                );


            question.addEventListener(
                "click",
                function () {

                    const isOpen =
                        faqItem.classList.contains(
                            "active"
                        );


                    /* tutup FAQ lain */

                    document
                        .querySelectorAll(
                            ".faq-item.active"
                        )
                        .forEach(
                            function (other) {

                                if (
                                    other !== faqItem
                                ) {

                                    other.classList.remove(
                                        "active"
                                    );

                                    const q =
                                        other.querySelector(
                                            ".faq-question"
                                        );

                                    if (q) {

                                        q.setAttribute(
                                            "aria-expanded",
                                            "false"
                                        );

                                    }

                                    const i =
                                        other.querySelector(
                                            ".faq-question strong"
                                        );

                                    if (i) {
                                        i.textContent =
                                            "+";
                                    }

                                }

                            }
                        );


                    if (!isOpen) {

                        faqItem.classList.add(
                            "active"
                        );

                        question.setAttribute(
                            "aria-expanded",
                            "true"
                        );

                        icon.textContent =
                            "−";

                    } else {

                        faqItem.classList.remove(
                            "active"
                        );

                        question.setAttribute(
                            "aria-expanded",
                            "false"
                        );

                        icon.textContent =
                            "+";

                    }

                }
            );


            container.appendChild(
                faqItem
            );

        }
    );

}


/* =========================================================
   STATISTICS
========================================================= */

function renderStatistics() {

    const container =
        getElement("statisticsContainer");

    if (!container) return;

    container.innerHTML = "";

    if (
        !CONFIG.statistics ||
        !Array.isArray(CONFIG.statistics)
    ) {
        return;
    }

    CONFIG.statistics.forEach(
        function (stat) {

            const item =
                document.createElement("div");

            item.className =
                "stat-item";

            item.innerHTML = `

                <strong>
                    ${stat.number || ""}
                </strong>

                <span>
                    ${stat.label || ""}
                </span>

            `;

            container.appendChild(item);

        }
    );

}


/* =========================================================
   ADVANTAGES
========================================================= */

function renderAdvantages() {

    const container =
        getElement("advantageContainer");

    if (!container) return;

    container.innerHTML = "";

    if (
        !CONFIG.advantages ||
        !Array.isArray(CONFIG.advantages)
    ) {
        return;
    }

    CONFIG.advantages.forEach(
        function (item) {

            const card =
                document.createElement("article");

            card.className =
                "advantage-card";

            card.innerHTML = `

                <div class="advantage-icon">
                    ${item.icon || "✓"}
                </div>

                <h3>
                    ${item.title || ""}
                </h3>

                <p>
                    ${item.description || ""}
                </p>

            `;

            container.appendChild(card);

        }
    );

}


/* =========================================================
   FACILITIES
========================================================= */

function renderFacilities() {

    const container =
        getElement("facilityContainer");

    if (!container) return;

    container.innerHTML = "";

    if (
        !CONFIG.facilities ||
        !Array.isArray(CONFIG.facilities)
    ) {
        return;
    }

    CONFIG.facilities.forEach(
        function (facility) {

            const card =
                document.createElement("article");

            card.className =
                "facility-card";

            card.innerHTML = `

                <div class="facility-icon">
                    ${facility.icon || "✓"}
                </div>

                <div>

                    <h3>
                        ${facility.title || ""}
                    </h3>

                    <p>
                        ${facility.description || ""}
                    </p>

                </div>

            `;

            container.appendChild(card);

        }
    );

}

/* =========================================================
   LOCATION
========================================================= */

function renderLocation() {

    const addressElement =
        document.getElementById("locationAddress");

    const mapElement =
        document.getElementById("locationMap");

    const nearbyContainer =
        document.getElementById("nearbyContainer");


    /* =========================
       ADDRESS
    ========================= */

    if (addressElement) {

        addressElement.textContent =
            CONFIG.location.address;

    }


    /* =========================
       GOOGLE MAPS
    ========================= */

    if (mapElement) {

        mapElement.src =
            CONFIG.location.mapsEmbed;

    }


    /* =========================
       NEARBY
    ========================= */

    if (
        nearbyContainer &&
        CONFIG.location.nearby
    ) {

        nearbyContainer.innerHTML = "";

        CONFIG.location.nearby.forEach(item => {

            const card =
                document.createElement("div");

            card.className =
                "nearby-card";

            card.innerHTML = `

                <strong>
                    ${item.name}
                </strong>

                <span>
                    ${item.distance}
                </span>

            `;

            nearbyContainer.appendChild(card);

        });

    }

}


/* =========================================================
   NEARBY LOCATION
========================================================= */

function renderNearby() {

    const container =
        getElement("nearbyContainer");

    if (!container) return;

    container.innerHTML = "";

    if (
        !CONFIG.location ||
        !Array.isArray(CONFIG.location.nearby)
    ) {
        return;
    }

    CONFIG.location.nearby.forEach(
        function (place) {

            const card =
                document.createElement("div");

            card.className =
                "nearby-card";

            card.innerHTML = `

                <strong>
                    ${place.name || ""}
                </strong>

                <span>
                    ${place.distance || ""}
                </span>

            `;

            container.appendChild(card);

        }
    );

}


/* =========================================================
   CONTACT
========================================================= */

function renderContact() {

    if (!CONFIG.contact) return;

    const sales =
        getElement("footerSales");

    const phone =
        getElement("footerPhone");

    if (sales) {

        sales.textContent =
            CONFIG.contact.salesName || "";

    }

    if (phone) {

        phone.textContent =
            CONFIG.contact.phone || "";

    }


    const address =
        getElement("footerAddress");

    if (
        address &&
        CONFIG.location
    ) {

        address.textContent =
            CONFIG.location.address || "";

    }


    const logo =
        getElement("footerLogo");

    if (
        logo &&
        CONFIG.project &&
        CONFIG.project.logo
    ) {

        logo.src =
            CONFIG.project.logo;

    }

}


/* =========================================================
   WHATSAPP
========================================================= */

function createWhatsAppLink(message) {

    if (
        !CONFIG.contact ||
        !CONFIG.contact.whatsapp
    ) {
        return "#";
    }

    const number =
        String(
            CONFIG.contact.whatsapp
        ).replace(
            /\D/g,
            ""
        );

    return (
        "https://wa.me/" +
        number +
        "?text=" +
        encodeURIComponent(message)
    );

}


/* =========================================================
   SETUP WHATSAPP
========================================================= */

function setupWhatsApp() {

    const message =
        "Halo, saya tertarik dengan Castilla Garden Caruban. Mohon informasi harga, unit dan promo terbaru.";

    const link =
        createWhatsAppLink(message);


    const floating =
        getElement("floatingWhatsapp");

    if (floating) {

        floating.href =
            link;

    }


    const final =
        getElement("finalWhatsapp");

    if (final) {

        final.href =
            link;

    }


    const hero =
        getElement("heroWhatsapp");

    if (hero) {

        hero.href =
            link;

    }

}


/* =========================================================
   SURVEY FORM
========================================================= */

function initSurveyForm() {

    const unitSelect = document.getElementById("surveyUnit");
    const timeSelect = document.getElementById("surveyTime");
    const surveyForm = document.getElementById("surveyForm");

    if (!unitSelect || !timeSelect || !surveyForm) {
        console.warn("Survey form tidak ditemukan.");
        return;
    }


    /* =====================================================
       ISI PILIHAN UNIT
    ===================================================== */

    unitSelect.innerHTML = `
        <option value="">
            Pilih tipe unit
        </option>
    `;

    if (CONFIG.units && Array.isArray(CONFIG.units)) {

        CONFIG.units.forEach(unit => {

            const option = document.createElement("option");

            option.value = unit.name;

            option.textContent =
                `${unit.name} — ${unit.priceText}`;

            unitSelect.appendChild(option);

        });

    }


    /* =====================================================
       ISI PILIHAN WAKTU
    ===================================================== */

    timeSelect.innerHTML = `
        <option value="">
            Pilih waktu
        </option>
    `;

    if (
        CONFIG.survey &&
        Array.isArray(CONFIG.survey.times)
    ) {

        CONFIG.survey.times.forEach(time => {

            const option = document.createElement("option");

            option.value = time;

            option.textContent = `${time} WIB`;

            timeSelect.appendChild(option);

        });

    }


    /* =====================================================
       SUBMIT SURVEY
    ===================================================== */

    surveyForm.addEventListener("submit", function(event) {

        event.preventDefault();


        const name =
            document.getElementById("surveyName").value.trim();

        const phone =
            document.getElementById("surveyPhone").value.trim();

        const unit =
            document.getElementById("surveyUnit").value;

        const date =
            document.getElementById("surveyDate").value;

        const time =
            document.getElementById("surveyTime").value;

        const note =
            document.getElementById("surveyNote").value.trim();


        /* =================================================
           VALIDASI
        ================================================= */

        if (!name || !phone || !unit || !date || !time) {

            alert(
                "Mohon lengkapi Nama, Nomor WhatsApp, Unit, Tanggal dan Waktu Survey."
            );

            return;

        }


        /* =================================================
           FORMAT TANGGAL
        ================================================= */

        let formattedDate = date;

        try {

            const dateObject = new Date(date + "T00:00:00");

            formattedDate =
                dateObject.toLocaleDateString(
                    "id-ID",
                    {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric"
                    }
                );

        } catch (error) {

            console.warn(
                "Format tanggal gagal:",
                error
            );

        }


        /* =================================================
           NOMOR WHATSAPP MARKETING
        ================================================= */

        let whatsappNumber = "";

        if (
            CONFIG.contact &&
            CONFIG.contact.whatsapp
        ) {

            whatsappNumber =
                CONFIG.contact.whatsapp
                    .replace(/\D/g, "");

        }


        if (!whatsappNumber) {

            alert(
                "Nomor WhatsApp marketing belum diatur di config.js."
            );

            return;

        }


        /* =================================================
           PESAN WHATSAPP
        ================================================= */

        let message =

`Halo ${CONFIG.project.name},

Saya ingin menjadwalkan survey lokasi.

*DATA SURVEY*

Nama:
${name}

Nomor WhatsApp:
${phone}

Pilihan Unit:
${unit}

Tanggal Survey:
${formattedDate}

Waktu:
${time} WIB

Catatan:
${note || "-"}

Mohon dikonfirmasi apakah jadwal tersebut tersedia.

Terima kasih.`;


        /* =================================================
           BUKA WHATSAPP
        ================================================= */

        const whatsappURL =
            "https://wa.me/" +
            whatsappNumber +
            "?text=" +
            encodeURIComponent(message);


        window.open(
            whatsappURL,
            "_blank"
        );

    });

}


/* =========================================================
   JALANKAN SURVEY
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        initSurveyForm();

    }
);

/* =========================================================
   GLOBAL FUNCTIONS
========================================================= */

window.openUnitModal =
    openUnitModal;

window.closeUnitModal =
    closeUnitModal;

window.openArticleModal =
    openArticleModal;

window.closeArticleModal =
    closeArticleModal;


/* =========================================================
   DONE
========================================================= */

console.log(
    "Castilla Garden Caruban script.js berhasil dimuat."
);

/* =========================================================
   GOOGLE MAPS LOCATION
========================================================= */

function initLocation() {

    const mapsButton =
        document.getElementById("locationMapsButton");

    const map =
        document.getElementById("locationMap");

    const address =
        document.getElementById("locationAddress");


    /* =========================
       GOOGLE MAPS BUTTON
    ========================= */

    if (mapsButton) {

        mapsButton.href =
            CONFIG.location.mapsUrl;

        mapsButton.target = "_blank";

        mapsButton.rel =
            "noopener noreferrer";

    }


    /* =========================
       ALAMAT
    ========================= */

    if (
        address &&
        CONFIG.location.address
    ) {

        address.textContent =
            CONFIG.location.address;

    }


    /* =========================
       GOOGLE MAPS EMBED
    ========================= */

    if (
        map &&
        CONFIG.location.mapsEmbed
    ) {

        map.src =
            CONFIG.location.mapsEmbed;

    }

}

/* =========================================================
   PROJECT & DEVELOPER
========================================================= */

function renderProjectInfo() {

    /* =========================
       PROJECT
    ========================= */

    const projectName =
        document.getElementById("projectName");

    const projectTagline =
        document.getElementById("projectTagline");

    const projectDescription =
        document.getElementById("projectDescription");

    const projectImage =
        document.getElementById("projectImage");

    const projectLogo =
        document.getElementById("projectLogo");


    if (projectName) {
        projectName.textContent =
            CONFIG.project.name;
    }

    if (projectTagline) {
        projectTagline.textContent =
            CONFIG.project.tagline;
    }

    if (projectDescription) {
        projectDescription.textContent =
            CONFIG.project.description;
    }

    if (projectImage) {
        projectImage.src =
            CONFIG.project.image;
    }

    if (projectLogo) {
        projectLogo.src =
            CONFIG.project.logo;
    }


    /* =========================
       DEVELOPER
    ========================= */

    const developerName =
        document.getElementById("developerName");

    const developerTitle =
        document.getElementById("developerTitle");

    const developerDescription =
        document.getElementById("developerDescription");

    const developerVision =
        document.getElementById("developerVision");

    if (developerName) {
        developerName.textContent =
            CONFIG.developer.name;
    }

    if (developerTitle) {
        developerTitle.textContent =
            CONFIG.developer.title;
    }

    if (developerDescription) {
        developerDescription.textContent =
            CONFIG.developer.description;
    }

    if (developerVision) {
        developerVision.textContent =
            CONFIG.developer.vision;
    }


    /* =========================
       MISSIONS
    ========================= */

    const missionContainer =
        document.getElementById("missionContainer");

    if (
        missionContainer &&
        CONFIG.developer.missions
    ) {

        missionContainer.innerHTML = "";

        CONFIG.developer.missions.forEach(
            mission => {

                const item =
                    document.createElement("div");

                item.textContent =
                    mission;

                missionContainer.appendChild(item);

            }
        );

    }

}