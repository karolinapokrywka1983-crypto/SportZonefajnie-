function pokazDiete(id) {

    let wszystkieDiety = document.querySelectorAll(".dieta");

    wszystkieDiety.forEach(function(dieta) {
        dieta.style.display = "none";
    });

    let wybranaDieta = document.getElementById(id);

    if (wybranaDieta) {
        wybranaDieta.style.display = "block";
    }

}