// ============================================================
//  DATA SISWA (248)
// ============================================================
const SISWA = [
  {no:1,  name:"ADE ASTUTI",                   dob:"2013-03-29", role:"siswa"},
  {no:2,  name:"ADELIA ALFIANI MASAGENA",       dob:"2012-06-25", role:"siswa"},
  {no:3,  name:"ADIT BAHTIAR",                  dob:"2012-07-17", role:"siswa"},
  {no:4,  name:"ADRIANI",                       dob:"2013-04-17", role:"siswa"},
  {no:5,  name:"Afriadi",                       dob:"2012-06-27", role:"siswa"},
  {no:6,  name:"Afrilia",                       dob:"2012-04-26", role:"siswa"},
  {no:7,  name:"AGUM PRIYANSAH",                dob:"2011-03-30", role:"siswa"},
  {no:8,  name:"AHMAD DINATA",                  dob:"2011-02-23", role:"siswa"},
  {no:9,  name:"AHMAD NAUFAL",                  dob:"2012-11-22", role:"siswa"},
  {no:10, name:"AKBAR",                         dob:"2010-10-08", role:"siswa"},
  {no:11, name:"AL-MALIKUL MULKI",              dob:"2012-05-19", role:"siswa"},
  {no:12, name:"AL-ZAHRA",                      dob:"2013-03-13", role:"siswa"},
  {no:13, name:"AL AKSA AL ISLAMI",             dob:"2012-10-14", role:"siswa"},
  {no:14, name:"AL FIRA MIRANDA",               dob:"2013-01-15", role:"siswa"},
  {no:15, name:"AL WILMAN",                     dob:"2012-09-18", role:"siswa"},
  {no:16, name:"ALDA",                          dob:"2011-02-09", role:"siswa"},
  {no:17, name:"ALDI",                          dob:"2010-12-07", role:"siswa"},
  {no:18, name:"ALIF MUBARAK",                  dob:"2013-07-13", role:"siswa"},
  {no:19, name:"ALPIAN",                        dob:"2010-04-27", role:"siswa"},
  {no:20, name:"ALVIRA LESTARY",                dob:"2011-06-12", role:"siswa"},
  {no:21, name:"ALWIA",                         dob:"2011-10-15", role:"siswa"},
  {no:22, name:"ALYA RAMLI",                    dob:"2012-04-29", role:"siswa"},
  {no:23, name:"ANANDA",                        dob:"2012-06-27", role:"siswa"},
  {no:24, name:"Andi Ayatul Zaqila",            dob:"2012-05-02", role:"siswa"},
  {no:25, name:"ANDIKA AGAM SYAPUTRA",          dob:"2011-11-20", role:"siswa"},
  {no:26, name:"Andita",                        dob:"2011-10-26", role:"siswa"},
  {no:27, name:"ANDREAS NOVAL",                 dob:"2011-11-26", role:"siswa"},
  {no:28, name:"ANDRI FAUZI",                   dob:"2013-04-11", role:"siswa"},
  {no:29, name:"ANGELIKA MAGDALENA",            dob:"2013-03-28", role:"siswa"},
  {no:30, name:"APPRILIA MEILANI",              dob:"2013-04-19", role:"siswa"},
  {no:31, name:"APRIADI AGUNG",                 dob:"2012-04-10", role:"siswa"},
  {no:32, name:"APRILIAN ALFHIE",               dob:"2012-04-15", role:"siswa"},
  {no:33, name:"Arini",                         dob:"2009-10-22", role:"siswa"},
  {no:34, name:"ARPA",                          dob:"2012-12-11", role:"siswa"},
  {no:35, name:"ARSA",                          dob:"2012-12-03", role:"siswa"},
  {no:36, name:"ARTIKA SAFIRA",                 dob:"2012-12-08", role:"siswa"},
  {no:37, name:"ARYADI KURNIA",                 dob:"2012-02-01", role:"siswa"},
  {no:38, name:"ARZA DIAH MARDYA",              dob:"2012-04-10", role:"siswa"},
  {no:39, name:"ASLIA ULFA SAPUTRI",            dob:"2011-05-14", role:"siswa"},
  {no:40, name:"ASNAWATI",                      dob:"2011-05-11", role:"siswa"},
  {no:41, name:"ASRUL",                         dob:"2012-07-27", role:"siswa"},
  {no:42, name:"Asrul Pradinata",               dob:"2012-03-19", role:"siswa"},
  {no:43, name:"AWIKA RAHMADANI",               dob:"2013-05-25", role:"siswa"},
  {no:44, name:"Axel Jorgav Pratama",           dob:"2011-11-07", role:"siswa"},
  {no:45, name:"BIMA",                          dob:"2010-10-14", role:"siswa"},
  {no:46, name:"CAHYA LESTARI",                 dob:"2010-10-30", role:"siswa"},
  {no:47, name:"CELSIANI FRISKI JELITA",        dob:"2011-06-17", role:"siswa"},
  {no:48, name:"CITRA EULOGIA PA'LA",           dob:"2013-03-02", role:"siswa"},
  {no:49, name:"DANIELA LUCIA SIAHAYA",         dob:"2013-01-31", role:"siswa"},
  {no:50, name:"DAREEN",                        dob:"2012-12-22", role:"siswa"},
  {no:51, name:"DARNIANTI ALVINA P.",           dob:"2012-11-10", role:"siswa"},
  {no:52, name:"DEO RIVALDI",                   dob:"2012-12-16", role:"siswa"},
  {no:53, name:"Desi",                          dob:"2010-10-12", role:"siswa"},
  {no:54, name:"DIAS MART EDWARD BARRA",        dob:"2012-03-19", role:"siswa"},
  {no:55, name:"DINOPRI",                       dob:"2012-11-02", role:"siswa"},
  {no:56, name:"DIRGA RISKI A",                 dob:"2009-12-20", role:"siswa"},
  {no:57, name:"Dzul Kifli",                    dob:"2011-06-11", role:"siswa"},
  {no:58, name:"EGAL RIYANTO",                  dob:"2010-10-03", role:"siswa"},
  {no:59, name:"ELISABETH ELIN MAALUAS",        dob:"2011-01-06", role:"siswa"},
  {no:60, name:"ELMI ATIKA",                    dob:"2012-02-22", role:"siswa"},
  {no:61, name:"Elsa Toding Layuk",             dob:"2011-04-12", role:"siswa"},
  {no:62, name:"ELZA KAFILA",                   dob:"2013-05-19", role:"siswa"},
  {no:63, name:"EPPRI OKTAEIFOL",               dob:"2012-10-04", role:"siswa"},
  {no:64, name:"ERDIANTO",                      dob:"2011-05-10", role:"siswa"},
  {no:65, name:"Erkian",                        dob:"2011-07-28", role:"siswa"},
  {no:66, name:"FADEL APRIANTO",                dob:"2012-04-08", role:"siswa"},
  {no:67, name:"FAIRAN ARIEL",                  dob:"2011-01-14", role:"siswa"},
  {no:68, name:"FAJRIANI",                      dob:"2013-01-24", role:"siswa"},
  {no:69, name:"Fausyia Adriana",               dob:"2011-09-26", role:"siswa"},
  {no:70, name:"FEBRINA SARA",                  dob:"2011-02-05", role:"siswa"},
  {no:71, name:"FIKA",                          dob:"2013-03-03", role:"siswa"},
  {no:72, name:"GARVIN FERNANDO PENGEU",        dob:"2011-07-02", role:"siswa"},
  {no:73, name:"GEOVANI PAINGI",                dob:"2011-01-07", role:"siswa"},
  {no:74, name:"GHEA NOVHYANI SUHARTONO",       dob:"2012-11-29", role:"siswa"},
  {no:75, name:"GHEAN BILGIS",                  dob:"2011-08-20", role:"siswa"},
  {no:76, name:"GIAN APRI TAMA",                dob:"2012-04-25", role:"siswa"},
  {no:77, name:"GILBERD MEIBREN. S",            dob:"2011-05-12", role:"siswa"},
  {no:78, name:"GITA AMELIA",                   dob:"2011-10-21", role:"siswa"},
  {no:79, name:"GIVEN NAFTALI",                 dob:"2011-10-28", role:"siswa"},
  {no:80, name:"GRACIA REGINA",                 dob:"2013-03-22", role:"siswa"},
  {no:81, name:"HAJAR ASWAD",                   dob:"2011-10-10", role:"siswa"},
  {no:82, name:"HALIL QIBRAN",                  dob:"2010-11-10", role:"siswa"},
  {no:83, name:"HARISA",                        dob:"2013-04-13", role:"siswa"},
  {no:84, name:"HARISMAN",                      dob:"2012-03-30", role:"siswa"},
  {no:85, name:"HARMI KURNIA",                  dob:"2013-06-16", role:"siswa"},
  {no:86, name:"HASMIRA",                       dob:"2011-02-22", role:"siswa"},
  {no:87, name:"HENDRA",                        dob:"2012-07-19", role:"siswa"},
  {no:88, name:"HENDRIANTO M. SAMARA",          dob:"2011-06-02", role:"siswa"},
  {no:89, name:"HUSNAWATI",                     dob:"2011-05-23", role:"siswa"},
  {no:90, name:"HUT PRAYOLGA VAISEP",           dob:"2010-09-05", role:"siswa"},
  {no:91, name:"IBNU ARABI",                    dob:"2011-03-19", role:"siswa"},
  {no:92, name:"INTAN PELANGI",                 dob:"2011-05-15", role:"siswa"},
  {no:93, name:"IRDAYANTI TRIASTUTI",           dob:"2012-09-27", role:"siswa"},
  {no:94, name:"IRNENDI",                       dob:"2011-01-04", role:"siswa"},
  {no:95, name:"JANYANTI",                      dob:"2010-01-10", role:"siswa"},
  {no:96, name:"JASMAN",                        dob:"2011-08-26", role:"siswa"},
  {no:97, name:"JEIFI NURANI",                  dob:"2010-08-28", role:"siswa"},
  {no:98, name:"Jelita",                        dob:"2011-03-12", role:"siswa"},
  {no:99, name:"JEPRIANTO",                     dob:"2010-01-11", role:"siswa"},
  {no:100,name:"JESICHA ARLIN",                 dob:"2012-09-28", role:"siswa"},
  {no:101,name:"JESLIN ELO LUKU",               dob:"2012-12-16", role:"siswa"},
  {no:102,name:"JONATHAN MESA TODING",          dob:"2012-07-18", role:"siswa"},
  {no:103,name:"JOPAN WISANTO",                 dob:"2012-07-23", role:"siswa"},
  {no:104,name:"JUAN AVRAM LIMBONGAN",          dob:"2011-04-05", role:"siswa"},
  {no:105,name:"JUIKI NOVARDI",                 dob:"2012-06-30", role:"siswa"},
  {no:106,name:"Julia",                         dob:"2012-07-03", role:"siswa"},
  {no:107,name:"KARMILA PUTRI PURNAMA P",       dob:"2010-12-14", role:"siswa"},
  {no:108,name:"KRISTIAN SALOMBEK",             dob:"2011-01-19", role:"siswa"},
  {no:109,name:"KRISTIANI NAOMI",               dob:"2013-05-06", role:"siswa"},
  {no:110,name:"KURNIAWAN",                     dob:"2011-05-02", role:"siswa"},
  {no:111,name:"LIBNI LYONI",                   dob:"2012-11-07", role:"siswa"},
  {no:112,name:"M FADIL ALQADRI",               dob:"2013-06-27", role:"siswa"},
  {no:113,name:"M. Safri",                      dob:"2013-01-14", role:"siswa"},
  {no:114,name:"MAIKI RANDI P",                 dob:"2011-05-25", role:"siswa"},
  {no:115,name:"MARKUS",                        dob:"2011-03-24", role:"siswa"},
  {no:116,name:"MARLIN",                        dob:"2012-05-07", role:"siswa"},
  {no:117,name:"MARPIN PAONGANAN",              dob:"2013-03-21", role:"siswa"},
  {no:118,name:"MAULIDIA",                      dob:"2013-03-20", role:"siswa"},
  {no:119,name:"MEI YULYANTI",                  dob:"2013-05-10", role:"siswa"},
  {no:120,name:"MIKHAEL SAPUTRA",               dob:"2012-09-08", role:"siswa"},
  {no:121,name:"MILDA",                         dob:"2012-05-26", role:"siswa"},
  {no:122,name:"Moh Rizki Azzaki",              dob:"2011-02-26", role:"siswa"},
  {no:123,name:"MUH AL FIQRI",                  dob:"2013-06-05", role:"siswa"},
  {no:124,name:"MUH ALIFRA",                    dob:"2013-01-04", role:"siswa"},
  {no:125,name:"MUH DARMAN",                    dob:"2012-05-04", role:"siswa"},
  {no:126,name:"MUH FADLI",                     dob:"2012-06-03", role:"siswa"},
  {no:127,name:"MUH IKRAM",                     dob:"2010-06-20", role:"siswa"},
  {no:128,name:"MUH ILYAS MAULANA",             dob:"2012-02-01", role:"siswa"},
  {no:129,name:"Muh Irsyad",                    dob:"2011-07-17", role:"siswa"},
  {no:130,name:"Muh Ridwan",                    dob:"2012-11-23", role:"siswa"},
  {no:131,name:"MUH RIFKI",                     dob:"2012-03-01", role:"siswa"},
  {no:132,name:"MUH RISKI ADITIA",              dob:"2011-12-05", role:"siswa"},
  {no:133,name:"MUH RISWAL",                    dob:"2011-06-28", role:"siswa"},
  {no:134,name:"MUH. AHYAN RAIHAN",             dob:"2012-01-14", role:"siswa"},
  {no:135,name:"Muh. Akbar Amin",               dob:"2013-04-24", role:"siswa"},
  {no:136,name:"MUH. FADIL AMAR",               dob:"2011-12-04", role:"siswa"},
  {no:137,name:"Muh. Fahril",                   dob:"2008-07-27", role:"siswa"},
  {no:138,name:"MUH. FARHAM",                   dob:"2010-09-18", role:"siswa"},
  {no:139,name:"Muh. Fauzan Azima",             dob:"2011-04-26", role:"siswa"},
  {no:140,name:"MUH. NURSAMSUL",                dob:"2011-11-24", role:"siswa"},
  {no:141,name:"MUH. RASYA",                    dob:"2010-10-05", role:"siswa"},
  {no:142,name:"MUH. RIFKY REVANDI",            dob:"2009-05-09", role:"siswa"},
  {no:143,name:"MUH. YAHYA SUPRIANTO",          dob:"2011-10-13", role:"siswa"},
  {no:144,name:"MUHAMMAD AIDIN",                dob:"2011-09-08", role:"siswa"},
  {no:145,name:"MUHAMMAD AMIN",                 dob:"2011-10-22", role:"siswa"},
  {no:146,name:"MUHAMMAD BHINTARA",             dob:"2012-05-21", role:"siswa"},
  {no:147,name:"MUHAMMAD MUFLHI",               dob:"2012-09-24", role:"siswa"},
  {no:148,name:"MUHAMMAD QADRI",                dob:"2013-06-20", role:"siswa"},
  {no:149,name:"MUHAMMAD RAEHAN",               dob:"2013-01-17", role:"siswa"},
  {no:150,name:"MUHAMMAD SIDDIQ",               dob:"2011-06-28", role:"siswa"},
  {no:151,name:"MUHAMMAD TAUFIQ",               dob:"2011-08-18", role:"siswa"},
  {no:152,name:"Mustaqim",                      dob:"2011-12-21", role:"siswa"},
  {no:153,name:"MUTMA INNA NAIRA",              dob:"2013-04-14", role:"siswa"},
  {no:154,name:"NADIA",                         dob:"2010-06-04", role:"siswa"},
  {no:155,name:"NADIYA AZZAHRA",                dob:"2013-03-05", role:"siswa"},
  {no:156,name:"NANDA SAFITRI S",               dob:"2010-06-04", role:"siswa"},
  {no:157,name:"NASRA JELITA",                  dob:"2013-01-07", role:"siswa"},
  {no:158,name:"Nilan Cahya",                   dob:"2011-06-14", role:"siswa"},
  {no:159,name:"NINGTIAS BERLIANDA",            dob:"2013-02-15", role:"siswa"},
  {no:160,name:"NITA HARDIANI",                 dob:"2013-04-19", role:"siswa"},
  {no:161,name:"NOVEN",                         dob:"2009-11-27", role:"siswa"},
  {no:162,name:"NOVRAN RADITYA",                dob:"2011-11-29", role:"siswa"},
  {no:163,name:"NOVRIANTO PAONGANAN",           dob:"2012-11-29", role:"siswa"},
  {no:164,name:"NUR ADIBA RAMADANI",            dob:"2013-07-11", role:"siswa"},
  {no:165,name:"NUR ALHAYA",                    dob:"2011-05-02", role:"siswa"},
  {no:166,name:"NUR AQILA",                     dob:"2011-06-24", role:"siswa"},
  {no:167,name:"NUR ARDIANSYAH",                dob:"2010-11-26", role:"siswa"},
  {no:168,name:"NUR ASIFA AMBRI",               dob:"2013-04-09", role:"siswa"},
  {no:169,name:"NUR FADILA",                    dob:"2012-10-13", role:"siswa"},
  {no:170,name:"NUR FAIZAH",                    dob:"2011-06-03", role:"siswa"},
  {no:171,name:"NUR LATIFA",                    dob:"2011-06-19", role:"siswa"},
  {no:172,name:"NUR SALSABILA",                 dob:"2011-05-26", role:"siswa"},
  {no:173,name:"Nur Sinta",                     dob:"2009-02-05", role:"siswa"},
  {no:174,name:"Nurhidaya",                     dob:"2011-04-28", role:"siswa"},
  {no:175,name:"NURMADINA",                     dob:"2013-01-29", role:"siswa"},
  {no:176,name:"NURSYAFANI. R",                 dob:"2011-03-14", role:"siswa"},
  {no:177,name:"NURSYAFINA. R",                 dob:"2011-03-14", role:"siswa"},
  {no:178,name:"NURUL HIDAYAH",                 dob:"2012-07-03", role:"siswa"},
  {no:179,name:"NURUL MISBA",                   dob:"2011-03-30", role:"siswa"},
  {no:180,name:"NURWULAN CAHYA",                dob:"2010-08-08", role:"siswa"},
  {no:181,name:"OLIVIA TESSALONIKA PAUNDANAN",  dob:"2011-11-21", role:"siswa"},
  {no:182,name:"Olyvia Fredrich",               dob:"2013-06-03", role:"siswa"},
  {no:183,name:"PUTRI",                         dob:"2013-07-12", role:"siswa"},
  {no:184,name:"PUTRI AULIA",                   dob:"2012-07-24", role:"siswa"},
  {no:185,name:"PUTRI SYAHRINI",                dob:"2010-08-07", role:"siswa"},
  {no:186,name:"RAFAEL",                        dob:"2011-12-24", role:"siswa"},
  {no:187,name:"RAHMADI",                       dob:"2012-11-21", role:"siswa"},
  {no:188,name:"RAHMAT",                        dob:"2012-12-01", role:"siswa"},
  {no:189,name:"RAIN AL FATH",                  dob:"2012-05-24", role:"siswa"},
  {no:190,name:"RANDY PONGKAPADANG",            dob:"2012-12-29", role:"siswa"},
  {no:191,name:"REFAL",                         dob:"2011-02-20", role:"siswa"},
  {no:192,name:"REFAN GIRALDI",                 dob:"2012-06-10", role:"siswa"},
  {no:193,name:"REFAN SAPUTRA",                 dob:"2011-05-20", role:"siswa"},
  {no:194,name:"REGINA",                        dob:"2011-06-30", role:"siswa"},
  {no:195,name:"Reski",                         dob:"2010-02-12", role:"siswa"},
  {no:196,name:"RESKI",                         dob:"2010-08-16", role:"siswa"},
  {no:197,name:"RIANSYAH",                      dob:"2011-05-10", role:"siswa"},
  {no:198,name:"RIKI SAMBO MINANGA",            dob:"2010-11-15", role:"siswa"},
  {no:199,name:"RINA SAPUTRI",                  dob:"2012-06-03", role:"siswa"},
  {no:200,name:"Riska Wati",                    dob:"2009-10-09", role:"siswa"},
  {no:201,name:"Risma",                         dob:"2011-06-14", role:"siswa"},
  {no:202,name:"RISMAYANA",                     dob:"2012-05-17", role:"siswa"},
  {no:203,name:"RISTAN AL FRIANTO",             dob:"2010-11-10", role:"siswa"},
  {no:204,name:"RISWAL",                        dob:"2012-06-30", role:"siswa"},
  {no:205,name:"Riswan Rafi",                   dob:"2012-04-27", role:"siswa"},
  {no:206,name:"Rusman",                        dob:"2010-07-01", role:"siswa"},
  {no:207,name:"SAFINA",                        dob:"2011-03-12", role:"siswa"},
  {no:208,name:"SAKINAH HILMY",                 dob:"2012-05-12", role:"siswa"},
  {no:209,name:"Salma Sakti",                   dob:"2012-11-13", role:"siswa"},
  {no:210,name:"Salsa",                         dob:"2012-06-03", role:"siswa"},
  {no:211,name:"SALSIMA",                       dob:"2012-01-03", role:"siswa"},
  {no:212,name:"SANDI KURNIAWAN",               dob:"2011-01-02", role:"siswa"},
  {no:213,name:"SAPIRA",                        dob:"2012-11-09", role:"siswa"},
  {no:214,name:"SAPRI",                         dob:"2013-01-01", role:"siswa"},
  {no:215,name:"SASKIA",                        dob:"2010-11-10", role:"siswa"},
  {no:216,name:"SATRIANI",                      dob:"2011-05-24", role:"siswa"},
  {no:217,name:"SELA MARGARETA",                dob:"2011-03-19", role:"siswa"},
  {no:218,name:"SELFI",                         dob:"2012-06-13", role:"siswa"},
  {no:219,name:"SELPRIDA",                      dob:"2012-11-11", role:"siswa"},
  {no:220,name:"SEM PAMPABONGA",                dob:"2009-10-08", role:"siswa"},
  {no:221,name:"SEMHART",                       dob:"2011-09-11", role:"siswa"},
  {no:222,name:"Serlina",                       dob:"2012-03-16", role:"siswa"},
  {no:223,name:"Sinarti",                       dob:"2011-07-01", role:"siswa"},
  {no:224,name:"SRI MUTIA",                     dob:"2012-05-22", role:"siswa"},
  {no:225,name:"SRIWINA SARI",                  dob:"2011-03-10", role:"siswa"},
  {no:226,name:"SUHARTI",                       dob:"2011-09-19", role:"siswa"},
  {no:227,name:"SYAPIKA",                       dob:"2010-03-20", role:"siswa"},
  {no:228,name:"Ulfiya Zahra",                  dob:"2011-11-11", role:"siswa"},
  {no:229,name:"Ulfiyyah Shauma",               dob:"2011-08-17", role:"siswa"},
  {no:230,name:"Ulvita",                        dob:"2011-06-26", role:"siswa"},
  {no:231,name:"VALENTINA",                     dob:"2012-02-20", role:"siswa"},
  {no:232,name:"Vanesia yk",                    dob:"",           role:"siswa"},
  {no:233,name:"VEBI MARIA",                    dob:"2012-04-19", role:"siswa"},
  {no:234,name:"Vivi Al Maida",                 dob:"2010-12-02", role:"siswa"},
  {no:235,name:"WAHYU",                         dob:"2011-05-25", role:"siswa"},
  {no:236,name:"WARIS APRILIO",                 dob:"2011-01-27", role:"siswa"},
  {no:237,name:"YAHYA BRILYAN SAPUTRA",         dob:"2012-04-14", role:"siswa"},
  {no:238,name:"YEHESKIEL",                     dob:"2011-09-06", role:"siswa"},
  {no:239,name:"YESTI",                         dob:"2011-02-24", role:"siswa"},
  {no:240,name:"Yhuni Azzahra",                 dob:"2011-12-17", role:"siswa"},
  {no:241,name:"YISKA DWI PUTRI",               dob:"2013-05-02", role:"siswa"},
  {no:242,name:"YULAN",                         dob:"2012-03-14", role:"siswa"},
  {no:243,name:"YULIA LARA",                    dob:"2012-04-02", role:"siswa"},
  {no:244,name:"YULIANA",                       dob:"2010-06-30", role:"siswa"},
  {no:245,name:"YUNA",                          dob:"2012-04-02", role:"siswa"},
  {no:246,name:"YUSRAN",                        dob:"2012-07-18", role:"siswa"},
  {no:247,name:"ZAHIRA ANGGRAINI",              dob:"2010-12-27", role:"siswa"},
  {no:248,name:"ZUKHRAWARDI",                   dob:"2013-05-07", role:"siswa"},
];

