/* =========================
   WORLDLINK LOGIN SYSTEM
========================= */


/* =========================
   SHOW LOGIN
========================= */

function showLogin() {

    document
        .getElementById("loginForm")
        .classList.remove("hidden");

    document
        .getElementById("signupForm")
        .classList.add("hidden");


    document
        .getElementById("loginTab")
        .classList.add("active");

    document
        .getElementById("signupTab")
        .classList.remove("active");
}


/* =========================
   SHOW SIGNUP
========================= */

function showSignup() {

    document
        .getElementById("signupForm")
        .classList.remove("hidden");

    document
        .getElementById("loginForm")
        .classList.add("hidden");


    document
        .getElementById("signupTab")
        .classList.add("active");

    document
        .getElementById("loginTab")
        .classList.remove("active");
}


/* =========================
   CHECK URL
========================= */

const params =
    new URLSearchParams(
        window.location.search
    );


if (
    params.get("signup") === "true"
) {

    showSignup();

}


/* =========================
   LOGIN
========================= */

function loginUser(event) {

    event.preventDefault();


    const email =
        document
        .getElementById("loginEmail")
        .value
        .trim();


    const password =
        document
        .getElementById("loginPassword")
        .value;


    if (!email || !password) {

        showMessage(
            "Please enter your email and password."
        );

        return;
    }


    /*
        TEMPORARY FRONT-END LOGIN

        Later we will connect this
        to a real database.
    */


    localStorage.setItem(
        "worldlinkLoggedIn",
        "true"
    );


    localStorage.setItem(
        "worldlinkEmail",
        email
    );


    showMessage(
        "Login successful! Welcome to WORLDLINK 🌍"
    );


    setTimeout(function () {

        window.location.href =
            "profile.html";

    }, 1000);

}


/* =========================
   SIGN UP
========================= */

function signupUser(event) {

    event.preventDefault();


    const name =
        document
        .getElementById("signupName")
        .value
        .trim();


    const email =
        document
        .getElementById("signupEmail")
        .value
        .trim();


    const password =
        document
        .getElementById("signupPassword")
        .value;


    const confirmPassword =
        document
        .getElementById("confirmPassword")
        .value;


    if (
        password !==
        confirmPassword
    ) {

        showMessage(
            "Passwords do not match."
        );

        return;
    }


    if (password.length < 6) {

        showMessage(
            "Password must contain at least 6 characters."
        );

        return;
    }


    /*
        TEMPORARY ACCOUNT

        This is only for testing
        the front-end flow.
    */


    localStorage.setItem(
        "worldlinkLoggedIn",
        "true"
    );


    localStorage.setItem(
        "worldlinkName",
        name
    );


    localStorage.setItem(
        "worldlinkEmail",
        email
    );


    showMessage(
        "Account created successfully! 🎉"
    );


    setTimeout(function () {

        window.location.href =
            "profile.html";

    }, 1000);

}


/* =========================
   GOOGLE BUTTON
========================= */

function googleLogin() {

    showMessage(
        "Google login will be connected later."
    );

}


/* =========================
   MESSAGE
========================= */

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


    setTimeout(function () {

        message.classList.remove(
            "show"
        );

    }, 2500);

}