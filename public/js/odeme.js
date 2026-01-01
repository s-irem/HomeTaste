
function teslimatZamaniAyarla(goster) {
    const ileriTarihAlani = document.querySelector('#ileriTarihSecim');
    const tumGirisler = ileriTarihAlani.querySelectorAll('input');

    if (goster) {
        ileriTarihAlani.classList.remove('hidden');
        tumGirisler.forEach(input => { input.required = true; });
    } else {
        ileriTarihAlani.classList.add('hidden');
        tumGirisler.forEach(input => { input.required = false; });
    }
}


function kartBilgisiYonet(kartlaMi) {
    const kartSarmaAlani = document.querySelector('#kartBilgileriWrapper');
    const kartInputlari = kartSarmaAlani.querySelectorAll('input');

    if (kartlaMi) {
        kartSarmaAlani.classList.remove('hidden');
        kartInputlari.forEach(input => { input.required = true; });
    } else {
        kartSarmaAlani.classList.add('hidden');
        kartInputlari.forEach(input => {
            input.required = false;
            input.value = ''; 
        });
    }
}

function temassizTeslimatAyarla(isaretliMi) {
    const odemeSecenekleri = document.querySelectorAll('input[name="odemeYontemi"]');
    const onlineKartInput = document.querySelector('#onlineKart');

    if (isaretliMi) {
        odemeSecenekleri.forEach(radio => {
            if (radio.value.startsWith('kapida_')) {
                radio.disabled = true;
            }
        });
        onlineKartInput.checked = true;
        kartBilgisiYonet(true);
    } else {
        odemeSecenekleri.forEach(radio => { radio.disabled = false; });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const odemeFormu = document.querySelector('form');
r
    kartBilgisiYonet(true);

    if (odemeFormu) {
        odemeFormu.addEventListener('submit', (e) => {

            const urunSayisi = document.querySelectorAll('.urun-satiri').length;

            if (urunSayisi == 0) {
                e.preventDefault();
                alert("Sepetiniz boş! Lütfen önce ürün ekleyin.");
                window.location.href = "/siparis";
            }
        });
    }
});
