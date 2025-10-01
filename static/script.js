document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("nameInput");
    const preview = document.getElementById("preview");

    input.addEventListener("input", () => {
        if (input.value) {
            preview.textContent = `入力中: ${input.value}`;
        } else {
            preview.textContent = "";
        }
    });
});

