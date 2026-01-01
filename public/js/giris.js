document.addEventListener('DOMContentLoaded', () => {
    // Sayfadaki elemanları seçiyoruz
    const musteriButonu = document.getElementById('btnMusteri');
    const saticiButonu = document.getElementById('btnSatici');
    const girisFormuAlani = document.getElementById('girisFormu');
    const formBasligi = document.getElementById('formBaslik');
    const girisYapButon = document.getElementById('btnGiris');
    const uyariMesaji = document.getElementById('uyari');
    const inputEmailTelefon = document.getElementById('emailTelefon');
    const inputSifre = document.getElementById('sifre');
    const butonMetni = document.getElementById('buttonText');
    const yukleniyorSimgesi = document.getElementById('loadingSpinner');

    let seciliRol = null; // 'musteri' veya 'satici' tutacak

    // Ekranda uyarı göstermek için kullandığımız fonksiyon
    function uyariGoster(mesaj) {
        uyariMesaji.textContent = mesaj;
        uyariMesaji.classList.remove('hidden');
        
        // 4 saniye sonra uyarıyı kapat
        setTimeout(function() {
            uyariMesaji.classList.add('hidden');
        }, 4000);
    }

    // Rol butonlarına tıklandığında çalışan fonksiyon
    function rolSecimiYap(rol, baslik, aktifButon, digerButon) {
        // Formu temizle ve hazırla
        inputEmailTelefon.value = '';
        inputSifre.value = '';
        uyariMesaji.classList.add('hidden');

        // Eğer zaten seçili olan role tekrar basıldıysa seçimi iptal et
        if (seciliRol == rol) {
            seciliRol = null;
            girisFormuAlani.classList.remove('active');
            aktifButon.style.border = "none";
            return;
        }

        seciliRol = rol;
        formBasligi.textContent = baslik + " Girişi";

        // Butonların görselini değiştir (seçili olduğunu belli et)
        aktifButon.classList.add('border-primary-orange', 'ring-4');
        digerButon.classList.remove('border-primary-orange', 'ring-4');

        // Formu aşağı doğru aç
        girisFormuAlani.classList.add('active');
    }

    musteriButonu.addEventListener('click', () => {
        rolSecimiYap('musteri', 'Müşteri', musteriButonu, saticiButonu);
    });

    saticiButonu.addEventListener('click', () => {
        rolSecimiYap('satici', 'Satıcı', saticiButonu, musteriButonu);
    });

    // Giriş Yap butonuna basıldığında
    girisYapButon.addEventListener('click', async (olay) => {
        olay.preventDefault();

        const emailDegeri = inputEmailTelefon.value.trim();
        const sifreDegeri = inputSifre.value.trim();

        // Kontroller
        if (seciliRol == null) {
            uyariGoster("Lütfen önce bir rol seçiniz!");
            return;
        }

        if (emailDegeri == "" || sifreDegeri == "") {
            uyariGoster("Lütfen boş alan bırakmayın.");
            return;
        }

        // Yükleniyor durumunu göster
        girisYapButon.disabled = true;
        butonMetni.textContent = 'Giriş yapılıyor...';
        yukleniyorSimgesi.classList.remove('hidden');

        try {
            // Sunucuya verileri gönderiyoruz
            const istek = await fetch('/giris-yap', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: emailDegeri,
                    password: sifreDegeri
                })
            });

            const cevap = await istek.json();

            if (cevap.basarili) {
                // Rol kontrolü yapalım
                const gelenRol = cevap.kullanici.rol;

                if (gelenRol !== seciliRol) {
                    uyariGoster("Hata: Seçtiğiniz rol ile hesabınız eşleşmiyor!");
                    girisYapButon.disabled = false;
                    butonMetni.textContent = 'Giriş Yap';
                    yukleniyorSimgesi.classList.add('hidden');
                    return;
                }

                // Giriş başarılıysa yönlendir
                formBasligi.textContent = "Hoş Geldiniz!";
                girisFormuAlani.innerHTML = `<div class='text-center p-5'><h2>Giriş Başarılı, yönlendiriliyorsunuz...</h2></div>`;

                setTimeout(() => {
                    if (gelenRol == 'musteri') {
                        window.location.href = "/siparis";
                    } else {
                        window.location.href = "/saticiProfil";
                    }
                }, 1500);

            } else {
                uyariGoster(cevap.mesaj || "Giriş başarısız, bilgilerinizi kontrol edin.");
                girisYapButon.disabled = false;
                butonMetni.textContent = 'Giriş Yap';
                yukleniyorSimgesi.classList.add('hidden');
            }
        } catch (hata) {
            console.log("Hata oluştu:", hata);
            uyariGoster("Bir hata oluştu, lütfen tekrar deneyin.");
            girisYapButon.disabled = false;
            butonMetni.textContent = 'Giriş Yap';
            yukleniyorSimgesi.classList.add('hidden');
        }
    });
});