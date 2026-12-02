
$(document).ready(function() {

    let karty = [];
    const kolory = ["kier", "karo", "trefl", "pik"];
    const wartosci = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14"];

    let etapGry = 1;
    let pierwszyIndex = null;
    let drugiIndex = null;

    function stworzTalie() {
        karty = [];

        for (let i = 0; i < kolory.length; i++) {
            for (let j = 0; j < wartosci.length; j++) {
                karty.push(wartosci[j] + "_" + kolory[i] + ".png");
            }
        }
    }

    $('.hidden-panel').hide();
    $('.right-panel').hide();

    $('#wybor2, #text2, #wybor3, #text3 ,#wybor4, #text4').hide();
    $('#textprzegranej').hide();
    $('#procent_here').text("100%");
    $('#procent_nextlevel').text("50%");

    $('#start-form').on('submit', function(e) {
        e.preventDefault();

        let name = $('#player-name').val().trim();

        if (name.length < 3) {
            $('#error-msg').show();
        } else {
            $('#error-msg').hide();
            $('#display-name').text(name);

            $('#start-screen').hide();
            $('#game-screen').show();

            $('.hidden-panel').show();
            $('.right-panel').show();

            resetujGre();
        }
    });

    function resetujGre() {
        $('#board img').remove();

        $('#wybor, #text').show();
        $('#wybor2, #text2').hide();
        $('#wybor3, #text3').hide();
        $('#wybor4, #text4').hide();
        $('#textprzegranej').hide();
        $('#textwygranej').hide();
        

        etapGry = 1;
        pierwszyIndex = null;
        drugiIndex = null;

        stworzTalie();
    }

    function przegrana() {
        let loses = parseInt($('#loses').text()) || 0;

        $('#loses').text(loses + 1);
        $('#levels').text("1");
        $('#procent_here').text("100%");
        $('#procent_nextlevel').text("50%");
        $('#wybor, #text').hide();
        $('#wybor2, #text2').hide();
        $('#wybor3, #text3').hide();
        $('#wybor4, #text4').hide();
        $('#textprzegranej').show();
    }

    $('.taliakart img').off('click').on('click', function() {

        if ($('#textprzegranej').is(':visible') ||$('#textwygranej').is(':visible') ) {
            resetujGre();
            return;
        }

        if (karty.length === 0) {
            alert("Koniec kart w talii!");
            return;
        }

        let losowyIndex = Math.floor(Math.random() * karty.length);
        let nazwaKarty = karty[losowyIndex];

        let podzial = nazwaKarty.split("_");

        let wartoscKarty = podzial[0];
        let kolorKarty = podzial[1].replace(".png", "");

        karty.splice(losowyIndex, 1);

        let aktualnyIndex = wartosci.indexOf(wartoscKarty);

        let obrazek = $('<img>')
            .attr('src', '../taliakart/' + nazwaKarty)
            .attr('alt', 'Karta')
            .addClass('karta-wylosowana');

        let ostatniaKarta = $('#board .karta-wylosowana').last();

        if (ostatniaKarta.length > 0) {
            ostatniaKarta.after(obrazek);
        } else {
            $('#wybor').before(obrazek);
        }

        let score = parseInt($('#score').text()) || 0;
        let wins = parseInt($('#wins').text()) || 0;


        if (etapGry === 1) {

            let wybranyKolor = $('#wybor').val();

            let czyCzerwony = kolorKarty === "kier" || kolorKarty === "karo";

            let czyCzarny =  kolorKarty === "trefl" || kolorKarty === "pik";

            let wygrana =
                (wybranyKolor === "czerwony" && czyCzerwony) ||
                (wybranyKolor === "czarny" && czyCzarny);

            if (wygrana) {

                $('#score').text(score + 100);
                $('#wins').text(wins + 1);
                $('#levels').text("2")
                $('#procent_here').text("72,34%");
                $('#procent_nextlevel').text("36,17%");
                pierwszyIndex = aktualnyIndex;

                etapGry = 2;

                $('#wybor, #text').hide();
                $('#wybor2, #text2').show();

            } else {
                przegrana();
            }
        }

        

        else if (etapGry === 2) {

            let wyborGracza = $('#wybor2').val();

            let wygrana = false;

            if ( wyborGracza === "wyzsza" && aktualnyIndex > pierwszyIndex ) {
                wygrana = true;

            } else if ( wyborGracza === "nizsza" && aktualnyIndex < pierwszyIndex) {
                wygrana = true;
            }

            if (wygrana) {

                $('#score').text(score + 100);
                $('#wins').text(wins + 1);
                $('#levels').text("3")
                $('#procent_here').text("62,90%");
                $('#procent_nextlevel').text("22,75%");
                drugiIndex = aktualnyIndex;

                etapGry = 3;

                $('#wybor2, #text2').hide();
                $('#wybor3, #text3').show();

            } else {
                przegrana();
            }
        }


        else if (etapGry === 3) {

            let wyborGracza = $('#wybor3').val();

            let minIndex = Math.min(pierwszyIndex, drugiIndex);
            let maxIndex = Math.max(pierwszyIndex, drugiIndex);

            let wygrana = false;

            if (wyborGracza === "na_zewnatrz" && (aktualnyIndex < minIndex || aktualnyIndex > maxIndex)) {
                wygrana = true;

            } else if (wyborGracza === "w_srodku" && aktualnyIndex > minIndex && aktualnyIndex < maxIndex) {
                wygrana = true;
            }

            if (wygrana) {

                $('#score').text(score + 100);
                $('#wins').text(wins + 1);
                $('#levels').text("4")
                $('#procent_here').text("26,67%");
                $('#procent_nextlevel').text("6,07%");
                etapGry = 4;

                $('#wybor3, #text3').hide();
                $('#wybor4, #text4').show();

            } else {
                przegrana();
            }
        }
        else if(etapGry === 4) {

            let wybranyKolor = $('#wybor4').val();

            let czykaro = kolorKarty === "karo";

            let czykier =  kolorKarty === "kier";

            let czytrefl =  kolorKarty === "trefl" ;

            let czypik =  kolorKarty ===  "pik";

            let wygrana =
                (wybranyKolor === "karo" && czykaro) ||
                (wybranyKolor === "kier" && czykier) ||
                (wybranyKolor === "trefl" && czytrefl)||
                (wybranyKolor === "pik" && czypik);

            if (wygrana) {

                $('#score').text(score + 100);
                $('#wins').text(wins + 1);
                $('#levels').text("5 ostatni")
                etapGry = 5;

                $('#wybor, #text').hide();
                $('#wybor2, #text2').hide();
                $('#wybor3, #text3').hide();
                $('#wybor4, #text4').hide();
                $('#textwygranej').slideDown();

            } else {
                przegrana();
            }
        }

    });

});