// ============================================================
//  DATA GURU & STAF (21)
// ============================================================
const GURU_STAF = [
  {no:1,  name:"Abdul Azis",        dob:"1982-12-12", role:"wakil"},
  {no:2,  name:"Ahmad Saiding",     dob:"1981-05-12", role:"guru"},
  {no:3,  name:"Akbar",             dob:"1991-12-09", role:"staf"},
  {no:4,  name:"Burhan",            dob:"1983-09-01", role:"guru"},
  {no:5,  name:"Burhanuddin",       dob:"1984-05-15", role:"guru"},
  {no:6,  name:"Elia",              dob:"1981-12-10", role:"guru"},
  {no:7,  name:"Harlawan Akhlak",   dob:"1986-10-26", role:"guru"},
  {no:8,  name:"Haryono",           dob:"1981-01-10", role:"guru"},
  {no:9,  name:"Hargianto S",       dob:"1993-07-27", role:"guru"},
  {no:10, name:"Hijranah",          dob:"1996-04-08", role:"guru"},
  {no:11, name:"Intan Hasliani",    dob:"2000-08-06", role:"guru"},
  {no:12, name:"Johorwati",         dob:"1982-10-04", role:"guru"},
  {no:13, name:"Lince D",           dob:"1976-02-26", role:"guru"},
  {no:14, name:"Margaretha",        dob:"1980-10-27", role:"guru"},
  {no:15, name:"Marlin B",          dob:"1986-03-03", role:"guru"},
  {no:16, name:"Pak Marwan",        dob:"1989-03-27", role:"guru"},
  {no:17, name:"Rosita",            dob:"1986-05-15", role:"guru"},
  {no:18, name:"Ruslan",            dob:"1977-06-06", role:"kepsek"},
  {no:19, name:"Sudirman Syahrul",  dob:"1990-07-01", role:"staf"},
  {no:20, name:"Sundari",           dob:"1981-12-27", role:"guru"},
  {no:21, name:"Waru Subuh",        dob:"1992-02-06", role:"guru"},
];

