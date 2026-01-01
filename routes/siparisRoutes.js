const express = require("express");
const router = express.Router();

// KATEGORİLERE GÖRE YEMEK LİSTESİ
const yemekData = [
    {
        //Çorba
        ad: "Yayla Çorbası",
        fiyat: 150,
        resim: "/img/YayalaÇorbasi1.png",
        kategori: "çorba"
        
    },
    {
        ad: "Yayla Çorbası",
        fiyat: 145,
        resim: "/img/YaylaCorbasi3.png",
        kategori: "çorba"  
    },

    {
        ad: "Yayla Çorbası",
        fiyat: 170,
        resim: "/img/YaylaCorbasi4.png",
        kategori: "çorba"     
    },

    {
        ad: "Mercimek Çorbası",
        fiyat: 120,
        resim: "/img/MercimekCorbasi6.png",
        kategori: "çorba"     
    },
    {
        ad: "Yayla Çorbası",
        fiyat: 155,
        resim: "/img/YaylaCorbasi9.png",
        kategori: "çorba"     
    },
    {
        ad: "Yayla Çorbası",
        fiyat: 158,
        resim: "/img/YaylaCorbasi10.png",
        kategori: "çorba"     
    },
    {
        //dolma-salma
        ad: "Kabak Dolması",
        fiyat: 160,
        resim: "/img/KabakDolma1.png",
        kategori: "Dolma/Sarma"     
    },
    {
        ad: "Yaprak Sarması",
        fiyat: 130,
        resim: "/img/Sarma1.png",
        kategori: "Dolma/Sarma"     
    },
    {
         ad: "Biber Dolmması",
        fiyat: 150,
        resim: "/img/BiberDolmasi2.png",
        kategori: "Dolma/Sarma" 
    },
    
    {
         ad: "Karışık Dolma",
        fiyat: 180,
        resim: "/img/KarişikDolma2.png",
        kategori: "Dolma/Sarma" 
    },
    {
        ad: "Yaprak Sarması",
        fiyat: 125,
        resim: "/img/Sarma3.png", 
        kategori: "Dolma/Sarma" 
    },
    {
        ad: "Biber Dolması",
        fiyat: 145,
        resim: "/img/Dolma5.png",
        kategori: "Dolma/Sarma" 
    },
    {
        ad: "Karışık Dolma",
        fiyat: 190,
        resim: "/img/KarisikDolma6.png",
        kategori: "Dolma/Sarma" 
    },
    {
        ad: "Yaprak Sarması",
        fiyat: 135,
        resim: "/img/Sarma6.png", 
        kategori: "Dolma/Sarma" 
    },
    {
        ad: "Yaprak Sarması",
        fiyat: 185,
        resim: "/img/Sarma9.png", 
        kategori: "Dolma/Sarma" 
    },
    {
        ad: "Yaprak Sarması",
        fiyat: 214,
        resim: "/img/Sarma11.png",
        kategori: "Dolma/Sarma"    
    },
    {
        ad: "Etli Dolma",
        fiyat: 245,
        resim: "/img/EtliDolma12.png",
        kategori: "Dolma/Sarma" 
    },
    {
        ad: "Domates Dolması",
        fiyat: 185,
        resim: "/img/DomatesDolması13.png", 
        kategori: "Dolma/Sarma" 
    },
    {
        //Salatalar
        ad: "Avakado Salatası",
        fiyat: 150,
        resim: "/img/AvakadoSalatasi1.png", 
        kategori: "Salata" 
    },
    {
        ad: "Nar Salatası",
        fiyat: 150,
        resim: "/img/NarSalatasi1.png", 
        kategori:"Salata" 
    },
    {
        ad: "Yeşil Salatası",
        fiyat: 150,
        resim: "/img/YeşilSalata1.png", 
        kategori:"Salata" 
    },
    {
        ad: "Buğday Salatası",
        fiyat: 150,
        resim: "/img/BugdaySalatasi2.png", 
        kategori:"Salata" 
    },
    {
        ad: "Ton Balıklı Salata",
        fiyat: 150,
        resim: "/img/TonBalikliSalata2.png", 
        kategori:"Salata" 
    },
    {
        ad: "Pişmiş Sebzeli Salata",
        fiyat: 150,
        resim: "/img/PismisSebzeliSalata3.png", 
        kategori:"Salata" 
    },
    {
        ad: "Avakadolu Salata",
        fiyat: 150,
        resim: "/img/AvakadoluSalata4.png", 
        kategori:"Salata" 
    },
    {
        ad: "Çoban Salata",
        fiyat: 150,
        resim: "/img/CobanSalata5.png", 
        kategori:"Salata" 
    },
    {
        ad: "Zeytin Yağlı Yeşil Salata",
        fiyat: 150,
        resim: "/img/ZeytinyagliYesilSalata5.png", 
        kategori:"Salata" 
    },
    {
        ad: "Kaşık Salata",
        fiyat: 150,
        resim: "/img/EvSalatasi6.png", 
        kategori:"Salata" 
    },
    {
        ad: "Gavurdağı Salatası",
        fiyat: 150,
        resim: "/img/ModernGavurdağiSalatasi8.png", 
        kategori:"Salata" 
    },
    {
        ad: "Semizotlu Narlı Salata",
        fiyat: 150,
        resim: "/img/SemizotluNarliSalata8.png", 
        kategori:"Salata" 
    },
    {
        ad: "Kahvaltı Salata",
        fiyat: 150,
        resim: "/img/KahvaltiSalatasi9.png", 
        kategori:"Salata" 
    },
    {
        ad: "Köyevi Salatası",
        fiyat: 150,
        resim: "/img/KöyEviSalatası9.png", 
        kategori:"Salata" 
    },
    {
        ad: "Gavurdağı Salatası",
        fiyat: 150,
        resim: "/img/GavurDagiSalatasi11.png", 
        kategori:"Salata" 
    },
    {
        ad: "Bulgur Salatası",
        fiyat: 150,
        resim: "/img/BulgurSalatasi12.png", 
        kategori:"Salata" 
    },
    {
        ad: "Kahvaltı Salatası",
        fiyat: 150,
        resim: "/img/KahvaltiSalatasi12.png", 
        kategori:"Salata" 
    },
    {
        ad: "Ton Balikli Salata",
        fiyat: 150,
        resim: "/img/TonBalikliSalata13.png", 
        kategori:"Salata" 
    },
    {
        //meze
        ad:"Enginar",
        fiyat:150,
        resim:"/img/Enginar1.png",
        kategori:"Meze"
    },
    {
        ad: "Midye Dolma",
        fiyat: 160,
        resim: "/img/MidyeDolma2.png",
        kategori: "Meze" 
    },
     {
        ad: "Enginar",
        fiyat: 160,
        resim: "/img/Enginar7.png",
        kategori:"Meze" 
    },
    {
        ad:"Mercimek Köfte",
        fiyat:150,
        resim:"/img/MercimekKoftesi3.png",
        kategori:"Meze"
    },
    {
        ad:"Mercimek Köfte",
        fiyat:150,
        resim:"/img/MercimekKofte9.png",
        kategori:"Meze"
    },

    {
        ad:"Mercimek Köfte",
        fiyat:150,
        resim:"/img/MercimekKoftesi10.png",
        kategori:"Meze"
    },
    
    {
        ad:"Mercimek Köfte",
        fiyat:150,
        resim:"/img/Mercimekköftesi12.png",
        kategori:"Meze"
    },
    
    

]
    

router.get('/', (req, res) => {
    res.render("siparis", {
        yemekler: yemekData,
        aktifKategori: "hepsi"
    });
});


router.get('/:kategori', (req, res) => {
    const secilenKategori = req.params.kategori;
    
    
    const filtrelenmisYemekler = yemekData.filter(yemek => yemek.kategori === secilenKategori);

    res.render("siparis", {
        yemekler: filtrelenmisYemekler,
        aktifKategori: secilenKategori
    });
});

module.exports = router;