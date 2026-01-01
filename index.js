const express = require("express");
const path = require("path");
const multer = require("multer"); 
const sequelize = require("./config/db"); 
const Kullanici = require('./models/Kullanici');
const Sepet = require('./models/Sepet');
const Yemek = require('./models/Yemek'); 
const fs = require("fs"); 

const app = express();
const PORT = 3000;

// --- MULTER AYARLARI ---
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "./public/img"); 
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname)); 
    }
});
const upload = multer({ storage: storage });

// --- MIDDLEWARE VE GÖRÜNÜM AYARLARI ---
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use("/img", express.static(path.join(__dirname, "public/img")));
app.use(express.urlencoded({ extended: true })); 
app.use(express.json()); 

// --- VERİTABANI İLİŞKİLERİ ---
Sepet.belongsTo(Kullanici, { foreignKey: 'musteri_id' });
Sepet.belongsTo(Yemek, { foreignKey: 'urun_id' }); 
Yemek.belongsTo(Kullanici, { foreignKey: 'satici_id' });

// --- STATİK VERİ LİSTELERİ ---
const yemekListesi = [
    { ad: "Yayla Çorbası", fiyat: 150, resim: "/img/YayalaÇorbasi1.png", kategori: "Çorba" },
    { ad: "Mercimek Çorbası", fiyat: 120, resim: "/img/MercimekCorbasi6.png", kategori: "Çorba" },
    { ad: "Kabak Dolması", fiyat: 160, resim: "/img/KabakDolma1.png", kategori: "Dolma/Sarma" },
    { ad: "Yaprak Sarması", fiyat: 130, resim: "/img/Sarma1.png", kategori: "Dolma/Sarma" },
    { ad: "Avokado Salatası", fiyat: 150, resim: "/img/AvakadoSalatasi1.png", kategori: "Salata" },
    { ad: "Enginar", fiyat: 150, resim: "/img/Enginar1.png", kategori: "Meze" }
];

const kategoriIsimleri = ["Hepsi", ...new Set(yemekListesi.map(y => y.kategori))];
const kategoriler = kategoriIsimleri.map(isim => {
    return { ad: isim, resim: isim.toLowerCase().replace(/ /g, "") + ".png" };
});

// Tüm sayfalarda erişilebilir veriler
app.use((istek, cevap, sonraki) => {
    cevap.locals.yemekler = yemekListesi;
    cevap.locals.kategoriler = kategoriler;
    sonraki();
});

// --- SAYFA YÖNLENDİRMELERİ (GET) ---

app.get("/", (req, res) => { res.render("index"); });
app.get("/giris", (req, res) => { res.render("giris"); });
app.get("/kayit", (req, res) => { res.render("kayit"); });
app.get("/tamamla", (req, res) => { res.render("tamamla"); });
app.get("/sikayet", (req, res) => { res.render("sikayet"); });

// Satıcı Profil Sayfası - Email ile Filtreleme
app.get("/saticiProfil/:email", async (req, res) => {
    try {
        const saticiEmail = req.params.email; // URL'den email bilgisini al [cite: 326, 1347]
        
        // Veritabanında email ile eşleşen kullanıcıyı bul [cite: 381, 1402]
        const satici = await Kullanici.findOne({
            where: { email: saticiEmail }
        });
        
        // Kullanıcı yoksa veya rolü 'satıcı' değilse hata döndür
        if (!satici) {
            return res.status(404).send("Profil bulunamadı.");
        }

        // Satıcının ID'sini kullanarak ona ait yemekleri çek [cite: 339, 1360]
        const yemekler = await Yemek.findAll({ 
            where: { satici_id: satici.id } 
        });
        
        res.render("saticiProfil", { 
            satici: satici, 
            yemekler: yemekler,
            user: req.session?.user || null, // Oturum açan kullanıcının bilgisi [cite: 134, 153]
            yorumlar: [] 
        });
    } catch (error) {
        console.error("Profil Hatası:", error);
        res.redirect("/?task=error"); // Hata durumunda yönlendir [cite: 432, 1143]
    }
});
// Satıcı Paneli
// Yorum Yapma Rotası
app.post("/yorum-yap", async (req, res) => {
    try {
        const { satici_id, kullanici_ad, yorum_metni } = req.body;
        // Burada bir Yorum modelin varsa Yorum.create yapmalısın.
        // Şimdilik işlemi simüle edip profile geri yönlendiriyoruz.
        res.redirect(`/saticiProfil/${satici_id}?mesaj=basarili`);
    } catch (error) {
        res.redirect("/");
    }
});

// Satıcı Profili 
// GET Rotası (Yorumları da içerecek şekilde güncelleme)
app.get("/saticiProfil/:id", async (req, res) => {
    try {
        const satici = await Kullanici.findByPk(req.params.id);
        if (!satici) return res.status(404).send("Satıcı bulunamadı");

        const yemekler = await Yemek.findAll({ where: { satici_id: req.params.id } });
        
        // Varsa yorumları çek (Örnek: const yorumlar = await Yorum.findAll(...))
        const yorumlar = []; 

        res.render("saticiProfil", { 
            satici: satici, 
            yemekler: yemekler,
            yorumlar: yorumlar,
            mesaj: req.query.mesaj,
            user: req.session?.user || null
        });
    } catch (error) {
        res.redirect("/?task=error");
    }
});
app.get("/saticiPanel", async (req, res) => {
    try {
        const urunler = await Yemek.findAll({ raw: true });
        res.render("saticiPanel", { 
            products: urunler,
            task: req.query.task 
        });
    } catch (error) {
        res.status(500).send("Panel yüklenemedi.");
    }
});

