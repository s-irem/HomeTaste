const express = require('express');
const router = express.Router();
const Kullanici = require('../models/Kullanici');

router.post("/sikayet-gonder", async function (req, res) {
    const { email, mesaj } = req.body;

    try {
        const user = await Kullanici.findOne({ 
            where: { email: email } 
        });

        if (user) {
            res.redirect("/sikayet?status=success&userName=" + encodeURIComponent(user.ad_soyad));
        } else {
            res.redirect("/sikayet?status=error");
        }
    } catch (error) {
        console.error("Veritabanı Hatası:", error);
        res.redirect("/sikayet?status=db_error");
    }
});

module.exports = router;