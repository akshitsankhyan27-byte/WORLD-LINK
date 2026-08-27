document.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", () => {

        if(
            button.innerText.includes("Find") ||
            button.innerText.includes("Join")
        ){

            alert(
                "Welcome to WORLDLINK 🌍\n\n" +
                "The matching system will connect you " +
                "with someone from around the world."
            );

        }

    });

});

























