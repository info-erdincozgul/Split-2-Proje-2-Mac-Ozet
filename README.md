# Basketbol Maçı Simülatörü
## Proje Hakkında
Bu JavaScript projesi, iki basketbol takımı arasında sanal bir maçın periyot skorlarını ve maç sonucunu simüle eder. Her periyotta takımlar rastgele sayılarla skor üretir ve maç sonunda toplam skorlara göre kazanan belirlenir veya maçın uzatmalara gidip gitmediği belirtilir.
## Nasıl Çalıştırılır?
Bu basketbol simülatörünü kullanmak için aşağıdaki adımları izleyin:
1. Bu projeyi bilgisayarınıza indirin veya kopyalayın.
2. index.js (veya ana JavaScript dosyanızın adı) dosyasını tercih ettiğiniz bir kod düzenleyici (örneğin, VS Code) ile açın.
3. macOzeti() fonksiyonunu çağırırken ev sahibi takımın adını ve deplasman takımının adını argüman olarak verin.
    ```
    JavaScript

    // Örnek kullanım: Fenerbahçe ve Anadolu Efes arasında bir maç simüle edin
    const macSonuclari = macOzeti('Fenerbahçe', 'Anadolu Efes');

    // Maç özetini konsola yazdırın
    macSonuclari.forEach(line => console.log(line));
    ```
4. Kodu çalıştırmak için:
    Node.js ile: Bilgisayarınızda Node.js yüklüyse, dosyanın olduğu klasörde komut istemcisini (CMD veya Terminal) açın ve node index.js yazıp Enter'a basın.
Maçın periyot skorları ve sonucu adım adım konsola yazdırılacaktır.
## Örnek Çıktı
Yukarıdaki örnek kullanım ('Fenerbahçe', 'Anadolu Efes') ile çalıştırıldığında, rastgele skorlara bağlı olarak aşağıdaki gibi bir çıktı alabilirsiniz:
    ```
    1. Periyot: Fenerbahçe 20 - Anadolu Efes 22
    2. Periyot: Fenerbahçe 45 - Anadolu Efes 40
    3. Periyot: Fenerbahçe 68 - Anadolu Efes 65
    4. Periyot: Fenerbahçe 92 - Anadolu Efes 89
    Maç Sonucu: Fenerbahçe 92 - 89 kazandı
    Not: Skorlar rastgele olduğu için her çalıştırmada farklı sonuçlar alabilirsiniz.
    ```
## Kazanımlar
Bu proje aşağıdaki JavaScript konularının pratik kullanımını göstermektedir:
* Arrow Fonksiyonlar: Fonksiyonları daha kısa ve okunaklı bir şekilde tanımlama.
* Değişkenler: Takım skorları ve periyot bilgilerini saklama.
* Döngüler (for): Her periyot için skorları tekrar tekrar hesaplama.
* Rastgele Sayı Üretimi: Gerçekçi olmayan ama değişken skorlar oluşturma (Math.random(), Math.floor()).
* Dizi Manipülasyonları: Maç özetini bir diziye ekleme (push).
* Koşullu İfadeler (if-else if-else): Maç sonucunu (galibiyet, mağlubiyet, uzatma) belirleme.