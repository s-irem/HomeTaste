-- MySQL dump 10.13  Distrib 8.0.44, for Win64 (x86_64)
--
-- Host: localhost    Database: hometaste
-- ------------------------------------------------------
-- Server version	8.0.44

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `basket`
--

DROP TABLE IF EXISTS `basket`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `basket` (
  `id` int NOT NULL AUTO_INCREMENT,
  `musteri_id` int NOT NULL,
  `urun_id` int NOT NULL,
  `adet` int DEFAULT '1',
  `fiyat` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `musteri_id` (`musteri_id`),
  KEY `urun_id` (`urun_id`),
  CONSTRAINT `basket_ibfk_1` FOREIGN KEY (`musteri_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `basket_ibfk_2` FOREIGN KEY (`urun_id`) REFERENCES `yemekler` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `basket`
--

LOCK TABLES `basket` WRITE;
/*!40000 ALTER TABLE `basket` DISABLE KEYS */;
/*!40000 ALTER TABLE `basket` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `comments`
--

DROP TABLE IF EXISTS `comments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `comments` (
  `id` int NOT NULL AUTO_INCREMENT,
  `urun_id` int NOT NULL,
  `musteri_id` int NOT NULL,
  `puan` int DEFAULT NULL,
  `yorum_metni` text,
  `tarih` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `urun_id` (`urun_id`),
  KEY `musteri_id` (`musteri_id`),
  CONSTRAINT `comments_ibfk_1` FOREIGN KEY (`urun_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  CONSTRAINT `comments_ibfk_2` FOREIGN KEY (`musteri_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `comments_chk_1` CHECK ((`puan` between 1 and 5))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `comments`
--

LOCK TABLES `comments` WRITE;
/*!40000 ALTER TABLE `comments` DISABLE KEYS */;
/*!40000 ALTER TABLE `comments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `orders`
--

DROP TABLE IF EXISTS `orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `orders` (
  `id` int NOT NULL AUTO_INCREMENT,
  `siparis_kodu` varchar(50) NOT NULL,
  `musteri_id` int NOT NULL,
  `toplam_tutar` decimal(10,2) DEFAULT NULL,
  `teslimat_adresi` text,
  `siparis_tarihi` datetime DEFAULT CURRENT_TIMESTAMP,
  `durum` enum('hazirlaniyor','yolda','teslim_edildi') DEFAULT 'hazirlaniyor',
  PRIMARY KEY (`id`),
  UNIQUE KEY `siparis_kodu` (`siparis_kodu`),
  KEY `musteri_id` (`musteri_id`),
  CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`musteri_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `orders`
--

LOCK TABLES `orders` WRITE;
/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `id` int NOT NULL AUTO_INCREMENT,
  `satici_id` int NOT NULL,
  `ad` varchar(100) NOT NULL,
  `fiyat` decimal(10,2) NOT NULL,
  `kategori` varchar(50) DEFAULT NULL,
  `resim_yolu` varchar(255) DEFAULT NULL,
  `aciklama` text,
  `icerik_malzemeler` text,
  PRIMARY KEY (`id`),
  KEY `satici_id` (`satici_id`),
  CONSTRAINT `products_ibfk_1` FOREIGN KEY (`satici_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `ad_soyad` varchar(255) COLLATE utf8mb4_turkish_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_turkish_ci NOT NULL,
  `telefon` varchar(255) COLLATE utf8mb4_turkish_ci DEFAULT NULL,
  `sifre` varchar(255) COLLATE utf8mb4_turkish_ci NOT NULL,
  `rol` enum('musteri','satici') COLLATE utf8mb4_turkish_ci NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  UNIQUE KEY `email_2` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_turkish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Elif Parlak','ecemumut309@gmail.com','5356449507','1304','musteri'),(2,'Mercan Maraş','mrcnmrs@icloud.com','5446115923','123456','musteri'),(3,'İrem Şahbaz','isahbaz36@gmail.com','5541998971','1234567','musteri'),(4,'Ayşe Şahin','aysesahin@gmail.com','5359875642','1234','satici'),(5,'Elif Yılmaz','elif.yilmaz@testmail.com','0500 111 0101','elif123','satici'),(6,'Zeynep Demir','zeynep.demir@testmail.com','0500 111 0102','zeynep1','satici'),(7,'Ayşe Karaca','ayse.karaca@testmail.com','0500 111 0103','ayse123','satici');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `yemekler`
--

DROP TABLE IF EXISTS `yemekler`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `yemekler` (
  `id` int NOT NULL AUTO_INCREMENT,
  `ad` varchar(255) NOT NULL,
  `fiyat` decimal(10,2) NOT NULL,
  `resim` varchar(255) NOT NULL DEFAULT '/img/default-food.png',
  `kategori` varchar(255) NOT NULL,
  `porsiyon` varchar(255) DEFAULT NULL,
  `hazirlanma_suresi` varchar(255) DEFAULT NULL,
  `alerjen_bilgisi` varchar(255) DEFAULT NULL,
  `icerik` text,
  `durum` enum('aktif','pasif') DEFAULT 'aktif',
  `satici_id` int NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `yemekler`
--

LOCK TABLES `yemekler` WRITE;
/*!40000 ALTER TABLE `yemekler` DISABLE KEYS */;
INSERT INTO `yemekler` VALUES (5,'Sarma',235.00,'/img/1766911207802.png','Dolma/Sarma','2 Kişilik','45-50',NULL,NULL,'aktif',4,'2025-12-28 08:40:07','2025-12-28 08:40:07'),(6,'Avokado Salatası',156.00,'/img/1766912053364.png','Salata','1 Kişilik','25-30 dk',NULL,NULL,'aktif',4,'2025-12-28 08:54:13','2025-12-28 08:54:13'),(7,'Yeşil Salata',135.00,'/img/1766912188823.png','Salata','1 Kişilik','25-30 dk',NULL,NULL,'aktif',4,'2025-12-28 08:56:28','2025-12-28 08:56:28'),(8,'Nar Salatası',156.00,'/img/1766912229442.png','Salata','1 Kişilik','25-30 dk',NULL,NULL,'aktif',4,'2025-12-28 08:57:09','2025-12-28 08:57:09'),(9,'Yayla Çorbası ',150.00,'/img/1766912286937.png','Çorba','1 Kişilik','45-50',NULL,NULL,'aktif',4,'2025-12-28 08:58:06','2025-12-28 08:58:06'),(10,'Enginar',400.00,'/img/1766912371444.png','Meze','2 Kişilik','45-50',NULL,NULL,'aktif',4,'2025-12-28 08:59:31','2025-12-28 08:59:31');
/*!40000 ALTER TABLE `yemekler` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-01-01 23:50:26
