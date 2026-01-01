function haritayiBaslat() {
    const placeholder = document.getElementById('map-placeholder');
    if (!placeholder) return; // Alan yoksa hata verme

    // 1. İçeriği temizle ve harita divini oluştur
    placeholder.innerHTML = '<div id="actual-map" style="height: 400px; width: 100%;"></div>';

    // 2. Haritayı başlat
    const hometasteMap = L.map('actual-map').setView([39.1458, 34.1639], 14);

    // 3. Katmanları ekle
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap'
    }).addTo(hometasteMap);

    // 4. KRİTİK: Harita bazen gri kalır, bu satır boyutları tazeler
    setTimeout(() => {
        hometasteMap.invalidateSize();
    }, 200);

    // 5. İşaretçiyi ekle
    L.marker([39.1458, 34.1639]).addTo(hometasteMap)
        .bindPopup("<b>HomeTaste Merkezi</b>")
        .openPopup();
}
document.addEventListener('DOMContentLoaded', () => {
    const searchBtn = document.getElementById('search-btn');
    const addressInput = document.getElementById('address-input');

    searchBtn.addEventListener('click', () => {
        const address = addressInput.value.trim();
        
        if (address === "") {
            alert("Lütfen bir adres girin!");
        } else {
            console.log("Kullanıcının girdiği adres:", address);
            alert(`${address} etrafındaki ev yemekleri aranıyor...`);
            
            document.getElementById('map-placeholder').innerHTML = `<p class="lead text-dark">Aradığınız ${address} bölgesine odaklanıldı. Yemekler yükleniyor...</p>`;
        }
    });

// Görsel yollarını /img/ klasörüne yönlendiriyoruz
    const menuItems = [
        { title: "Günün Menüsü: Mantı", img: "/img/GununMenusuManti.png" },
        { title: "İndirim: Kömbe %20", img: "/img/Kombe3.png" },
        { title: "Yeni Üretici: Mercan Teyze", img: "/img/Sarma1.png" }, // Örnek olarak Sarma1.png koydum
    ];

    const carouselContainer = document.getElementById('carousel-items-container');
    if (carouselContainer) {
        carouselContainer.innerHTML = ''; // İçini temizle

menuItems.forEach((item, index) => {
    const itemHtml = `
        <div class="carousel-item ${index === 0 ? 'active' : ''}">
            <div class="d-flex justify-content-center align-items-center" style="height: 450px; background-color: rgba(0,0,0,0.1); border-radius: 15px; overflow: hidden;">
                
                <img src="${item.img}" class="d-block" 
                     style="max-width: 100%; max-height: 100%; object-fit: contain;" 
                     alt="${item.title}">
                
                <div class="carousel-caption" 
                     style="background: rgba(0, 0, 0, 0.7); width: 100%; left: 0; bottom: 0; padding: 10px; margin: 0;">
                    <h5 class="fw-bold m-0" style="color: #FF8C00; font-size: 1.2rem;">${item.title}</h5>
                </div>
                
            </div>
        </div>
    `;
    carouselContainer.innerHTML += itemHtml;
});
    }

    const langSelectBtn = document.getElementById('lang-select-btn');
    langSelectBtn.addEventListener('click', () => {
        const currentLang = document.documentElement.lang;
        const newLang = currentLang === 'tr' ? 'en' : 'tr';
        document.documentElement.lang = newLang; 
        langSelectBtn.textContent = newLang === 'tr' ? 'Türkçe' : 'English';
        alert(`Dil ${newLang.toUpperCase()} olarak değiştirildi.`);
    });
});
function haritayiGoster() {
    const mapArea = document.getElementById('map-placeholder');
    mapArea.innerHTML = '<div id="real-map" style="height: 100%; width: 100%; border-radius: 15px;"></div>';
    const map = L.map('real-map').setView([39.1458, 34.1639], 14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
}
haritayiGoster();