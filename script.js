function searchNotes() {
    let input = document.getElementById("search").value.toLowerCase();
    let list = document.getElementById("notesList").getElementsByTagName("li");

    for (let i = 0; i < list.length; i++) {
        let text = list[i].textContent.toLowerCase();
        if (text.includes(input)) {
            list[i].style.display = "";
        } else {
            list[i].style.display = "none";
        }
    }
}