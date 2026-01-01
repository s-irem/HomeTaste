
document.querySelectorAll(".cat-card").forEach(kategoriKarti => {
    kategoriKarti.addEventListener("click", () => {
        document.querySelectorAll(".cat-card").forEach(kart => kart.classList.remove("active"));
        kategoriKarti.classList.add("active");

        const secilenKategori = kategoriKarti.dataset.kategori;

        document.querySelectorAll(".food-card").forEach(urunKarti => {
            const urunKategorisi = urunKarti.querySelector(".food-cat-tag").innerText;

            if (secilenKategori == "Hepsi" || secilenKategori == urunKategorisi) {
                urunKarti.style.display = "block";
            } else {
                urunKarti.style.display = "none";
            }
        });
    });
});

async function veritabaninaEkle(buton) {
    const urun_id = buton.dataset.id;
    const fiyat = buton.dataset.fiyat;
    const musteri_id = 1;

    try {
        const response = await fetch('/sepete-ekle', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ urun_id, fiyat, musteri_id })
        });

        const data = await response.json();
        if (data.basarili) {
            window.location.reload(); 
        }
    } catch (err) {
        console.error("Sepete ekleme hatası:", err);
    }
}

async function adetDegistir(urunId, islem) {
    const musteri_id = 1; 

    try {
        const response = await fetch("/sepet-adet", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ urun_id: urunId, islem: islem, musteri_id: musteri_id })
        });

        const data = await response.json();
        if (data.basarili) {
            window.location.reload(); 
        }
    } catch (error) {
        console.error("Adet güncelleme hatası:", error);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    let genelToplam = 0;
    const fiyatlar = document.querySelectorAll(".item-fiyat");
    
    fiyatlar.forEach(span => {
        const deger = parseFloat(span.innerText);
        if (!isNaN(deger)) {
            genelToplam += deger;
        }
    });

    const toplamElementi = document.getElementById("sepetToplam");
    if (toplamElementi) {
        toplamElementi.innerText = genelToplam.toFixed(2) + " ₺";
    }
});
const cartBtn = document.querySelector(".cart-btn");
if (cartBtn) {
    cartBtn.addEventListener("click", () => {
        window.location.href = "/odeme";
    });
}