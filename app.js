(function () {
  "use strict";

  const CART_KEY = "rm_cart_v1";
  const ORDERS_KEY = "rm_orders_v1";
  const THEME_KEY = "rm_theme_v1";
  const FAV_KEY = "rm_favorites_v1";
  const STUDIO_PREFS_KEY = "rm_studio_prefs_v1";
  const CHANNEL_NAME = "dollheaven_realtime_v1";

  function makeFallbackSvg(label) {
    const safe = String(label || "Doll Heaven").slice(0, 20);
    return (
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 240">' +
          '<rect width="300" height="240" fill="#F3E7D8"/>' +
          '<circle cx="150" cy="106" r="56" fill="#FFFDF9" stroke="#C8A282" stroke-width="3" stroke-dasharray="6 4"/>' +
          '<text x="150" y="122" font-size="52" text-anchor="middle">🧸</text>' +
          '<text x="150" y="196" font-family="sans-serif" font-size="14" font-weight="bold" fill="#785E4F" text-anchor="middle">' +
            safe +
          "</text>" +
        "</svg>"
      )
    );
  }

  /* ==========================================================================
     KATALOG 74 BONEKA RAJUT DOLL HEAVEN (DIPISAH SESUAI 7 KATEGORI)
     ========================================================================== */
  const RAW_PRODUCTS = [
    // 1. KATEGORI: HEWAN LUCU (11 Model)
    ["RM-01", "Hewan Lucu", "Panda Bambu Gemoy", "Boneka rajut panda hitam-putih empuk dengan ekspresi menggemaskan.", "16 cm", "Milk Cotton 5 Ply", 68000, "Siap Kirim", false, "Handcrafted_knitted_panda_doll_aa638323.jpg"],
    ["RM-02", "Hewan Lucu", "Tikus Kuning Ceria", "Boneka rajut tikus kuning mungil yang lembut untuk teman meja belajar.", "14 cm", "Milk Cotton 5 Ply", 62000, "Siap Kirim", false, "Yellow_knitted_mouse_toy_bbb5f152.jpg"],
    ["RM-03", "Hewan Lucu", "Anak Anjing Cokelat", "Anak anjing rajut dengan telinga terkulai manis dan isian dakron Grade A.", "16 cm", "Milk Cotton 5 Ply", 72000, "Siap Kirim", false, "Handmade_knitted_puppy_doll_1abb6b26.jpg"],
    ["RM-04", "Hewan Lucu", "Burung Hantu Bijak", "Burung hantu amigurumi dengan detail sayap rajut berlapis yang rapi.", "15 cm", "Milk Cotton 5 Ply", 70000, "Siap Kirim", false, "Knitted_yarn_owl_doll_1aa78923.jpg"],
    ["RM-05", "Hewan Lucu", "Katak Hijau Menggemaskan", "Boneka katak rajut lembut berwarna hijau pastel yang nyaman digenggam.", "14 cm", "Milk Cotton 5 Ply", 65000, "Siap Kirim", false, "Knitted_yarn_frog_plush_de8757dc.jpg"],
    ["RM-06", "Hewan Lucu", "Dino Pastel Sahabat", "Dinosaurus rajut ramah anak dengan duri punggung warna-warni.", "18 cm", "Milk Cotton 5 Ply", 78000, "Stok Terbatas", true, "Handcrafted_knitted_dinosaur_doll_beafb39e.jpg"],
    ["RM-07", "Hewan Lucu", "Rubah Oranye Hutan", "Rubah kecil berbulu oranye hangat dengan ujung ekor putih lembut.", "16 cm", "Milk Cotton 5 Ply", 74000, "Siap Kirim", false, "Knitted_yarn_fox_doll_d3fa255a.jpg"],
    ["RM-08", "Hewan Lucu", "Penguin Kutub Mini", "Penguin bulat menggemaskan yang siap menemani hari-harimu.", "15 cm", "Milk Cotton 5 Ply", 68000, "Siap Kirim", false, "Knitted_yarn_penguin_doll_3be5a103.jpg"],
    ["RM-09", "Hewan Lucu", "Anak Kucing Manis", "Anak kucing rajut mungil dengan kumis sulam tangan yang halus.", "15 cm", "Milk Cotton 5 Ply", 70000, "Siap Kirim", false, "Handcrafted_knitted_yarn_kitten_…_142d9e79.jpg"],
    ["RM-10", "Hewan Lucu", "Kelinci Telinga Panjang", "Kelinci rajut berbahan katun susu lembut yang cocok untuk kado spesial.", "18 cm", "Milk Cotton 5 Ply", 75000, "Stok Terbatas", true, "Knitted_yarn_bunny_doll_fdf1fb61.jpg"],
    ["RM-11", "Hewan Lucu", "Beruang Madu Klasik", "Beruang rajut klasik khas Doll Heaven dengan jahitan rapat dan empuk.", "17 cm", "Milk Cotton 5 Ply", 72000, "Siap Kirim", false, "Handcrafted_knitted_yarn_bear_doll_3213095b.jpg"],

    // 2. KATEGORI: TANAMAN & MAKANAN (5 Model)
    ["RM-12", "Tanaman & Makanan", "Jamur Merah Bintik", "Amigurumi jamur hutan bertopi merah bintik putih yang estetik.", "12 cm", "Milk Cotton 5 Ply", 52000, "Siap Kirim", false, "Knitted_yarn_mushroom_product_photo_6e45c554.jpg"],
    ["RM-13", "Tanaman & Makanan", "Stroberi Segar Rajut", "Boneka stroberi merah manis dengan daun hijau rajut di bagian atas.", "11 cm", "Milk Cotton 5 Ply", 48000, "Siap Kirim", false, "Knitted_yarn_strawberry_product_ad12cae4.jpg"],
    ["RM-14", "Tanaman & Makanan", "Boba Milk Tea Cup", "Gelas boba brown sugar versi rajut lengkap dengan sedotan dan mutiara boba.", "13 cm", "Milk Cotton 5 Ply", 58000, "Stok Terbatas", true, "Knitted_boba_milk_tea_cup_bc0c9869.jpg"],
    ["RM-15", "Tanaman & Makanan", "Kaktus Mini Dalam Pot", "Tanaman kaktus rajut anti-layu yang cocok mempercantik meja kerja.", "14 cm", "Milk Cotton 5 Ply", 55000, "Siap Kirim", false, "Handcrafted_knitted_cactus_produ…_56197130.jpg"],
    ["RM-16", "Tanaman & Makanan", "Alpukat Gemoy Biji Bulat", "Boneka alpukat hijau pastel dengan biji cokelat timbul yang empuk.", "13 cm", "Milk Cotton 5 Ply", 56000, "Siap Kirim", false, "Knitted_avocado_product_photo_20441a8a.jpg"],

    // 3. KATEGORI: SANRIO & KAWAII (4 Model)
    ["RM-17", "Sanrio & Kawaii", "Cinnamoroll Awan Putih", "Karakter anjing putih bertelinga lebar edisi kawaii rajutan halus.", "16 cm", "Milk Cotton 5 Ply", 85000, "Stok Terbatas", true, "sanrio-cinnamoroll-1x1-studio.jpg"],
    ["RM-18", "Sanrio & Kawaii", "Hangyodon Biru Lucu", "Boneka rajut Hangyodon dengan ekspresi ikonik yang unik dan menggemaskan.", "16 cm", "Milk Cotton 5 Ply", 85000, "Siap Kirim", false, "sanrio-hangyodon-1x1-studio.jpg"],
    ["RM-19", "Sanrio & Kawaii", "Kuromi Topi Jester", "Kuromi rajut bertopi hitam-ungu dengan detail tengkorak merah muda.", "17 cm", "Milk Cotton 5 Ply", 88000, "Stok Terbatas", true, "sanrio-kuromi-1x1-studio.jpg"],
    ["RM-20", "Sanrio & Kawaii", "Pompompurin Baret Cokelat", "Pompompurin kuning krem lengkap dengan topi baret cokelat khasnya.", "16 cm", "Milk Cotton 5 Ply", 85000, "Siap Kirim", false, "sanrio-pompompurin-1x1-studio.jpg"],

    // 4. KATEGORI: FANTASI & KARAKTER (8 Model)
    ["RM-21", "Fantasi & Karakter", "Unicorn Pelangi Pastel", "Unicorn rajut ajaib dengan tanduk emas dan surai warna-warni lembut.", "19 cm", "Milk Cotton 5 Ply", 82000, "Stok Terbatas", true, "Knitted_unicorn_doll_product_photo_70ef1d03.jpg"],
    ["RM-22", "Fantasi & Karakter", "Pink Puffball Bulat", "Karakter bola merah muda menggemaskan yang super empuk diremas.", "13 cm", "Milk Cotton 5 Ply", 60000, "Siap Kirim", false, "Handcrafted_pink_yarn_puffball_c…_d0ab47d3.jpg"],
    ["RM-23", "Fantasi & Karakter", "Roh Hutan Penjaga", "Boneka penjaga hutan bertubuh bulat dengan daun hijau di atas kepala.", "17 cm", "Milk Cotton 5 Ply", 79000, "Siap Kirim", false, "Handcrafted_yarn_forest_spirit_c…_dc316792.jpg"],
    ["RM-24", "Fantasi & Karakter", "Bocah Topi Jamur", "Karakter chibi lucu mengenakan topi jamur merah besar yang ikonik.", "17 cm", "Milk Cotton 5 Ply", 78000, "Siap Kirim", false, "Handcrafted_knitted_mushroom_boy_e31b91d0.jpg"],
    ["RM-25", "Fantasi & Karakter", "Ninja Bayangan Mini", "Boneka ninja rajut dengan ikat kepala dan kostum hitam siap beraksi.", "16 cm", "Milk Cotton 5 Ply", 76000, "Siap Kirim", false, "Knitted_ninja_toy_standing_3ceeca71.jpg"],
    ["RM-26", "Fantasi & Karakter", "Robot Retro Pastel", "Robot kecil hasil rajutan tangan dengan detail antena dan tombol lucu.", "16 cm", "Milk Cotton 5 Ply", 77000, "Siap Kirim", false, "Handcrafted_knitted_robot_doll_78fd7aa7.jpg"],
    ["RM-27", "Fantasi & Karakter", "Ksatria Pedang Mini", "Karakter petualang rajut lengkap dengan pedang mini rajutan tangan.", "17 cm", "Milk Cotton 5 Ply", 80000, "Siap Kirim", false, "Knitted_doll_with_sword_859d3f02.jpg"],
    ["RM-28", "Fantasi & Karakter", "Karakter Tanduk Imut", "Boneka amigurumi fantasi dengan sepasang tanduk kecil yang unik.", "17 cm", "Milk Cotton 5 Ply", 78000, "Siap Kirim", false, "Handcrafted_knitted_doll_with_horns_33dfea25.jpg"],

    // 5. KATEGORI: BONEKA CHIBI & KOSTUM (16 Model)
    ["RM-29", "Boneka Chibi & Kostum", "Chibi Klasik Doll Heaven", "Boneka amigurumi chibi berwajah manis dengan detail rambut rajutan rapi.", "17 cm", "Milk Cotton 5 Ply", 76000, "Siap Kirim", false, "Handcrafted_yarn_amigurumi_doll_0b58e3be.jpg"],
    ["RM-30", "Boneka Chibi & Kostum", "Chibi Studio Seri A", "Boneka rajut karakter koleksi studio dengan proporsi chibi yang imut.", "17 cm", "Milk Cotton 5 Ply", 76000, "Siap Kirim", false, "Knitted_yarn_doll_product_photo_b9b293f2.jpg"],
    ["RM-31", "Boneka Chibi & Kostum", "Chibi Kostum Merah Cerah", "Boneka chibi mengenakan pakaian rajut merah hangat penuh detail.", "17 cm", "Milk Cotton 5 Ply", 78000, "Siap Kirim", false, "Knitted_yarn_doll_in_red_cd0008d8.jpg"],
    ["RM-32", "Boneka Chibi & Kostum", "Chibi Setelan Jas Cokelat", "Boneka karakter berjas cokelat rapi, cocok untuk kado wisuda atau rekan kerja.", "18 cm", "Milk Cotton 5 Ply", 82000, "Siap Kirim", false, "Knitted_doll_in_brown_suit_354a8f68.jpg"],
    ["RM-33", "Boneka Chibi & Kostum", "Chibi Studio Seri B", "Varian boneka rajut handmade dengan kombinasi warna benang pastel.", "17 cm", "Milk Cotton 5 Ply", 76000, "Siap Kirim", false, "Knitted_yarn_doll_product_photo_17434d7b.jpg"],
    ["RM-34", "Boneka Chibi & Kostum", "Chibi Studio Seri C", "Boneka karakter rajut halus dengan jahitan tangan presisi tinggi.", "17 cm", "Milk Cotton 5 Ply", 76000, "Siap Kirim", false, "Knitted_yarn_doll_product_photo_80ecdfa4.jpg"],
    ["RM-35", "Boneka Chibi & Kostum", "Gadis Gaun Rajut Anggun", "Boneka chibi memakai gaun rajut cantik yang cocok untuk pajangan kamar.", "18 cm", "Milk Cotton 5 Ply", 82000, "Stok Terbatas", true, "Knitted_doll_wearing_dress_and_a6685a3d.jpg"],
    ["RM-36", "Boneka Chibi & Kostum", "Chibi Studio Seri D", "Koleksi boneka amigurumi edisi spesial dengan isian dakron padat.", "17 cm", "Milk Cotton 5 Ply", 76000, "Siap Kirim", false, "Knitted_yarn_doll_product_photo_d19ada3f.jpg"],
    ["RM-37", "Boneka Chibi & Kostum", "Chibi Seragam Sekolah A", "Boneka chibi berseragam rapi dengan detail kerah dan dasi mini.", "18 cm", "Milk Cotton 5 Ply", 80000, "Siap Kirim", false, "Knitted_doll_wearing_uniform_05fe4aa2.jpg"],
    ["RM-38", "Boneka Chibi & Kostum", "Boneka Rajut Handmade 01", "Boneka karakter buatan tangan menggunakan 100% benang katun susu.", "17 cm", "Milk Cotton 5 Ply", 75000, "Siap Kirim", false, "Handcrafted_knitted_yarn_doll_0c252d4a.jpg"],
    ["RM-39", "Boneka Chibi & Kostum", "Boneka Rajut Handmade 02", "Varian boneka rajut kasual yang lembut dan aman untuk segala usia.", "17 cm", "Milk Cotton 5 Ply", 75000, "Siap Kirim", false, "Handcrafted_knitted_yarn_doll_47eee258.jpg"],
    ["RM-40", "Boneka Chibi & Kostum", "Boneka Rajut Handmade 03", "Boneka karakter dengan detail rambut dan aksesori rajut yang menawan.", "17 cm", "Milk Cotton 5 Ply", 75000, "Siap Kirim", false, "Handcrafted_knitted_yarn_doll_5f183713.jpg"],
    ["RM-41", "Boneka Chibi & Kostum", "Chibi Kostum Biru Pastel", "Boneka rajut berbusana nuansa biru lembut yang menenangkan mata.", "17 cm", "Milk Cotton 5 Ply", 78000, "Siap Kirim", false, "Handcrafted_knitted_doll_with_bl…_904564e5.jpg"],
    ["RM-42", "Boneka Chibi & Kostum", "Chibi Seragam Sekolah B", "Karakter chibi berseragam akademi yang cocok jadi teman belajar.", "18 cm", "Milk Cotton 5 Ply", 80000, "Siap Kirim", false, "Knitted_doll_wearing_uniform_83fd96eb.jpg"],
    ["RM-43", "Boneka Chibi & Kostum", "Chibi Studio Seri E", "Boneka rajut kolektor dengan sentuhan akhir rapi khas Doll Heaven.", "17 cm", "Milk Cotton 5 Ply", 76000, "Siap Kirim", false, "Knitted_yarn_doll_product_photo_1202cd46.jpg"],
    ["RM-44", "Boneka Chibi & Kostum", "Chibi Seragam Klasik", "Boneka rajut berseragam klasik dengan detail kancing sulam tangan.", "18 cm", "Milk Cotton 5 Ply", 80000, "Siap Kirim", false, "Knitted_doll_in_uniform_292b708c.jpg"],

    // 6. KATEGORI: ANIME & MANHWA (7 Model)
    ["RM-45", "Anime & Manhwa", "Karakter Anime Chibi", "Boneka amigurumi bergaya karakter anime dengan detail rambut ikonik.", "18 cm", "Milk Cotton 5 Ply", 88000, "Siap Kirim", false, "Knitted_yarn_anime_character_a2384aaf.jpg"],
    ["RM-46", "Anime & Manhwa", "Farm Cow Manhwa Edition", "Boneka sapi menggemaskan edisi manhwa dengan detail lonceng mini.", "16 cm", "Milk Cotton 5 Ply", 86000, "Siap Kirim", false, "manhwa-farmcow-1x1-studio.jpg"],
    ["RM-47", "Anime & Manhwa", "Lan Wangji Chibi Rajut", "Karakter Lan Wangji berjubah putih-biru elegan lengkap dengan pita dahi.", "18 cm", "Milk Cotton 5 Ply", 92000, "Stok Terbatas", true, "manhwa-lanwangji-1x1-studio.jpg"],
    ["RM-48", "Anime & Manhwa", "MRA Collector Doll", "Boneka karakter edisi kolektor manhwa dengan detail busana berlapis.", "18 cm", "Milk Cotton 5 Ply", 90000, "Siap Kirim", false, "manhwa-mra-1x1-studio.jpg"],
    ["RM-49", "Anime & Manhwa", "Nakyum Hanbok Pastel", "Karakter Nakyum mengenakan pakaian tradisional rajut yang halus.", "18 cm", "Milk Cotton 5 Ply", 90000, "Siap Kirim", false, "manhwa-nakyum-1x1-studio.jpg"],
    ["RM-50", "Anime & Manhwa", "Seungho Noble Edition", "Karakter Seungho berjubah bangsawan gelap dengan detail sulaman rapi.", "18 cm", "Milk Cotton 5 Ply", 90000, "Siap Kirim", false, "manhwa-seungho-1x1-studio.jpg"],
    ["RM-51", "Anime & Manhwa", "Wei Wuxian Chibi Rajut", "Karakter Wei Wuxian berbusana hitam-merah ikonik dengan ikat rambut merah.", "18 cm", "Milk Cotton 5 Ply", 92000, "Stok Terbatas", true, "manhwa-weiwuxian-1x1-studio.jpg"],

    // 7. KATEGORI: GAME & POP CULTURE (23 Model)
    ["RM-52", "Game & Pop Culture", "Tukang Ledeng Topi Merah", "Amigurumi karakter game legendaris bertopi merah dan baju kodok biru.", "17 cm", "Milk Cotton 5 Ply", 85000, "Siap Kirim", false, "Red_plumber_amigurumi_knitted_yarn_30e71996.jpg"],
    ["RM-53", "Game & Pop Culture", "Petualang Topi Hijau", "Karakter pahlawan bertopi hijau runcing dengan detail tunik rajut.", "17 cm", "Milk Cotton 5 Ply", 85000, "Siap Kirim", false, "Knitted_doll_with_green_hat_23269c76.jpg"],
    ["RM-54", "Game & Pop Culture", "Retro Game Hero Chibi", "Boneka rajut karakter video game klasik yang penuh nostalgia.", "17 cm", "Milk Cotton 5 Ply", 84000, "Siap Kirim", false, "Knitted_doll_of_video_game_110f6a73.jpg"],
    ["RM-55", "Game & Pop Culture", "GTA VI — Flamingo Tropis", "Boneka rajut flamingo merah muda cerah edisi Vice City.", "17 cm", "Milk Cotton 5 Ply", 86000, "Siap Kirim", false, "gta6-flamingo-1x1-studio.jpg"],
    ["RM-56", "Game & Pop Culture", "GTA VI — Leonida Gator", "Boneka buaya hijau menggemaskan edisi rawa Leonida.", "16 cm", "Milk Cotton 5 Ply", 86000, "Siap Kirim", false, "gta6-gator-1x1-studio.jpg"],
    ["RM-57", "Game & Pop Culture", "GTA VI — Jason Chibi", "Karakter Jason versi amigurumi dengan topi dan gaya kasual.", "18 cm", "Milk Cotton 5 Ply", 89000, "Siap Kirim", false, "gta6-jason-1x1-studio.jpg"],
    ["RM-58", "Game & Pop Culture", "GTA VI — Lucia Chibi", "Karakter Lucia versi amigurumi dengan detail rambut dan outfit ikonik.", "18 cm", "Milk Cotton 5 Ply", 89000, "Stok Terbatas", true, "gta6-lucia-1x1-studio.jpg"],
    ["RM-59", "Game & Pop Culture", "HSR — Dan Heng", "Boneka rajut Dan Heng dari Astral Express dengan detail kostum presisi.", "18 cm", "Milk Cotton 5 Ply", 92000, "Siap Kirim", false, "hsr-danheng-1x1-studio.jpg"],
    ["RM-60", "Game & Pop Culture", "HSR — Kafka", "Karakter Kafka dengan mantel ungu-hitam dan kacamata khasnya.", "18 cm", "Milk Cotton 5 Ply", 94000, "Stok Terbatas", true, "hsr-kafka-1x1-studio.jpg"],
    ["RM-61", "Game & Pop Culture", "HSR — March 7th", "Karakter March 7th ceria dengan rambut merah muda-biru pastel.", "18 cm", "Milk Cotton 5 Ply", 92000, "Siap Kirim", false, "hsr-march7th-1x1-studio.jpg"],
    ["RM-62", "Game & Pop Culture", "HSR — Pom-Pom Kondektur", "Kondektur Astral Express Pom-Pom lengkap dengan topi merah-emasnya!", "17 cm", "Milk Cotton 5 Ply", 95000, "Stok Terbatas", true, "hsr-pompom-1x1-studio.jpg"],
    ["RM-63", "Game & Pop Culture", "RDR — Arthur Morgan", "Koboi legendaris Arthur Morgan lengkap dengan topi kulit dan syal rajut.", "18 cm", "Milk Cotton 5 Ply", 92000, "Stok Terbatas", true, "rdr-arthur-1x1-studio.jpg"],
    ["RM-64", "Game & Pop Culture", "RDR — Dutch van der Linde", "Karakter Dutch dengan rompi klasik dan kumis sulam tangan.", "18 cm", "Milk Cotton 5 Ply", 90000, "Siap Kirim", false, "rdr-dutch-1x1-studio.jpg"],
    ["RM-65", "Game & Pop Culture", "RDR — John Marston", "Karakter John Marston versi chibi rajut dengan jaket denim khasnya.", "18 cm", "Milk Cotton 5 Ply", 90000, "Siap Kirim", false, "rdr-john-1x1-studio.jpg"],
    ["RM-66", "Game & Pop Culture", "RDR — Sadie Adler", "Karakter Sadie Adler berbusana koboi kuning dengan topi lebar.", "18 cm", "Milk Cotton 5 Ply", 90000, "Siap Kirim", false, "rdr-sadie-1x1-studio.jpg"],
    ["RM-67", "Game & Pop Culture", "Silent Hill — Heather Mason", "Karakter Heather dengan rompi putih dan rambut pirang pendek.", "18 cm", "Milk Cotton 5 Ply", 90000, "Siap Kirim", false, "sh-heather-1x1-studio.jpg"],
    ["RM-68", "Game & Pop Culture", "Silent Hill — Bubble Nurse", "Varian chibi Bubble Head Nurse yang ikonik namun tetap menggemaskan.", "18 cm", "Milk Cotton 5 Ply", 90000, "Siap Kirim", false, "sh-nurse-1x1-studio.jpg"],
    ["RM-69", "Game & Pop Culture", "Silent Hill — Pyramid Head", "Pyramid Head versi amigurumi unik dengan helm segitiga rajutan kokoh.", "18 cm", "Milk Cotton 5 Ply", 94000, "Stok Terbatas", true, "sh-pyramid-1x1-studio.jpg"],
    ["RM-70", "Game & Pop Culture", "Silent Hill — Robbie Rabbit", "Maskot kelinci merah muda Robbie versi boneka rajut kolektor.", "18 cm", "Milk Cotton 5 Ply", 92000, "Siap Kirim", false, "sh-robbie-1x1-studio.jpg"],
    ["RM-71", "Game & Pop Culture", "WuWa — Changli", "Karakter Changli dengan rambut gradasi api dan busana elegan.", "18 cm", "Milk Cotton 5 Ply", 94000, "Stok Terbatas", true, "wuwa-changli-1x1-studio.jpg"],
    ["RM-72", "Game & Pop Culture", "WuWa — Encore", "Karakter Encore ceria lengkap dengan boneka domba kecilnya.", "17 cm", "Milk Cotton 5 Ply", 92000, "Siap Kirim", false, "wuwa-encore-1x1-studio.jpg"],
    ["RM-73", "Game & Pop Culture", "WuWa — Jinhsi", "Karakter Jinhsi berbusana putih-perak anggun dengan detail tanduk kecil.", "18 cm", "Milk Cotton 5 Ply", 94000, "Stok Terbatas", true, "wuwa-jinhsi-1x1-studio.jpg"],
    ["RM-74", "Game & Pop Culture", "WuWa — Rover", "Karakter utama Rover dengan jaket hitam-emas hasil rajutan rapi.", "18 cm", "Milk Cotton 5 Ply", 92000, "Siap Kirim", false, "wuwa-rover-1x1-studio.jpg"]
  ];

  function formatRupiah(amount) {
    const num = Number(amount) || 0;
    return "Rp " + num.toLocaleString("id-ID");
  }

  const catalogProducts = RAW_PRODUCTS.map(function (row) {
    return {
      code: row[0],
      category: row[1],
      name: row[2],
      description: row[3],
      height: row[4],
      material: row[5],
      hargaNum: row[6],
      price: formatRupiah(row[6]),
      status: row[7],
      isLimited: row[8],
      image: "boneka/" + row[9],
      fallbackImage: makeFallbackSvg(row[2])
    };
  });

  /* ==========================================================================
     REALTIME BROADCASTCHANNEL + STORAGE SYNC
     ========================================================================== */
  let channel = null;
  if (typeof BroadcastChannel !== "undefined") {
    try {
      channel = new BroadcastChannel(CHANNEL_NAME);
    } catch (_) {
      channel = null;
    }
  }

  const localListeners = [];

  function broadcastEvent(type, payload) {
    localListeners.forEach(function (fn) {
      try { fn({ source: "local", type: type, payload: payload }); } catch (_) {}
    });
    if (channel) {
      try {
        channel.postMessage({ type: type, payload: payload, ts: Date.now() });
      } catch (_) {}
    }
  }

  function onRealtimeUpdate(callback) {
    if (typeof callback !== "function") return;
    localListeners.push(callback);
    window.addEventListener("storage", function (e) {
      if (e.key === ORDERS_KEY || e.key === CART_KEY) {
        callback({ source: "storage", key: e.key });
      }
    });
    if (channel) {
      channel.addEventListener("message", function (e) {
        callback({ source: "broadcast", data: e.data });
      });
    }
  }

  function formatWaktu(isoString) {
    if (!isoString) return "-";
    const d = new Date(isoString);
    return d.toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ==========================================================================
     THEME PERSISTENCE (YARN SWATCHES)
     ========================================================================== */
  function applySavedTheme() {
    try {
      const raw = localStorage.getItem(THEME_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved && saved.accent) {
        document.documentElement.style.setProperty("--primary", saved.accent);
      }
      if (saved && saved.bg) {
        document.documentElement.style.setProperty("--bg-cream", saved.bg);
      }
    } catch (_) {}
  }

  function initThemePersistence() {
    applySavedTheme();
    document.addEventListener("DOMContentLoaded", function () {
      const swatches = document.getElementById("themeSwatches");
      if (!swatches) return;
      try {
        const raw = localStorage.getItem(THEME_KEY);
        if (raw) {
          const saved = JSON.parse(raw);
          swatches.querySelectorAll(".yarn-dot").forEach(function (dot) {
            const isMatch = dot.getAttribute("data-accent") === saved.accent;
            dot.classList.toggle("active", isMatch);
          });
        }
      } catch (_) {}

      swatches.addEventListener("click", function (e) {
        const dot = e.target.closest(".yarn-dot");
        if (!dot) return;
        try {
          localStorage.setItem(
            THEME_KEY,
            JSON.stringify({
              accent: dot.getAttribute("data-accent"),
              bg: dot.getAttribute("data-bg")
            })
          );
        } catch (_) {}
      });
    });
  }

  // Graceful image fallback if a photo isn't extracted yet
  window.addEventListener(
    "error",
    function (e) {
      const target = e.target;
      if (target && target.tagName === "IMG" && !target.dataset.fallbackApplied) {
        target.dataset.fallbackApplied = "1";
        target.src = makeFallbackSvg(target.alt || "Doll Heaven");
      }
    },
    true
  );

  /* ==========================================================================
     CART API
     ========================================================================== */
  function getCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateNavBadge();
    broadcastEvent("CART_UPDATED", { count: getCartCount() });
  }

  function getProductByCode(code) {
    return catalogProducts.find(function (item) {
      return item.code === code;
    });
  }

  function addToCart(code, qty) {
    const product = getProductByCode(code);
    if (!product) return null;
    const addQty = Math.max(1, parseInt(qty, 10) || 1);
    const cart = getCart();
    const existing = cart.find(function (c) {
      return c.code === code;
    });
    if (existing) {
      existing.qty += addQty;
    } else {
      cart.push({
        code: product.code,
        name: product.name,
        category: product.category,
        height: product.height,
        material: product.material,
        image: product.image,
        hargaNum: product.hargaNum,
        price: product.price,
        qty: addQty
      });
    }
    saveCart(cart);
    return cart;
  }

  function updateCartQty(code, newQty) {
    const qty = parseInt(newQty, 10);
    if (isNaN(qty) || qty < 1) {
      return removeFromCart(code);
    }
    const cart = getCart();
    const item = cart.find(function (c) {
      return c.code === code;
    });
    if (item) {
      item.qty = Math.min(99, qty);
      saveCart(cart);
    }
    return cart;
  }

  function removeFromCart(code) {
    const cart = getCart().filter(function (c) {
      return c.code !== code;
    });
    saveCart(cart);
    return cart;
  }

  function clearCart() {
    saveCart([]);
  }

  function getCartCount() {
    return getCart().reduce(function (sum, item) {
      return sum + (parseInt(item.qty, 10) || 0);
    }, 0);
  }

  function getCartTotals(shippingCost) {
    const cart = getCart();
    const subtotal = cart.reduce(function (sum, item) {
      return sum + item.hargaNum * item.qty;
    }, 0);
    const ongkir = cart.length > 0 ? (typeof shippingCost === "number" ? shippingCost : 15000) : 0;
    const grandTotal = subtotal + ongkir;
    return { subtotal: subtotal, ongkir: ongkir, grandTotal: grandTotal };
  }

  /* ==========================================================================
     ORDERS & QRIS API
     ========================================================================== */
  function getOrders() {
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveOrders(orders) {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }

  function getOrderById(orderId) {
    return getOrders().find(function (o) {
      return o.id === orderId;
    });
  }

  function generateOrderId() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    const rand = Math.floor(1000 + Math.random() * 9000);
    return "INV-DH-" + y + m + d + "-" + rand;
  }

  function createOrder(customer, shippingMethod) {
    const cart = getCart();
    if (cart.length === 0) return null;

    let ongkir = 15000;
    let shippingLabel = "Kurir Reguler (2–3 Hari)";
    if (shippingMethod === "express") {
      ongkir = 28000;
      shippingLabel = "Kurir Ekspres (1 Hari)";
    } else if (shippingMethod === "pickup") {
      ongkir = 0;
      shippingLabel = "Ambil di Studio Bandung";
    }

    const totals = getCartTotals(ongkir);
    const orderId = generateOrderId();
    const nowIso = new Date().toISOString();

    const order = {
      id: orderId,
      createdAt: nowIso,
      paidAt: null,
      rejectedAt: null,
      status: "PENDING", // PENDING | PAID | REJECTED
      paymentMethod: "QRIS",
      qrisRef: "QRIS" + Date.now().toString().slice(-8),
      approvalRef: null,
      shippingMethod: shippingLabel,
      customer: {
        nama: customer.nama,
        telepon: customer.telepon,
        alamat: customer.alamat,
        kota: customer.kota,
        catatan: customer.catatan || ""
      },
      items: cart.map(function (c) {
        return {
          code: c.code,
          name: c.name,
          image: c.image,
          height: c.height,
          material: c.material,
          hargaNum: c.hargaNum,
          qty: c.qty,
          subtotal: c.hargaNum * c.qty
        };
      }),
      subtotal: totals.subtotal,
      ongkir: totals.ongkir,
      grandTotal: totals.grandTotal
    };

    const orders = getOrders();
    orders.unshift(order);
    saveOrders(orders);
    clearCart();
    broadcastEvent("ORDER_CREATED", { orderId: order.id });
    return order;
  }

  function updateOrderStatus(orderId, newStatus) {
    const orders = getOrders();
    const order = orders.find(function (o) {
      return o.id === orderId;
    });
    if (!order) return null;

    order.status = newStatus;
    if (newStatus === "PAID") {
      order.paidAt = new Date().toISOString();
      order.approvalRef = "APR-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    } else if (newStatus === "REJECTED") {
      order.rejectedAt = new Date().toISOString();
    }
    saveOrders(orders);
    broadcastEvent("ORDER_STATUS_CHANGED", { orderId: order.id, status: newStatus });
    return order;
  }

  function renderStatusBadge(status) {
    if (status === "PAID") {
      return '<span class="status-badge status-paid">&#10003; Paid / Lunas</span>';
    }
    if (status === "REJECTED") {
      return '<span class="status-badge status-rejected">&#10005; Ditolak</span>';
    }
    return '<span class="status-badge status-pending"><span class="pulse-dot"></span> Menunggu Bayar</span>';
  }

  /* ==========================================================================
     DETERMINISTIC DUMMY QRIS SVG GENERATOR
     ========================================================================== */
  function generateDummyQrisSvg(seedText) {
    const size = 25;
    const cell = 8;
    const quiet = 16;
    const totalPx = size * cell + quiet * 2;

    let hash = 2166136261;
    const text = String(seedText || "DOLLHEAVEN-QRIS");
    for (let i = 0; i < text.length; i++) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    function nextBit() {
      hash ^= hash << 13;
      hash ^= hash >>> 17;
      hash ^= hash << 5;
      return (hash >>> 0) % 2 === 1;
    }

    const grid = Array.from({ length: size }, function () {
      return Array(size).fill(false);
    });
    const reserved = Array.from({ length: size }, function () {
      return Array(size).fill(false);
    });

    function placeFinder(r0, c0) {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const rr = r0 + r;
          const cc = c0 + c;
          if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
          reserved[rr][cc] = true;
          const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
          const onBorder = r === 0 || r === 6 || c === 0 || c === 6;
          const inInner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[rr][cc] = inOuter && (onBorder || inInner);
        }
      }
    }

    function placeAlignment(r0, c0) {
      for (let r = -2; r <= 2; r++) {
        for (let c = -2; c <= 2; c++) {
          const rr = r0 + r;
          const cc = c0 + c;
          reserved[rr][cc] = true;
          grid[rr][cc] = Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0);
        }
      }
    }

    placeFinder(0, 0);
    placeFinder(0, size - 7);
    placeFinder(size - 7, 0);
    placeAlignment(size - 7, size - 7);

    for (let i = 8; i < size - 8; i++) {
      reserved[6][i] = true;
      reserved[i][6] = true;
      grid[6][i] = i % 2 === 0;
      grid[i][6] = i % 2 === 0;
    }

    for (let r = 10; r <= 14; r++) {
      for (let c = 10; c <= 14; c++) {
        reserved[r][c] = true;
        grid[r][c] = false;
      }
    }

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!reserved[r][c]) {
          grid[r][c] = nextBit();
        }
      }
    }

    let rects = "";
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (grid[r][c]) {
          const x = quiet + c * cell;
          const y = quiet + r * cell;
          rects += '<rect x="' + x + '" y="' + y + '" width="' + cell + '" height="' + cell + '" fill="#3A261B"/>';
        }
      }
    }

    const cx = totalPx / 2;
    const cy = totalPx / 2;

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" width="' + totalPx + '" height="' + totalPx + '" viewBox="0 0 ' + totalPx + " " + totalPx + '" role="img" aria-label="Kode QRIS Doll Heaven">' +
      '<rect width="100%" height="100%" fill="#ffffff"/>' +
      rects +
      '<rect x="' + (cx - 25) + '" y="' + (cy - 13) + '" width="50" height="26" rx="5" fill="#ffffff" stroke="#3A261B" stroke-width="1.5"/>' +
      '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#3A261B">QRIS</text>' +
      "</svg>"
    );
  }


  /* ==========================================================================
     FAVORITES (PAPAN INSPIRASI) & STUDIO PREFERENCES (LAMP, TRAIL, SOUND)
     ========================================================================== */
  function getFavorites() {
    try {
      const raw = localStorage.getItem(FAV_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function toggleFavorite(code) {
    const favs = getFavorites();
    const idx = favs.indexOf(code);
    let added = false;
    if (idx === -1) {
      favs.push(code);
      added = true;
    } else {
      favs.splice(idx, 1);
    }
    localStorage.setItem(FAV_KEY, JSON.stringify(favs));
    return added;
  }

  function getStudioPrefs() {
    try {
      const raw = localStorage.getItem(STUDIO_PREFS_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        lamp: Boolean(parsed.lamp),
        trail: parsed.trail !== undefined ? Boolean(parsed.trail) : true,
        sound: parsed.sound !== undefined ? Boolean(parsed.sound) : true
      };
    } catch (_) {
      return { lamp: false, trail: true, sound: true };
    }
  }

  function saveStudioPrefs(prefs) {
    try {
      localStorage.setItem(STUDIO_PREFS_KEY, JSON.stringify(prefs));
    } catch (_) {}
  }

  // Pure Web Audio API Soft Craft Sound Effects
  let audioCtx = null;
  function playSound(type) {
    const prefs = getStudioPrefs();
    if (!prefs.sound) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    try {
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === "squish") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(290, now);
        osc.frequency.exponentialRampToValueAtTime(540, now + 0.09);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.18);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (type === "chime") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        osc.start(now);
        osc.stop(now + 0.35);
      } else if (type === "rattle") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.setValueAtTime(320, now + 0.06);
        osc.frequency.setValueAtTime(220, now + 0.12);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.19);
      } else if (type === "tear") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(190, now + 0.22);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === "tick") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(620, now);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        osc.start(now);
        osc.stop(now + 0.05);
      } else {
        osc.type = "sine";
        osc.frequency.setValueAtTime(440, now);
        gain.gain.setValueAtTime(0.045, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.start(now);
        osc.stop(now + 0.065);
      }
    } catch (_) {}
  }

  function applyStudioEnvironment() {
    const prefs = getStudioPrefs();
    if (document.body) {
      document.body.classList.toggle("cozy-lamp", prefs.lamp);
    }
  }

  // Yarn Cursor Trail Listener
  let lastTrailTs = 0;
  const TRAIL_SYMBOLS = ["🧶", "✦", "˚", "⊹", "🪡"];
  window.addEventListener("pointermove", function (e) {
    const prefs = getStudioPrefs();
    if (!prefs.trail || !document.body) return;
    const now = performance.now();
    if (now - lastTrailTs < 95) return;
    lastTrailTs = now;

    const spark = document.createElement("span");
    spark.className = "yarn-cursor-spark";
    spark.textContent = TRAIL_SYMBOLS[Math.floor(Math.random() * TRAIL_SYMBOLS.length)];
    spark.style.left = e.clientX + "px";
    spark.style.top = e.clientY + "px";
    spark.style.color = "var(--primary, #D46A4E)";
    document.body.appendChild(spark);
    setTimeout(function () {
      spark.remove();
    }, 760);
  }, { passive: true });

  /* ==========================================================================
     SHARED TOPBAR & TOAST
     ========================================================================== */
  function renderTopbar(activePage) {
    applyStudioEnvironment();
    const holder = document.getElementById("site-topbar");
    if (!holder) return;

    const count = getCartCount();
    const prefs = getStudioPrefs();

    holder.innerHTML =
      '<nav class="topbar">' +
      '  <div class="topbar-inner">' +
      '    <a href="index.html" class="topbar-brand">🧸 Doll Heaven <span>Studio</span></a>' +
      '    <div class="topbar-right-group">' +
      '      <div class="topbar-nav">' +
      '        <a href="index.html" class="nav-link ' + (activePage === "katalog" ? "active" : "") + '">🏠 Katalog</a>' +
      '        <a href="cart.html" class="nav-link ' + (activePage === "cart" ? "active" : "") + '">🧺 Keranjang <span class="cart-badge" id="nav-cart-count">' + count + "</span></a>" +
      '        <a href="history.html" class="nav-link ' + (activePage === "history" ? "active" : "") + '">📜 Riwayat Transaksi</a>' +
      "      </div>" +
      '      <div class="studio-toggles">' +
      '        <button type="button" class="studio-toggle-btn ' + (prefs.lamp ? "active" : "") + '" id="btn-toggle-lamp" title="Ganti suasana Lampu Meja Studio">🕯️ ' + (prefs.lamp ? "Malam" : "Siang") + "</button>" +
      '        <button type="button" class="studio-toggle-btn ' + (prefs.trail ? "active" : "") + '" id="btn-toggle-trail" title="Aktif/nonaktifkan jejak benang kursor">✨ Jejak</button>' +
      '        <button type="button" class="studio-toggle-btn ' + (prefs.sound ? "active" : "") + '" id="btn-toggle-sound" title="Aktif/nonaktifkan suara studio">' + (prefs.sound ? "🔔" : "🔕") + "</button>" +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      "</nav>";

    const lampBtn = document.getElementById("btn-toggle-lamp");
    if (lampBtn) {
      lampBtn.addEventListener("click", function () {
        const p = getStudioPrefs();
        p.lamp = !p.lamp;
        saveStudioPrefs(p);
        renderTopbar(activePage);
        playSound("click");
        showToast(p.lamp ? "Lampu meja hangat dinyalakan 🕯️" : "Mode cahaya studio siang ☀️");
      });
    }

    const trailBtn = document.getElementById("btn-toggle-trail");
    if (trailBtn) {
      trailBtn.addEventListener("click", function () {
        const p = getStudioPrefs();
        p.trail = !p.trail;
        saveStudioPrefs(p);
        renderTopbar(activePage);
        playSound("click");
        showToast(p.trail ? "Jejak benang kursor aktif ✨" : "Jejak benang dimatikan");
      });
    }

    const soundBtn = document.getElementById("btn-toggle-sound");
    if (soundBtn) {
      soundBtn.addEventListener("click", function () {
        const p = getStudioPrefs();
        p.sound = !p.sound;
        saveStudioPrefs(p);
        renderTopbar(activePage);
        if (p.sound) {
          playSound("chime");
          showToast("Suara efek rajut diaktifkan 🔔");
        } else {
          showToast("Suara efek dimatikan 🔕");
        }
      });
    }
  }

  function updateNavBadge() {
    const badge = document.getElementById("nav-cart-count");
    if (badge) {
      badge.textContent = String(getCartCount());
    }
  }

  let toastTimer = null;
  function showToast(message) {
    let el = document.getElementById("rm-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "rm-toast";
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = "🧶 " + message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("show");
    }, 2400);
  }

  onRealtimeUpdate(function () {
    updateNavBadge();
  });

  initThemePersistence();

