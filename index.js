const macOzeti = (evSahibiTakim, deplesmanTakimi) => {
  const array = [];
  let evSahibiTakimSkor = 0;
  let deplesmanTakimSkor = 0;
  const skor = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);
  for (let i = 1; i < 5; i++) {
    evSahibiTakimSkor = evSahibiTakimSkor + skor(12, 26);
    deplesmanTakimSkor = deplesmanTakimSkor + skor(12, 26);
    array.push(
      `${i}. Periyot: ${evSahibiTakim} ${evSahibiTakimSkor} - ${deplesmanTakimi} ${deplesmanTakimSkor}`
    );
  }
  if (evSahibiTakimSkor > deplesmanTakimSkor) {
    array.push(
      `Maç Sonucu: ${evSahibiTakim} ${evSahibiTakimSkor} - ${deplesmanTakimSkor} kazandı`
    );
  } else if (evSahibiTakimSkor < deplesmanTakimSkor) {
    array.push(
      `Maç Sonucu: ${deplesmanTakimi} ${deplesmanTakimSkor} - ${evSahibiTakimSkor} kazandı`
    );
  } else {
    array.push(
      `Maç ${evSahibiTakimSkor} - ${deplesmanTakimSkor} ile uzatmalara gitti`
    );
  }
  return array;
};


// // Örnek kullanım: Fenerbahçe ve Anadolu Efes arasında bir maç simüle edin
//     const macSonuclari = macOzeti('Fenerbahçe', 'Anadolu Efes');

//     // Maç özetini konsola yazdırın
//     macSonuclari.forEach(line => console.log(line));