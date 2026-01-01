const express = require('express');
const router = express.Router();
const Kullanici = require('../models/Kullanici');

router.get("/sifre-yenile", (req, res) => {
    res.render("sifre-yenile", { status: req.query.status });
});

router.post("/sifre-guncelle", async (req, res) => {
    const { email, telefon, yeniSifre } = req.body;

    try {
        const [guncellenenAdet] = await Kullanici.update(
            { sifre: yeniSifre }, 
            { where: { email: email, telefon: telefon } }
        );

        if (guncellenenAdet > 0) {
            res.redirect("/giris?status=reset_success");
        } else {
            res.redirect("/sifre-yenile?status=error");
        }
    } catch (error) {
        console.error("Güncelleme Hatası:", error);
        res.redirect("/sifre-yenile?status=db_error");
    }
});

module.exports = router;