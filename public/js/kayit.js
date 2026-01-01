document.addEventListener('DOMContentLoaded', () => {

    /* --- ELEMANLARI SEÇ --- */
    const musteriButon = document.getElementById('customer-select');
    const saticiButon = document.getElementById('seller-select');
    const musteriFormBolumu = document.getElementById('customer-form');
    const saticiFormBolumu = document.getElementById('seller-form');
    const musteriKayitFormu = document.getElementById('customer-register-form');
    const saticiKayitFormu = document.getElementById('seller-register-form');
    const basariEkranı = document.getElementById('success-modal');

    /* --- GLOBAL SÜRÜKLE BIRAK ENGELLEME --- */
    window.addEventListener("dragover", e => e.preventDefault(), false);
    window.addEventListener("drop", e => e.preventDefault(), false);

    /* --- SÜRÜKLE BIRAK GÖRSEL AYARLARI --- */
    function dosyaAlaniniYönet(kutuId, inputId, metinId) {
        const kutu = document.getElementById(kutuId);
        const input = document.getElementById(inputId);
        const metin = document.getElementById(metinId);

        if (!kutu || !input) return;

        ['dragover', 'dragleave', 'drop'].forEach(olay => {
            kutu.addEventListener(olay, (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (olay === 'dragover') {
                    kutu.classList.add('border-primary-orange', 'bg-orange-50');
                } else {
                    kutu.classList.remove('border-primary-orange', 'bg-orange-50');
                }
            });
        });

        input.addEventListener('change', function() {
            if (this.files && this.files[0]) {
                metin.textContent = "Seçilen: " + this.files[0].name;
                metin.style.color = "#FF8C42";
                metin.style.fontWeight = "bold";
            }
        });
    }

    dosyaAlaniniYönet('profilKutusu', 'profil_input', 'profil_metin');
    dosyaAlaniniYönet('sertifikaKutusu', 'sertifika_input', 'sertifika_metin');

    /* --- ROL DEĞİŞTİRME --- */
    function rolüDegistir(tip) {
        if (tip === 'customer') {
            musteriFormBolumu.classList.add('active');
            saticiFormBolumu.classList.remove('active');
            musteriButon.classList.add('border-primary-orange', 'ring-4', 'ring-orange-100');
            saticiButon.classList.remove('border-primary-orange', 'ring-4', 'ring-orange-100');
        } else {
            saticiFormBolumu.classList.add('active');
            musteriFormBolumu.classList.remove('active');
            saticiButon.classList.add('border-primary-orange', 'ring-4', 'ring-orange-100');
            musteriButon.classList.remove('border-primary-orange', 'ring-4', 'ring-orange-100');
        }
    }

    musteriButon.addEventListener('click', () => rolüDegistir('customer'));
    saticiButon.addEventListener('click', () => rolüDegistir('seller'));

    /* --- FORM GÖNDERİMİ --- */
    async function formuGonder(e, tip) {
        e.preventDefault();
        const form = e.target;
        const submitBtn = form.querySelector('.submit-btn');
        const spinner = form.querySelector('.animate-spin');
        
        // FormData kullanımı: Dosyaları sunucuya göndermenin tek yolu
        const veri = new FormData(form);
        veri.append('rol', tip === 'customer' ? 'musteri' : 'satici');

        submitBtn.disabled = true;
        spinner.classList.remove('hidden');

        try {
            const cevap = await fetch('/kayit-ol', {
                method: 'POST',
                body: veri // JSON.stringify YAPILMAZ!
            });

            const sonuc = await cevap.json();

            if (sonuc.basarili) {
                basariEkranı.classList.remove('hidden');
                setTimeout(() => {
                    basariEkranı.classList.remove('opacity-0');
                    basariEkranı.querySelector('div').classList.remove('scale-90');
                }, 10);
            } else {
                alert(sonuc.mesaj || "Kayıt sırasında hata oluştu.");
            }
        } catch (hata) {
            console.error("Bağlantı Hatası:", hata);
            alert("Sunucuya bağlanılamadı.");
        } finally {
            submitBtn.disabled = false;
            spinner.classList.add('hidden');
        }
    }

    musteriKayitFormu.addEventListener('submit', (e) => formuGonder(e, 'customer'));
    saticiKayitFormu.addEventListener('submit', (e) => formuGonder(e, 'seller'));
});