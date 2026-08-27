/* ==================================
   WORLDLINK STEP 4
   PREFERENCES
================================== */


/* ================================
   COUNTRY SELECTION
================================ */

const countryButtons =
    document.querySelectorAll(".country");

const selectedCountry =
    document.getElementById("selectedCountry");


countryButtons.forEach(button => {

    button.addEventListener("click", function () {

        countryButtons.forEach(item => {

            item.classList.remove("selected");

        });


        this.classList.add("selected");


        selectedCountry.textContent =
            this.dataset.country;

    });

});


/* ================================
   COUNTRY SEARCH
================================ */

const search =
    document.getElementById("countrySearch");


search.addEventListener("input", function () {

    const value =
        this.value.toLowerCase();


    countryButtons.forEach(button => {

        const name =
            button.dataset.country.toLowerCase();


        if (name.includes(value)) {

            button.style.display = "flex";

        } else {

            button.style.display = "none";

        }

    });

});


/* ================================
   LANGUAGE
================================ */

const languageButtons =
    document.querySelectorAll(
        ".language-grid button"
    );


const selectedLanguage =
    document.getElementById(
        "selectedLanguage"
    );


languageButtons.forEach(button => {

    button.addEventListener("click", function () {

        languageButtons.forEach(item => {

            item.classList.remove(
                "selected"
            );

        });


        this.classList.add("selected");


        selectedLanguage.textContent =
            this.dataset.language;

    });

});


/* ================================
   CHAT TYPE
================================ */

const chatButtons =
    document.querySelectorAll(
        ".chat-option"
    );


const selectedChat =
    document.getElementById(
        "selectedChat"
    );


chatButtons.forEach(button => {

    button.addEventListener("click", function () {

        chatButtons.forEach(item => {

            item.classList.remove(
                "selected"
            );

        });


        this.classList.add("selected");


        const type =
            this.dataset.chat;


        if (type === "text") {

            selectedChat.textContent =
                "Text Chat";

        }

        else if (type === "video") {

            selectedChat.textContent =
                "Video Chat";

        }

        else {

            selectedChat.textContent =
                "Both";

        }

    });

});


/* ================================
   INTERESTS
================================ */

const interestButtons =
    document.querySelectorAll(
        ".interests button"
    );


interestButtons.forEach(button => {

    button.addEventListener("click", function () {

        this.classList.toggle(
            "selected"
        );

    });

});


/* ================================
   TRANSLATION
================================ */

const translation =
    document.getElementById(
        "translation"
    );


const translationStatus =
    document.getElementById(
        "translationStatus"
    );


translation.addEventListener(
    "change",
    function () {

        if (this.checked) {

            translationStatus.textContent =
                "Enabled";

        } else {

            translationStatus.textContent =
                "Disabled";

        }

    }
);


/* ================================
   START MATCHING
================================ */

function startMatching() {

    const country =
        selectedCountry.textContent;


    const language =
        selectedLanguage.textContent;


    const interests =
        document.querySelectorAll(
            ".interests button.selected"
        );


    if (interests.length === 0) {

        showMessage(
            "Select at least one interest."
        );

        return;
    }


    /*
       Save preferences temporarily.

       Later this will be saved
       to the WORLDLINK database.
    */

    const preferences = {

        country: country,

        language: language,

        chat:
            selectedChat.textContent,

        translation:
            translation.checked,

        interests:
            Array.from(interests).map(
                item => item.dataset.interest
            )

    };


    localStorage.setItem(
        "worldlinkPreferences",
        JSON.stringify(preferences)
    );


    showMessage(
        "Preferences saved! Finding your match 🌍"
    );


    setTimeout(() => {

        /*
           STEP 5

           Matching page
        */

        window.location.href =
            "matching.html";

    }, 1200);

}


/* ================================
   BACK
================================ */

function goBack() {

    window.history.back();

}


/* ================================
   MESSAGE
================================ */

function showMessage(text) {

    const message =
        document.getElementById(
            "message"
        );


    message.textContent =
        text;


    message.classList.add(
        "show"
    );


    setTimeout(() => {

        message.classList.remove(
            "show"
        );

    }, 2500);

}