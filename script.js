butt = document.getElementById("przycisk")
div = document.getElementById("element_div")
span = document.getElementById("element_span")
opis = document.getElementById("opis")

div.addEventListener("click", function() {
    opis.innerHTML = this.id;
})

span.addEventListener("click", function() {
    opis.innerHTML = this.id;
})
butt.addEventListener("click", function() {
    opis.innerHTML = this.id;
})