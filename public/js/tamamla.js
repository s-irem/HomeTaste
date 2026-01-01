function siparisNumarasiUret() {
    let tarih = new Date();
    let yil = tarih.getFullYear();
    let ay = String(tarih.getMonth() + 1).padStart(2, '0');
    let gun = String(tarih.getDate()).padStart(2, '0');

    let saat = String(tarih.getHours()).padStart(2, '0');
    let dakika = String(tarih.getMinutes()).padStart(2, '0');
    let saniye = String(tarih.getSeconds()).padStart(2, '0');

    let rastgeleSayi = Math.floor(1000 + Math.random() * 9000);


    let siparisNumarasi = `${yil}${ay}-${saat}${dakika}${saniye}-${rastgeleSayi}`;
    return siparisNumarasi;
}

document.addEventListener("DOMContentLoaded", function () {
    const siparisSpan = document.getElementById("siparis_numarasi");
    if (siparisSpan) {
        const yeniNo = siparisNumarasiUret();
        siparisSpan.innerText = yeniNo;
        
        // Mühendislik Notu: Normalde burada fetch ile 
        // veritabanına "Sipariş Tamamlandı" kaydı atılır.
    }
});
     