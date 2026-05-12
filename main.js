let scelta;

do {
    scelta = Number(prompt('inserisci il numero in base alla bevanda desiderata: 1 - acqua, 2 - coca cola, 3 - araanciata'));

    switch (scelta) {
        case 1:
            console.log('hai scelto acqua');
            break;
        case 2:
            console.log('hai scelto coca cola');
            break;
        case 3:
            console.log('hai scelto aranciata');
            break;
        default:
            console.log('scelta non valida, riprova');
    }
} while (scelta < 1 || scelta > 3);