document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile Navigation Menu Toggle
    const menuToggle = document.getElementById("menu-toggle");
    const navbar = document.getElementById("navbar");

    if (menuToggle && navbar) {
        menuToggle.addEventListener("click", function () {
            navbar.classList.toggle("open");
            if (navbar.classList.contains("open")) {
                menuToggle.textContent = "Close";
            } else {
                menuToggle.textContent = "Menu";
            }
        });
    }

    // 2. Interactive Photo Gallery on About Page
    const galleryMainImg = document.getElementById("gallery-main-img");
    const galleryCaption = document.getElementById("gallery-caption");
    const prevBtn = document.getElementById("prev-slide");
    const nextBtn = document.getElementById("next-slide");
    const thumbs = document.querySelectorAll(".thumb-img");

    if (galleryMainImg && galleryCaption && prevBtn && nextBtn && thumbs.length > 0) {
        const slides = [
            {
                src: "images/gallery-1.png",
                alt: "Detailed hand-finished blouse back neckline",
                caption: "Custom Embroidered Saree Blouse — Neat piping and comfortable fit"
            },
            {
                src: "images/gallery-2.png",
                alt: "Tailored cotton kurti with front button placket",
                caption: "Daily Wear Cotton Kurti — Breathable stitching for all-day ease"
            },
            {
                src: "images/gallery-3.png",
                alt: "Traditional pleated silk lehenga with gold border",
                caption: "Traditional Silk Lehenga — Crisp pleats and custom waist finishing"
            },
            {
                src: "images/gallery-4.png",
                alt: "Folded handloom sarees and unstitched dress materials",
                caption: "In-Store Sarees & Dress Materials — Matching fabrics ready to stitch"
            }
        ];

        let currentIndex = 0;

        function updateGallery(index) {
            galleryMainImg.setAttribute("src", slides[index].src);
            galleryMainImg.setAttribute("alt", slides[index].alt);
            galleryCaption.textContent = slides[index].caption;

            for (let i = 0; i < thumbs.length; i++) {
                thumbs[i].classList.remove("active-thumb");
            }
            thumbs[index].classList.add("active-thumb");
        }

        nextBtn.addEventListener("click", function () {
            currentIndex = (currentIndex + 1) % slides.length;
            updateGallery(currentIndex);
        });

        prevBtn.addEventListener("click", function () {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateGallery(currentIndex);
        });

        for (let i = 0; i < thumbs.length; i++) {
            thumbs[i].addEventListener("click", function () {
                currentIndex = i;
                updateGallery(currentIndex);
            });
        }
    }

    // 3. Contact Form Validation & Inquiry Preview on Contact Page
    const validateBtn = document.getElementById("validate-btn");
    const feedbackBox = document.getElementById("form-feedback");

    if (validateBtn && feedbackBox) {
        validateBtn.addEventListener("click", function () {
            const nameInput = document.getElementById("customer-name");
            const emailInput = document.getElementById("customer-email");
            const phoneInput = document.getElementById("customer-phone");
            const notesInput = document.getElementById("design-notes");
            const liningCheckbox = document.getElementById("need-lining");
            const garmentRadios = document.querySelectorAll("input[name='garmentType']");

            const nameValue = nameInput.value.trim();
            const emailValue = emailInput.value.trim();
            const phoneValue = phoneInput.value.trim();
            const notesValue = notesInput.value.trim();

            let selectedGarment = "Blouse";
            for (let i = 0; i < garmentRadios.length; i++) {
                if (garmentRadios[i].checked) {
                    selectedGarment = garmentRadios[i].value;
                }
            }

            feedbackBox.classList.remove("hidden-box");

            if (nameValue.length < 2) {
                feedbackBox.classList.add("feedback-error");
                feedbackBox.textContent = "Please enter your name (at least 2 characters).";
                return;
            }

            if (emailValue.indexOf("@") === -1 || emailValue.indexOf(".") === -1) {
                feedbackBox.classList.add("feedback-error");
                feedbackBox.textContent = "Please enter a valid email address.";
                return;
            }

            if (phoneValue.length < 10) {
                feedbackBox.classList.add("feedback-error");
                feedbackBox.textContent = "Please enter a valid 10-digit phone number.";
                return;
            }

            if (notesValue.length < 5) {
                feedbackBox.classList.add("feedback-error");
                feedbackBox.textContent = "Please add a short note about your fabric or design (at least 5 characters).";
                return;
            }

            let liningText = "No extra fabric needed";
            if (liningCheckbox.checked) {
                liningText = "Needs lining or shop fabric";
            }

            feedbackBox.classList.remove("feedback-error");
            feedbackBox.textContent = `Ready to send! Summary for ${nameValue}: ${selectedGarment} (${liningText}) — "${notesValue}". Click "Send via Email App" to complete your inquiry.`;
        });
    }
});