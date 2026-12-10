dialogRef.addEventListener("close", () => {
    document.body.style.overflow = "auto";
});

document.getElementById("close-card").addEventListener("click", () => {
    dialogRef.close();
});

dialogRef.addEventListener("click", (event) => {
    if (event.target === dialogRef) {
        dialogRef.close();
    } else {
        event.stopPropagation();
    }
});