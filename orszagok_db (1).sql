-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Gép: 127.0.0.1
-- Létrehozás ideje: 2026. Dec 16. 11:52
-- Kiszolgáló verziója: 10.4.32-MariaDB
-- PHP verzió: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Adatbázis: `orszagok_db`
--
CREATE DATABASE IF NOT EXISTS `orszagok_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_hungarian_ci;
USE `orszagok_db`;

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `country`
--

CREATE TABLE `country` (
  `id` int(11) NOT NULL,
  `country_name` varchar(150) NOT NULL,
  `population` int(11) DEFAULT NULL,
  `mass_territory` int(11) DEFAULT NULL,
  `flag_colors` varchar(255) DEFAULT NULL,
  `region_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

--
-- A tábla adatainak kiíratása `country`
--

INSERT INTO `country` (`id`, `country_name`, `population`, `mass_territory`, `flag_colors`, `region_id`) VALUES
(1, 'Magyarország', 9600000, 93030, 'Piros, fehér, zöld', 1),
(2, 'Japán', 124500000, 377975, 'Fehér, piros', 2),
(3, 'Egyiptom', 112700000, 1002450, 'Piros, fehér, fekete', 3),
(4, 'Kanada', 40000000, 9984670, 'Piros, fehér', 4),
(5, 'Brazília', 203000000, 8515767, 'Zöld, sárga, kék, fehér', 5),
(6, 'Ausztrália', 27000000, 7692024, 'Kék, fehér, piros', 6),
(7, 'Új-Zéland', 5300000, 268021, 'Kék, fehér, piros', 6),
(8, 'Ausztria', 9200000, 82409, 'Piros, fehér', 1),
(9, 'Németország', 84100000, 348560, 'Fekete, piros, sárga', 1),
(10, 'Franciaország', 66600000, 547557, 'Kék, fehér, piros', 1),
(11, 'Olaszország', 58900000, 294140, 'Zöld, fehér, piros', 1),
(12, 'Spanyolország', 48600000, 498980, 'Piros, sárga', 1),
(13, 'Portugália', 10400000, 91590, 'Zöld, piros', 1),
(14, 'Lengyelország', 37500000, 306230, 'Fehér, piros', 1),
(15, 'Csehország', 10900000, 77240, 'Fehér, piros, kék', 1),
(16, 'Szlovákia', 5400000, 48088, 'Fehér, kék, piros', 1),
(17, 'Románia', 19000000, 230170, 'Kék, sárga, piros', 1),
(18, 'Bulgária', 6400000, 108560, 'Fehér, zöld, piros', 1),
(19, 'Görögország', 10000000, 128900, 'Kék, fehér', 1),
(20, 'Horvátország', 3900000, 55960, 'Piros, fehér, kék', 1),
(21, 'Szerbia', 6600000, 87460, 'Piros, kék, fehér', 1),
(22, 'Szlovénia', 2100000, 20140, 'Fehér, kék, piros', 1),
(23, 'Bosznia-Hercegovina', 3100000, 51187, 'Kék, sárga, fehér', 1),
(24, 'Montenegró', 620000, 13450, 'Piros, arany', 1),
(25, 'Albánia', 2360000, 27400, 'Piros, fekete', 1),
(26, 'Észak-Macedónia', 1820000, 25220, 'Piros, sárga', 1),
(27, 'Belgium', 11800000, 30280, 'Fekete, sárga, piros', 1),
(28, 'Hollandia', 18000000, 33720, 'Piros, fehér, kék', 1),
(29, 'Luxemburg', 687000, 2590, 'Piros, fehér, világoskék', 1),
(30, 'Svájc', 9000000, 39516, 'Piros, fehér', 1),
(31, 'Egyesült Királyság', 69600000, 241930, 'Piros, fehér, kék', 1),
(32, 'Írország', 5500000, 68890, 'Zöld, fehér, narancssárga', 1),
(33, 'Norvégia', 5600000, 365268, 'Piros, fehér, kék', 1),
(34, 'Svédország', 10600000, 410340, 'Kék, sárga', 1),
(35, 'Finnország', 5600000, 303890, 'Fehér, kék', 1),
(36, 'Dánia', 6000000, 42430, 'Piros, fehér', 1),
(37, 'Izland', 392000, 100250, 'Kék, fehér, piros', 1),
(38, 'Ukrajna', 37900000, 579320, 'Kék, sárga', 1),
(39, 'Belarusz', 9100000, 202910, 'Piros, zöld, fehér', 1),
(40, 'Oroszország', 143500000, 16376870, 'Fehér, kék, piros', 1),
(41, 'Moldova', 2400000, 32850, 'Kék, sárga, piros', 1),
(42, 'Kína', 1416600000, 9388211, 'Piros, sárga', 2),
(43, 'India', 1463900000, 2973190, 'Narancssárga, fehér, zöld, kék', 2),
(44, 'Pakisztán', 255220000, 770880, 'Zöld, fehér', 2),
(45, 'Banglades', 175690000, 130170, 'Zöld, piros', 2),
(46, 'Indonézia', 285720000, 1811570, 'Piros, fehér', 2),
(47, 'Vietnam', 101600000, 310070, 'Piros, sárga', 2),
(48, 'Thaiföld', 71700000, 510890, 'Piros, fehér, kék', 2),
(49, 'Malajzia', 35900000, 328550, 'Piros, fehér, kék, sárga', 2),
(50, 'Szingapúr', 5900000, 700, 'Piros, fehér', 2),
(51, 'Fülöp-szigetek', 116800000, 298170, 'Kék, piros, fehér, sárga', 2),
(52, 'Dél-Korea', 51700000, 97230, 'Fehér, piros, kék, fekete', 2),
(53, 'Észak-Korea', 26500000, 120410, 'Piros, fehér, kék', 2),
(54, 'Mongólia', 3500000, 1553560, 'Piros, kék, sárga', 2),
(55, 'Nepál', 29600000, 143350, 'Piros, kék, fehér', 2),
(56, 'Srí Lanka', 22000000, 62710, 'Bordó, sárga, zöld, narancssárga', 2),
(57, 'Mianmar', 54900000, 653290, 'Sárga, zöld, piros, fehér', 2),
(58, 'Kambodzsa', 17800000, 176520, 'Kék, piros, fehér', 2),
(59, 'Laosz', 7800000, 230800, 'Piros, kék, fehér', 2),
(60, 'Afganisztán', 43800000, 652860, 'Fekete, piros, zöld, fehér', 2),
(61, 'Irán', 92400000, 1628550, 'Zöld, fehér, piros', 2),
(62, 'Irak', 47000000, 434320, 'Piros, fehér, fekete, zöld', 2),
(63, 'Szaúd-Arábia', 34600000, 2149690, 'Zöld, fehér', 2),
(64, 'Egyesült Arab Emírségek', 11300000, 83600, 'Piros, zöld, fehér, fekete', 2),
(65, 'Izrael', 9500000, 21640, 'Fehér, kék', 2),
(66, 'Jordánia', 11500000, 88780, 'Fekete, fehér, zöld, piros', 2),
(67, 'Libanon', 5800000, 10230, 'Piros, fehér, zöld', 2),
(68, 'Omán', 5500000, 309500, 'Fehér, piros, zöld', 2),
(69, 'Katar', 3100000, 11610, 'Fehér, bordó', 2),
(70, 'Kuvait', 5000000, 17820, 'Zöld, fehér, piros, fekete', 2),
(71, 'Jemen', 41800000, 527970, 'Piros, fehér, fekete', 2),
(72, 'Kazahsztán', 20800000, 2699700, 'Világoskék, sárga', 2),
(73, 'Üzbegisztán', 37100000, 425400, 'Kék, fehér, zöld, piros', 2),
(74, 'Türkmenisztán', 7600000, 469930, 'Zöld, fehér, piros', 2),
(75, 'Kirgizisztán', 7300000, 191800, 'Piros, sárga', 2),
(76, 'Tádzsikisztán', 10800000, 139960, 'Piros, fehér, zöld', 2),
(77, 'Örményország', 3000000, 28470, 'Piros, kék, narancssárga', 2),
(78, 'Grúzia', 3700000, 69490, 'Fehér, piros', 2),
(79, 'Azerbajdzsán', 10400000, 82658, 'Kék, piros, zöld, fehér', 2),
(80, 'Dél-afrikai Köztársaság', 64700000, 1213090, 'Piros, kék, zöld, sárga, fekete, fehér', 3),
(81, 'Nigéria', 237530000, 910770, 'Zöld, fehér', 3),
(82, 'Etiópia', 135500000, 1000000, 'Zöld, sárga, piros, kék', 3),
(83, 'Kenya', 56400000, 569140, 'Fekete, piros, zöld, fehér', 3),
(84, 'Tanzánia', 70500000, 885800, 'Zöld, sárga, fekete, kék', 3),
(85, 'Uganda', 51400000, 199810, 'Fekete, sárga, piros', 3),
(86, 'Ghána', 35100000, 227540, 'Piros, sárga, zöld, fekete', 3),
(87, 'Szenegál', 18900000, 192530, 'Zöld, sárga, piros', 3),
(88, 'Elefántcsontpart', 32700000, 318000, 'Narancssárga, fehér, zöld', 3),
(89, 'Kamerun', 29900000, 472710, 'Zöld, piros, sárga', 3),
(90, 'Algéria', 47400000, 2381740, 'Zöld, fehér, piros', 3),
(91, 'Marokkó', 38400000, 446300, 'Piros, zöld', 3),
(92, 'Tunézia', 12300000, 155360, 'Piros, fehér', 3),
(93, 'Líbia', 7400000, 1759540, 'Piros, fekete, zöld, fehér', 3),
(94, 'Szudán', 51700000, 1765048, 'Piros, fehér, fekete, zöld', 3),
(95, 'Kongói Demokratikus Köztársaság', 112800000, 2267050, 'Kék, piros, sárga', 3),
(96, 'Angola', 39000000, 1246700, 'Piros, fekete, sárga', 3),
(97, 'Mozambik', 35600000, 786380, 'Zöld, fekete, sárga, fehér, piros', 3),
(98, 'Zimbabwe', 17000000, 386850, 'Zöld, sárga, piros, fekete, fehér', 3),
(99, 'Zambia', 21900000, 743390, 'Zöld, piros, fekete, narancssárga', 3),
(100, 'Botswana', 2560000, 566730, 'Világoskék, fekete, fehér', 3),
(101, 'Namíbia', 3090000, 823290, 'Kék, piros, zöld, fehér, sárga', 3),
(102, 'Madagaszkár', 32700000, 581540, 'Fehér, piros, zöld', 3),
(103, 'Ruanda', 14600000, 24670, 'Kék, sárga, zöld', 3),
(104, 'Szomália', 19700000, 627340, 'Kék, fehér', 3),
(105, 'Egyesült Államok', 347000000, 9147420, 'Piros, fehér, kék', 4),
(106, 'Mexikó', 132000000, 1943950, 'Zöld, fehér, piros', 4),
(107, 'Guatemala', 18700000, 107160, 'Kék, fehér', 4),
(108, 'Belize', 422000, 22810, 'Kék, piros, fehér', 4),
(109, 'Honduras', 11000000, 111890, 'Kék, fehér', 4),
(110, 'El Salvador', 6300000, 20720, 'Kék, fehér', 4),
(111, 'Nicaragua', 7100000, 120340, 'Kék, fehér', 4),
(112, 'Costa Rica', 5200000, 51060, 'Kék, fehér, piros', 4),
(113, 'Panama', 4570000, 74340, 'Fehér, piros, kék', 4),
(114, 'Kuba', 11100000, 106440, 'Kék, fehér, piros', 4),
(115, 'Haiti', 11900000, 27560, 'Kék, piros', 4),
(116, 'Dominikai Köztársaság', 11500000, 48320, 'Piros, fehér, kék', 4),
(117, 'Jamaica', 2840000, 10830, 'Fekete, zöld, sárga', 4),
(118, 'Bahama-szigetek', 403000, 10010, 'Türkiz, sárga, fekete', 4),
(119, 'Trinidad és Tobago', 1500000, 5130, 'Piros, fehér, fekete', 4),
(120, 'Argentína', 45900000, 2736690, 'Világoskék, fehér, sárga', 5),
(121, 'Chile', 19900000, 743532, 'Fehér, piros, kék', 5),
(122, 'Kolumbia', 53400000, 1109500, 'Sárga, kék, piros', 5),
(123, 'Peru', 34600000, 1279996, 'Piros, fehér', 5),
(124, 'Venezuela', 28500000, 882050, 'Sárga, kék, piros, fehér', 5),
(125, 'Ecuador', 18300000, 276841, 'Sárga, kék, piros', 5),
(126, 'Bolívia', 12600000, 1083300, 'Piros, sárga, zöld', 5),
(127, 'Paraguay', 7000000, 397300, 'Piros, fehér, kék', 5),
(128, 'Uruguay', 3400000, 175020, 'Fehér, kék, sárga', 5),
(129, 'Guyana', 840000, 196850, 'Zöld, sárga, piros, fekete, fehér', 5),
(130, 'Suriname', 640000, 156000, 'Zöld, fehér, piros, sárga', 5),
(131, 'Fidzsi', 933000, 18270, 'Világoskék, fehér, piros, sárga', 6),
(132, 'Pápua Új-Guinea', 10800000, 452860, 'Fekete, piros, sárga, fehér', 6),
(133, 'Szamoa', 220000, 2830, 'Piros, kék, fehér', 6),
(134, 'Tonga', 100000, 720, 'Piros, fehér', 6),
(135, 'Vanuatu', 340000, 12190, 'Piros, zöld, sárga, fekete', 6),
(136, 'Salamon-szigetek', 840000, 27990, 'Kék, zöld, sárga, fehér', 6),
(137, 'Mikronézia', 110000, 700, 'Világoskék, fehér', 6),
(138, 'Palau', 18000, 460, 'Világoskék, sárga', 6),
(139, 'Kiribati', 140000, 810, 'Piros, kék, fehér, sárga', 6),
(140, 'Marshall-szigetek', 42000, 180, 'Kék, fehér, narancssárga', 6),
(141, 'Tuvalu', 9000, 30, 'Világoskék, sárga, fehér, piros', 6);

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `region`
--

