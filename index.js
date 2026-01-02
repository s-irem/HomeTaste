
let yemekListesi = [];

const yemekleriYukle = async () => {
    yemekListesi = await Yemek.findAll();
};


process.on('unhandledRejection', (reason, promise) => {
    console.error('--- YAKALANAMAYAN HATA (Asenkron) ---');
    console.error('Neden:', reason);
});

process.on('uncaughtException', (err) => {
    console.error('--- SİSTEMİ DURDURAN KRİTİK HATA ---');
    console.error(err);
});



const express = require("express");
const path = require("path");
const multer = require("multer"); 
const sequelize = require("./config/db"); 
const Kullanici = require('./models/Kullanici');
const Sepet = require('./models/Sepet');
const Yemek = require('./models/Yemek'); 
const fs = require("fs"); 

const app = express();
const PORT = process.env.PORT || 3000;

const sikayetRoutes = require("./routes/sikayetRoutes");
const authRoutes = require("./routes/authRoutes");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "./public/img"); 
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname)); 
    }
});
const upload = multer({ storage: storage });


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use("/img", express.static(path.join(__dirname, "public/img")));
app.use(express.urlencoded({ extended: true })); 
app.use(express.json()); 


app.use(sikayetRoutes); 
app.use(authRoutes);


Sepet.belongsTo(Yemek, { foreignKey: 'urun_id' });
Yemek.hasMany(Sepet, { foreignKey: 'urun_id' });
Sepet.belongsTo(Kullanici, { foreignKey: 'musteri_id' });
Yemek.belongsTo(Kullanici, { foreignKey: 'satici_id' });
Kullanici.hasMany(Yemek, { foreignKey: 'satici_id' });

const kategoriIsimleri = ["Hepsi", ...new Set(yemekListesi.map(y => y.kategori))];

const turkceKarakterTemizle = (str) => {
    return str.toLowerCase()
        .replace(/ç/g, 'c')
        .replace(/ğ/g, 'g')
        .replace(/ı/g, 'i')
        .replace(/ö/g, 'o')
        .replace(/ş/g, 's')
        .replace(/ü/g, 'u')
        .replace(/ /g, ""); 
};

const kategoriler = kategoriIsimleri.map(isim => {
    let resimAdi;

    if (isim == "Dolma Sarma") {
        resimAdi = "dolmasarma.png"; 
    } else {
        resimAdi = turkceKarakterTemizle(isim) + ".png";
    }

    return { ad: isim, resim: resimAdi };
});

app.use((istek, cevap, sonraki) => {
    cevap.locals.yemekler = yemekListesi;
    cevap.locals.kategoriler = [
        { ad: "Hepsi", resim: "hepsi.png" },
        { ad: "Dolma Sarma", resim: "sarma.png" },
        { ad: "Salata", resim: "salata.png" },
        { ad: "Çorba", resim: "corba.png" }
    ];
    
    sonraki();
});

app.get("/", (req, res) => { res.render("index"); });
app.get("/giris", (req, res) => { res.render("giris"); });
app.get("/kayit", (req, res) => { res.render("kayit"); });
app.get("/tamamla", (req, res) => { res.render("tamamla"); });
app.get("/sikayet", (req, res) => { res.render("sikayet", { status: req.query.status, userName: req.query.userName }); });
app.get("/nasilCalisir", (req, res) => {res.render("nasilCalisir");});

app.get("/saticiProfil/:email", async (req, res) => {
    try {
        const satici = await Kullanici.findOne({ where: { email: req.params.email } }); 
        if (!satici) return res.status(404).send("Satıcı bulunamadı");
        
        const yemekler = await Yemek.findAll({ where: { satici_id: satici.id } });
        res.render("saticiProfil", { 
            satici: satici, 
            yemekler: yemekler,
            yorumlar: [],
            mesaj: req.query.mesaj,
            user: req.session?.user || null 
        });
    } catch (error) {
        console.error("Profil yükleme hatası:", error);
        res.redirect("/"); 
    }
});
app.get("/saticiPanel/:email", async (req, res) => {
    try {
        const saticiEmail = req.params.email;
        const satici = await Kullanici.findOne({ where: { email: saticiEmail } });

        if (!satici) {
            return res.status(404).send("Satıcı bulunamadı.");
        }

        const yemekler = await Yemek.findAll({ where: { satici_id: satici.id } });

        res.render("saticiPanel", { 
            satici: satici, 
            products: yemekler
        });
    } catch (error) {
        console.error("Panel Hatası:", error);
        res.status(500).send("Sunucu hatası.");
    }
});

