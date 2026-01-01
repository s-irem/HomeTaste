// siparis.js
async function veritabaninaEkle(urun_id, fiyat) {
    try {
        const cevap = await fetch('/sepete-ekle', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                urun_id: urun_id, 
                fiyat: fiyat 
            })
        });

        const sonuc = await cevap.json();
        if (sonuc.basarili) {
            alert("Ürün veritabanındaki sepetine eklendi!");
            // Burada sağ taraftaki sepet listesini yenileyecek fonksiyonu çağıracağız
        }
    } catch (hata) {
        console.error("Bağlantı hatası:", hata);
    }
}

// Event Listener'ı güncelle
document.addEventListener("click", e => {
    if (e.target.classList.contains("add-btn")) {
        const urunId = e.target.dataset.id; // HTML'de data-id eklemiştik
        const fiyat = e.target.dataset.fiyat;
        veritabaninaEkle(urunId, fiyat);
    }
});

document.querySelectorAll(".cat-card").forEach(kategoriKarti => {
    kategoriKarti.addEventListener("click", () => {

        document.querySelectorAll(".cat-card")
            .forEach(kart => kart.classList.remove("active"));

        kategoriKarti.classList.add("active");

        const secilenKategori = kategoriKarti.dataset.kategori;

        document.querySelectorAll(".food-card").forEach(urunKarti => {
            const urunKategorisi =
                urunKarti.querySelector(".food-cat-tag").innerText;

            if (secilenKategori == "Hepsi" || secilenKategori == urunKategorisi) {
                urunKarti.style.display = "block";
            } else {
                urunKarti.style.display = "none";
            }
        });
    });
});



// "Siparişi Tamamla" butonuna tıklandığında ödeme sayfasına git
document.querySelector(".cart-btn").addEventListener("click", () => {
    window.location.href = "/odeme";
});

// Event Listener Güncelleme
document.addEventListener("click", e => {
    if (e.target.classList.contains("add-btn")) {
        const dataset = e.target.dataset;
        sepeteEkle(dataset.id, dataset.ad, Number(dataset.fiyat));
    }
});