CREATE TABLE `region` (
  `id` int(11) NOT NULL,
  `region_name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

--
-- A tábla adatainak kiíratása `region`
--

INSERT INTO `region` (`id`, `region_name`) VALUES
(1, 'Európa'),
(2, 'Ázsia'),
(3, 'Afrika'),
(4, 'Észak-Amerika'),
(5, 'Dél-Amerika'),
(6, 'Ausztrália és Óceánia'),
(7, 'Antarktisz');

--
-- Indexek a kiírt táblákhoz
--

--
-- A tábla indexei `country`
--
ALTER TABLE `country`
  ADD PRIMARY KEY (`id`),
  ADD KEY `region_id` (`region_id`);

--
-- A tábla indexei `region`
--
ALTER TABLE `region`
  ADD PRIMARY KEY (`id`);

--
-- A kiírt táblák AUTO_INCREMENT értéke
--

--
-- AUTO_INCREMENT a táblához `country`
--
ALTER TABLE `country`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=142;

--
-- AUTO_INCREMENT a táblához `region`
--
ALTER TABLE `region`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- Megkötések a kiírt táblákhoz
--

--
-- Megkötések a táblához `country`
--
ALTER TABLE `country`
  ADD CONSTRAINT `country_ibfk_1` FOREIGN KEY (`region_id`) REFERENCES `region` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