app.get("/siparis", async (req, res) => {
    try {
        const musteriId = 1; 
        const yemekler = await Yemek.findAll({
            include: [{ model: Kullanici }]
        });
        
        const sepetim = await Sepet.findAll({
            where: { musteri_id: musteriId },
            include: [{ model: Yemek }]
        });

        res.render("siparis", { 
            yemekler: yemekler, 
            sepet: sepetim, 
            kullanici: { id: musteriId } 
        });
    } catch (error) {
        res.status(500).send("Veri çekme hatası.");
    }
});
app.post("/sepete-ekle", async (req, res) => {
    try {
        const { urun_id, fiyat, musteri_id } = req.body;
        if (!urun_id || !fiyat || !musteri_id) return res.status(400).json({ basarili: false });

        const [item, created] = await Sepet.findOrCreate({
            where: { musteri_id: musteri_id, urun_id: urun_id },
            defaults: { adet: 1, fiyat: fiyat }
        });

        if (!created) {
            item.adet += 1;
            await item.save(); 
        }
        res.json({ basarili: true, mesaj: "Ürün sepete eklendi!" });
    } catch (error) {
        console.error("KRİTİK SEPET HATASI:", error.message);
        res.status(500).json({ basarili: false });
    }
});

app.post("/sepet-adet", async (req, res) => {
    const { urun_id, islem, musteri_id } = req.body;
    try {
        const urun = await Sepet.findOne({ where: { urun_id, musteri_id } });
        if (!urun) return res.json({ basarili: false });

        if (islem == "arttir") urun.adet += 1;
        else if (islem == "azalt" && urun.adet > 1) urun.adet -= 1;
        else if (islem == "azalt" && urun.adet == 1) {
            await urun.destroy();
            return res.json({ basarili: true, silindi: true });
        }

        await urun.save();
        res.json({ basarili: true });
    } catch (error) {
        res.status(500).json({ basarili: false });
    }
});
app.post("/urun-ekle", upload.single("resim"), async (req, res) => {
    try {
        const { ad, fiyat, kategori, satici_id } = req.body;
        const resimYolu = "/img/" + req.file.filename;

        await Yemek.create({
            ad: ad,
            fiyat: fiyat,
            kategori: kategori,
            resim: resimYolu,
            satici_id: satici_id
        });

        await yemekleriYukle(); 
        
        res.redirect("back");
    } catch (error) {
        console.error("Ürün ekleme hatası:", error);
        res.status(500).send("Ürün eklenemedi.");
    }
});

app.get("/odeme", async (req, res) => {
    try {
        const musteriId = 1; 
        const sepetim = await Sepet.findAll({
            where: { musteri_id: musteriId },
            include: [{ model: Yemek }]
        });
        res.render("odeme", { sepet: sepetim });
    } catch (error) {
        console.error("Ödeme sayfası yüklenemedi:", error);
        res.status(500).send("Ödeme sayfası yüklenemedi.");
    }
});


app.post("/odeme", async (req, res) => {
    try {
        const musteriId = 1; 
        await Sepet.destroy({ where: { musteri_id: musteriId } });
        res.redirect("/tamamla");
    } catch (error) {
        console.error("Ödeme Hatası:", error);
        res.status(500).send("Ödeme sırasında hata oluştu.");
    }
});


app.post("/kayit-ol", upload.fields([{ name: "profil_foto" }, { name: "sertifika_dosya" }]), async (req, res) => {
    try {
        const { name, email, phone, password, rol } = req.body;
        const yeniKullanici = await Kullanici.create({
            ad_soyad: name,
            email: email,
            telefon: phone,
            sifre: password,
            rol: rol
        });
        res.json({ basarili: true, mesaj: "Kayıt tamamlandı!", kullaniciId: yeniKullanici.id });
    } catch (hata) {
        res.json({ basarili: false, mesaj: "E-posta kullanımda olabilir." });
    }
});

app.post("/giris-yap", async (req, res) => {
    const { email, password } = req.body;
    try {
        const kullanici = await Kullanici.findOne({ where: { email, sifre: password } });
        if (kullanici) {
            res.json({ basarili: true, kullanici: kullanici });
        } else {
            res.json({ basarili: false, mesaj: "E-posta veya şifre hatalı!" });
        }
    } catch (hata) {
        res.status(500).json({ basarili: false });
    }
});


sequelize.sync({ force: false }).then(() => {
    console.log("Veritabanı bağlantısı başarılı.");
    app.listen(PORT, () => console.log(`Sunucu hazır: http://localhost:${PORT}`));
}).catch(err => console.error("Veritabanı hatası:", err));