/* ==========================================================================
     INTERACTIVE CROCHETED DOLL MASCOT (WALKING, WAVING & MOUSE DRAG/LIFT)
     ========================================================================== */
  function initCrochetedMascot() {
    if (!document.body || document.getElementById("rm-mascot-layer")) return;

    const MASCOT_THEMES = [
      {
        id: "bear",
        name: "Bobi si Beruang Rajut",
        icon: "🐻",
        bodyMain: "#C88A5B",
        bodyLight: "#F5DEC9",
        bodyDark: "#9A6238",
        cheek: "#F28B82",
        earType: "bear"
      },
      {
        id: "bunny",
        name: "Mimi si Kelinci Pastel",
        icon: "🐰",
        bodyMain: "#F7EDE2",
        bodyLight: "#FFFDF9",
        bodyDark: "#D5BFA9",
        cheek: "#F4978E",
        earType: "bunny"
      },
      {
        id: "frog",
        name: "Koko si Katak Gemoy",
        icon: "🐸",
        bodyMain: "#7FB069",
        bodyLight: "#D8EBD0",
        bodyDark: "#538041",
        cheek: "#F4978E",
        earType: "frog"
      }
    ];

    let mascotIndex = 0;

    function buildMascotSvg(theme, expression) {
      const m = theme;
      const isHappyEyes = expression === "wave" || expression === "squish";
      const isSurprised = expression === "lifted";

      let earsSvg = "";
      if (m.earType === "bear") {
        earsSvg =
          '<circle cx="26" cy="22" r="10" fill="' + m.bodyMain + '" stroke="' + m.bodyDark + '" stroke-width="2" stroke-dasharray="3 2"/>' +
          '<circle cx="26" cy="22" r="5" fill="' + m.bodyLight + '"/>' +
          '<circle cx="70" cy="22" r="10" fill="' + m.bodyMain + '" stroke="' + m.bodyDark + '" stroke-width="2" stroke-dasharray="3 2"/>' +
          '<circle cx="70" cy="22" r="5" fill="' + m.bodyLight + '"/>';
      } else if (m.earType === "bunny") {
        earsSvg =
          '<ellipse cx="34" cy="14" rx="7.5" ry="17" transform="rotate(-10 34 14)" fill="' + m.bodyMain + '" stroke="' + m.bodyDark + '" stroke-width="2" stroke-dasharray="3 2"/>' +
          '<ellipse cx="34" cy="15" rx="3.8" ry="11" transform="rotate(-10 34 15)" fill="' + m.cheek + '" opacity="0.55"/>' +
          '<ellipse cx="62" cy="14" rx="7.5" ry="17" transform="rotate(10 62 14)" fill="' + m.bodyMain + '" stroke="' + m.bodyDark + '" stroke-width="2" stroke-dasharray="3 2"/>' +
          '<ellipse cx="62" cy="15" rx="3.8" ry="11" transform="rotate(10 62 15)" fill="' + m.cheek + '" opacity="0.55"/>';
      } else {
        earsSvg =
          '<circle cx="31" cy="21" r="9.5" fill="' + m.bodyMain + '" stroke="' + m.bodyDark + '" stroke-width="2" stroke-dasharray="3 2"/>' +
          '<circle cx="31" cy="21" r="5.5" fill="#FFFDF9"/>' +
          '<circle cx="32" cy="21" r="2.8" fill="#2B1B12"/>' +
          '<circle cx="65" cy="21" r="9.5" fill="' + m.bodyMain + '" stroke="' + m.bodyDark + '" stroke-width="2" stroke-dasharray="3 2"/>' +
          '<circle cx="65" cy="21" r="5.5" fill="#FFFDF9"/>' +
          '<circle cx="66" cy="21" r="2.8" fill="#2B1B12"/>';
      }

      let eyesSvg = "";
      if (m.earType === "frog") {
        eyesSvg = isSurprised
          ? '<path d="M43 43 Q48 49 53 43" fill="none" stroke="#2B1B12" stroke-width="2.2" stroke-linecap="round"/>'
          : '<path d="M40 41 Q48 47 56 41" fill="none" stroke="#2B1B12" stroke-width="2.2" stroke-linecap="round"/>';
      } else if (isHappyEyes) {
        eyesSvg =
          '<path d="M34 38 Q38 33 42 38" fill="none" stroke="#2B1B12" stroke-width="2.4" stroke-linecap="round"/>' +
          '<path d="M54 38 Q58 33 62 38" fill="none" stroke="#2B1B12" stroke-width="2.4" stroke-linecap="round"/>';
      } else if (isSurprised) {
        eyesSvg =
          '<circle cx="38" cy="37" r="4.2" fill="#2B1B12"/>' +
          '<circle cx="39.3" cy="35.6" r="1.5" fill="#FFF"/>' +
          '<circle cx="58" cy="37" r="4.2" fill="#2B1B12"/>' +
          '<circle cx="59.3" cy="35.6" r="1.5" fill="#FFF"/>';
      } else {
        eyesSvg =
          '<circle cx="38" cy="37" r="3.4" fill="#2B1B12"/>' +
          '<circle cx="39" cy="36" r="1.2" fill="#FFF"/>' +
          '<circle cx="58" cy="37" r="3.4" fill="#2B1B12"/>' +
          '<circle cx="59" cy="36" r="1.2" fill="#FFF"/>';
      }

      const muzzleSvg =
        m.earType === "frog"
          ? ""
          : '<ellipse cx="48" cy="44" rx="9" ry="6.5" fill="' + m.bodyLight + '"/>' +
            '<ellipse cx="48" cy="41.8" rx="3.2" ry="2.2" fill="#3A261B"/>' +
            (isSurprised
              ? '<circle cx="48" cy="46.5" r="2.2" fill="#3A261B"/>'
              : '<path d="M44.5 45.5 Q48 48.5 51.5 45.5" fill="none" stroke="#3A261B" stroke-width="1.8" stroke-linecap="round"/>');

      return (
        '<svg class="rm-mascot-svg" viewBox="0 0 96 106" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<!-- Kaki Kiri & Kanan -->' +
          '<g class="rm-doll-foot-l">' +
            '<rect x="31" y="81" width="15" height="17" rx="7.5" fill="' + m.bodyMain + '" stroke="' + m.bodyDark + '" stroke-width="2" stroke-dasharray="3 2"/>' +
            '<ellipse cx="38.5" cy="92" rx="4.5" ry="3.2" fill="' + m.bodyLight + '"/>' +
          '</g>' +
          '<g class="rm-doll-foot-r">' +
            '<rect x="50" y="81" width="15" height="17" rx="7.5" fill="' + m.bodyMain + '" stroke="' + m.bodyDark + '" stroke-width="2" stroke-dasharray="3 2"/>' +
            '<ellipse cx="57.5" cy="92" rx="4.5" ry="3.2" fill="' + m.bodyLight + '"/>' +
          '</g>' +

          '<!-- Tangan Belakang -->' +
          '<g class="rm-doll-arm-back">' +
            '<rect x="16" y="56" width="14" height="22" rx="7" transform="rotate(16 23 62)" fill="' + m.bodyMain + '" stroke="' + m.bodyDark + '" stroke-width="2" stroke-dasharray="3 2"/>' +
          '</g>' +

          '<!-- Badan Rajut Empuk -->' +
          '<rect x="27" y="53" width="42" height="35" rx="18" fill="' + m.bodyMain + '" stroke="' + m.bodyDark + '" stroke-width="2.2" stroke-dasharray="4 2.2"/>' +
          '<ellipse cx="48" cy="72" rx="13" ry="11" fill="' + m.bodyLight + '" stroke="' + m.bodyDark + '" stroke-width="1.3" stroke-dasharray="2.5 2"/>' +
          '<!-- Tekstur Jahitan Silang (X) -->' +
          '<path d="M45 69 L51 75 M51 69 L45 75" stroke="' + m.bodyDark + '" stroke-width="1.3" stroke-linecap="round" opacity="0.45"/>' +

          '<!-- Syal Rajut Dinamis Mengikuti Tema Studio -->' +
          '<path d="M29 54 Q48 61 67 54" fill="none" stroke="var(--primary, #D46A4E)" stroke-width="7.5" stroke-linecap="round"/>' +
          '<path d="M29 54 Q48 61 67 54" fill="none" stroke="#FFFDF9" stroke-width="1.5" stroke-dasharray="3 3" stroke-linecap="round" opacity="0.75"/>' +
          '<rect x="53" y="55" width="7.5" height="14" rx="3.5" transform="rotate(-8 56 60)" fill="var(--primary, #D46A4E)" stroke="#FFFDF9" stroke-width="1" stroke-dasharray="2 2"/>' +

          '<!-- Tangan Waving (Melambai ke Pengunjung) -->' +
          '<g class="rm-doll-arm-wave">' +
            '<rect x="65" y="55" width="14" height="23" rx="7" transform="rotate(-24 70 60)" fill="' + m.bodyMain + '" stroke="' + m.bodyDark + '" stroke-width="2" stroke-dasharray="3 2"/>' +
            '<circle cx="75" cy="74" r="4" fill="' + m.bodyLight + '" opacity="0.85"/>' +
          '</g>' +

          '<!-- Kepala Boneka Amigurumi -->' +
          '<g class="rm-doll-head">' +
            earsSvg +
            '<ellipse cx="48" cy="38" rx="26" ry="22" fill="' + m.bodyMain + '" stroke="' + m.bodyDark + '" stroke-width="2.2" stroke-dasharray="4 2.2"/>' +
            '<!-- Jahitan Benang di Dahi -->' +
            '<path d="M43 22 L47 26 M47 22 L43 26 M50 22 L54 26 M54 22 L50 26" stroke="' + m.bodyDark + '" stroke-width="1.2" stroke-linecap="round" opacity="0.35"/>' +
            '<!-- Pipi Merona -->' +
            '<ellipse cx="30" cy="43" rx="4.8" ry="3" fill="' + m.cheek + '" opacity="0.7"/>' +
            '<ellipse cx="66" cy="43" rx="4.8" ry="3" fill="' + m.cheek + '" opacity="0.7"/>' +
            eyesSvg +
            muzzleSvg +
          '</g>' +
        '</svg>'
      );
    }

    // Buat Elemen DOM Maskot
    const layer = document.createElement("div");
    layer.id = "rm-mascot-layer";
    layer.className = "rm-mascot-layer";

    const floorShadow = document.createElement("div");
    floorShadow.className = "rm-mascot-floor-shadow";

    const actor = document.createElement("div");
    actor.className = "rm-mascot-actor";
    actor.setAttribute("role", "button");
    actor.setAttribute("tabindex", "0");
    actor.setAttribute("aria-label", "Boneka maskot Doll Heaven — klik untuk menyapa atau seret untuk mengangkat");
    actor.title = "Klik aku untuk menyapa, atau klik & tahan untuk mengangkatku!";

    const controls = document.createElement("div");
    controls.className = "rm-mascot-controls";
    controls.innerHTML =
      '<button type="button" class="rm-mascot-mini-btn" data-mascot-action="switch" title="Ganti karakter boneka">🔄</button>' +
      '<button type="button" class="rm-mascot-mini-btn" data-mascot-action="hide" title="Sembunyikan sementara">&minus;</button>';

    const bubble = document.createElement("div");
    bubble.className = "rm-mascot-bubble";

    const tiltWrap = document.createElement("div");
    tiltWrap.className = "rm-mascot-tilt";

    const flipWrap = document.createElement("div");
    flipWrap.className = "rm-mascot-flip";

    const squishWrap = document.createElement("div");
    squishWrap.className = "rm-mascot-squish";
    squishWrap.innerHTML = buildMascotSvg(MASCOT_THEMES[mascotIndex], "wave");

    flipWrap.appendChild(squishWrap);
    tiltWrap.appendChild(flipWrap);
    actor.appendChild(controls);
    actor.appendChild(bubble);
    actor.appendChild(tiltWrap);

    layer.appendChild(floorShadow);
    layer.appendChild(actor);
    document.body.appendChild(layer);

    const dockBtn = document.createElement("button");
    dockBtn.type = "button";
    dockBtn.className = "rm-mascot-dock";
    dockBtn.title = "Panggil kembali boneka rajut!";
    dockBtn.textContent = "🧸";
    document.body.appendChild(dockBtn);

    // State Gerakan & Fisika
    const DOLL_W = 96;
    const FLOOR_Y = 14;
    let x = Math.max(24, Math.min(window.innerWidth - DOLL_W - 36, window.innerWidth - 140));
    let y = FLOOR_Y;
    let dir = -1; // -1 jalan ke kiri, 1 jalan ke kanan
    let speed = 44; // px per detik
    let mode = "waving"; // "waving" | "walking" | "lifted" | "falling"
    let modeTimer = 3.8; // durasi wave pembuka saat website dibuka
    let vy = 0;
    let dragTilt = 0;
    let isMinimized = false;

    let bubbleTimer = null;
    let currentExpr = "wave";

    function setExpression(expr) {
      if (currentExpr === expr) return;
      currentExpr = expr;
      squishWrap.innerHTML = buildMascotSvg(MASCOT_THEMES[mascotIndex], expr);
    }

    function updateBubbleEdgeAlignment() {
      bubble.classList.remove("edge-left", "edge-right");
      if (x < 85) {
        bubble.classList.add("edge-left");
      } else if (x > window.innerWidth - DOLL_W - 85) {
        bubble.classList.add("edge-right");
      }
    }

    function say(text, durationMs) {
      bubble.textContent = text;
      updateBubbleEdgeAlignment();
      bubble.classList.add("show");
      clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(function () {
        bubble.classList.remove("show");
      }, durationMs || 4200);
    }

    function syncVisualClasses() {
      actor.classList.toggle("is-waving", mode === "waving");
      actor.classList.toggle("is-walking", mode === "walking");
      actor.classList.toggle("is-lifted", mode === "lifted");
      actor.classList.toggle("facing-left", dir === -1 && mode !== "waving");
    }

    function triggerSquish() {
      actor.classList.remove("is-squishing");
      void actor.offsetWidth;
      actor.classList.add("is-squishing");
    }

    function renderPosition() {
      actor.style.transform = "translate3d(" + Math.round(x) + "px, " + Math.round(-(y - FLOOR_Y)) + "px, 0)";
      tiltWrap.style.transform = "rotate(" + dragTilt.toFixed(1) + "deg)";

      // Bayangan lantai mengecil & memudar saat boneka diangkat tinggi
      const heightAboveFloor = Math.max(0, y - FLOOR_Y);
      const shadowScale = Math.max(0.35, 1 - heightAboveFloor / 360);
      const shadowOpacity = Math.max(0.18, 1 - heightAboveFloor / 320);
      floorShadow.style.transform = "translate3d(" + Math.round(x + 14) + "px, 0, 0) scale(" + shadowScale.toFixed(2) + ")";
      floorShadow.style.opacity = shadowOpacity.toFixed(2);
    }

    // Pesan sapaan awal sesuai halaman yang dibuka
    function getWelcomeGreeting() {
      const path = (window.location.pathname || "").toLowerCase();
      if (path.indexOf("cart") !== -1) {
        return "Hai! 👋 Yuk cek boneka pilihanmu di keranjang 🧺";
      }
      if (path.indexOf("checkout") !== -1) {
        return "Isi alamatmu ya, aku siap ikut pulang! 📦✨";
      }
      if (path.indexOf("payment") !== -1) {
        return "Tinggal scan QRIS-nya nih! Aku tunggu ya~ 📱";
      }
      if (path.indexOf("thank-you") !== -1) {
        return "Yeay! Terima kasih sudah adopsi teman rajut baru 💖";
      }
      if (path.indexOf("history") !== -1) {
        return "Ini riwayat adopsi boneka rajutmu 📜🧶";
      }
      return "Hai! 👋 Selamat datang di Doll Heaven! Coba angkat & geser aku pakai mouse~";
    }

    const WALK_TIPS = [
      "Pssst... klik foto boneka buat tes keempukan dakronnya! 👆",
      "Semua boneka dirajut pakai benang Milk Cotton 5 ply lho 🧶",
      "Coba ganti warna benang studio di atas, syalku ikut berubah! 🎨",
      "Lagi jalan-jalan keliling studio nih~ 🐾",
      "Klik & tahan aku pakai mouse kalau mau angkat aku! 🧸✨"
    ];

    const LIFT_LINES = [
      "Wiii~ aku diangkat! 🧸✨",
      "Empuk kan isian dakron Grade A-ku? ☁️",
      "Asyik diajak terbang keliling layar~ 🎈",
      "Mau ditaruh di sebelah mana nih? 👀"
    ];

    const POKE_LINES = [
      "Hai hai! 👋 Senang ketemu kamu!",
      "Boing~ empuk banget kan? 😄",
      "Jangan lupa adopsi satu boneka hari ini ya~ 🧶",
      "Halo! Lagi cari boneka rajut yang mana? 🧸"
    ];

    // Mulai dengan melambai ke pengunjung saat website dibuka!
    setExpression("wave");
    syncVisualClasses();
    renderPosition();
    setTimeout(function () {
      if (!isMinimized) {
        say(getWelcomeGreeting(), 5200);
      }
    }, 350);

    // Interaksi Drag & Angkat dengan Mouse / Touch (Pointer Events)
    let isPointerDown = false;
    let wasDragged = false;
    let startClientX = 0;
    let startClientY = 0;
    let grabOffsetX = 0;
    let grabOffsetY = 0;
    let lastMoveX = 0;

    actor.addEventListener("pointerdown", function (e) {
      if (e.target.closest("[data-mascot-action]")) return;
      if (e.button !== undefined && e.button !== 0) return;

      isPointerDown = true;
      wasDragged = false;
      startClientX = e.clientX;
      startClientY = e.clientY;
      lastMoveX = e.clientX;

      const currentBottomY = window.innerHeight - y;
      grabOffsetX = e.clientX - x;
      grabOffsetY = e.clientY - currentBottomY;

      try {
        actor.setPointerCapture(e.pointerId);
      } catch (_) {}
    });

    window.addEventListener("pointermove", function (e) {
      if (!isPointerDown) return;

      const dxTotal = e.clientX - startClientX;
      const dyTotal = e.clientY - startClientY;

      if (!wasDragged && Math.hypot(dxTotal, dyTotal) > 5) {
        wasDragged = true;
        mode = "lifted";
        vy = 0;
        setExpression("lifted");
        syncVisualClasses();
        playSound("squish");
        const line = LIFT_LINES[Math.floor(Math.random() * LIFT_LINES.length)];
        say(line, 3500);
      }

      if (wasDragged) {
        const vx = e.clientX - lastMoveX;
        lastMoveX = e.clientX;
        dragTilt = Math.max(-20, Math.min(20, vx * 0.95));

        const nextX = e.clientX - grabOffsetX;
        const nextBottomY = e.clientY - grabOffsetY;

        x = Math.max(8, Math.min(window.innerWidth - DOLL_W - 8, nextX));
        y = Math.max(FLOOR_Y, Math.min(window.innerHeight - 115, window.innerHeight - nextBottomY));
        updateBubbleEdgeAlignment();
        renderPosition();
      }
    });

    function releasePointer(e) {
      if (!isPointerDown) return;
      isPointerDown = false;
      try {
        if (e && e.pointerId !== undefined) {
          actor.releasePointerCapture(e.pointerId);
        }
      } catch (_) {}

      dragTilt = 0;

      if (wasDragged) {
        if (y > FLOOR_Y + 4) {
          mode = "falling";
          vy = 0;
          syncVisualClasses();
        } else {
          y = FLOOR_Y;
          triggerSquish();
          mode = "waving";
          modeTimer = 2.2;
          setExpression("wave");
          syncVisualClasses();
          say("Hap! Mendarat dengan empuk~ 😄", 2600);
        }
      } else {
        // Hanya diklik tanpa digeser -> melambai & squish lucu
        playSound("squish");
        triggerSquish();
        mode = "waving";
        modeTimer = 2.8;
        setExpression("wave");
        syncVisualClasses();
        const line = POKE_LINES[Math.floor(Math.random() * POKE_LINES.length)];
        say(line, 3200);
      }
    }

    window.addEventListener("pointerup", releasePointer);
    window.addEventListener("pointercancel", releasePointer);

    // Tombol mini di atas boneka (Ganti karakter / Sembunyikan)
    controls.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-mascot-action]");
      if (!btn) return;
      e.stopPropagation();
      const action = btn.getAttribute("data-mascot-action");

      if (action === "switch") {
        mascotIndex = (mascotIndex + 1) % MASCOT_THEMES.length;
        const nextTheme = MASCOT_THEMES[mascotIndex];
        dockBtn.textContent = nextTheme.icon;
        squishWrap.innerHTML = buildMascotSvg(nextTheme, "wave");
        triggerSquish();
        mode = "waving";
        modeTimer = 3.0;
        setExpression("wave");
        syncVisualClasses();
        say("Halo! Aku " + nextTheme.name + " " + nextTheme.icon, 3400);
      } else if (action === "hide") {
        isMinimized = true;
        layer.style.display = "none";
        dockBtn.classList.add("visible");
      }
    });

    dockBtn.addEventListener("click", function () {
      isMinimized = false;
      layer.style.display = "";
      dockBtn.classList.remove("visible");
      triggerSquish();
      mode = "waving";
      modeTimer = 3.2;
      setExpression("wave");
      syncVisualClasses();
      say("Cilukba! Aku balik lagi~ 👋🧸", 3200);
    });

    // Responsif saat ukuran jendela diubah
    window.addEventListener("resize", function () {
      const maxX = Math.max(16, window.innerWidth - DOLL_W - 16);
      if (x > maxX) x = maxX;
      renderPosition();
    });

    // Loop Animasi 60fps (Jalan-jalan, Berhenti Melambai, Gravitasi Jatuh Empuk)
    let lastTime = performance.now();
    function tick(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isMinimized) {
        if (mode === "waving") {
          modeTimer -= dt;
          if (modeTimer <= 0) {
            mode = "walking";
            modeTimer = 8.5 + Math.random() * 4.5;
            setExpression("normal");
            syncVisualClasses();
          }
        } else if (mode === "walking") {
          const minX = 18;
          const maxX = Math.max(minX + 20, window.innerWidth - DOLL_W - 22);
          x += dir * speed * dt;

          if (x <= minX) {
            x = minX;
            dir = 1;
            syncVisualClasses();
          } else if (x >= maxX) {
            x = maxX;
            dir = -1;
            syncVisualClasses();
          }

          modeTimer -= dt;
          if (modeTimer <= 0) {
            mode = "waving";
            modeTimer = 3.0;
            setExpression("wave");
            syncVisualClasses();
            const tip = WALK_TIPS[Math.floor(Math.random() * WALK_TIPS.length)];
            say(tip, 3600);
          }
          renderPosition();
        } else if (mode === "falling") {
          vy += 1750 * dt;
          y -= vy * dt;
          if (y <= FLOOR_Y) {
            y = FLOOR_Y;
            vy = 0;
            triggerSquish();
            mode = "waving";
            modeTimer = 2.2;
            setExpression("wave");
            syncVisualClasses();
            say("Hap! Mendarat dengan empuk~ 😄", 2600);
          }
          renderPosition();
        } else if (mode === "lifted") {
          dragTilt *= 0.86;
          renderPosition();
        }
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCrochetedMascot);
  } else {
    initCrochetedMascot();
  }

  window.DHStore = window.RMStore = {
    catalogProducts: catalogProducts,
    formatRupiah: formatRupiah,
    formatWaktu: formatWaktu,
    escapeHtml: escapeHtml,
    getProductByCode: getProductByCode,
    getFavorites: getFavorites,
    toggleFavorite: toggleFavorite,
    playSound: playSound,
    getCart: getCart,
    addToCart: addToCart,
    updateCartQty: updateCartQty,
    removeFromCart: removeFromCart,
    clearCart: clearCart,
    getCartCount: getCartCount,
    getCartTotals: getCartTotals,
    getOrders: getOrders,
    getOrderById: getOrderById,
    createOrder: createOrder,
    updateOrderStatus: updateOrderStatus,
    renderStatusBadge: renderStatusBadge,
    generateDummyQrisSvg: generateDummyQrisSvg,
    renderTopbar: renderTopbar,
    updateNavBadge: updateNavBadge,
    showToast: showToast,
    onRealtimeUpdate: onRealtimeUpdate
  };
})();
