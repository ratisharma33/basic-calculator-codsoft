const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let expression = "";

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.innerText;

        // Clear
        if (value === "C") {
            expression = "";
            display.value = "";
        }

        // Equal
        else if (value === "=") {
            try {
                expression = eval(expression);
                display.value = expression;
            } catch {
                display.value = "Error";
                expression = "";
            }
        }

        // Numbers & Operators
        else {
            expression += value;
            display.value = expression;
        }
    });
});
