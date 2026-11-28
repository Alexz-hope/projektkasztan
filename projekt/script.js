$(document).ready(function() {

    let karty = [];
    const kolory = ["kier", "karo", "trefl", "pik"];
    const wartosci = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14"];
    
    let etapGry = 1;
    let poprzedniIndex = null;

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
    $('#wybor2').hide();
    $('#text2').hide();
    $('#textprzegranej').hide();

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
        $('#wybor').show();
        $('#text').show();
        $('#wybor2').hide();
        $('#text2').hide();
        $('#textprzegranej').hide();

        etapGry = 1;
        poprzedniIndex = null;
        stworzTalie();
    }

    function przegrana() {
        let loses = parseInt($('#loses').text()) || 0;
        $('#loses').text(loses + 1);

        $('#wybor').hide();
        $('#text').hide();
        $('#wybor2').hide();
        $('#text2').hide();
        $('#textprzegranej').show();
    }

    $('.taliakart img').off('click').on('click', function() {

        if ($('#textprzegranej').is(':visible')) {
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

        let obrazek = $('<img>').attr('src', '../taliakart/' + nazwaKarty).attr('alt', 'Karta').addClass('karta-wylosowana');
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
            let czyCzerwony = (kolorKarty === "kier" || kolorKarty === "karo");
            let czyCzarny = (kolorKarty === "trefl" || kolorKarty === "pik");

            let wygrana = (wybranyKolor === "czerwony" && czyCzerwony) || (wybranyKolor === "czarny" && czyCzarny);

            if (wygrana) {
                $('#score').text(score + 100);
                $('#wins').text(wins + 1);

                poprzedniIndex = wartosci.indexOf(wartoscKarty);
                etapGry = 2;

                $('#wybor').hide();
                $('#text').hide();
                $('#wybor2').show();
                $('#text2').show();
            } else {
                przegrana();
            }
        }

        else if (etapGry === 2) {
            let wyborGracza = $('#wybor2').val();
            let aktualnyIndex = wartosci.indexOf(wartoscKarty);

            let wygrana = false;
            if (wyborGracza === "wyzsza" && aktualnyIndex > poprzedniIndex) {
                wygrana = true;
            } else if (wyborGracza === "nizsza" && aktualnyIndex < poprzedniIndex) {
                wygrana = true;
            }

            if (wygrana) {
                $('#score').text(score + 100);
                $('#wins').text(wins + 1);
                poprzedniIndex = aktualnyIndex;
            } else {
                przegrana();
            }
        }

    });

});