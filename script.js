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

    // 3. Contact Form: Validation, Preview & WhatsApp Send
    // IMPORTANT: replace the X's below with the shop's real WhatsApp number (digits only, with 91 first).
    const WHATSAPP_NUMBER = "91XXXXXXXXXX";

    const validateBtn = document.getElementById("validate-btn");
    const sendBtn = document.getElementById("send-btn");
    const feedbackBox = document.getElementById("form-feedback");

    function checkInquiry() {
        const nameValue = document.getElementById("customer-name").value.trim();
        const emailValue = document.getElementById("customer-email").value.trim();
        const phoneValue = document.getElementById("customer-phone").value.trim();
        const notesValue = document.getElementById("design-notes").value.trim();
        const liningCheckbox = document.getElementById("need-lining");
        const garmentRadios = document.querySelectorAll("input[name='garmentType']");

        let selectedGarment = "Blouse";
        for (let i = 0; i < garmentRadios.length; i++) {
            if (garmentRadios[i].checked) {
                selectedGarment = garmentRadios[i].value;
            }
        }

        feedbackBox.classList.remove("hidden-box");

        let error = "";
        if (nameValue.length < 2) {
            error = "Please enter your name (at least 2 characters).";
        } else if (emailValue.indexOf("@") === -1 || emailValue.indexOf(".") === -1) {
            error = "Please enter a valid email address.";
        } else if (phoneValue.length < 10) {
            error = "Please enter a valid 10-digit phone number.";
        } else if (notesValue.length < 5) {
            error = "Please add a short note about your fabric or design (at least 5 characters).";
        }

        if (error !== "") {
            feedbackBox.classList.add("feedback-error");
            feedbackBox.textContent = error;
            return null;
        }

        let liningText = "No extra fabric needed";
        if (liningCheckbox.checked) {
            liningText = "Needs lining or shop fabric";
        }

        feedbackBox.classList.remove("feedback-error");
        return { name: nameValue, email: emailValue, phone: phoneValue, garment: selectedGarment, lining: liningText, notes: notesValue };
    }

    if (validateBtn && feedbackBox) {
        validateBtn.addEventListener("click", function () {
            const data = checkInquiry();
            if (data) {
                feedbackBox.textContent = `Ready to send! Summary for ${data.name}: ${data.garment} (${data.lining}) — "${data.notes}". Click "Send on WhatsApp" to complete your inquiry.`;
            }
        });
    }

    if (sendBtn && feedbackBox) {
        sendBtn.addEventListener("click", function () {
            const data = checkInquiry();
            if (!data) {
                return;
            }
            const message = "Hello Thread & Needle, I would like to inquire about stitching.\n" +
                "Name: " + data.name + "\n" +
                "Phone: " + data.phone + "\n" +
                "Email: " + data.email + "\n" +
                "Item: " + data.garment + " (" + data.lining + ")\n" +
                "Notes: " + data.notes;
            window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message), "_blank");
        });
    }
});
