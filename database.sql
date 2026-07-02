-- MySQL dump 10.13  Distrib 8.0.44, for Win64 (x86_64)
--
-- Host: localhost    Database: job_portal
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
-- Table structure for table `admin`
--

DROP TABLE IF EXISTS `admin`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admin` (
  `id` int NOT NULL AUTO_INCREMENT,
  `email` varchar(100) DEFAULT NULL,
  `password` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admin`
--

LOCK TABLES `admin` WRITE;
/*!40000 ALTER TABLE `admin` DISABLE KEYS */;
INSERT INTO `admin` VALUES (1,'admin@gmail.com','admin123');
/*!40000 ALTER TABLE `admin` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `applications`
--

DROP TABLE IF EXISTS `applications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `applications` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int DEFAULT NULL,
  `role` varchar(100) DEFAULT NULL,
  `about` text,
  `resume` varchar(255) DEFAULT NULL,
  `status` varchar(20) DEFAULT 'pending',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `applications`
--

LOCK TABLES `applications` WRITE;
/*!40000 ALTER TABLE `applications` DISABLE KEYS */;
INSERT INTO `applications` VALUES (5,19,'cloud architecture','passionate engineer','1769781270732.pdf','approved'),(6,19,'web developer','-','1769782713857.pdf','rejected'),(7,14,'Frontend Developer','Motivated and detail-oriented Frontend Developer with hands-on experience in building responsive and user-friendly web applications using modern technologies such as HTML, CSS, JavaScript, and React. Skilled in API integration with Axios, implementing authentication flows, and developing CRUD-based dashboards. Passionate about creating clean UI designs, writing maintainable code, and continuously learning new technologies to deliver high-quality digital experiences.','1769801187047.pdf','rejected'),(8,17,'Full stack developer','-','1769802532571.pdf','rejected'),(9,18,'backend developer','_','1769802603746.pdf','pending'),(10,18,'marketing manager','_','1769802773834.pdf','rejected'),(11,21,'ml','h','1774192527541.pdf','pending');
/*!40000 ALTER TABLE `applications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `requests`
--

DROP TABLE IF EXISTS `requests`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `requests` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int DEFAULT NULL,
  `job_title` varchar(100) DEFAULT NULL,
  `status` varchar(20) DEFAULT 'Pending',
  `role` varchar(100) DEFAULT NULL,
  `about` text,
  `resume` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `requests_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `requests`
--

LOCK TABLES `requests` WRITE;
/*!40000 ALTER TABLE `requests` DISABLE KEYS */;
INSERT INTO `requests` VALUES (1,1,'AI ENGINEER','Approved',NULL,NULL,NULL),(2,1,'DATA SCIENTIST','Approved',NULL,NULL,NULL),(3,1,'full stack developer','Approved',NULL,NULL,NULL),(4,2,'ai','Rejected',NULL,NULL,NULL),(5,2,NULL,'approved','ai','hi','1769612762507-industry_report.pdf'),(6,2,NULL,'rejected','full stack','-','1769619196648-industry_report.pdf'),(7,4,NULL,'approved','data scientist','-','1769619939353-industry_report.pdf'),(8,13,NULL,'approved','developer','-','1769623002034-industry_report.pdf');
/*!40000 ALTER TABLE `requests` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `password` varchar(100) DEFAULT NULL,
  `role` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Pooja','pooja@gmail.com','123456',NULL),(2,'navinmathi','navinmathi@gmail.com','navinmathi',NULL),(3,'sri','sri@gmail.com','sri',NULL),(4,'pooja','24ad076@kpriet.ac.in','123',NULL),(5,'pooja','24ad076@kpriet.ac.in','123',NULL),(6,'karthika','karthika@gmail.com','karthika',NULL),(7,'sri','sri@gmail.com','sri',NULL),(8,'prajith','prajith@gmail.com','prajith',NULL),(9,'navin','navin@gmail.com','navin',NULL),(10,'rithi','rithi@gmail.com','rithi',NULL),(11,'sanju','sanju@gmail.com','sanju',NULL),(12,'sudhan','sudhan@gmail.com','sudhan',NULL),(13,'harshini','harshini@gmail.com','harshini',NULL),(14,'iniyaa','iniyaa@gmail.com','iniyaa','user'),(15,'admin','admin@gmail.com','admin123','user'),(16,'Admin','admin@gmail.com','admin123','admin'),(17,'poojag','poojag@gmail.com','poojag','user'),(18,'sri','sri@gmail.com','sri','user'),(19,'narmadha','narmadha@gmail.com','narmadha','user'),(20,'rohit','rr@gmail.com','1234','user'),(21,'dharshini','dharshini@gmail.com','dharshini','user'),(22,'PRAVEEN GANESAN','praveen@gmail.com','praveen','user');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-07-02 22:30:30
