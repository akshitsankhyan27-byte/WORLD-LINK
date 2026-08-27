/* =========================
   PROFILE PHOTO
========================= */

const photoInput =
    document.getElementById("photoInput");

const photoPreview =
    document.getElementById("photoPreview");

const photoText =
    document.getElementById("photoText");


photoInput.addEventListener(
    "change",
    function () {

        const file = this.files[0];

        if (!file) return;


        if (file.size > 5 * 1024 * 1024) {

            showMessage(
                "Photo must be smaller than 5 MB."
            );

            return;
        }


        const reader =
            new FileReader();


        reader.onload = function (event) {

            photoPreview.innerHTML =
                `<img src="${event.target.result}">`;

        };


        reader.readAsDataURL(file);

    }
);


/* =========================
   BIO COUNTER
========================= */

const bio =
    document.getElementById("bio");

const counter =
    document.getElementById("counter");


bio.addEventListener(
    "input",
    function () {

        counter.textContent =
            this.value.length;

    }
);


/* =========================
   SELECTABLE CHIPS
========================= */

document
    .querySelectorAll(
        ".chips button, .interest-grid button"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            function () {

                this.classList.toggle(
                    "selected"
                );

            }
        );

    });


/* =========================
   CONTINUE
========================= */

function continueProfile() {

    const name =
        document.getElementById(
            "name"
        ).value.trim();


    const country =
        document.getElementById(
            "country"
        ).value;


    const bioText =
        document.getElementById(
            "bio"
        ).value.trim();


    if (!name) {

        showMessage(
            "Please enter your display name."
        );

        return;
    }


    if (!country) {

        showMessage(
            "Please select your country."
        );

        return;
    }


    if (!bioText) {

        showMessage(
            "Please write a short bio."
        );

        return;
    }


    /*
       For now this is front-end only.

       Later we will save this information
       to the WORLDLINK database.
    */


    showMessage(
        "Profile saved! Next: choose who you want to meet 🌍"
    );


   setTimeout(function () {

    window.location.href = "preferences.html";

}, 1500);

}


/* =========================
   BACK
========================= */

function goBack() {

    window.history.back();

}


/* =========================
   MESSAGE
========================= */

function showMessage(text) {

    const message =
        document.getElementById(
            "message"
        );

    message.textContent = text;

    message.classList.add("show");


    setTimeout(function () {

        message.classList.remove(
            "show"
        );

    }, 2500);

}