// Sayfa yüklendiğinde çalışacak ana fonksiyon
document.addEventListener('DOMContentLoaded', function() {
    
    // HTML Elemanlarını Değişkenlere Atama
    const rolSecenekleri = document.querySelectorAll('input[name="kullaniciRolu"]');
    const formunKendisi = document.getElementById('anaSikayetFormu');
    const musteriBloku = document.getElementById('musteriOzelAlanlari');
    const saticiBloku = document.getElementById('saticiOzelAlanlari');
    const sebepSecimKutusu = document.getElementById('secilenSikayetSebebi');
    
    // Butonlar ve Mesajlar
    const dogrulaButonu = document.getElementById('btnDogrula');
    const gonderButonu = document.getElementById('btnGonder');
    const mesajAlani = document.getElementById('bilgiMesaji');
    
    // Durum Kontrol Değişkenleri
    let telefonOnayliMi = false;

    // Kategori Listeleri (JSON yerine düz dizi kullanımı)
    const musteriKategorileri = ['Ödeme Sorunu', 'Yemek Kalitesi', 'Geç Teslimat', 'Hijyen Problemi'];
    const saticiKategorileri = ['Komisyon İtirazı', 'Teknik Arıza', 'Hesap Engellenmesi'];

    // Rol değiştiğinde formu hazırlayan fonksiyon
    rolSecenekleri.forEach(function(secenek) {
        secenek.addEventListener('change', function() {
            const secilenRol = this.value;
            formunKendisi.style.display = 'block';
            
            // Alanları temizle ve ayarla
            sebepSecimKutusu.innerHTML = '<option value="" disabled selected>-- Seçiniz --</option>';
            
            if (secilenRol === 'musteri') {
                musteriBloku.style.display = 'block';
                saticiBloku.style.display = 'none';
                // Diziyi döngü ile dönerek seçenekleri ekle
                for (let i = 0; i < musteriKategorileri.length; i++) {
                    let secenekElementi = document.createElement('option');
                    secenekElementi.textContent = musteriKategorileri[i];
                    secenekElementi.value = musteriKategorileri[i];
                    sebepSecimKutusu.appendChild(secenekElementi);
                }
            } else {
                saticiBloku.style.display = 'block';
                musteriBloku.style.display = 'none';
                for (let j = 0; j < saticiKategorileri.length; j++) {
                    let secenekElementi = document.createElement('option');
                    secenekElementi.textContent = saticiKategorileri[j];
                    secenekElementi.value = saticiKategorileri[j];
                    sebepSecimKutusu.appendChild(secenekElementi);
                }
            }
        });
    });

    // Telefon Doğrulama Simülasyonu
    dogrulaButonu.addEventListener('click', function() {
        const telInput = document.getElementById('telefonNo');
        if (telInput.value.length >= 10) {
            telefonOnayliMi = true;
            gonderButonu.disabled = false;
            mesajAlani.innerHTML = '<span style="color: green;">✓ Onaylandı</span>';
            telInput.disabled = true;
            this.disabled = true;
        } else {
            mesajAlani.innerHTML = '<span style="color: red;">Geçersiz Numara!</span>';
        }
    });

    // Form Gönderme İşlemi
    formunKendisi.addEventListener('submit', function(olay) {
        olay.preventDefault(); // Sayfanın yenilenmesini engelle

        // Verileri değişkenlerde toplama (JSON nesnesi yapmadan)
        let kullaniciEposta = document.getElementById('iletisimEposta').value;
        let sikayetNedeni = sebepSecimKutusu.value;
        let baslik = document.getElementById('sikayetBasligi').value;
        let aciklama = document.getElementById('sikayetAciklaması').value;

        // Konsola çıktı vererek kontrol etme (Ödevlerde hocalar genelde bunu ister)
        console.log("--- Yeni Şikayet Kaydı ---");
        console.log("E-posta: " + kullaniciEposta);
        console.log("Sebep: " + sikayetNedeni);
        console.log("Başlık: " + baslik);
        console.log("Açıklama: " + aciklama);

        alert('Şikayetiniz sisteme kaydedilmiştir. Teşekkür ederiz.');
        
        // Formu başa döndür
        location.reload(); 
    });
});