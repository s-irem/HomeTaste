document.addEventListener('DOMContentLoaded', () => {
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

    let seciliRol = null; 

    function uyariGoster(mesaj) {
        uyariMesaji.textContent = mesaj;
        uyariMesaji.classList.remove('hidden');
        

        setTimeout(function() {
            uyariMesaji.classList.add('hidden');
        }, 4000);
    }

    function rolSecimiYap(rol, baslik, aktifButon, digerButon) {

        inputEmailTelefon.value = '';
        inputSifre.value = '';
        uyariMesaji.classList.add('hidden');

   
        if (seciliRol == rol) {
            seciliRol = null;
            girisFormuAlani.classList.remove('active');
            aktifButon.style.border = "none";
            return;
        }

        seciliRol = rol;
        formBasligi.textContent = baslik + " Girişi";

   
        aktifButon.classList.add('border-primary-orange', 'ring-4');
        digerButon.classList.remove('border-primary-orange', 'ring-4');


        girisFormuAlani.classList.add('active');
    }

    musteriButonu.addEventListener('click', () => {
        rolSecimiYap('musteri', 'Müşteri', musteriButonu, saticiButonu);
    });

    saticiButonu.addEventListener('click', () => {
        rolSecimiYap('satici', 'Satıcı', saticiButonu, musteriButonu);
    });

    girisYapButon.addEventListener('click', async (olay) => {
        olay.preventDefault();

        const emailDegeri = inputEmailTelefon.value.trim();
        const sifreDegeri = inputSifre.value.trim();


        if (seciliRol == null) {
            uyariGoster("Lütfen önce bir rol seçiniz!");
            return;
        }

        if (emailDegeri == "" || sifreDegeri == "") {
            uyariGoster("Lütfen boş alan bırakmayın.");
            return;
        }


        girisYapButon.disabled = true;
        butonMetni.textContent = 'Giriş yapılıyor...';
        yukleniyorSimgesi.classList.remove('hidden');

        try {
  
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
    const gelenRol = cevap.kullanici.rol;
    const gelenEmail = cevap.kullanici.email; 

    if (gelenRol != seciliRol) {
        uyariGoster("Hata: Seçtiğiniz rol ile hesabınız eşleşmiyor!");
        return;
    }

    formBasligi.textContent = "Hoş Geldiniz!";
    girisFormuAlani.innerHTML = `<div class='text-center p-5'><h2>Giriş Başarılı, yönlendiriliyorsunuz...</h2></div>`;

    setTimeout(() => {
        if (gelenRol == 'musteri') {
            window.location.href = "/siparis";
        } else {
    
            window.location.href = "/saticiPanel/" + gelenEmail; 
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