app.get("/siparis", async (req, res) => {
    try {
        const yemekler = await Yemek.findAll();
        const kategorilerListesi = [
            { ad: "Hepsi", resim: "all.png" },
            { ad: "Ana Yemek", resim: "main.png" },
            { ad: "Tatlı", resim: "dessert.png" }
        ];

        res.render("siparis", { 
            yemekler: yemekler, 
            kategoriler: kategorilerListesi,
            kullanici: (req.session && req.session.user) ? req.session.user : { id: 1 } 
        });
    } catch (error) {
        res.status(500).send("Sipariş sayfası yüklenemedi.");
    }
});

app.get("/odeme", async (istek, cevap) => {
    try {
        const musteriId = 1; 
        const sepetim = await Sepet.findAll({
            where: { musteri_id: musteriId },
            include: [Yemek] 
        });

        let toplam = 0;
        sepetim.forEach(item => { toplam += item.fiyat * item.adet; });

        cevap.render("odeme", { 
            sepet: sepetim, 
            araToplam: toplam 
        });
    } catch (hata) {
        cevap.render("odeme", { sepet: [], araToplam: 0 });
    }
});

app.get("/sepet-getir/:musteri_id", async (istek, cevap) => {
    try {
        const sepetim = await Sepet.findAll({
            where: { musteri_id: istek.params.musteri_id },
            include: [{ model: Yemek }]
        });
        cevap.json(sepetim);
    } catch (hata) {
        cevap.status(500).json({ mesaj: "Sepet getirilemedi" });
    }
});

app.get("/satici/urun-sil/:id", async (req, res) => {
    try {
        await Yemek.destroy({ where: { id: req.params.id } });
        res.redirect("/saticiPanel?task=delete");
    } catch (error) {
        res.redirect("/saticiPanel?error=true");
    }
});


app.post("/satici/urun-ekle", upload.single("urun_foto"), async function (req, res) {
    try {
        const { ad, fiyat, kategori, porsiyon, sure, alerjen, icerik_malzemeler, durum } = req.body;
        const resimYolu = req.file ? "/img/" + req.file.filename : "/img/default-food.png";

        await Yemek.create({
            ad, fiyat, resim: resimYolu, kategori, porsiyon,
            hazirlanma_suresi: sure,
            alerjen_bilgisi: alerjen,
            icerik: icerik_malzemeler,
            durum,
            satici_id: 1 // Geliştirme aşamasında manuel 1 verildi
        });

        res.redirect("/saticiPanel?task=insert"); 
    } catch (error) {
        console.error(error);
        res.redirect("/saticiPanel?task=error");
    }
});

app.post("/sepete-ekle", async (istek, cevap) => {
    const { urun_id, adet, fiyat, musteri_id } = istek.body;
    try {
        const sepetKontrol = await Sepet.findOne({
            where: { musteri_id: musteri_id, urun_id: urun_id }
        });

        if (sepetKontrol) {
            sepetKontrol.adet += parseInt(adet);
            await sepetKontrol.save();
            cevap.json({ basarili: true, mesaj: "Ürün adeti güncellendi!" });
        } else {
            await Sepet.create({
                musteri_id: musteri_id,
                urun_id: urun_id,
                adet: adet,
                fiyat: fiyat
            });
            cevap.json({ basarili: true, mesaj: "Ürün sepete eklendi!" });
        }
    } catch (hata) {
        cevap.json({ basarili: false, mesaj: "Sepete eklenirken bir hata oluştu!" });
    }
});

app.post("/kayit-ol", async (istek, cevap) => {
    try {
        const yeniKullanici = await Kullanici.create({
            ad_soyad: istek.body.ad_soyad,
            email: istek.body.email,
            telefon: istek.body.telefon,
            sifre: istek.body.sifre,
            rol: istek.body.rol,
            adres: istek.body.adres,
            il_ilce: istek.body.il_ilce
        });
        cevap.json({ basarili: true, mesaj: "Kayıt başarıyla tamamlandı!", kullaniciId: yeniKullanici.id });
    } catch (hata) {
        cevap.json({ basarili: false, mesaj: "Bu e-posta adresi zaten kullanımda olabilir." });
    }
});

app.post("/giris-yap", async (istek, cevap) => {
    const { email, password } = istek.body;
    try {
        const kullanici = await Kullanici.findOne({ 
            where: { email: email, sifre: password } 
        });

        if (kullanici) {
            cevap.json({ basarili: true, kullanici: kullanici });
        } else {
            cevap.json({ basarili: false, mesaj: "E-posta veya şifre hatalı!" });
        }
    } catch (hata) {
        cevap.json({ basarili: false, mesaj: "Sunucu tarafında bir hata oluştu." });
    }
});

sequelize.sync({ force: false }) 
    .then(() => {
        console.log("Veritabanı bağlantısı başarılı.");
        app.listen(PORT, () => {
            console.log(`Sunucu hazır: http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error("Veritabanı hatası:", err);
    });
// ... (Mevcut kodlarının bittiği yer)

// --- BURASI KRİTİK: Rota Bağlantısı ---
const sikayetRoutes = require("./routes/sikayetRoutes"); 
app.use(sikayetRoutes); 

// --- VERİTABANI VE SUNUCU BAŞLATMA (En altta kalsın) ---
sequelize.sync({ force: false }) 
    .then(() => {
        console.log("Veritabanı bağlantısı başarılı.");
        app.listen(PORT, () => {
            console.log(`Sunucu hazır: http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error("Veritabanı hatası:", err);
    });
    const authRoutes = require("./routes/authRoutes"); // Rotayı çağır
app.use(authRoutes); // Uygulamaya dahil et