// Gabungkan semua
const ALL_PEOPLE = [
  ...SISWA,
  ...GURU_STAF.map(g => ({ ...g, _isStaff: true }))
];

// ============================================================
//  CONSTANTS
// ============================================================
const COLORS    = ['av-red','av-blue','av-green','av-orange','av-purple','av-teal'];
const DAYS_ID   = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const MONTHS_ID = ['Januari','Februari','Maret','April','Mei','Juni',
                   'Juli','Agustus','September','Oktober','November','Desember'];

let currentMode     = 'today';
let currentCategory = 'all';

// ============================================================
//  HELPERS
// ============================================================
function getToday() {
  const now = new Date();
  return { month: now.getMonth()+1, day: now.getDate(), full: now };
}

function formatDateID(dateStr) {
  if (!dateStr) return '-';
  const [y,m,d] = dateStr.split('-');
  return `${parseInt(d)} ${MONTHS_ID[parseInt(m)-1]} ${y}`;
}

function getInitials(name) {
  return name.split(' ').slice(0,2).map(w=>w[0]).join('').toUpperCase();
}

function getColor(idx) { return COLORS[idx % COLORS.length]; }

function getRoleLabel(role) {
  switch(role) {
    case 'siswa':  return '<span class="label-badge label-siswa">👨‍🎓 Siswa</span>';
    case 'guru':   return '<span class="label-badge label-guru">👨‍🏫 Guru</span>';
    case 'staf':   return '<span class="label-badge label-staf">🧑‍💼 Staf</span>';
    case 'kepsek': return '<span class="label-badge label-kepsek">🏫 Kepala Sekolah</span>';
    case 'wakil':  return '<span class="label-badge label-wakil">⭐ Wakil Kepsek</span>';
    default:       return '';
  }
}

