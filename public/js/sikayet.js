
document.addEventListener('DOMContentLoaded', function() {
    
    const rolSecenekleri = document.querySelectorAll('input[name="kullaniciRolu"]');
    const formunKendisi = document.getElementById('anaSikayetFormu');
    const musteriBloku = document.getElementById('musteriOzelAlanlari');
    const saticiBloku = document.getElementById('saticiOzelAlanlari');
    const sebepSecimKutusu = document.getElementById('secilenSikayetSebebi');

    const dogrulaButonu = document.getElementById('btnDogrula');
    const gonderButonu = document.getElementById('btnGonder');
    const mesajAlani = document.getElementById('bilgiMesaji');

    let telefonOnayliMi = false;

    const musteriKategorileri = ['Ödeme Sorunu', 'Yemek Kalitesi', 'Geç Teslimat', 'Hijyen Problemi'];
    const saticiKategorileri = ['Komisyon İtirazı', 'Teknik Arıza', 'Hesap Engellenmesi'];

    rolSecenekleri.forEach(function(secenek) {
        secenek.addEventListener('change', function() {
            const secilenRol = this.value;
            formunKendisi.style.display = 'block';

            sebepSecimKutusu.innerHTML = '<option value="" disabled selected>-- Seçiniz --</option>';
            
            if (secilenRol == 'musteri') {
                musteriBloku.style.display = 'block';
                saticiBloku.style.display = 'none';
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

    formunKendisi.addEventListener('submit', function(olay) {
        olay.preventDefault();
        let kullaniciEposta = document.getElementById('iletisimEposta').value;
        let sikayetNedeni = sebepSecimKutusu.value;
        let baslik = document.getElementById('sikayetBasligi').value;
        let aciklama = document.getElementById('sikayetAciklaması').value;
        console.log("--- Yeni Şikayet Kaydı ---");
        console.log("E-posta: " + kullaniciEposta);
        console.log("Sebep: " + sikayetNedeni);
        console.log("Başlık: " + baslik);
        console.log("Açıklama: " + aciklama);

        alert('Şikayetiniz sisteme kaydedilmiştir. Teşekkür ederiz.');
        location.reload(); 
    });
});