function filterByCategory(list) {
  if (currentCategory === 'all') return list;
  if (currentCategory === 'siswa') return list.filter(p => p.role === 'siswa');
  if (currentCategory === 'guru')  return list.filter(p => ['guru','kepsek','wakil'].includes(p.role));
  if (currentCategory === 'staf')  return list.filter(p => p.role === 'staf');
  return list;
}

// ============================================================
//  RENDER
// ============================================================
function renderCard(p, isToday) {
  const initials = getInitials(p.name);
  const color    = getColor(p.no);
  return `
    <div class="student-card ${isToday ? 'today-card' : ''}" style="animation-delay:${Math.random()*0.25}s">
      <div class="avatar ${color}">
        ${initials}
        <div class="avatar-ring"></div>
      </div>
      <div class="student-info">
        <div class="student-name">${p.name}</div>
        <div class="student-date">📅 ${formatDateID(p.dob)}</div>
        <div style="margin-top:4px">${getRoleLabel(p.role)}</div>
      </div>
      <div class="card-right">
        ${isToday ? '<div class="badge-today">🎂 HBD!</div>' : `<div class="student-no">#${p.no}</div>`}
      </div>
    </div>`;
}

function renderEmpty(msg) {
  return `<div class="empty"><div class="empty-icon">🎈</div><div class="empty-text">${msg}</div></div>`;
}

// ============================================================
//  CATEGORY TABS
// ============================================================
function setCategory(cat) {
  currentCategory = cat;
  ['All','Siswa','Guru','Staf'].forEach(c => {
    document.getElementById('tab'+c).classList.toggle('active', cat === c.toLowerCase());
  });
  // re-render current mode
  if (currentMode === 'today')  showToday();
  else if (currentMode === 'date')   filterByDate();
  else if (currentMode === 'search') filterByName();
  else if (currentMode === 'all')    showAll();
}

// ============================================================
//  MODE SWITCHING
// ============================================================
function showMode(mode) {
  currentMode = mode;
  ['Today','Date','Search','All'].forEach(m => {
    document.getElementById('btn'+m).classList.toggle('active', mode === m.toLowerCase());
  });
  document.getElementById('datePicker').classList.toggle('show', mode === 'date');
  document.getElementById('searchWrap').style.display = mode === 'search' ? 'block' : 'none';

  if (mode === 'today')  showToday();
  else if (mode === 'date')   filterByDate();
  else if (mode === 'search') filterByName();
  else if (mode === 'all')    showAll();
}

// ============================================================
//  FILTER: TODAY
// ============================================================
function showToday() {
  const { month, day, full } = getToday();
  document.getElementById('todayDisplay').textContent =
    `${DAYS_ID[full.getDay()]}, ${day} ${MONTHS_ID[month-1]}`;

  let matches = ALL_PEOPLE.filter(p => {
    if (!p.dob) return false;
    const [,m,d] = p.dob.split('-');
    return parseInt(m) === month && parseInt(d) === day;
  });
  matches = filterByCategory(matches);

  document.getElementById('todayCount').textContent = matches.length;
  document.getElementById('sectionTitle').textContent = matches.length > 0
    ? `🎉 ${matches.length} Orang Ulang Tahun Hari Ini`
    : 'Ulang Tahun Hari Ini';

  const list = document.getElementById('studentsList');
  if (matches.length === 0) {
    list.innerHTML = renderEmpty('Tidak ada yang berulang tahun hari ini 🎈');
    stopConfetti();
  } else {
    list.innerHTML = matches.map(p => renderCard(p, true)).join('');
    startConfetti();
  }
}

// ============================================================
//  FILTER: BY DATE
// ============================================================
function filterByDate() {
  const val = document.getElementById('customDate').value;
  if (!val) {
    document.getElementById('studentsList').innerHTML = renderEmpty('Pilih tanggal untuk mencari');
    document.getElementById('sectionTitle').textContent = 'Pilih tanggal';
    return;
  }
  const [,m,d] = val.split('-');
  const month = parseInt(m), day = parseInt(d);

  let matches = ALL_PEOPLE.filter(p => {
    if (!p.dob) return false;
    const [,sm,sd] = p.dob.split('-');
    return parseInt(sm) === month && parseInt(sd) === day;
  });
  matches = filterByCategory(matches);

  document.getElementById('sectionTitle').textContent =
    `📅 ${day} ${MONTHS_ID[month-1]} — ${matches.length} orang`;
  document.getElementById('todayCount').textContent = matches.length;

  document.getElementById('studentsList').innerHTML = matches.length > 0
    ? matches.map(p => renderCard(p, false)).join('')
    : renderEmpty(`Tidak ada yang lahir ${day} ${MONTHS_ID[month-1]}`);
}

// ============================================================
//  FILTER: BY NAME
// ============================================================
function filterByName() {
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  let matches = q.length < 1
    ? []
    : ALL_PEOPLE.filter(p => p.name.toLowerCase().includes(q));
  matches = filterByCategory(matches);

  document.getElementById('sectionTitle').textContent =
    q ? `Hasil: "${q.toUpperCase()}" (${matches.length})` : 'Cari nama';
  document.getElementById('todayCount').textContent = matches.length;

  const list = document.getElementById('studentsList');
  if (q.length < 1) { list.innerHTML = renderEmpty('Ketik nama untuk mencari'); return; }
  list.innerHTML = matches.length > 0
    ? matches.map(p => renderCard(p, false)).join('')
    : renderEmpty(`"${q}" tidak ditemukan`);
}

// ============================================================
//  SHOW ALL
// ============================================================
function showAll() {
  let list = filterByCategory(ALL_PEOPLE).filter(p => p.dob);
  // sort by month-day
  list = list.sort((a,b) => {
    const [,am,ad] = a.dob.split('-');
    const [,bm,bd] = b.dob.split('-');
    return (parseInt(am)*100+parseInt(ad)) - (parseInt(bm)*100+parseInt(bd));
  });

  document.getElementById('sectionTitle').textContent = `📋 Semua Data (${list.length} orang)`;
  document.getElementById('todayCount').textContent = list.length;
  document.getElementById('studentsList').innerHTML = list.map(p => renderCard(p, false)).join('');
}

// ============================================================
//  CONFETTI
// ============================================================
function startConfetti() {
  const wrap   = document.getElementById('confetti');
  const colors = ['#e94560','#f5a623','#3498db','#27ae60','#9b59b6','#1abc9c','#fff'];
  wrap.innerHTML = '';
  for (let i=0; i<30; i++) {
    const el   = document.createElement('div');
    const size = 6 + Math.random()*8;
    el.className = 'confetti-piece';
    el.style.cssText = `
      left:${Math.random()*100}%;
      width:${size}px; height:${size}px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      border-radius:${Math.random()>.5?'50%':'2px'};
      animation-duration:${4+Math.random()*5}s;
      animation-delay:${Math.random()*5}s;`;
    wrap.appendChild(el);
  }
}
function stopConfetti() { document.getElementById('confetti').innerHTML = ''; }

// ============================================================
//  NOTIFICATIONS
// ============================================================
function checkNotifSupport() {
  if (!('Notification' in window)) return;
  const perm = Notification.permission;
  if (perm === 'default') {
    document.getElementById('notifBanner').style.display = 'flex';
  } else if (perm === 'granted') {
    showNotifStatus(true);
    scheduleDailyCheck();
  } else {
    showNotifStatus(false);
  }
}

function requestNotifPermission() {
  Notification.requestPermission().then(perm => {
    document.getElementById('notifBanner').style.display = 'none';
    if (perm === 'granted') {
      showNotifStatus(true);
      scheduleDailyCheck();
      checkAndNotifyToday(); // langsung cek hari ini
    } else {
      showNotifStatus(false);
    }
  });
}

function dismissNotifBanner() {
  document.getElementById('notifBanner').style.display = 'none';
}

function showNotifStatus(granted) {
  const el = document.getElementById('notifStatus');
  el.style.display = 'flex';
  document.getElementById('notifStatusIcon').textContent = granted ? '🔔' : '🔕';
  document.getElementById('notifStatusText').textContent = granted
    ? 'Notifikasi aktif — pengingat ulang tahun akan muncul otomatis'
    : 'Notifikasi diblokir — aktifkan di pengaturan browser';
  document.querySelector('.notif-test-btn').style.display = granted ? 'block' : 'none';
}

function checkAndNotifyToday() {
  if (Notification.permission !== 'granted') return;
  const { month, day } = getToday();
  const matches = ALL_PEOPLE.filter(p => {
    if (!p.dob) return false;
    const [,m,d] = p.dob.split('-');
    return parseInt(m) === month && parseInt(d) === day;
  });
  if (matches.length === 0) return;

  const names = matches.map(p => p.name).join(', ');
  const title = `🎂 ${matches.length} Orang Ulang Tahun Hari Ini!`;
  const body  = names.length > 80 ? names.slice(0,80)+'...' : names;

  new Notification(title, {
    body,
    icon: 'https://em-content.zobj.net/source/apple/354/birthday-cake_1f382.png',
    badge:'https://em-content.zobj.net/source/apple/354/birthday-cake_1f382.png',
    tag: 'birthday-today',
  });
}

function sendTestNotif() {
  if (Notification.permission !== 'granted') return;
  new Notification('🎂 Tes Notifikasi Berhasil!', {
    body: 'Notifikasi ulang tahun SMP Negeri 6 Kalukku aktif dan berfungsi.',
    icon: 'https://em-content.zobj.net/source/apple/354/birthday-cake_1f382.png',
    tag: 'birthday-test',
  });
}

function scheduleDailyCheck() {
  // Cek setiap jam apakah sudah pukul 07:00
  setInterval(() => {
    const now  = new Date();
    const hour = now.getHours();
    const min  = now.getMinutes();
    // Kirim notif sekali per hari di jam 07:00
    if (hour === 7 && min === 0) {
      const lastNotif = localStorage.getItem('lastBirthdayNotif');
      const today     = now.toDateString();
      if (lastNotif !== today) {
        localStorage.setItem('lastBirthdayNotif', today);
        checkAndNotifyToday();
      }
    }
  }, 60 * 1000); // cek tiap 1 menit
}

// ============================================================
//  INIT
// ============================================================
showToday();
checkNotifSupport();
