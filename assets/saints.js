/* LUMENORA Saints & Holy People Directory
   Starter catalogue only. Entries are deliberately source-linked and tradition-labelled.
   Expand through reviewed records; never infer universal recognition. */
(() => {
  "use strict";
  const records = [
    {name:"Peter the Apostle",aliases:["Simon Peter","Cephas"],dates:"1st century CE",origin:"Galilee / Roman Judea",traditions:["Roman Catholic","Eastern Orthodox","Oriental Orthodox"],era:"Early Christianity",roles:["Apostle","Biblical figure"],recognition:"Widely recognised saint across historic Christian traditions",summary:"One of Jesus’ twelve apostles and a leading figure in the earliest Christian communities. The New Testament portrays him as a witness to Jesus’ ministry and resurrection and a prominent voice in the early church.",history:"New Testament testimony is the principal early source. Later accounts about his ministry and death must be distinguished from the biblical record.",feast:"29 June in many Western calendars; dates differ across traditions",sources:[["Vatican: Dicastery for the Causes of Saints","https://www.vatican.va/roman_curia/congregations/csaints/index.htm"],["Orthodox Church in America: Feasts & Saints","https://www.oca.org/fs"]]},
    {name:"Paul the Apostle",aliases:["Saul of Tarsus","Saint Paul"],dates:"c. 1st century CE; traditionally c. 5–64/67",origin:"Tarsus; active across the eastern Mediterranean",traditions:["Roman Catholic","Eastern Orthodox","Oriental Orthodox"],era:"Early Christianity",roles:["Apostle","Biblical figure","Missionary","Theologian"],recognition:"Widely recognised saint across historic Christian traditions",summary:"An early Christian missionary and letter-writer whose surviving letters became foundational texts in the New Testament. His journeys and teaching helped shape communities across the Roman world.",history:"Paul’s letters and Acts are major ancient sources, though they differ in emphasis and are studied critically by historians.",feast:"29 June with Peter in many Western calendars; other commemorations vary",sources:[["Vatican: Dicastery for the Causes of Saints","https://www.vatican.va/roman_curia/congregations/csaints/index.htm"],["Orthodox Church in America: Feasts & Saints","https://www.oca.org/fs"]]},
    {name:"Mary Magdalene",aliases:["Mary of Magdala","Myrrhbearer"],dates:"1st century CE",origin:"Magdala, Galilee (according to the Gospel tradition)",traditions:["Roman Catholic","Eastern Orthodox","Oriental Orthodox"],era:"Early Christianity",roles:["Biblical figure","Disciple"],recognition:"Widely venerated across historic Christian traditions",summary:"A disciple of Jesus named in all four canonical Gospels. The Gospel accounts place her among the witnesses to Jesus’ crucifixion and the first witnesses to the empty tomb and resurrection announcement.",history:"The Gospels identify Mary Magdalene; identifying her with other Gospel women is a later interpretive tradition, not an uncontested historical fact.",feast:"22 July in Western calendars; Orthodox commemoration and titles vary",sources:[["Orthodox Church in America: Lives of the Saints","https://www.oca.org/fs"],["Vatican: Saints proclaimed during the pontificate of John Paul II","https://www.vatican.va/news_services/liturgy/saints/index_saints_en.html"]]},
    {name:"Athanasius of Alexandria",aliases:["Athanasius the Great"],dates:"c. 296–373 CE",origin:"Alexandria, Egypt",traditions:["Roman Catholic","Eastern Orthodox","Oriental Orthodox"],era:"Late Antiquity",roles:["Church Father","Bishop","Theologian"],recognition:"Recognised saint in several ancient Christian traditions",summary:"Bishop of Alexandria and a major fourth-century theologian, remembered especially for his defence of Nicene teaching during the Arian controversy.",history:"His writings and the records of fourth-century church controversies are important historical sources. The details of particular episodes should be read in their historical context.",feast:"Commemorations vary by church calendar",sources:[["Vatican: Dicastery for the Causes of Saints","https://www.vatican.va/roman_curia/congregations/csaints/index.htm"],["Orthodox Church in America: Feasts & Saints","https://www.oca.org/fs"]]},
    {name:"Ephrem the Syrian",aliases:["Ephrem of Edessa","Ephrem the Deacon"],dates:"c. 306–373 CE",origin:"Nisibis and Edessa, in the Syriac-speaking Christian world",traditions:["Roman Catholic","Eastern Orthodox","Oriental Orthodox"],era:"Late Antiquity",roles:["Church Father","Theologian","Poet"],recognition:"Venerated in Syriac and other historic Christian traditions",summary:"A Syriac-speaking hymnographer, poet and theologian whose biblical poetry and teaching became influential in Syriac Christianity and beyond.",history:"His surviving hymns and prose writings are central primary sources. Later biographies contain details that require separate evaluation.",feast:"Commemorations vary across Syriac and other calendars",sources:[["Orthodox Church in America: Feasts & Saints","https://www.oca.org/fs"],["Vatican: Dicastery for the Causes of Saints","https://www.vatican.va/roman_curia/congregations/csaints/index.htm"]]},
    {name:"Francis of Assisi",aliases:["Francesco Bernardone"],dates:"1181/1182–1226 CE",origin:"Assisi, Italy",traditions:["Roman Catholic"],era:"Medieval",roles:["Founder","Mystic","Preacher"],recognition:"Canonised by the Roman Catholic Church in 1228",summary:"An Italian religious figure who embraced a life of poverty and preaching and founded the movement that became the Franciscan orders. His witness influenced Christian spirituality, service and care for creation.",history:"Early biographies and Franciscan writings preserve accounts of his life; they were written within devotional and institutional contexts and should be read accordingly.",feast:"4 October in the Roman Catholic calendar",sources:[["Vatican: Saints proclaimed during the pontificate of John Paul II","https://www.vatican.va/news_services/liturgy/saints/index_saints_en.html"],["Vatican: Dicastery for the Causes of Saints","https://www.vatican.va/roman_curia/congregations/csaints/index.htm"]]},
    {name:"Teresa of Ávila",aliases:["Teresa of Jesus","Teresa Sánchez de Cepeda y Ahumada"],dates:"1515–1582 CE",origin:"Ávila, Castile, Spain",traditions:["Roman Catholic"],era:"Early modern",roles:["Mystic","Theologian","Founder"],recognition:"Canonised by the Roman Catholic Church in 1622; declared a Doctor of the Church in 1970",summary:"A Carmelite reformer and writer whose works on prayer and contemplative life became influential in Catholic spirituality. She helped establish the Discalced Carmelite reform.",history:"Her autobiographical and spiritual writings are important first-person sources, alongside records of her foundations and correspondence.",feast:"15 October in the Roman Catholic calendar",sources:[["Vatican: Dicastery for the Causes of Saints","https://www.vatican.va/roman_curia/congregations/csaints/index.htm"],["Vatican: Saints proclaimed during the pontificate of John Paul II","https://www.vatican.va/news_services/liturgy/saints/index_saints_en.html"]]},
    {name:"Kateri Tekakwitha",aliases:["Lily of the Mohawks"],dates:"1656–1680 CE",origin:"Ossernenon / Mohawk country; later Kahnawà:ke",traditions:["Roman Catholic"],era:"Modern",roles:["Missionary","Lay Christian"],recognition:"Canonised by the Roman Catholic Church in 2012",summary:"A Mohawk woman who became Christian in the seventeenth century and lived in the community at Kahnawà:ke. Her life is remembered in Catholic communities, especially in North America.",history:"Her story is documented through early missionary records and later biographies. Accounts should be read with attention to Indigenous history, colonial context and the limits of surviving sources.",feast:"14 July in the Roman Catholic calendar in the United States and Canada",sources:[["Vatican: Dicastery for the Causes of Saints","https://www.vatican.va/roman_curia/congregations/csaints/index.htm"],["Vatican: Saints proclaimed during the pontificate of John Paul II","https://www.vatican.va/news_services/liturgy/saints/index_saints_en.html"]]},
    {"name":"Joseph Vaz","aliases":["Joseph Vaz of Goa","Saint Joseph Vaz"],"dates":"1651–1711","origin":"Benaulim, Goa; missionary in Sri Lanka","traditions":["Roman Catholic"],"era":"Early modern Christianity","roles":["Priest","Missionary"],"recognition":"Canonised in 2015 by the Catholic Church","summary":"Goan Oratorian priest who ministered to persecuted Catholic communities in Sri Lanka.","history":"His missionary work, language learning and care for the sick are documented in Vatican canonisation sources.","feast":"16 January","sources":[["Holy See — Joseph Vaz canonisation","https://www.vatican.va/content/francesco/en/homilies/2015/documents/papa-francesco_20150114_srilanka-filippine-omelia-canonizzazione.html"]]},
    {"name":"Alphonsa of the Immaculate Conception","aliases":["Alphonsa Muttathupadathu","Annakutty"],"dates":"1910–1946","origin":"Kudamalur and Bharananganam, Kerala, India","traditions":["Syro-Malabar Catholic"],"era":"Modern Christianity","roles":["Nun","Teacher","Catechist"],"recognition":"Canonised in 2008 by the Catholic Church","summary":"Syro-Malabar Franciscan Clarist sister whose vocation was marked by illness, teaching and catechetical service.","history":"Vatican biography records her formation, religious profession, illness and death.","feast":"28 July","sources":[["Holy See — Alphonsa biography","https://www.vatican.va/news_services/liturgy/saints/2008/ns_lit_doc_20081012_alfonsa_en.html"]]},
    {"name":"Mariam Thresia Chiramel Mankidiyan","aliases":["Mariam Thresia","Thresia Chiramel"],"dates":"1876–1926","origin":"Puthenchira, Kerala, India","traditions":["Syro-Malabar Catholic"],"era":"Modern Christianity","roles":["Religious sister","Founder"],"recognition":"Canonised in 2019 by the Catholic Church","summary":"Kerala religious founder who established the Congregation of the Holy Family and served families and people in need.","history":"Vatican accounts document her community's foundation and apostolate; visions and stigmata are identified as religious testimony.","feast":"8 June","sources":[["Holy See — Mariam Thresia canonisation","https://www.vatican.va/news_services/liturgy/libretti/2019/20191013-libretto-canonizzazione.pdf"]]},
    {"name":"Euphrasia of the Sacred Heart of Jesus","aliases":["Euphrasia Eluvathingal","Praying Mother"],"dates":"1877–1952","origin":"Kerala, India","traditions":["Syro-Malabar Catholic"],"era":"Modern Christianity","roles":["Religious sister","Contemplative"],"recognition":"Canonised in 2014 by the Catholic Church","summary":"Member of the Congregation of the Mother of Carmel, remembered for contemplative prayer and pastoral kindness.","history":"Vatican biography describes her religious life, devotion and death.","feast":"29 August","sources":[["Holy See — Euphrasia biography","https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20061203_eufrasia_en.html"]]},
    {"name":"Devasahayam Pillai","aliases":["Lazarus","Devasahayam"],"dates":"1712–1752","origin":"Travancore region, present-day Tamil Nadu, India","traditions":["Roman Catholic"],"era":"Early modern Christianity","roles":["Lay Christian","Martyr"],"recognition":"Canonised in 2022 by the Catholic Church","summary":"Indian lay Christian and martyr whose conversion and public witness led to imprisonment and execution according to Catholic historical accounts.","history":"The broad life narrative is recorded in Catholic sources; individual details should be distinguished from later testimony.","feast":"14 January","sources":[["USCCB — Indian-born saints","https://www.usccb.org/resources/Preserving%20the%20Apostolic%20Faith%20The%20Living%20Faith%20of%20Indian%20American%20Catholics%20Digital%20Version.pdf"]]},
    {"name":"Augustine Thevarparampil (Kunjachan)","aliases":["Blessed Kunjachan","Fr Augustine Thevarparampil"],"dates":"1891–1973","origin":"Ramapuram, Kerala, India","traditions":["Syro-Malabar Catholic"],"era":"Modern Christianity","roles":["Priest","Pastoral worker"],"recognition":"Beatified in 2006; Blessed, not canonised","summary":"Kerala priest remembered for decades of pastoral ministry among Dalit communities.","history":"Vatican, Palai Diocese and Syro-Malabar sources document his life and recognition.","feast":"16 October","sources":[["Palai Diocese profile","https://www.palaidiocese.com/saint-profile/3"]]},
    {"name":"Varghese Payapilly","aliases":["Venerable Varghese Payapilly"],"dates":"1876–1929","origin":"Konthuruthy, Kerala, India","traditions":["Syro-Malabar Catholic"],"era":"Modern Christianity","roles":["Priest","Founder"],"recognition":"Declared Venerable in 2018","summary":"Syro-Malabar priest and founder of the Sisters of the Destitute, devoted to care for abandoned and vulnerable people.","history":"Vatican decree on heroic virtues and congregational biography document his life.","feast":"5 October (death anniversary)","sources":[["Holy See — Acta Apostolicae Sedis","https://www.vatican.va/archive/aas/documents/2019/acta-agosto2019.pdf"]]},
    {"name":"Agnelo de Souza","aliases":["Venerable Father Agnelo","Agnelo Gustavo Adolfo de Souza"],"dates":"1869–1927","origin":"Anjuna, Goa, India","traditions":["Roman Catholic"],"era":"Modern Christianity","roles":["Priest","Missionary","Spiritual director"],"recognition":"Declared Venerable in 1986","summary":"Goan Pilar missionary, preacher and spiritual director whose cause for beatification remains in progress.","history":"Pilar and Archdiocese of Goa sources document his pastoral work and recognition status.","feast":"No liturgical feast assigned; not beatified","sources":[["Father Agnel Ashram — Life","https://agnelashram.org/AgneloDSouza/HisLife"]]},
    {"name":"Thomas Kurialacherry","aliases":["Venerable Mar Thomas Kurialacherry","Kunjuthomachen"],"dates":"1873–1925","origin":"Champakulam, Kerala, India","traditions":["Syro-Malabar Catholic"],"era":"Modern Christianity","roles":["Bishop","Founder"],"recognition":"Declared Venerable in 2011","summary":"First Bishop of Changanacherry and founder of the Sisters of the Adoration of the Blessed Sacrament.","history":"Syro-Malabar Church and congregational biographies record his episcopal ministry and foundation.","feast":"2 June (death anniversary)","sources":[["Syro-Malabar Church — Mar Thomas Kurialacherry","https://www.syromalabarchurch.in/bishops/mar--thomas-kurialacherry"]]},
    {"name":"Rani Maria Vattalil","aliases":["Blessed Rani Maria","Kunjumary Vattalil"],"dates":"1954–1995","origin":"Pulluvazhy, Kerala; missionary in Madhya Pradesh, India","traditions":["Syro-Malabar Catholic"],"era":"Contemporary Christianity","roles":["Religious sister","Missionary","Martyr"],"recognition":"Beatified in 2017; Blessed, not canonised","summary":"Franciscan Clarist missionary killed while serving poor and landless communities in central India.","history":"Franciscan and diocesan sources document her missionary work, death and beatification.","feast":"25 February (death anniversary)","sources":[["Order of Friars Minor — Rani Maria beatification","https://ofm.org/en/beatification-of-sister-rani-maria-vattalil-fcc-martyr.html"]]},
    {"name":"Mathew Kadalikkattil","aliases":["Venerable Mathew Kadalikkattil"],"dates":"1872–1935","origin":"Edappady, Kerala, India","traditions":["Syro-Malabar Catholic"],"era":"Modern Christianity","roles":["Priest","Founder"],"recognition":"Declared Venerable in 2011","summary":"Syro-Malabar priest and founder of the Sacred Heart Congregation, remembered for devotion and service to the poor.","history":"Palai Diocese and congregational sources record his life and cause status.","feast":"23 May (death anniversary)","sources":[["Palai Diocese profile","https://www.palaidiocese.com/saint-profile/4"]]},
    {"name":"Joseph Vithayathil","aliases":["Venerable Joseph Vithayathil"],"dates":"1865–1964","origin":"Puthenpally, Kerala, India","traditions":["Syro-Malabar Catholic"],"era":"Modern Christianity","roles":["Priest","Spiritual director","Co-founder"],"recognition":"Declared Venerable in 2015","summary":"Priest and spiritual director of Mariam Thresia who helped establish and guide the Congregation of the Holy Family.","history":"Congregational biographies document his role; sources differ on his exact birth date.","feast":"8 June (death anniversary)","sources":[["Congregation of the Holy Family","https://www.chfsisters.com/content/our-co-founder"]]},
    {"name":"Augustine John Ukken","aliases":["Venerable Augustine John Ukken","Achan Thampuran"],"dates":"1880–1956","origin":"Parappur, Thrissur, Kerala, India","traditions":["Syro-Malabar Catholic"],"era":"Modern Christianity","roles":["Priest","Founder"],"recognition":"Declared Venerable in 2018","summary":"Thrissur diocesan priest who founded the Congregation of the Sisters of Charity in 1944.","history":"Archdiocese of Thrissur and congregation biographies document his pastoral and charitable work.","feast":"13 October (death anniversary)","sources":[["Archdiocese of Thrissur","https://www.trichurarchdiocese.org/public/index.php/Glorified-Souls"]]},
    {"name":"Maria Celine Kannanaykal","aliases":["Venerable Maria Celine Kannanaykal"],"dates":"1931–1957","origin":"Kundannoor, Thrissur, Kerala, India","traditions":["Syro-Malabar Catholic"],"era":"Modern Christianity","roles":["Religious sister"],"recognition":"Declared Venerable in 2022","summary":"Ursuline religious sister from Kerala whose cause advanced to the recognition of heroic virtue in 2022.","history":"The available public institutional biography is brief; dates and recognition are sourced to Syro-Malabar and diocesan records.","feast":"25 July (death anniversary)","sources":[["Archdiocese of Thrissur","https://www.trichurarchdiocese.org/public/index.php/Glorified-Souls"]]},
    {"name":"Kuriakose Elias Chavara","aliases":["Saint Chavara","Cyriac Elias Chavara","Kuriakose Elias of the Holy Family"],"dates":"1805–1871","origin":"Kainakary, Kerala, India","traditions":["Syro-Malabar Catholic"],"era":"Modern Christianity","roles":["Priest","Religious founder","Educator","Writer"],"recognition":"Canonised in 2014","summary":"Syro-Malabar priest, CMI co-founder and educational reformer who helped shape Kerala's modern Catholic institutions.","history":"Vatican decree and beatification homily document his religious foundations and public work.","feast":"3 January","sources":[["Vatican — beatification homily","https://www.vatican.va/content/john-paul-ii/en/homilies/1986/documents/hf_jp-ii_hom_19860208_stadio-kattayam.html"]]},
    {"name":"Gonsalo Garcia","aliases":["Gonçalo Garcia","Gonzalo Garcia","Saint Gonsalo"],"dates":"c.1556/1557–1597","origin":"Bassein (Vasai), Maharashtra, India; martyred in Nagasaki, Japan","traditions":["Roman Catholic"],"era":"Early modern Christianity","roles":["Franciscan religious","Missionary","Martyr"],"recognition":"Canonised in 1862 among the Twenty-Six Martyrs of Japan","summary":"Franciscan missionary born in Vasai who was martyred at Nagasaki with the Twenty-Six Martyrs of Japan.","history":"Archdiocese of Bombay records his origins, mission and martyrdom; sources differ on birth year.","feast":"6 February (local Archdiocese of Bombay)","sources":[["Archdiocese of Bombay — St Gonsalo Garcia","https://www.archdioceseofbombay.org/post/st-gonsalo-garcia"]]},
    {"name":"John de Britto","aliases":["João de Brito","Arul Anandar","John de Brito SJ"],"dates":"1647–1693","origin":"Lisbon, Portugal; missionary in Tamil Nadu, India","traditions":["Roman Catholic"],"era":"Early modern Christianity","roles":["Jesuit priest","Missionary","Martyr"],"recognition":"Canonised in 1947","summary":"Portuguese Jesuit missionary who adopted elements of local ascetic practice while serving the Madurai mission and was martyred in 1693.","history":"Jesuit sources record his mission; accounts differ on the precise date of execution.","feast":"4 February (Jesuit calendar)","sources":[["Society of Jesus — Saint John de Britto","https://www.jesuits.global/saint-blessed/saint-john-de-brito/"]]},
    {"name":"Teresa of Calcutta","aliases":["Mother Teresa","Agnes Gonxha Bojaxhiu","Saint Teresa of Calcutta"],"dates":"1910–1997","origin":"Born in Skopje, now North Macedonia; major ministry in Kolkata, India","traditions":["Roman Catholic"],"era":"Contemporary Christianity","roles":["Religious sister","Missionary","Founder"],"recognition":"Canonised in 2016","summary":"Founder of the Missionaries of Charity, whose work centred on people living in poverty and exclusion in Kolkata and later internationally.","history":"Vatican biography records her formation, work in India and foundation; born outside India and included for her major Indian ministry.","feast":"5 September","sources":[["Holy See — Mother Teresa biography","https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20031019_madre-teresa_en.html"]]},

  ];
  records.push(...[
  {
    "name": "Ignatius of Antioch",
    "aliases": [],
    "dates": "c. 35–108/140",
    "origin": "Antioch, Syria",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox",
      "Oriental Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Bishop",
      "Martyr",
      "Church Father"
    ],
    "recognition": "Traditionally remembered as a martyr; details of his journey to Rome come chiefly from early Christian accounts.",
    "summary": "An early bishop whose letters are among the earliest surviving Christian writings outside the New Testament.",
    "history": "His letters discuss church unity, Eucharistic practice and martyrdom. The exact chronology of his death remains debated.",
    "feast": "17 October",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Polycarp of Smyrna",
    "aliases": [],
    "dates": "c. 69–155/156",
    "origin": "Smyrna, Asia Minor",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox",
      "Oriental Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Bishop",
      "Martyr",
      "Church Father"
    ],
    "recognition": "Venerated as a martyr across ancient Christian traditions.",
    "summary": "Bishop of Smyrna and a major link between the apostolic generation and second-century Christianity.",
    "history": "The Martyrdom of Polycarp is an early account of Christian martyrdom; its literary and historical features are studied by scholars.",
    "feast": "23 February (many calendars)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Justin Martyr",
    "aliases": [],
    "dates": "c. 100–165",
    "origin": "Flavia Neapolis, Roman Palestine",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Apologist",
      "Martyr",
      "Theologian"
    ],
    "recognition": "Tradition remembers his execution in Rome; the account is preserved in the Martyrdom of Justin.",
    "summary": "Christian philosopher and apologist whose surviving works explain Christian belief and worship to a Greco-Roman audience.",
    "history": "His First Apology and Dialogue with Trypho are important second-century Christian texts.",
    "feast": "1 June (Western); 1 June (Orthodox)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Irenaeus of Lyons",
    "aliases": [],
    "dates": "c. 130–c. 202",
    "origin": "Asia Minor; Lyons, Gaul",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox",
      "Oriental Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Bishop",
      "Theologian",
      "Church Father"
    ],
    "recognition": "Recognised as a saint in Catholic and Orthodox traditions; declared Doctor of the Church in 2022 by the Catholic Church.",
    "summary": "Bishop and theologian known for Against Heresies and his defence of what he understood as apostolic teaching.",
    "history": "His surviving writings are major sources for second-century Christian diversity, scriptural interpretation and church identity.",
    "feast": "28 June (Catholic); 23 August (Orthodox)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Perpetua",
    "aliases": [],
    "dates": "d. 203",
    "origin": "Carthage, Roman North Africa",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Martyr",
      "Biblical-era witness"
    ],
    "recognition": "Venerated as a martyr; the account is an important early Christian martyr text.",
    "summary": "A young Christian woman whose prison diary forms part of the early account of the martyrs of Carthage.",
    "history": "The Passion of Perpetua and Felicity contains first-person material attributed to Perpetua and an editor's narrative; its transmission is studied critically.",
    "feast": "7 March",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Felicity of Carthage",
    "aliases": [],
    "dates": "d. 203",
    "origin": "Carthage, Roman North Africa",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Martyr"
    ],
    "recognition": "Venerated as a martyr with Perpetua; details derive from the early passion narrative.",
    "summary": "A Christian woman executed with Perpetua and other companions in Carthage.",
    "history": "Her story is preserved in the Passion of Perpetua and Felicity, which reports her imprisonment, childbirth and execution.",
    "feast": "7 March",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Cyprian of Carthage",
    "aliases": [],
    "dates": "c. 210–258",
    "origin": "Carthage, Roman North Africa",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox",
      "Oriental Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Bishop",
      "Martyr",
      "Church Father"
    ],
    "recognition": "Executed during the persecution under Valerian; widely venerated as a martyr.",
    "summary": "Bishop and writer whose letters illuminate church organisation, persecution and debates over reconciliation.",
    "history": "His letters and treatises are primary sources for third-century North African Christianity.",
    "feast": "16 September (many calendars)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Lawrence of Rome",
    "aliases": [],
    "dates": "d. 258",
    "origin": "Rome, Roman Empire",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Deacon",
      "Martyr"
    ],
    "recognition": "Widely venerated in Western Christianity; later narratives are not all equally historical.",
    "summary": "A Roman deacon remembered for service to the poor and his martyrdom during the Valerian persecution.",
    "history": "Early evidence for Lawrence is limited; later accounts add dramatic details that should be identified as tradition.",
    "feast": "10 August",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Agnes of Rome",
    "aliases": [],
    "dates": "late 3rd–early 4th century (traditional)",
    "origin": "Rome",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Martyr"
    ],
    "recognition": "Venerated as a martyr; biographical details beyond early evidence remain uncertain.",
    "summary": "A young Roman Christian woman honoured from antiquity as a martyr.",
    "history": "Early liturgical and archaeological evidence supports an ancient cult; detailed narratives of her trial and death are later and vary.",
    "feast": "21 January",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Lucy of Syracuse",
    "aliases": [],
    "dates": "d. traditionally 304",
    "origin": "Syracuse, Sicily",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Martyr"
    ],
    "recognition": "Venerated in Catholic and Orthodox traditions; historical details are partly uncertain.",
    "summary": "An early Christian martyr whose veneration spread widely around the Mediterranean.",
    "history": "Her cult is ancient, but surviving passiones contain legendary elements and should not be treated as contemporary court records.",
    "feast": "13 December",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "George of Lydda",
    "aliases": [],
    "dates": "traditional 3rd–4th century",
    "origin": "Lydda, Roman Palestine",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox",
      "Oriental Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Martyr",
      "Soldier (traditional)"
    ],
    "recognition": "Venerated across many Christian traditions; legendary episodes are clearly distinguished from historical evidence.",
    "summary": "A widely venerated martyr associated with Lydda; the dragon story is a later symbolic legend.",
    "history": "The historical evidence for his life is sparse. The dragon narrative belongs to later hagiographic tradition, not verified biography.",
    "feast": "23 April (Western); 23 April / 6 May (some Orthodox calendars)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Helena",
    "aliases": [],
    "dates": "c. 248–c. 330",
    "origin": "Roman Empire; associated with Constantinople and Jerusalem",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Late Antiquity",
    "roles": [
      "Empress",
      "Pilgrim"
    ],
    "recognition": "Venerated as a saint in Eastern Christianity and honoured in parts of Western Christianity.",
    "summary": "Mother of Constantine I, remembered for her Christian patronage and pilgrimage to Jerusalem.",
    "history": "Eusebius and later historians discuss Helena; claims about specific discoveries at Jerusalem developed in later traditions.",
    "feast": "18 August (Western); 21 May (Orthodox with Constantine)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Monica of Hippo",
    "aliases": [],
    "dates": "c. 331–387",
    "origin": "Thagaste and Ostia, Roman North Africa",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Late Antiquity",
    "roles": [
      "Lay Christian"
    ],
    "recognition": "Venerated in Catholic and Orthodox traditions.",
    "summary": "Mother of Augustine of Hippo, known especially through Augustine's Confessions.",
    "history": "Augustine's Confessions is the principal near-contemporary source for Monica's life and influence.",
    "feast": "27 August (Western); 4 May (Orthodox)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Augustine of Hippo",
    "aliases": [],
    "dates": "354–430",
    "origin": "Thagaste; Hippo, Roman North Africa",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox",
      "Oriental Orthodox"
    ],
    "era": "Late Antiquity",
    "roles": [
      "Bishop",
      "Theologian",
      "Church Father"
    ],
    "recognition": "Recognised as a saint and major Church Father; Catholic Doctor of the Church.",
    "summary": "Bishop and prolific writer whose works shaped Western Christian theology, philosophy and biblical interpretation.",
    "history": "His Confessions, City of God, sermons and letters are indispensable primary sources; his influence is interpreted differently across traditions.",
    "feast": "28 August (Western); 15 June (Orthodox)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Jerome",
    "aliases": [],
    "dates": "c. 347–420",
    "origin": "Stridon; Bethlehem",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Late Antiquity",
    "roles": [
      "Translator",
      "Theologian",
      "Church Father"
    ],
    "recognition": "Venerated as a saint; Catholic Doctor of the Church.",
    "summary": "Scholar and ascetic best known for translating much of the Bible into Latin in the work later called the Vulgate.",
    "history": "His letters, biblical commentaries and prefaces are primary sources for late antique scholarship and ascetic life.",
    "feast": "30 September",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Ambrose of Milan",
    "aliases": [],
    "dates": "c. 339–397",
    "origin": "Trier; Milan",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Late Antiquity",
    "roles": [
      "Bishop",
      "Theologian",
      "Church Father"
    ],
    "recognition": "Venerated as a saint and Doctor of the Church in Catholic tradition; honoured in Eastern calendars.",
    "summary": "Bishop of Milan, influential preacher and writer who played a major role in fourth-century church and imperial affairs.",
    "history": "His sermons, letters and treatises, alongside contemporary accounts, document his theological and political influence.",
    "feast": "7 December",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Gregory the Great",
    "aliases": [],
    "dates": "c. 540–604",
    "origin": "Rome",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Late Antiquity",
    "roles": [
      "Pope",
      "Theologian",
      "Missionary"
    ],
    "recognition": "Venerated as a saint in Catholic and Orthodox traditions; one of the Latin Doctors.",
    "summary": "Bishop of Rome whose pastoral writings, liturgical influence and mission to the Anglo-Saxons shaped medieval Christianity.",
    "history": "His letters, Pastoral Rule and Dialogues are key sources; later stories about him require source criticism.",
    "feast": "3 September (Western); 12 March (Orthodox)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Benedict of Nursia",
    "aliases": [],
    "dates": "c. 480–547",
    "origin": "Nursia and Monte Cassino, Italy",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Late Antiquity",
    "roles": [
      "Monastic founder"
    ],
    "recognition": "Venerated in Catholic and Orthodox traditions; patron of Europe in Catholic tradition.",
    "summary": "Monastic leader traditionally associated with the Rule of Saint Benedict, a foundational text for Western monastic life.",
    "history": "The principal early narrative is Gregory the Great's Dialogues, written decades after Benedict's lifetime; the Rule is the key textual witness.",
    "feast": "11 July (Western)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Scholastica",
    "aliases": [],
    "dates": "c. 480–543",
    "origin": "Central Italy; traditionally Monte Cassino region",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Late Antiquity",
    "roles": [
      "Monastic"
    ],
    "recognition": "Venerated in Catholic and Orthodox traditions.",
    "summary": "A consecrated woman traditionally identified as Benedict of Nursia's sister and associated with early Benedictine monastic memory.",
    "history": "Her surviving biography comes chiefly from Gregory the Great's Dialogues, a later hagiographic account.",
    "feast": "10 February",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Patrick of Ireland",
    "aliases": [],
    "dates": "5th century",
    "origin": "Roman Britain; Ireland",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Bishop",
      "Missionary"
    ],
    "recognition": "Venerated as a saint in Irish and wider Christian traditions.",
    "summary": "Christian missionary and bishop associated with the development of Christianity in Ireland.",
    "history": "Patrick's Confessio and Letter to the soldiers of Coroticus are first-person sources; later legends should be distinguished from them.",
    "feast": "17 March",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Brigid of Kildare",
    "aliases": [],
    "dates": "c. 5th–6th century",
    "origin": "Kildare, Ireland",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Monastic founder"
    ],
    "recognition": "Venerated in Irish Christianity; some biographical details and stories remain debated.",
    "summary": "Irish abbess and figure of early Irish Christianity, associated with Kildare and a major monastic community.",
    "history": "Early lives were written after her lifetime and blend memory, local tradition and hagiographic motifs.",
    "feast": "1 February",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Columba of Iona",
    "aliases": [],
    "dates": "521–597",
    "origin": "Donegal, Ireland; Iona, Scotland",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Monastic founder",
      "Missionary"
    ],
    "recognition": "Venerated as a saint in Irish and Scottish traditions and beyond.",
    "summary": "Irish monastic founder who established the community on Iona, influential in the Christianisation of parts of northern Britain.",
    "history": "Adomnán's Life of Columba, written about a century later, is the principal narrative source and must be read as hagiography.",
    "feast": "9 June",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Bede the Venerable",
    "aliases": [],
    "dates": "c. 673–735",
    "origin": "Northumbria, England",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Medieval",
    "roles": [
      "Monk",
      "Historian",
      "Theologian"
    ],
    "recognition": "Venerated as a saint; declared Doctor of the Church by the Catholic Church in 1899.",
    "summary": "English monk and scholar whose Ecclesiastical History of the English People is a major source for early medieval Britain.",
    "history": "His surviving historical, biblical and scientific works provide unusually rich evidence for his scholarship and world.",
    "feast": "25 May",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Boniface",
    "aliases": [],
    "dates": "c. 675–754",
    "origin": "Wessex, England; Frisia and Germania",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Medieval",
    "roles": [
      "Bishop",
      "Missionary"
    ],
    "recognition": "Venerated as a martyr after his death in Frisia; widely honoured in Western Christianity.",
    "summary": "Anglo-Saxon missionary and church organiser associated with the spread and reorganisation of Christianity in parts of central Europe.",
    "history": "His letters and contemporary correspondence are valuable sources for missionary activity and church politics.",
    "feast": "5 June",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Anselm of Canterbury",
    "aliases": [],
    "dates": "c. 1033–1109",
    "origin": "Aosta; Bec; Canterbury",
    "traditions": [
      "Roman Catholic",
      "Anglican"
    ],
    "era": "Medieval",
    "roles": [
      "Archbishop",
      "Theologian"
    ],
    "recognition": "Canonised in the Roman Catholic Church; also commemorated in Anglican calendars.",
    "summary": "Archbishop and theologian known for works including Proslogion and Cur Deus Homo.",
    "history": "His writings and correspondence provide direct evidence for his theology and conflicts over church authority.",
    "feast": "21 April",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Bernard of Clairvaux",
    "aliases": [],
    "dates": "1090–1153",
    "origin": "Fontaines-lès-Dijon; Clairvaux, France",
    "traditions": [
      "Roman Catholic",
      "Anglican"
    ],
    "era": "Medieval",
    "roles": [
      "Monk",
      "Theologian",
      "Mystic"
    ],
    "recognition": "Canonised in 1174; declared Doctor of the Church in 1830 by the Catholic Church.",
    "summary": "Cistercian abbot, preacher and influential spiritual writer who helped shape twelfth-century religious life.",
    "history": "His sermons, letters and treatises are primary sources; his role in crusading and church politics is studied critically.",
    "feast": "20 August",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Hildegard of Bingen",
    "aliases": [],
    "dates": "1098–1179",
    "origin": "Rhineland, Holy Roman Empire",
    "traditions": [
      "Roman Catholic",
      "Anglican"
    ],
    "era": "Medieval",
    "roles": [
      "Abbess",
      "Theologian",
      "Mystic",
      "Composer"
    ],
    "recognition": "Canonised and declared Doctor of the Church by the Catholic Church in 2012; commemorated in Anglican calendars.",
    "summary": "Benedictine abbess, visionary writer, composer and natural-world observer whose works span theology, music and medicine.",
    "history": "Her books, letters, songs and correspondence survive in substantial form and are central sources for her life and thought.",
    "feast": "17 September",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Dominic de Guzmán",
    "aliases": [],
    "dates": "c. 1170–1221",
    "origin": "Caleruega; Toulouse; Bologna",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Medieval",
    "roles": [
      "Founder",
      "Preacher"
    ],
    "recognition": "Canonised in 1234 by Pope Gregory IX.",
    "summary": "Founder of the Order of Preachers, commonly known as the Dominicans, focused on preaching and study.",
    "history": "Early Dominican sources and contemporary documents provide evidence; later narratives require contextual reading.",
    "feast": "8 August",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Clare of Assisi",
    "aliases": [],
    "dates": "1194–1253",
    "origin": "Assisi, Italy",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Medieval",
    "roles": [
      "Monastic founder"
    ],
    "recognition": "Canonised in 1255.",
    "summary": "Founder of the Poor Ladies, later known as the Poor Clares, and close collaborator in the Franciscan movement.",
    "history": "Her surviving writings, especially the Rule and Testament, are important first-person sources.",
    "feast": "11 August",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Anthony of Padua",
    "aliases": [],
    "dates": "1195–1231",
    "origin": "Lisbon; Padua",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Medieval",
    "roles": [
      "Franciscan",
      "Preacher",
      "Theologian"
    ],
    "recognition": "Canonised in 1232, less than a year after his death.",
    "summary": "Franciscan friar and preacher known for biblical teaching and influence across medieval Catholicism.",
    "history": "His sermons are primary textual witnesses; many popular stories and patronage legends developed later.",
    "feast": "13 June",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Thomas Aquinas",
    "aliases": [],
    "dates": "1225–1274",
    "origin": "Roccasecca; Paris; Naples",
    "traditions": [
      "Roman Catholic",
      "Anglican"
    ],
    "era": "Medieval",
    "roles": [
      "Theologian",
      "Philosopher"
    ],
    "recognition": "Canonised in 1323; declared Doctor of the Church in 1567.",
    "summary": "Dominican theologian whose Summa Theologiae and other works became central to Catholic scholastic theology.",
    "history": "His extensive surviving works are primary sources; his thought has influenced many later Christian traditions and philosophical debates.",
    "feast": "28 January",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Catherine of Siena",
    "aliases": [],
    "dates": "1347–1380",
    "origin": "Siena, Italy; Rome",
    "traditions": [
      "Roman Catholic",
      "Anglican"
    ],
    "era": "Medieval",
    "roles": [
      "Mystic",
      "Theologian"
    ],
    "recognition": "Canonised in 1461; declared Doctor of the Church in 1970.",
    "summary": "Dominican tertiary, spiritual writer and influential participant in the religious and political life of fourteenth-century Italy.",
    "history": "Her letters, Dialogue and accounts by contemporaries are major sources, though hagiographic framing remains important.",
    "feast": "29 April",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Joan of Arc",
    "aliases": [],
    "dates": "c. 1412–1431",
    "origin": "Domrémy; Rouen, France",
    "traditions": [
      "Roman Catholic",
      "Anglican"
    ],
    "era": "Medieval",
    "roles": [
      "Military figure",
      "Mystic"
    ],
    "recognition": "Her conviction was annulled in 1456; canonised by the Catholic Church in 1920.",
    "summary": "French teenager who said she experienced divine guidance and became a central figure in the Hundred Years' War.",
    "history": "Trial and rehabilitation records are unusually rich primary sources, allowing detailed historical study.",
    "feast": "30 May",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Cyril",
    "aliases": [],
    "dates": "c. 827–869",
    "origin": "Thessalonica; Moravia; Rome",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Medieval",
    "roles": [
      "Missionary",
      "Translator"
    ],
    "recognition": "Venerated with Methodius; co-patron of Europe in Catholic tradition.",
    "summary": "Missionary and scholar who, with his brother Methodius, helped develop Slavic Christian literary and liturgical traditions.",
    "history": "Slavonic lives and historical records preserve their mission; the precise history of the Glagolitic and Cyrillic scripts is complex.",
    "feast": "14 February (with Methodius in Western calendar)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Methodius",
    "aliases": [],
    "dates": "c. 815–885",
    "origin": "Thessalonica; Moravia; Pannonia",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Medieval",
    "roles": [
      "Missionary",
      "Bishop"
    ],
    "recognition": "Venerated with Cyril in Catholic and Orthodox traditions.",
    "summary": "Missionary and archbishop who worked with Cyril in translating Christian texts and establishing Slavic-language worship.",
    "history": "Medieval Slavonic lives and papal correspondence are key sources for his work and conflicts.",
    "feast": "6 April (Orthodox); 14 February (Western with Cyril)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Olga of Kyiv",
    "aliases": [],
    "dates": "c. 890–969",
    "origin": "Kyiv, Kyivan Rus'",
    "traditions": [
      "Eastern Orthodox"
    ],
    "era": "Medieval",
    "roles": [
      "Ruler",
      "Christian convert"
    ],
    "recognition": "Venerated as a saint in Eastern Orthodoxy; called Equal-to-the-Apostles.",
    "summary": "Ruler of Kyiv who adopted Christianity before the Christianisation of Rus' under her grandson Vladimir.",
    "history": "The Primary Chronicle and Byzantine sources offer important but not neutral accounts of her conversion and diplomacy.",
    "feast": "11 July",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Vladimir of Kyiv",
    "aliases": [],
    "dates": "c. 958–1015",
    "origin": "Kyiv, Kyivan Rus'",
    "traditions": [
      "Eastern Orthodox"
    ],
    "era": "Medieval",
    "roles": [
      "Ruler",
      "Christian convert"
    ],
    "recognition": "Venerated in Eastern Orthodoxy as Equal-to-the-Apostles.",
    "summary": "Grand Prince of Kyiv associated with the Christianisation of Kyivan Rus' in the late tenth century.",
    "history": "The Primary Chronicle and Byzantine accounts describe his conversion and baptism, though details are shaped by later political and religious memory.",
    "feast": "15 July",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Catherine of Genoa",
    "aliases": [],
    "dates": "1447–1510",
    "origin": "Genoa, Italy",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Early modern",
    "roles": [
      "Mystic",
      "Lay Christian"
    ],
    "recognition": "Canonised in 1737.",
    "summary": "Italian mystic known for writings on purgation, spiritual transformation and service to the sick.",
    "history": "Her writings and early biographies are important sources; editorial mediation in their transmission should be noted.",
    "feast": "15 September",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Ignatius of Loyola",
    "aliases": [],
    "dates": "1491–1556",
    "origin": "Basque Country; Rome",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Early modern",
    "roles": [
      "Founder",
      "Theologian",
      "Missionary"
    ],
    "recognition": "Canonised in 1622.",
    "summary": "Founder of the Society of Jesus and author of the Spiritual Exercises, influential in Catholic education and missions.",
    "history": "His Autobiography, Spiritual Diary and letters, together with early Jesuit sources, document his life and work.",
    "feast": "31 July",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Francis Xavier",
    "aliases": [],
    "dates": "1506–1552",
    "origin": "Navarre; India; Japan; Sancian",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Early modern",
    "roles": [
      "Missionary",
      "Jesuit"
    ],
    "recognition": "Canonised in 1622; named patron of missions in Catholic tradition.",
    "summary": "Jesuit missionary whose work connected Catholic missions in India, Southeast Asia and Japan.",
    "history": "His extensive surviving letters are primary sources; they also reveal the colonial and intercultural context of early modern missions.",
    "feast": "3 December",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Teresa of Calcutta",
    "aliases": [],
    "dates": "1910–1997",
    "origin": "Skopje; Kolkata, India",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Modern",
    "roles": [
      "Founder",
      "Missionary"
    ],
    "recognition": "Canonised by the Catholic Church in 2016.",
    "summary": "Founder of the Missionaries of Charity, known for work with people experiencing poverty and illness in Kolkata and elsewhere.",
    "history": "Her letters and institutional records document her work; historical assessments also include critical debate about care practices and public claims.",
    "feast": "5 September",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Oscar Romero",
    "aliases": [],
    "dates": "1917–1980",
    "origin": "Ciudad Barrios; San Salvador, El Salvador",
    "traditions": [
      "Roman Catholic",
      "Anglican"
    ],
    "era": "Modern",
    "roles": [
      "Archbishop",
      "Martyr"
    ],
    "recognition": "Canonised by the Catholic Church in 2018; recognised as a martyr; commemorated in Anglican traditions.",
    "summary": "Archbishop of San Salvador who publicly criticised violence and injustice during El Salvador's civil conflict and was assassinated while celebrating Mass.",
    "history": "Homilies, pastoral letters, commission reports and historical scholarship document his public witness and assassination.",
    "feast": "24 March",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Maximilian Kolbe",
    "aliases": [],
    "dates": "1894–1941",
    "origin": "Zduńska Wola, Poland; Auschwitz",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Modern",
    "roles": [
      "Franciscan",
      "Martyr"
    ],
    "recognition": "Canonised in 1982; recognised as a martyr of charity by the Catholic Church.",
    "summary": "Conventual Franciscan priest who died at Auschwitz after volunteering to take the place of another prisoner condemned to death.",
    "history": "Survivor testimony and camp records support the central account; details should be drawn from reliable historical documentation.",
    "feast": "14 August",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Edith Stein (Teresa Benedicta of the Cross)",
    "aliases": [],
    "dates": "1891–1942",
    "origin": "Breslau; Auschwitz",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Modern",
    "roles": [
      "Philosopher",
      "Martyr",
      "Carmelite"
    ],
    "recognition": "Canonised in 1998; recognised as a martyr by the Catholic Church.",
    "summary": "Jewish-born philosopher who became Catholic, entered the Discalced Carmelites and was murdered at Auschwitz.",
    "history": "Her philosophical works, letters and autobiographical writings are substantial sources; her death must be understood within the Holocaust.",
    "feast": "9 August",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Josephine Bakhita",
    "aliases": [],
    "dates": "c. 1869–1947",
    "origin": "Darfur, Sudan; Italy",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Modern",
    "roles": [
      "Religious sister"
    ],
    "recognition": "Canonised in 2000.",
    "summary": "Sudanese-born Canossian sister whose life included enslavement, emancipation and religious vocation in Italy.",
    "history": "Her autobiographical testimony and early biographies are sources; accounts must be read with care regarding colonial-era language and the trauma of enslavement.",
    "feast": "8 February",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Andrew Kim Taegon",
    "aliases": [],
    "dates": "1821–1846",
    "origin": "Korea",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Modern",
    "roles": [
      "Priest",
      "Martyr"
    ],
    "recognition": "Canonised in 1984 with Korean martyrs.",
    "summary": "First Korean-born Catholic priest, executed during the nineteenth-century persecutions in Korea.",
    "history": "Korean Catholic historical records and martyr accounts document his ministry and execution.",
    "feast": "20 September",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Paul Miki",
    "aliases": [],
    "dates": "c. 1564–1597",
    "origin": "Japan",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Early modern",
    "roles": [
      "Jesuit",
      "Martyr"
    ],
    "recognition": "Canonised in 1862 with the Twenty-Six Martyrs of Japan.",
    "summary": "Japanese Jesuit brother and preacher executed with companions in Nagasaki in 1597.",
    "history": "Contemporary Jesuit reports and Japanese historical context are important sources; the group included clergy and lay Christians.",
    "feast": "6 February",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Lorenzo Ruiz",
    "aliases": [],
    "dates": "c. 1600–1637",
    "origin": "Manila; Okinawa; Nagasaki",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Early modern",
    "roles": [
      "Lay Christian",
      "Martyr"
    ],
    "recognition": "Canonised in 1987.",
    "summary": "Filipino layman who died in the persecution of Christians in Japan and is honoured as the first Filipino saint.",
    "history": "Mission records and martyr accounts provide evidence for his journey and death; some personal details remain uncertain.",
    "feast": "28 September",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Nino of Georgia",
    "aliases": [],
    "dates": "4th century (traditional)",
    "origin": "Cappadocia; Iberia / Georgia",
    "traditions": [
      "Eastern Orthodox",
      "Oriental Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Missionary"
    ],
    "recognition": "Venerated in the Georgian Orthodox Church and wider Eastern Christianity.",
    "summary": "Female missionary traditionally associated with the Christianisation of the Kingdom of Iberia in the fourth century.",
    "history": "Georgian historical chronicles and later hagiographies preserve her story; dates and narrative details are not independently secure.",
    "feast": "14 January (Georgian tradition)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Seraphim of Sarov",
    "aliases": [],
    "dates": "1754–1833",
    "origin": "Kursk; Sarov, Russia",
    "traditions": [
      "Eastern Orthodox"
    ],
    "era": "Modern",
    "roles": [
      "Monk",
      "Mystic"
    ],
    "recognition": "Canonised by the Russian Orthodox Church in 1903.",
    "summary": "Russian Orthodox monk and spiritual elder remembered for teachings on prayer, humility and the acquisition of the Holy Spirit.",
    "history": "Contemporary accounts and later biographies preserve his teachings; miracle narratives should be identified as devotional tradition.",
    "feast": "2 January; 19 July (Orthodox calendar)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Silouan the Athonite",
    "aliases": [],
    "dates": "1866–1938",
    "origin": "Russia; Mount Athos, Greece",
    "traditions": [
      "Eastern Orthodox"
    ],
    "era": "Modern",
    "roles": [
      "Monk",
      "Mystic"
    ],
    "recognition": "Canonised by the Ecumenical Patriarchate in 1987.",
    "summary": "Russian monk of Mount Athos whose spiritual writings became influential in modern Orthodox theology.",
    "history": "His notes, preserved and edited by his disciple Sophrony, are key sources; the editorial history matters.",
    "feast": "24 September",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Maria Skobtsova",
    "aliases": [],
    "dates": "1891–1945",
    "origin": "Riga; Paris; Ravensbrück",
    "traditions": [
      "Eastern Orthodox"
    ],
    "era": "Modern",
    "roles": [
      "Monastic",
      "Martyr",
      "Social activist"
    ],
    "recognition": "Canonised by the Ecumenical Patriarchate in 2004 as a martyr and saint.",
    "summary": "Russian Orthodox nun in Paris who served refugees and vulnerable people and died at Ravensbrück concentration camp.",
    "history": "Her writings, correspondence and Holocaust-era records document her life and work.",
    "feast": "20 July",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Moses the Black",
    "aliases": [],
    "dates": "d. c. 405",
    "origin": "Egyptian desert",
    "traditions": [
      "Eastern Orthodox",
      "Oriental Orthodox"
    ],
    "era": "Late Antiquity",
    "roles": [
      "Monk",
      "Desert Father"
    ],
    "recognition": "Venerated in Coptic and other Orthodox traditions.",
    "summary": "Desert monastic remembered in Egyptian and wider Christian traditions for repentance, spiritual discipline and leadership.",
    "history": "His sayings are preserved in the Apophthegmata Patrum; later narrative details should be treated as monastic tradition.",
    "feast": "28 August (many calendars)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Mary MacKillop",
    "aliases": [],
    "dates": "1842–1909",
    "origin": "Melbourne and Sydney, Australia",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Modern",
    "roles": [
      "Founder",
      "Educator"
    ],
    "recognition": "Canonised in 2010; first Australian canonised saint.",
    "summary": "Australian religious sister who co-founded the Sisters of St Joseph of the Sacred Heart and worked in education.",
    "history": "Letters, institutional records and contemporary accounts document her foundations and conflicts with church authorities.",
    "feast": "8 August",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Elizabeth Ann Seton",
    "aliases": [],
    "dates": "1774–1821",
    "origin": "New York; Emmitsburg, United States",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Modern",
    "roles": [
      "Founder",
      "Educator"
    ],
    "recognition": "Canonised in 1975; first native-born United States citizen canonised by the Catholic Church.",
    "summary": "Founder of the Sisters of Charity of St Joseph and a pioneer of Catholic education in the United States.",
    "history": "Her letters, journals and institutional records provide extensive evidence for her life and work.",
    "feast": "4 January",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Damien of Molokai",
    "aliases": [],
    "dates": "1840–1889",
    "origin": "Tremelo, Belgium; Molokai, Hawaiʻi",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Modern",
    "roles": [
      "Missionary",
      "Priest"
    ],
    "recognition": "Canonised in 2009.",
    "summary": "Belgian priest who served people with Hansen's disease in the Kalaupapa settlement on Molokai.",
    "history": "Letters and contemporary records document his ministry; modern accounts should respect the agency and voices of people with Hansen's disease.",
    "feast": "10 May",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "John Henry Newman",
    "aliases": [],
    "dates": "1801–1890",
    "origin": "London; Oxford; Birmingham, England",
    "traditions": [
      "Roman Catholic",
      "Anglican"
    ],
    "era": "Modern",
    "roles": [
      "Theologian",
      "Cardinal"
    ],
    "recognition": "Canonised in 2019; declared Doctor of the Church in 2025 by the Catholic Church.",
    "summary": "English theologian whose movement from Anglicanism to Catholicism and writings on conscience, education and doctrine shaped modern Christianity.",
    "history": "His extensive published works, sermons, diaries and correspondence are primary sources.",
    "feast": "9 October",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Elizabeth of Hungary",
    "aliases": [],
    "dates": "1207–1231",
    "origin": "Hungary; Thuringia; Marburg",
    "traditions": [
      "Roman Catholic",
      "Anglican"
    ],
    "era": "Medieval",
    "roles": [
      "Lay Christian",
      "Charitable service"
    ],
    "recognition": "Canonised in 1235.",
    "summary": "Hungarian princess and landgravine remembered for charitable care of the poor and sick.",
    "history": "Contemporary accounts and early vitae preserve her charitable work, though miracle narratives belong to hagiographic tradition.",
    "feast": "17 November",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Rita of Cascia",
    "aliases": [],
    "dates": "c. 1381–1457",
    "origin": "Roccaporena; Cascia, Italy",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Medieval",
    "roles": [
      "Augustinian",
      "Lay Christian"
    ],
    "recognition": "Canonised in 1900; widely venerated in Catholic popular devotion.",
    "summary": "Augustinian religious remembered for perseverance, prayer and service amid family and community hardship.",
    "history": "Early biographical sources are limited and later devotional accounts expanded many details.",
    "feast": "22 May",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Martin de Porres",
    "aliases": [],
    "dates": "1579–1639",
    "origin": "Lima, Peru",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Early modern",
    "roles": [
      "Dominican",
      "Lay brother"
    ],
    "recognition": "Canonised in 1962.",
    "summary": "Peruvian Dominican lay brother known for care of the sick, poor and marginalised in colonial Lima.",
    "history": "Convent records and early biographies provide evidence; narratives of miracles and animal stories are devotional traditions.",
    "feast": "3 November",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Rose of Lima",
    "aliases": [],
    "dates": "1586–1617",
    "origin": "Lima, Peru",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Early modern",
    "roles": [
      "Lay Dominican",
      "Mystic"
    ],
    "recognition": "Canonised in 1671; first person born in the Americas canonised by the Catholic Church.",
    "summary": "Peruvian lay Dominican remembered for prayer, care of the poor and a demanding ascetic life.",
    "history": "Witness testimony and canonisation-process records document her life, alongside devotional narratives shaped by early modern ideals.",
    "feast": "23 August",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Kuriakose Elias Chavara",
    "aliases": [],
    "dates": "1805–1871",
    "origin": "Kainakary, Kerala, India",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Modern",
    "roles": [
      "Priest",
      "Founder",
      "Educator"
    ],
    "recognition": "Canonised by the Catholic Church in 2014.",
    "summary": "Syro-Malabar Catholic priest and co-founder of the Carmelites of Mary Immaculate, influential in education and social reform in Kerala.",
    "history": "His writings, letters and congregational records are key sources; his work belongs within the history of the Syro-Malabar Church and Kerala society.",
    "feast": "3 January",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Alphonsa of the Immaculate Conception",
    "aliases": [],
    "dates": "1910–1946",
    "origin": "Kudamaloor; Bharananganam, Kerala, India",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Modern",
    "roles": [
      "Religious sister"
    ],
    "recognition": "Canonised in 2008; first woman of Indian origin canonised by the Catholic Church.",
    "summary": "Syro-Malabar Catholic religious sister whose life of illness, prayer and religious commitment is remembered in Kerala and worldwide.",
    "history": "Community records, letters and canonisation documentation are sources; accounts of miracles are reported as part of the Catholic process, not as independently established historical facts.",
    "feast": "28 July",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Devasahayam Pillai",
    "aliases": [],
    "dates": "1712–1752",
    "origin": "Nattalam; Kanyakumari region, India",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Early modern",
    "roles": [
      "Lay Christian",
      "Martyr"
    ],
    "recognition": "Canonised in 2022 by the Catholic Church.",
    "summary": "Indian layman from the former Travancore kingdom who converted to Christianity and was executed in 1752.",
    "history": "Historical records and canonisation research document his life and death; details should be assessed against regional archival evidence.",
    "feast": "14 January",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Gonsalo Garcia",
    "aliases": [],
    "dates": "1556–1597",
    "origin": "Bassein (Vasai), India; Japan",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Early modern",
    "roles": [
      "Franciscan",
      "Martyr"
    ],
    "recognition": "Canonised in 1862 with the Twenty-Six Martyrs of Japan.",
    "summary": "Franciscan missionary of Indian origin executed in Nagasaki with the Twenty-Six Martyrs of Japan.",
    "history": "Missionary and martyrdom records provide evidence for his life; accounts should distinguish contemporary records from later devotional elaboration.",
    "feast": "6 February",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Thomas the Apostle",
    "aliases": [],
    "dates": "1st century CE; later traditions place mission in India",
    "origin": "Galilee; traditions associate him with Parthia and India",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox",
      "Oriental Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Apostle",
      "Missionary"
    ],
    "recognition": "Widely venerated across historic Christian traditions; Indian traditions preserve a particularly strong memory of his mission.",
    "summary": "One of the Twelve apostles, associated in Christian tradition with missionary activity east of the Roman world and especially with the Saint Thomas Christians of India.",
    "history": "The New Testament is the earliest evidence; the Acts of Thomas is a later apocryphal text. The history of the Thomas Christians in India requires careful treatment of textual, oral and local traditions.",
    "feast": "3 July (Western); 6 October (some Eastern calendars)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Mary of Egypt",
    "aliases": [],
    "dates": "c. 344–421 (traditional)",
    "origin": "Egypt; Jordanian desert (traditional)",
    "traditions": [
      "Eastern Orthodox",
      "Roman Catholic"
    ],
    "era": "Late Antiquity",
    "roles": [
      "Ascetic",
      "Monastic"
    ],
    "recognition": "Venerated especially in Eastern Orthodox tradition; also commemorated in Western calendars.",
    "summary": "Ascetic woman whose life became a major narrative in Eastern Christian spirituality and the tradition of repentance.",
    "history": "Her biography is a later hagiographic account attributed to Sophronius; it is not contemporary documentation and should be presented as spiritual tradition.",
    "feast": "1 April; Fifth Sunday of Great Lent (Orthodox)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  }
]);
  records.push(...[
  {
    "name": "Stephen the Protomartyr",
    "aliases": [],
    "dates": "1st century CE",
    "origin": "Jerusalem",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox",
      "Oriental Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Deacon",
      "Martyr",
      "Biblical figure"
    ],
    "recognition": "Venerated across historic Christian traditions as the first martyr.",
    "summary": "The first person described in Acts as killed for bearing witness to Jesus; his speech and death are narrated in Acts 6–7.",
    "history": "Acts is the principal canonical source; later traditions about his relics and cult developed over subsequent centuries.",
    "feast": "26 December (Western); 27 December (some Eastern calendars)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Clement of Rome",
    "aliases": [],
    "dates": "late 1st century CE",
    "origin": "Rome",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Bishop",
      "Church Father"
    ],
    "recognition": "Venerated as a saint in Catholic and Orthodox traditions.",
    "summary": "Early Christian leader traditionally identified as bishop of Rome and associated with First Clement, a letter to the Corinthian church.",
    "history": "First Clement is a key early Christian text; the identification and chronology of Clement's office are discussed by historians.",
    "feast": "23 November (Western); 25 November (Orthodox)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Gregory of Nazianzus",
    "aliases": [],
    "dates": "c. 329–390",
    "origin": "Cappadocia; Constantinople",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox",
      "Oriental Orthodox"
    ],
    "era": "Late Antiquity",
    "roles": [
      "Bishop",
      "Theologian",
      "Church Father"
    ],
    "recognition": "Venerated as a saint; called the Theologian in Eastern Christianity and Doctor of the Church in Catholicism.",
    "summary": "Bishop and theologian, one of the Cappadocian Fathers, influential for Trinitarian theology.",
    "history": "His theological orations, poems and letters are major primary sources for fourth-century theology.",
    "feast": "2 January (Western); 25 January (Orthodox)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Basil of Caesarea",
    "aliases": [],
    "dates": "c. 330–379",
    "origin": "Caesarea, Cappadocia",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox",
      "Oriental Orthodox"
    ],
    "era": "Late Antiquity",
    "roles": [
      "Bishop",
      "Theologian",
      "Monastic"
    ],
    "recognition": "Venerated across historic Christian traditions; known as Basil the Great.",
    "summary": "Bishop, theologian and monastic organiser whose writings shaped Eastern Christian theology and communal monastic life.",
    "history": "His letters, treatises and monastic rules are central sources for fourth-century Christianity.",
    "feast": "2 January (Western); 1 January (Orthodox)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "John Chrysostom",
    "aliases": [],
    "dates": "c. 349–407",
    "origin": "Antioch; Constantinople",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox",
      "Oriental Orthodox"
    ],
    "era": "Late Antiquity",
    "roles": [
      "Bishop",
      "Preacher",
      "Church Father"
    ],
    "recognition": "Venerated across historic Christian traditions; known as Chrysostom, meaning golden-mouthed.",
    "summary": "Archbishop of Constantinople and renowned preacher whose biblical homilies survive in large numbers.",
    "history": "His homilies and treatises are primary sources; accounts of his conflict and exile must be read in their political context.",
    "feast": "13 September (Western); 13 November (Orthodox)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Macrina the Younger",
    "aliases": [],
    "dates": "c. 327–379",
    "origin": "Cappadocia",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Late Antiquity",
    "roles": [
      "Monastic",
      "Theologian"
    ],
    "recognition": "Venerated in Eastern Christianity and Catholic tradition.",
    "summary": "Ascetic woman and teacher, sister of Basil the Great and Gregory of Nyssa, remembered for shaping her family's theological and monastic life.",
    "history": "Gregory of Nyssa's Life of Macrina and On the Soul and Resurrection are key sources, written by her brother.",
    "feast": "19 July (Orthodox)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Gregory of Nyssa",
    "aliases": [],
    "dates": "c. 335–395",
    "origin": "Nyssa, Cappadocia",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox",
      "Oriental Orthodox"
    ],
    "era": "Late Antiquity",
    "roles": [
      "Bishop",
      "Theologian",
      "Church Father"
    ],
    "recognition": "Venerated as a saint in Eastern and Western traditions.",
    "summary": "Bishop and theologian whose writings on the Trinity, spiritual life and human nature became influential.",
    "history": "His surviving theological treatises, homilies and Life of Macrina are major primary sources.",
    "feast": "10 January (Orthodox)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Cyril of Jerusalem",
    "aliases": [],
    "dates": "c. 313–386",
    "origin": "Jerusalem",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Late Antiquity",
    "roles": [
      "Bishop",
      "Theologian",
      "Church Father"
    ],
    "recognition": "Venerated as a saint and Doctor of the Church in Catholic tradition.",
    "summary": "Bishop of Jerusalem remembered for catechetical lectures that explain Christian teaching and initiation in the fourth century.",
    "history": "The Catechetical Lectures are important primary sources for baptismal preparation and Jerusalem liturgy.",
    "feast": "18 March",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Cyril of Alexandria",
    "aliases": [],
    "dates": "c. 376–444",
    "origin": "Alexandria, Egypt",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox",
      "Oriental Orthodox"
    ],
    "era": "Late Antiquity",
    "roles": [
      "Bishop",
      "Theologian",
      "Church Father"
    ],
    "recognition": "Venerated across several historic Christian traditions; his legacy is interpreted within differing Christological histories.",
    "summary": "Patriarch of Alexandria and major participant in the theological controversies surrounding the Council of Ephesus in 431.",
    "history": "His biblical commentaries, letters and conciliar documents are primary sources; his polemical language reflects the conflicts of his era.",
    "feast": "27 June (Western); 9 June (Orthodox)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "John of Damascus",
    "aliases": [],
    "dates": "c. 675–749",
    "origin": "Damascus; Mar Saba, Palestine",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Medieval",
    "roles": [
      "Monk",
      "Theologian",
      "Hymnographer"
    ],
    "recognition": "Venerated as a saint in Eastern and Western Christianity; Doctor of the Church in Catholicism.",
    "summary": "Monk and theologian known for systematic exposition of Christian doctrine and defence of the use of icons.",
    "history": "His writings, including Exposition of the Orthodox Faith and treatises on icons, are primary theological sources.",
    "feast": "4 December",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Maximus the Confessor",
    "aliases": [],
    "dates": "c. 580–662",
    "origin": "Constantinople; North Africa; Caucasus",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Late Antiquity",
    "roles": [
      "Monk",
      "Theologian",
      "Confessor"
    ],
    "recognition": "Venerated in Eastern and Western traditions; remembered for suffering exile and mutilation rather than execution.",
    "summary": "Monk and theologian whose writings on Christology, spiritual transformation and the human will shaped Byzantine theology.",
    "history": "His theological works, letters and trial records illuminate seventh-century Christological disputes.",
    "feast": "21 January",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Isaac of Nineveh",
    "aliases": [],
    "dates": "7th century",
    "origin": "Beth Qatraye; Nineveh region",
    "traditions": [
      "Eastern Orthodox",
      "Oriental Orthodox"
    ],
    "era": "Late Antiquity",
    "roles": [
      "Bishop",
      "Monk",
      "Mystic"
    ],
    "recognition": "Venerated especially in Syriac and Eastern Christian traditions; commemorations vary.",
    "summary": "Syriac Christian ascetic writer whose discourses on prayer, mercy and spiritual life became influential across Eastern Christianity.",
    "history": "His surviving ascetical discourses are primary texts; manuscript traditions and translations differ.",
    "feast": "28 January (some Eastern calendars)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Mark the Evangelist",
    "aliases": [],
    "dates": "1st century CE",
    "origin": "Traditions associate him with Jerusalem and Alexandria",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox",
      "Oriental Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Evangelist",
      "Biblical figure",
      "Missionary"
    ],
    "recognition": "Venerated across historic Christian traditions; details of authorship and later mission are discussed by scholars.",
    "summary": "The figure traditionally associated with the Gospel according to Mark and with the early Christian community in Alexandria.",
    "history": "The Gospel itself is anonymous internally; the attribution to Mark is an early church tradition. Acts and later sources offer distinct accounts.",
    "feast": "25 April",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Luke the Evangelist",
    "aliases": [],
    "dates": "1st century CE",
    "origin": "Traditions associate him with Antioch and the eastern Mediterranean",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Evangelist",
      "Biblical figure"
    ],
    "recognition": "Venerated across historic Christian traditions.",
    "summary": "Traditionally identified as the author of Luke–Acts and remembered as a companion of Paul.",
    "history": "Luke–Acts is internally anonymous; the traditional attribution to Luke is early but is assessed critically in modern scholarship.",
    "feast": "18 October",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Martha of Bethany",
    "aliases": [],
    "dates": "1st century CE (Gospel setting)",
    "origin": "Bethany, Judea (Gospel setting)",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Biblical figure",
      "Disciple"
    ],
    "recognition": "Venerated as a saint in Catholic and Orthodox traditions.",
    "summary": "A figure in the Gospels remembered for hospitality and her confession of faith in Jesus in John 11.",
    "history": "The canonical Gospels are the principal sources; later accounts identifying her with other women or assigning her missionary journeys are traditions.",
    "feast": "29 July (Western)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Mary of Bethany",
    "aliases": [],
    "dates": "1st century CE (Gospel setting)",
    "origin": "Bethany, Judea (Gospel setting)",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Biblical figure",
      "Disciple"
    ],
    "recognition": "Venerated in historic Christian traditions; feast and identity traditions vary.",
    "summary": "A figure in the Gospels associated with listening to Jesus and anointing him in a narrative whose interpretation varies across texts.",
    "history": "The Gospels provide the earliest evidence; identifying her with Mary Magdalene or the unnamed anointing woman is disputed.",
    "feast": "29 July (Western, with Martha and Lazarus)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Lazarus of Bethany",
    "aliases": [],
    "dates": "1st century CE (Gospel setting)",
    "origin": "Bethany, Judea (Gospel setting)",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Biblical figure"
    ],
    "recognition": "Venerated in Catholic and Orthodox traditions; later traditions differ about his life after the Gospel narrative.",
    "summary": "Brother of Martha and Mary in John's Gospel, whose raising from the dead is narrated in John 11.",
    "history": "The account is found in the Gospel according to John; later traditions about his episcopacy and travels are not independently established.",
    "feast": "17 December (some Western calendars); Saturday of Lazarus (Orthodox)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Phoebe of Cenchreae",
    "aliases": [],
    "dates": "1st century CE",
    "origin": "Cenchreae, near Corinth",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Biblical figure",
      "Deacon",
      "Church minister"
    ],
    "recognition": "Commemorated as a saint in some Eastern calendars; church traditions interpret her ministry differently.",
    "summary": "A Christian woman commended by Paul in Romans 16:1–2, described with the Greek term diakonos and as a benefactor or patron.",
    "history": "Romans 16 is the primary evidence; the precise implications of the title and her ministry are discussed by scholars.",
    "feast": "3 September (some Orthodox calendars)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Priscilla",
    "aliases": [],
    "dates": "1st century CE",
    "origin": "Rome; Corinth; Ephesus",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Biblical figure",
      "Teacher",
      "Missionary"
    ],
    "recognition": "Remembered among early Christian saints in some calendars; commemoration varies.",
    "summary": "Early Christian co-worker of Aquila, named in Acts and Paul's letters, associated with instructing Apollos.",
    "history": "Acts 18 and Paul's letters are the primary sources; later traditions about her death or status are uncertain.",
    "feast": "8 July (some Western calendars)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Lydia of Thyatira",
    "aliases": [],
    "dates": "1st century CE",
    "origin": "Thyatira; Philippi",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Biblical figure",
      "Lay Christian"
    ],
    "recognition": "Venerated in several Christian traditions; commemorations vary.",
    "summary": "A merchant described in Acts 16 as an early convert in Philippi who hosted Paul and his companions.",
    "history": "Acts 16 is the principal source; further biographical details are not securely known.",
    "feast": "20 May (some Western calendars)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "John the Baptist",
    "aliases": [],
    "dates": "1st century CE",
    "origin": "Judea and the Jordan region",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox",
      "Oriental Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Prophet",
      "Martyr",
      "Biblical figure"
    ],
    "recognition": "Venerated across historic Christian traditions as a major prophet and martyr.",
    "summary": "Prophetic figure in the Gospels who baptised Jesus and was executed under Herod Antipas.",
    "history": "The Gospels and Josephus provide distinct ancient accounts; their chronology and portrayal are compared by historians.",
    "feast": "24 June (birth); 29 August (beheading)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "James the Just",
    "aliases": [],
    "dates": "1st century CE",
    "origin": "Jerusalem",
    "traditions": [
      "Roman Catholic",
      "Eastern Orthodox",
      "Oriental Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Bishop",
      "Biblical figure",
      "Martyr"
    ],
    "recognition": "Venerated across historic Christian traditions; feast and identification traditions vary.",
    "summary": "A leading figure in the Jerusalem church, described by Paul and Acts; often identified as the brother of the Lord.",
    "history": "Paul's letters, Acts and Josephus are important sources; the meaning of kinship terms and later traditions are debated.",
    "feast": "3 May (Western); 23 October (some Eastern calendars)",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Lazarus of Cyprus",
    "aliases": [],
    "dates": "traditional 1st century CE",
    "origin": "Bethany; Kition, Cyprus (tradition)",
    "traditions": [
      "Eastern Orthodox"
    ],
    "era": "Early Christianity",
    "roles": [
      "Bishop",
      "Biblical figure"
    ],
    "recognition": "Venerated in Eastern Orthodoxy; the historical basis for the later episcopal account is uncertain.",
    "summary": "A later Eastern Christian tradition identifies Lazarus of Bethany as bishop of Kition after the resurrection narrative.",
    "history": "This is a church tradition preserved in later sources, not independently verified biography.",
    "feast": "17 October",
    "sources": [
      [
        "Orthodox Church in America — Feasts & Saints",
        "https://www.oca.org/saints/lives"
      ],
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  }
]);
  records.push(...[
  {
    "name": "John of the Cross",
    "aliases": [
      "Juan de la Cruz"
    ],
    "dates": "1542–1591",
    "origin": "Fontiveros; Segovia, Spain",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Early modern",
    "roles": [
      "Carmelite",
      "Mystic",
      "Theologian",
      "Poet"
    ],
    "recognition": "Canonised in 1726; declared Doctor of the Church in 1926 by the Catholic Church.",
    "summary": "Carmelite friar, poet and spiritual writer who worked with Teresa of Ávila in the reform of the Carmelite order.",
    "history": "His poems, commentaries and letters are primary sources for his mystical theology; accounts of imprisonment and reform belong to a documented but contested institutional context.",
    "feast": "14 December",
    "sources": [
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  },
  {
    "name": "Philip Neri",
    "aliases": [
      "Filippo Neri"
    ],
    "dates": "1515–1595",
    "origin": "Florence; Rome, Italy",
    "traditions": [
      "Roman Catholic"
    ],
    "era": "Early modern",
    "roles": [
      "Priest",
      "Founder",
      "Spiritual guide"
    ],
    "recognition": "Canonised in 1622 by Pope Gregory XV.",
    "summary": "Priest and spiritual guide in Rome who founded the Congregation of the Oratory, known for pastoral care, teaching and joyful communal prayer.",
    "history": "His letters, sayings and early biographies provide evidence for his ministry; anecdotes should be distinguished from contemporary documentation.",
    "feast": "26 May",
    "sources": [
      [
        "Vatican — Dicastery for the Causes of Saints",
        "https://www.causesanti.va/"
      ],
      [
        "Oxford Dictionary of Saints — research reference",
        "https://global.oup.com/academic/product/the-oxford-dictionary-of-saints-9780199596607"
      ]
    ]
  }
]);
  records.push(...[{"name":"Carlo Acutis","aliases":["Saint Carlo Acutis"],"dates":"3 May 1991 – 12 October 2006","origin":"Born in London, United Kingdom; raised mainly in Milan, Italy","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Lay Christian","Youth witness","Digital evangelisation","Canonized 2025"],"recognition":"Canonised by Pope Leo XIV on 7 September 2025; previously declared Venerable in 2018 and beatified in Assisi on 10 October 2020. Liturgical memorial: 12 October.","summary":"An Italian Catholic teenager remembered for Eucharistic devotion, care for people in need and creative use of computers and the internet to share Catholic teaching. He developed a digital exhibition on Eucharistic miracles.","history":"Carlo was born in London to Italian parents and grew up in Milan. He attended daily Mass, served as a catechist, helped people experiencing poverty and used his computer skills for parish and faith projects. He died in Monza on 12 October 2006, aged 15, after an aggressive form of leukaemia. His digital exhibition on Eucharistic miracles became widely known. The Vatican's official biography documents his life and cause.","feast":"12 October (Roman Catholic liturgical memorial)","sources":[["Vatican Dicastery — official biography and cause","https://www.causesanti.va/it/santi-e-beati/carlo-acutis.html"],["Vatican — 2025 canonisation booklet","https://www.vatican.va/news_services/liturgy/libretti/2025/20250907-libretto-canonizzazione.pdf"],["Vatican Press Office — canonisation, 7 September 2025","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2025/09/07/250907a.html"]]},{"name":"Pier Giorgio Frassati","aliases":["Saint Pier Giorgio Frassati","Fra Girolamo"],"dates":"6 April 1901 – 4 July 1925","origin":"Turin, Italy","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Lay Christian","Dominican tertiary","Social charity","Canonized 2025"],"recognition":"Canonised by Pope Leo XIV on 7 September 2025; beatified by Pope John Paul II on 20 May 1990. Liturgical memorial: 4 July.","summary":"An Italian lay Catholic remembered for mountain climbing, friendship, public engagement and practical service to poor and sick people in Turin.","history":"Frassati studied at the Polytechnic of Turin, joined Catholic lay associations including the Society of St Vincent de Paul and FUCI, and became a member of the Dominican Third Order in 1922. He visited families in need and assisted people facing poverty. He died in Turin on 4 July 1925 after a rapidly progressing illness identified in the Vatican account as poliomyelitis.","feast":"4 July (Roman Catholic liturgical memorial)","sources":[["Vatican Dicastery — official biography and cause","https://www.causesanti.va/it/santi-e-beati/pier-giorgio-frassati.html"],["Vatican — September 2025 canonisations","https://www.causesanti.va/it/celebrazioni/canonizzazioni/2025/09/07.html"],["Vatican Press Office — canonisation, 7 September 2025","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2025/09/07/250907a.html"]]},{"name":"Ignatius Choukrallah Maloyan","aliases":["Ignazio Maloyan","Ignatius Maloyan","Ignace Maloyan"],"dates":"15 April 1869 – 11 June 1915","origin":"Mardin, Ottoman Empire (present-day Türkiye)","traditions":["Armenian Catholic"],"era":"Modern","roles":["Saint","Archbishop","Martyr","Canonized 2025"],"recognition":"Canonised by Pope Leo XIV on 19 October 2025; beatified by Pope John Paul II on 7 October 2001. Liturgical memorial: 11 June.","summary":"Armenian Catholic Archbishop of Mardin, killed in 1915 after refusing to renounce his Christian faith during the Armenian Genocide.","history":"Born in Mardin in 1869, Maloyan studied for the priesthood at the Bzommar monastery in Lebanon and was ordained in 1896. He served in Egypt before being appointed Archbishop of Mardin in 1911. During the 1915 persecution, he was arrested, tortured and pressured to abandon Christianity. The Vatican's cause account records that he refused and was executed on 11 June 1915.","feast":"11 June (Roman Catholic liturgical memorial)","sources":[["Vatican Dicastery — official biography and cause","https://www.causesanti.va/it/santi-e-beati/ignazio-maloyan.html"],["Vatican — October 2025 canonisations","https://www.causesanti.va/it/celebrazioni/canonizzazioni/2025/10/19.html"],["Vatican Press Office — canonisation, 19 October 2025","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2025/10/19/251019a.html"]]},{"name":"Peter To Rot","aliases":["Saint Peter To Rot","Pietro To Rot"],"dates":"1912 – 7 July 1945","origin":"Rakunai, New Britain, Territory of New Guinea (present-day Papua New Guinea)","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Lay Christian","Catechist","Martyr","Canonized 2025"],"recognition":"Canonised by Pope Leo XIV on 19 October 2025; beatified by Pope John Paul II on 17 January 1995. Liturgical memorial: 7 July.","summary":"A married lay catechist and father from Papua New Guinea who continued his Christian ministry during the Japanese occupation in the Second World War and was killed in 1945.","history":"Born in Rakunai in 1912, Peter To Rot was trained as a catechist and served his local Catholic community. During the Japanese occupation, he continued catechising and defending Christian marriage despite restrictions and pressure. He was arrested and died in custody on 7 July 1945. The Vatican's cause account identifies him as a martyr.","feast":"7 July (Roman Catholic liturgical memorial)","sources":[["Vatican Dicastery — official biography and cause","https://www.causesanti.va/it/santi-e-beati/pietro-to-rot.html"],["Vatican — October 2025 canonisations","https://www.causesanti.va/it/celebrazioni/canonizzazioni/2025/10/19.html"],["Vatican Press Office — canonisation, 19 October 2025","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2025/10/19/251019a.html"]]},{"name":"Vincenza Maria Poloni","aliases":["Luigia Francesca Maria Poloni","Saint Vincenza Maria Poloni"],"dates":"26 January 1802 – 11 November 1855","origin":"Verona, Italy","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Founder","Religious sister","Charity","Canonized 2025"],"recognition":"Canonised by Pope Leo XIV on 19 October 2025; beatified by Pope Benedict XVI on 21 September 2008. Liturgical memorial: 11 November.","summary":"An Italian religious sister who founded the Sisters of Mercy of Verona and devoted her life to the care of sick people, older adults, orphans and people in poverty.","history":"Born Luigia Francesca Maria Poloni in Verona, she worked with the priest Antonio Provolo and helped establish the Institute of the Sisters of Mercy. The congregation's charitable work centred on practical care for vulnerable people, including the sick, elderly and orphaned. The Vatican's official cause materials record her life and recognition milestones.","feast":"11 November (Roman Catholic liturgical memorial)","sources":[["Vatican Dicastery — official biography and cause","https://www.causesanti.va/it/santi-e-beati/vincenza-maria-poloni.html"],["Vatican — October 2025 canonisations","https://www.causesanti.va/it/celebrazioni/canonizzazioni/2025/10/19.html"],["Vatican Press Office — canonisation, 19 October 2025","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2025/10/19/251019a.html"]]},{"name":"Carmen Rendiles Martínez","aliases":["María del Monte Carmelo Rendiles Martínez","Maria Carmen Rendiles Martínez","Saint Carmen Rendiles"],"dates":"11 August 1903 – 9 May 1977","origin":"Caracas, Venezuela","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Founder","Religious sister","Educator","Canonized 2025"],"recognition":"Canonised by Pope Leo XIV on 19 October 2025; beatified by Pope Francis on 16 June 2018. Liturgical memorial: 9 May.","summary":"A Venezuelan religious sister and founder of the Servants of Jesus, remembered for Eucharistic devotion and service to poor people, the sick, parishes and schools.","history":"Born in Caracas in 1903, Carmen Rendiles Martínez was born without her left arm. She entered the Servants of Jesus of the Blessed Sacrament in 1927 and made perpetual vows in 1932. She helped establish a distinct Venezuelan congregation, the Servants of Jesus, in 1965. Her ministry included formation of sisters, parish work, education and care for people in need. She died in Caracas on 9 May 1977.","feast":"9 May (Roman Catholic liturgical memorial)","sources":[["Vatican Dicastery — official biography and cause","https://www.causesanti.va/it/santi-e-beati/carmen-rendiles-martinez.html"],["Vatican — October 2025 canonisations","https://www.causesanti.va/it/celebrazioni/canonizzazioni/2025/10/19.html"],["Vatican Press Office — canonisation, 19 October 2025","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2025/10/19/251019a.html"]]},{"name":"Maria Troncatti","aliases":["Saint Maria Troncatti","Sister Maria Troncatti"],"dates":"16 February 1883 – 25 August 1969","origin":"Corteno Golgi, Italy; missionary service in Ecuador","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Missionary","Nurse","Religious sister","Canonized 2025"],"recognition":"Canonised by Pope Leo XIV on 19 October 2025; beatified by Pope Benedict XVI on 24 November 2012. Liturgical memorial: 25 August.","summary":"A Salesian Daughter of Mary Help of Christians, nurse and missionary who served Shuar communities in Ecuador through healthcare, education and evangelisation.","history":"Born in Corteno Golgi in 1883, Maria Troncatti entered the Daughters of Mary Help of Christians and made her religious profession in 1908. During the First World War she trained and worked as a nurse. In 1922 she was sent to Ecuador, where she served among Shuar communities with other sisters, combining medical care, catechesis and community service. She died in an aircraft accident near Sucúa on 25 August 1969. Her work should be understood with attention to Shuar history and agency.","feast":"25 August (Roman Catholic liturgical memorial)","sources":[["Vatican Dicastery — official biography and cause","https://www.causesanti.va/it/santi-e-beati/maria-troncatti.html"],["Vatican — October 2025 canonisations","https://www.causesanti.va/it/celebrazioni/canonizzazioni/2025/10/19.html"],["Vatican Press Office — canonisation, 19 October 2025","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2025/10/19/251019a.html"]]},{"name":"José Gregorio Hernández Cisneros","aliases":["José Gregorio Hernández","The Doctor of the Poor","Saint José Gregorio Hernández"],"dates":"26 October 1864 – 29 June 1919","origin":"Isnotú, Trujillo, Venezuela; worked in Caracas","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Physician","Lay Christian","Charity","Canonized 2025"],"recognition":"Canonised by Pope Leo XIV on 19 October 2025; beatified by Pope Francis on 30 April 2021. Liturgical memorial: 26 October.","summary":"A Venezuelan physician, university professor and lay Catholic remembered for treating poor patients and offering medical care as a form of service.","history":"Born in Isnotú in 1864, Hernández studied medicine in Caracas and pursued further study in Europe before teaching and practising medicine in Venezuela. He became widely known for treating people who could not afford care and was popularly called the Doctor of the Poor. He died in a traffic accident in Caracas on 29 June 1919 while on his way to assist a patient. The Vatican's cause materials document his beatification and canonisation.","feast":"26 October (Roman Catholic liturgical memorial)","sources":[["Vatican Dicastery — official biography and cause","https://www.causesanti.va/it/santi-e-beati/jose-gregorio-hernandez-cisneros.html"],["Vatican — October 2025 canonisations","https://www.causesanti.va/it/celebrazioni/canonizzazioni/2025/10/19.html"],["Vatican Press Office — canonisation, 19 October 2025","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2025/10/19/251019a.html"]]},{"name":"Bartolo Longo","aliases":["Saint Bartolo Longo","Bartolo Longo of Pompeii"],"dates":"10 February 1841 – 5 October 1926","origin":"Latiano, Italy; active in Pompeii","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Lay Christian","Rosary devotion","Founder","Canonized 2025"],"recognition":"Canonised by Pope Leo XIV on 19 October 2025; beatified by Pope John Paul II on 26 October 1980. Liturgical memorial: 5 October.","summary":"An Italian lay Catholic and lawyer who promoted the Rosary, helped establish the Shrine of Our Lady of Pompeii and supported education and charitable works.","history":"Born in Latiano in 1841, Longo studied law and later underwent a religious conversion after a period of distance from Catholic practice. He became closely associated with the Rosary devotion in Pompeii, helped promote the shrine and supported works for children and people in need, alongside his wife Marianna Farnararo De Fusco. His story includes a complex personal and religious history best presented through documented sources.","feast":"5 October (Roman Catholic liturgical memorial)","sources":[["Vatican Dicastery — official biography and cause","https://www.causesanti.va/it/santi-e-beati/bartolo-longo.html"],["Vatican — October 2025 canonisations","https://www.causesanti.va/it/celebrazioni/canonizzazioni/2025/10/19.html"],["Vatican Press Office — canonisation, 19 October 2025","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2025/10/19/251019a.html"]]}]);
  records.push(...[{"name":"Manuel Ruiz López","aliases":["Saint Manuel Ruiz López","Manuel Ruiz"],"dates":"1804 – 10 July 1860","origin":"San Martín de las Ollas, Burgos, Spain; served in the Holy Land and Damascus","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Franciscan friar","Priest","Martyr","Canonized 2024"],"recognition":"Canonised by Pope Francis on 20 October 2024 as one of the Martyrs of Damascus. The group was beatified on 10 October 1926. Liturgical memorial: 10 July.","summary":"Spanish Franciscan priest and superior of the Damascus convent, one of the eleven Martyrs of Damascus killed in 1860.","history":"Born in 1804 in San Martín de las Ollas, Burgos, Manuel Ruiz entered the Friars Minor in 1825 and was ordained in 1830. After missionary service in the Holy Land, he returned to Damascus in 1858 and became superior of the convent. During the attack on 9–10 July 1860, he went to the church to consume the Eucharistic species so they would not be profaned and was killed at the altar. These details are recorded in the Vatican Dicastery's collective biography of the eleven martyrs.","feast":"10 July (shared commemoration of the Martyrs of Damascus)","sources":[["Vatican Dicastery — official biography of the eleven Martyrs of Damascus","https://www.causesanti.va/it/santi-e-beati/martiri-damasco-ruiz-e-co-fratelli-massabki.html"],["Vatican — 2024 canonisation booklet","https://www.causesanti.va/content/dam/causesanti/notizie/2024/20241020-libretto-canonizzazione.pdf"]]},{"name":"Carmelo Bolta Bañuls","aliases":["Saint Carmelo Bolta Bañuls","Carmelus Volta"],"dates":"1803 – 10 July 1860","origin":"Real de Gandía, Valencia, Spain; served in the Holy Land and Damascus","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Franciscan friar","Priest","Martyr","Canonized 2024"],"recognition":"Canonised by Pope Francis on 20 October 2024 as one of the Martyrs of Damascus. Liturgical memorial: 10 July.","summary":"Spanish Franciscan priest and pastor in Damascus, remembered as one of the eleven Martyrs of Damascus.","history":"Born in 1803 in Real de Gandía, Valencia, Carmelo entered the Friars Minor in 1825 and was ordained in 1829. He served in several Holy Land convents and was transferred to Damascus in 1851, where he worked as parish priest and taught Arabic. He was killed during the attack on the Franciscan convent on 9–10 July 1860 after refusing to renounce his faith.","feast":"10 July (shared commemoration of the Martyrs of Damascus)","sources":[["Vatican Dicastery — official biography of the eleven Martyrs of Damascus","https://www.causesanti.va/it/santi-e-beati/martiri-damasco-ruiz-e-co-fratelli-massabki.html"],["Vatican — 2024 canonisation booklet","https://www.causesanti.va/content/dam/causesanti/notizie/2024/20241020-libretto-canonizzazione.pdf"]]},{"name":"Engelbert Kolland","aliases":["Saint Engelbert Kolland","Engelbert Kolland OFM"],"dates":"1827 – 10 July 1860","origin":"Ramsau, Salzburg, Austria; missionary in the Holy Land and Damascus","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Franciscan friar","Priest","Martyr","Canonized 2024"],"recognition":"Canonised by Pope Francis on 20 October 2024 as one of the Martyrs of Damascus. Liturgical memorial: 10 July.","summary":"Austrian Franciscan priest and missionary, the only one of the eight friars killed outside the convent during the Damascus attack.","history":"Born in Ramsau in 1827, Engelbert entered the Franciscan order in 1847 and was ordained in 1851. He reached the Holy Land in 1855 and served at the Holy Sepulchre before ministering in Damascus, where he was well regarded. During the attack of 9–10 July 1860 he briefly escaped the convent but was captured, refused to apostatise and was killed.","feast":"10 July (shared commemoration of the Martyrs of Damascus)","sources":[["Vatican Dicastery — official biography of the eleven Martyrs of Damascus","https://www.causesanti.va/it/santi-e-beati/martiri-damasco-ruiz-e-co-fratelli-massabki.html"],["Vatican — 2024 canonisation booklet","https://www.causesanti.va/content/dam/causesanti/notizie/2024/20241020-libretto-canonizzazione.pdf"]]},{"name":"Nicanor Ascanio Soria","aliases":["Saint Nicanor Ascanio Soria","Nicanor Ascanius"],"dates":"1814 – 10 July 1860","origin":"Villarejo de Salvanés, Madrid, Spain; served in the Holy Land and Damascus","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Franciscan friar","Priest","Martyr","Canonized 2024"],"recognition":"Canonised by Pope Francis on 20 October 2024 as one of the Martyrs of Damascus. Liturgical memorial: 10 July.","summary":"Spanish Franciscan missionary priest who was killed with his companions in Damascus in 1860.","history":"Born in 1814 in Villarejo de Salvanés, Nicanor entered the Friars Minor in 1830. After serving as a diocesan priest during a period of religious suppression in Spain, he rejoined the Franciscans in 1858 and reached the Holy Land in 1859, being assigned to Damascus. He was discovered in an upper part of the convent during the attack and killed after refusing to renounce his faith.","feast":"10 July (shared commemoration of the Martyrs of Damascus)","sources":[["Vatican Dicastery — official biography of the eleven Martyrs of Damascus","https://www.causesanti.va/it/santi-e-beati/martiri-damasco-ruiz-e-co-fratelli-massabki.html"],["Vatican — 2024 canonisation booklet","https://www.causesanti.va/content/dam/causesanti/notizie/2024/20241020-libretto-canonizzazione.pdf"]]},{"name":"Nicolás María Alberca Torres","aliases":["Saint Nicolás María Alberca Torres","Nicolas Alberca"],"dates":"1830 – 10 July 1860","origin":"Aguilar de la Frontera, Córdoba, Spain; served in the Holy Land and Damascus","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Franciscan friar","Priest","Martyr","Canonized 2024"],"recognition":"Canonised by Pope Francis on 20 October 2024 as one of the Martyrs of Damascus. Liturgical memorial: 10 July.","summary":"Spanish Franciscan priest and missionary who was killed in the Damascus convent in 1860.","history":"Born in 1830 in Aguilar de la Frontera, Córdoba, Nicolás joined the Friars Minor in 1856 and was ordained in 1858. He travelled to the Holy Land in 1859 and was assigned to Damascus to study Arabic. During the attack on 9–10 July 1860, he openly declared that he would rather die repeatedly than abandon his faith and was killed.","feast":"10 July (shared commemoration of the Martyrs of Damascus)","sources":[["Vatican Dicastery — official biography of the eleven Martyrs of Damascus","https://www.causesanti.va/it/santi-e-beati/martiri-damasco-ruiz-e-co-fratelli-massabki.html"],["Vatican — 2024 canonisation booklet","https://www.causesanti.va/content/dam/causesanti/notizie/2024/20241020-libretto-canonizzazione.pdf"]]},{"name":"Pedro Nolasco Soler Méndez","aliases":["Saint Pedro Nolasco Soler Méndez","Petrus Soler"],"dates":"1827 – 10 July 1860","origin":"Lorca, Murcia, Spain; served in the Holy Land and Damascus","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Franciscan friar","Priest","Martyr","Canonized 2024"],"recognition":"Canonised by Pope Francis on 20 October 2024 as one of the Martyrs of Damascus. Liturgical memorial: 10 July.","summary":"Spanish Franciscan priest who served in the Holy Land and was martyred in Damascus in 1860.","history":"Born in Lorca in 1827, Pedro Nolasco entered the Friars Minor in 1856 and was ordained in 1857. He joined the Holy Land mission in 1859 and lived at the convent of St Paul in Damascus. During the attack, he openly professed himself a Christian and was killed for refusing to renounce his faith.","feast":"10 July (shared commemoration of the Martyrs of Damascus)","sources":[["Vatican Dicastery — official biography of the eleven Martyrs of Damascus","https://www.causesanti.va/it/santi-e-beati/martiri-damasco-ruiz-e-co-fratelli-massabki.html"],["Vatican — 2024 canonisation booklet","https://www.causesanti.va/content/dam/causesanti/notizie/2024/20241020-libretto-canonizzazione.pdf"]]},{"name":"Francisco Pinazo Peñalver","aliases":["Saint Francisco Pinazo Peñalver","Franciscus Pinazo"],"dates":"1802 – 10 July 1860","origin":"El Chopo de Alpuente, Valencia, Spain; served in the Holy Land and Damascus","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Franciscan friar","Lay brother","Martyr","Canonized 2024"],"recognition":"Canonised by Pope Francis on 20 October 2024 as one of the Martyrs of Damascus. Liturgical memorial: 10 July.","summary":"Spanish Franciscan lay brother who served as sacristan at the Damascus convent and was martyred in 1860.","history":"Born in 1802 in El Chopo de Alpuente, Valencia, Francisco entered the Franciscan novitiate in 1831. After religious suppression interrupted convent life in Spain, he joined the Custody of the Holy Land in 1843 and worked as a cook and tailor in several convents. At Damascus he served as sacristan. During the attack, he and Juan Jacob Fernández took refuge in the bell tower, where they were killed after continuing to pray.","feast":"10 July (shared commemoration of the Martyrs of Damascus)","sources":[["Vatican Dicastery — official biography of the eleven Martyrs of Damascus","https://www.causesanti.va/it/santi-e-beati/martiri-damasco-ruiz-e-co-fratelli-massabki.html"],["Vatican — 2024 canonisation booklet","https://www.causesanti.va/content/dam/causesanti/notizie/2024/20241020-libretto-canonizzazione.pdf"]]},{"name":"Juan Jacob Fernández","aliases":["Saint Juan Jacob Fernández","Juan Jacobo Fernández"],"dates":"1808 – 10 July 1860","origin":"Moire, Ourense, Spain; served in the Holy Land and Damascus","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Franciscan friar","Lay brother","Martyr","Canonized 2024"],"recognition":"Canonised by Pope Francis on 20 October 2024 as one of the Martyrs of Damascus. Liturgical memorial: 10 July.","summary":"Spanish Franciscan lay brother who served as cook at the Damascus convent and was martyred alongside his companions.","history":"Born in Moire, Ourense, in 1808, Juan Jacob entered the Franciscan order as a lay brother in 1831. After the suppression of religious life in Spain, he later joined the Custody of the Holy Land and settled at the Damascus convent in 1859, where he worked as a cook. He and Francisco Pinazo took refuge in the bell tower during the attack of 9–10 July 1860 and were killed.","feast":"10 July (shared commemoration of the Martyrs of Damascus)","sources":[["Vatican Dicastery — official biography of the eleven Martyrs of Damascus","https://www.causesanti.va/it/santi-e-beati/martiri-damasco-ruiz-e-co-fratelli-massabki.html"],["Vatican — 2024 canonisation booklet","https://www.causesanti.va/content/dam/causesanti/notizie/2024/20241020-libretto-canonizzazione.pdf"]]},{"name":"Francis Massabki","aliases":["Francesco Massabki","Saint Francis Massabki"],"dates":"Died 10 July 1860; birth date not stated in the cited Vatican biography","origin":"Damascus, Syria","traditions":["Maronite Catholic"],"era":"Modern","roles":["Saint","Maronite layman","Martyr","Family man","Canonized 2024"],"recognition":"Canonised by Pope Francis on 20 October 2024 as one of the three Massabki brothers and the eleven Martyrs of Damascus. Liturgical memorial: 10 July.","summary":"A Maronite Christian silk merchant in Damascus, husband and father of eight, killed with his brothers during the 1860 persecution.","history":"The Vatican biography describes Francis as a respected silk merchant, husband and father of eight who was known for generosity toward poor people and for assisting the Franciscan friars. He was at the convent of St Paul with his brothers Mooti and Raphael when attackers entered on the night of 9–10 July 1860. He and his brothers refused to renounce their Christian faith and were killed.","feast":"10 July (shared commemoration of the Martyrs of Damascus)","sources":[["Vatican Dicastery — official biography of the eleven Martyrs of Damascus","https://www.causesanti.va/it/santi-e-beati/martiri-damasco-ruiz-e-co-fratelli-massabki.html"],["Vatican — 2024 canonisation booklet","https://www.causesanti.va/content/dam/causesanti/notizie/2024/20241020-libretto-canonizzazione.pdf"]]},{"name":"Mooti Massabki","aliases":["Abdel Mooti Massabki","Abdel Mohti Massabki","Saint Mooti Massabki"],"dates":"Died 10 July 1860; birth date not stated in the cited Vatican biography","origin":"Damascus, Syria","traditions":["Maronite Catholic"],"era":"Modern","roles":["Saint","Maronite layman","Martyr","Catechist","Family man","Canonized 2024"],"recognition":"Canonised by Pope Francis on 20 October 2024 as one of the three Massabki brothers and the eleven Martyrs of Damascus. Liturgical memorial: 10 July.","summary":"A Maronite layman, husband and father who taught Arabic at the Franciscan school and was martyred with his brothers in Damascus in 1860.","history":"The Vatican biography records that Mooti lived with his wife and five children in the same house as his older brother Francis. He regularly visited the Franciscan convent for prayer and taught at the local boys' school. He was present with his brothers during the attack of 9–10 July 1860 and was killed after refusing to abandon his faith.","feast":"10 July (shared commemoration of the Martyrs of Damascus)","sources":[["Vatican Dicastery — official biography of the eleven Martyrs of Damascus","https://www.causesanti.va/it/santi-e-beati/martiri-damasco-ruiz-e-co-fratelli-massabki.html"],["Vatican — 2024 canonisation booklet","https://www.causesanti.va/content/dam/causesanti/notizie/2024/20241020-libretto-canonizzazione.pdf"]]},{"name":"Raphael Massabki","aliases":["Raffaele Massabki","Saint Raphael Massabki"],"dates":"Died 10 July 1860; birth date not stated in the cited Vatican biography","origin":"Damascus, Syria","traditions":["Maronite Catholic"],"era":"Modern","roles":["Saint","Maronite layman","Martyr","Canonized 2024"],"recognition":"Canonised by Pope Francis on 20 October 2024 as one of the three Massabki brothers and the eleven Martyrs of Damascus. Liturgical memorial: 10 July.","summary":"The youngest of the three Maronite Massabki brothers, remembered for prayer and assistance to his family and the Franciscan community.","history":"The Vatican biography describes Raphael as unmarried and devoted to prayer. He helped the Franciscans and his family and was in the convent of St Paul with his brothers when attackers entered on the night of 9–10 July 1860. All three brothers were killed after professing their Christian faith.","feast":"10 July (shared commemoration of the Martyrs of Damascus)","sources":[["Vatican Dicastery — official biography of the eleven Martyrs of Damascus","https://www.causesanti.va/it/santi-e-beati/martiri-damasco-ruiz-e-co-fratelli-massabki.html"],["Vatican — 2024 canonisation booklet","https://www.causesanti.va/content/dam/causesanti/notizie/2024/20241020-libretto-canonizzazione.pdf"]]},{"name":"Giuseppe Allamano","aliases":["Saint Joseph Allamano","Joseph Allamano"],"dates":"21 January 1851 – 16 February 1926","origin":"Castelnuovo Don Bosco, Piedmont, Italy","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Priest","Founder","Missionary","Canonized 2024"],"recognition":"Canonised by Pope Francis on 20 October 2024; beatified by Pope John Paul II on 7 October 1990. Liturgical memorial: 16 February.","summary":"Italian diocesan priest and founder of the Consolata Missionaries and the Consolata Missionary Sisters, dedicated to missionary work among peoples beyond Europe.","history":"Born in Castelnuovo Don Bosco in 1851, Allamano was ordained in 1873 and served in the Archdiocese of Turin, including as spiritual director of seminarians and rector of the Shrine of Our Lady of Consolation. He founded the Consolata Missionaries in 1901 and the women's missionary institute in 1910, encouraging mission ad gentes and service to poor communities. He died on 16 February 1926.","feast":"16 February (Roman Catholic liturgical memorial)","sources":[["Vatican Dicastery — official biography and cause","https://www.causesanti.va/it/santi-e-beati/giuseppe-allamano.html"],["Vatican — 2024 canonisation celebration","https://www.causesanti.va/it/notizie/notizie-2024/14-nuovi-santi.html"]]},{"name":"Marie-Léonie Paradis","aliases":["Virginie Alodie Paradis","Saint Marie-Leonie Paradis","Marie Léonie Paradis"],"dates":"12 May 1840 – 3 May 1912","origin":"L'Acadie, Quebec, Canada; died in Sherbrooke, Quebec","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Founder","Religious sister","Educator","Canonized 2024"],"recognition":"Canonised by Pope Francis on 20 October 2024; beatified by Pope John Paul II on 11 September 1984. Liturgical memorial: 3 May.","summary":"Canadian religious sister who founded the Little Sisters of the Holy Family to support priests and serve the practical needs of church communities.","history":"Born Virginie Alodie Paradis in L'Acadie, Quebec, she entered religious life with the Marianites of Holy Cross and served in teaching and domestic ministry in Canada and the United States. In 1880 she founded the Little Sisters of the Holy Family at Memramcook, New Brunswick, to support priests in their ministry and daily life. The congregation later established its motherhouse in Sherbrooke, where she died on 3 May 1912.","feast":"3 May (Roman Catholic liturgical memorial)","sources":[["Vatican Dicastery — official biography and cause","https://www.causesanti.va/it/santi-e-beati/marie-leonie-paradis.html"],["Vatican — 2024 canonisation celebration","https://www.causesanti.va/it/notizie/notizie-2024/14-nuovi-santi.html"]]},{"name":"Elena Guerra","aliases":["Saint Elena Guerra","Helena Guerra"],"dates":"23 June 1835 – 11 April 1914","origin":"Lucca, Italy","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Founder","Religious sister","Spiritual writer","Canonized 2024"],"recognition":"Canonised by Pope Francis on 20 October 2024; beatified by Pope John XXIII on 26 April 1959. Liturgical memorial: 11 April.","summary":"Italian religious founder and writer who established the Oblates of the Holy Spirit and promoted devotion to the Holy Spirit throughout the Church.","history":"Born in Lucca in 1835, Elena developed a strong devotion to the Holy Spirit and undertook extensive study of Scripture and the Church Fathers. She founded groups for spiritual formation and later established the community that became the Oblates of the Holy Spirit, also known as the Sisters of Saint Zita. Through her writings and initiatives she encouraged renewed attention to the Holy Spirit. She died in Lucca on 11 April 1914.","feast":"11 April (Roman Catholic liturgical memorial)","sources":[["Vatican Dicastery — official biography and cause","https://www.causesanti.va/it/santi-e-beati/elena-guerra.html"],["Vatican — 2024 canonisation celebration","https://www.causesanti.va/it/notizie/notizie-2024/14-nuovi-santi.html"]]}]);
  records.push(...[{"name":"Titus Brandsma","aliases":["Saint Titus Brandsma","Anno Sjoerd Brandsma"],"dates":"23 February 1881 – 26 July 1942","origin":"Oegeklooster, Friesland, Netherlands; died at Dachau, Germany","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Carmelite","Priest","Journalist","Martyr","Canonized 2022"],"recognition":"Canonised by Pope Francis on 15 May 2022. Liturgical memorial: 27 July.","summary":"Dutch Carmelite priest, theologian and journalist who opposed Nazi antisemitism and propaganda and died in Dachau concentration camp.","history":"Brandsma entered the Carmelite order, became a priest and academic, and worked as a journalist and advocate for Catholic education and press freedom. During the Nazi occupation of the Netherlands he opposed antisemitic measures and refused to cooperate with demands that Catholic newspapers publish Nazi propaganda. Arrested in 1942, he was deported to Dachau and killed by lethal injection on 26 July 1942.","feast":"27 July (Carmelite / Roman Catholic memorial)","sources":[["Vatican — 15 May 2022 canonisations","https://www.causesanti.va/it/celebrazioni/canonizzazioni/2022/05/15.html"],["Vatican Press Office — canonisation of ten Blesseds","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2022/05/15/220515a.html"]]},{"name":"Lazarus Devasahayam Pillai","aliases":["Devasahayam","Lazzaro Devasahayam","Neelakanda Pillai"],"dates":"23 April 1712 – 14 January 1752","origin":"Nattalam, Kingdom of Travancore (present-day Tamil Nadu, India)","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Lay Christian","Martyr","Indian Christian history","Canonized 2022"],"recognition":"Canonised by Pope Francis on 15 May 2022. Liturgical memorial: 14 January.","summary":"An Indian lay Christian and martyr from Travancore, remembered for embracing Christianity and refusing to renounce his faith despite persecution.","history":"Born Neelakanda Pillai in 1712 in the Kingdom of Travancore, he served in a local royal administrative setting and later became Christian, taking the name Devasahayam. The Vatican's canonisation materials identify him as a married layman and martyr who died during persecution in Travancore on 14 January 1752. Historical discussion should distinguish official Catholic cause materials from broader regional histories of eighteenth-century Travancore.","feast":"14 January (Roman Catholic memorial)","sources":[["Vatican — 15 May 2022 canonisations","https://www.causesanti.va/it/celebrazioni/canonizzazioni/2022/05/15.html"],["Vatican Press Office — canonisation of ten Blesseds","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2022/05/15/220515a.html"]]},{"name":"César de Bus","aliases":["Saint César de Bus","César de Bus"],"dates":"3 February 1544 – 15 April 1607","origin":"Cavaillon, Provence, France","traditions":["Roman Catholic"],"era":"Early modern","roles":["Saint","Priest","Founder","Catechist","Canonized 2022"],"recognition":"Canonised by Pope Francis on 15 May 2022. Liturgical memorial: 15 April.","summary":"French priest and founder of the Fathers of Christian Doctrine (Doctrinarians), dedicated to preaching and catechetical formation.","history":"Born in Cavaillon in 1544, César de Bus experienced a religious conversion after a period of worldly pursuits. He devoted himself to preaching and the instruction of ordinary Christians and founded the Congregation of the Fathers of Christian Doctrine to strengthen catechesis. His life and recognition are recorded in the Vatican's 2022 canonisation materials.","feast":"15 April (Roman Catholic memorial)","sources":[["Vatican — 15 May 2022 canonisations","https://www.causesanti.va/it/celebrazioni/canonizzazioni/2022/05/15.html"],["Vatican Press Office — canonisation of ten Blesseds","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2022/05/15/220515a.html"]]},{"name":"Luigi Maria Palazzolo","aliases":["Saint Luigi Maria Palazzolo","Louis-Marie Palazzolo"],"dates":"10 December 1827 – 15 June 1886","origin":"Bergamo, Italy","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Priest","Founder","Charity","Canonized 2022"],"recognition":"Canonised by Pope Francis on 15 May 2022; beatified by Pope John XXIII on 19 March 1963. Liturgical memorial: 22 May.","summary":"A priest from Bergamo who founded the Sisters of the Poor and the Brothers of the Holy Family to serve people experiencing poverty.","history":"Born in Bergamo in 1827, Palazzolo became a priest and dedicated his ministry to people on the margins. He founded the Congregation of the Sisters of the Poor and the Brothers of the Holy Family, organising practical assistance and religious education for vulnerable people. He died in Bergamo in 1886.","feast":"22 May (Roman Catholic memorial)","sources":[["Vatican Dicastery — official biography and cause","https://www.causesanti.va/it/santi-e-beati/luigi-maria-palazzolo.html"],["Vatican — 15 May 2022 canonisations","https://www.causesanti.va/it/celebrazioni/canonizzazioni/2022/05/15.html"]]},{"name":"Giustino Maria Russolillo","aliases":["Saint Giustino Maria Russolillo","Justin Mary Russolillo"],"dates":"18 January 1891 – 2 August 1955","origin":"Pianura, Naples, Italy","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Priest","Founder","Vocation ministry","Canonized 2022"],"recognition":"Canonised by Pope Francis on 15 May 2022; beatified by Pope Benedict XVI on 7 May 2011. Liturgical memorial: 2 August.","summary":"Italian parish priest and founder of the Society of Divine Vocations, dedicated to the discernment and formation of priestly and religious vocations.","history":"Born in Pianura near Naples in 1891, Russolillo entered seminary as a child and was ordained a priest. As parish priest he developed a sustained ministry of promoting and forming vocations, founding the Society of Divine Vocations and a women's congregation. His official Vatican biography emphasises universal holiness and vocational formation.","feast":"2 August (Roman Catholic memorial)","sources":[["Vatican Dicastery — official biography and cause","https://www.causesanti.va/it/santi-e-beati/giustino-maria-russolillo.html"],["Vatican — 15 May 2022 canonisations","https://www.causesanti.va/it/celebrazioni/canonizzazioni/2022/05/15.html"]]},{"name":"Charles de Foucauld","aliases":["Saint Charles de Foucauld","Charles Eugène de Foucauld de Pontbriand","Brother Charles of Jesus"],"dates":"15 September 1858 – 1 December 1916","origin":"Strasbourg, France; later lived in the Sahara, especially Tamanrasset","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Priest","Hermit","Missionary","Linguist","Canonized 2022"],"recognition":"Canonised by Pope Francis on 15 May 2022. Liturgical memorial: 1 December.","summary":"French priest, former military officer and explorer who lived among Tuareg communities in the Sahara, studying their language and culture and seeking a life of prayer and witness.","history":"Born in Strasbourg in 1858, de Foucauld served in the French military and explored parts of North Africa before undergoing a religious conversion. He became a priest in 1901 and settled in the Sahara, especially Tamanrasset, where he learned the Tuareg language and sought to live in friendship with local people. He was killed during a raid on 1 December 1916. His writings and language studies remain important sources for his life and work.","feast":"1 December (Roman Catholic memorial)","sources":[["Vatican Dicastery — official biography and cause","https://www.causesanti.va/it/santi-e-beati/charles-de-foucauld.html"],["Vatican — 15 May 2022 canonisations","https://www.causesanti.va/it/celebrazioni/canonizzazioni/2022/05/15.html"]]},{"name":"Marie Rivier","aliases":["Saint Marie Rivier","Anne-Marie Rivier"],"dates":"19 December 1768 – 3 February 1838","origin":"Montpezat-sous-Bauzon, France","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Founder","Religious sister","Educator","Canonized 2022"],"recognition":"Canonised by Pope Francis on 15 May 2022. Liturgical memorial: 3 February.","summary":"French religious founder who established the Sisters of the Presentation of Mary and devoted her life to Christian education and catechesis.","history":"Born in Montpezat in 1768, Marie Rivier experienced serious physical disability as a child and later dedicated herself to education and religious formation. During the French Revolution, when religious communities were suppressed, she founded a community in 1796 that became the Sisters of the Presentation of Mary. She spent her life developing schools and forming young people in the faith.","feast":"3 February (Roman Catholic memorial)","sources":[["Vatican Dicastery — official biography and cause","https://www.causesanti.va/it/santi-e-beati/marie-rivier.html"],["Vatican — 15 May 2022 canonisations","https://www.causesanti.va/it/celebrazioni/canonizzazioni/2022/05/15.html"]]},{"name":"Maria Francesca di Gesù Rubatto","aliases":["Anna Maria Rubatto","Saint Maria Francesca di Gesù","Maria Francesca Rubatto"],"dates":"14 February 1844 – 6 August 1904","origin":"Carmagnola, Italy; missionary work in Uruguay and South America","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Founder","Religious sister","Missionary","Canonized 2022"],"recognition":"Canonised by Pope Francis on 15 May 2022. Liturgical memorial: 6 August.","summary":"Italian religious sister and founder of the Capuchin Tertiary Sisters of Loano, whose work expanded to Latin America, especially Uruguay.","history":"Born Anna Maria Rubatto in Carmagnola in 1844, she entered religious life and founded the Capuchin Tertiary Sisters of Loano. She travelled to South America with members of the congregation and devoted herself to the poor and to missionary service. She died in Montevideo, Uruguay, on 6 August 1904. The Vatican records her as a founder and missionary whose congregation served vulnerable communities.","feast":"6 August (Roman Catholic memorial)","sources":[["Vatican Dicastery — official biography and cause","https://www.causesanti.va/it/santi-e-beati/maria-francesca-di-gesu-rubatto.html"],["Vatican — 15 May 2022 canonisations","https://www.causesanti.va/it/celebrazioni/canonizzazioni/2022/05/15.html"]]},{"name":"Maria di Gesù Santocanale","aliases":["Carolina Santocanale","Saint Maria of Jesus Santocanale"],"dates":"2 October 1852 – 27 January 1923","origin":"Palermo and Cinisi, Sicily, Italy","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Founder","Religious sister","Charity","Canonized 2022"],"recognition":"Canonised by Pope Francis on 15 May 2022; beatified by Pope Francis on 12 June 2016. Liturgical memorial: 27 January.","summary":"Italian religious founder who established the Capuchin Sisters of the Immaculate Conception of Lourdes and lived among poor and vulnerable people.","history":"Born Carolina Santocanale in Palermo in 1852, she was drawn to religious life and to the Franciscan tradition. She founded a community that became the Capuchin Sisters of the Immaculate Conception of Lourdes, emphasising poverty, Eucharistic devotion and practical service. She died in Cinisi on 27 January 1923.","feast":"27 January (Roman Catholic memorial)","sources":[["Vatican Dicastery — official biography and cause","https://www.causesanti.va/it/santi-e-beati/maria-di-gesu-santocanale.html"],["Vatican — 15 May 2022 canonisations","https://www.causesanti.va/it/celebrazioni/canonizzazioni/2022/05/15.html"]]},{"name":"Maria Domenica Mantovani","aliases":["Saint Maria Domenica Mantovani","Mother Maria Domenica"],"dates":"12 November 1862 – 2 February 1934","origin":"Castelletto di Brenzone, Verona, Italy","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Founder","Religious sister","Educator","Canonized 2022"],"recognition":"Canonised by Pope Francis on 15 May 2022; beatified by Pope John Paul II on 27 April 2003. Liturgical memorial: 2 February.","summary":"Italian religious sister and co-founder of the Little Sisters of the Holy Family, serving poor people, orphans and the sick.","history":"Born in Castelletto di Brenzone in 1862, Mantovani worked with the priest Giuseppe Nascimbeni to establish the Little Sisters of the Holy Family. She became the institute's first superior general and guided its service to poor families, orphans and sick people. She died on 2 February 1934.","feast":"2 February (Roman Catholic memorial)","sources":[["Vatican Dicastery — official biography and cause","https://www.causesanti.va/it/santi-e-beati/maria-domenica-mantovani.html"],["Vatican — 15 May 2022 canonisations","https://www.causesanti.va/it/celebrazioni/canonizzazioni/2022/05/15.html"]]},{"name":"Artemide Zatti","aliases":["Saint Artemide Zatti","Artemide Zatti SDB"],"dates":"12 October 1880 – 15 March 1951","origin":"Born in Boretto, Italy; emigrated to Argentina and served in Viedma, Patagonia","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Salesian brother","Nurse","Healthcare ministry","Canonized 2022"],"recognition":"Canonised by Pope Francis on 9 October 2022; beatified by Pope John Paul II on 14 April 2002. Liturgical memorial: 13 November.","summary":"Italian-born Salesian religious brother who emigrated to Argentina and devoted nearly five decades to caring for the sick at the hospital in Viedma.","history":"Born in Boretto in 1880, Zatti emigrated with his family to Argentina as a teenager. After contracting tuberculosis while assisting a sick priest, he recovered and promised to dedicate his life to caring for the ill. He made perpetual profession as a Salesian brother in 1911 and worked in the hospital at Viedma, eventually taking responsibility for its management. He died on 15 March 1951.","feast":"13 November (Roman Catholic memorial)","sources":[["Vatican Dicastery — official biography and cause","https://www.causesanti.va/it/santi-e-beati/artemide-zatti.html"],["Vatican — 9 October 2022 canonisations","https://www.causesanti.va/it/celebrazioni/canonizzazioni/2022/10/09.html"]]},{"name":"Giovanni Battista Scalabrini","aliases":["Saint John Baptist Scalabrini","John Baptist Scalabrini"],"dates":"8 July 1839 – 1 June 1905","origin":"Fino Mornasco, Como, Italy; Bishop of Piacenza","traditions":["Roman Catholic"],"era":"Modern","roles":["Saint","Bishop","Founder","Missionary","Migrant ministry","Canonized 2022"],"recognition":"Canonised by Pope Francis on 9 October 2022; beatified by Pope John Paul II on 9 November 1997. Liturgical memorial: 1 June.","summary":"Italian bishop and founder of the Scalabrinian missionary congregations, especially remembered for his pastoral concern for migrants and emigrants.","history":"Born in Fino Mornasco in 1839, Scalabrini became a priest and later Bishop of Piacenza. He founded the Missionaries of St Charles in 1887 and the Missionary Sisters of St Charles Borromeo in 1895 to accompany Italian emigrants and support migrant communities. His pastoral work addressed the spiritual and social needs of people moving across borders. He died in Piacenza on 1 June 1905.","feast":"1 June (Roman Catholic memorial)","sources":[["Vatican Dicastery — official biography and cause","https://www.causesanti.va/it/santi-e-beati/giovanni-battista-scalabrini.html"],["Vatican — 9 October 2022 canonisations","https://www.causesanti.va/it/celebrazioni/canonizzazioni/2022/10/09.html"]]}]);
  // Major reviewed expansion: additional global saints, Indian holy people and 2026 beatifications.
  records.push(...[{"name":"Anthony the Great","aliases":["Anthony of Egypt","Antony the Great"],"dates":"c. 251 – 356 CE","origin":"Coma, Lower Egypt; later the Egyptian desert","traditions":["Coptic Orthodox","Ethiopian Orthodox","Eastern Orthodox","Roman Catholic"],"era":"Early Christianity","roles":["Desert Father","Monastic founder","Ascetic"],"recognition":"Venerated as a saint across Eastern and Western Christian traditions.","summary":"Egyptian ascetic whose life became a foundational model for Christian monasticism.","history":"Athanasius of Alexandria wrote the influential Life of Antony. Anthony withdrew into the Egyptian desert and became a model for later monastic communities. Details of the narrative belong to an early hagiographic source and should be read as such.","feast":"17 January","sources":[["Sinaxarion — Orthodox saints archive","https://sinaxarion.ro/en"]]},{"name":"Pachomius the Great","aliases":["Pachomius of Tabennisi"],"dates":"c. 292 – 348 CE","origin":"Thebes region, Egypt","traditions":["Coptic Orthodox","Ethiopian Orthodox","Eastern Orthodox","Roman Catholic"],"era":"Early Christianity","roles":["Monastic founder","Desert Father"],"recognition":"Venerated in ancient Christian calendars; especially important in Coptic and Eastern monastic history.","summary":"A pioneer of organised communal monastic life in Egypt.","history":"Pachomius developed a structured form of cenobitic monasticism at Tabennisi. His communities influenced later monastic rules and institutions.","feast":"15 May","sources":[["Sinaxarion — Orthodox saints archive","https://sinaxarion.ro/en"]]},{"name":"Macarius of Egypt","aliases":["Macarius the Great","Macarius the Elder"],"dates":"c. 300 – 391 CE","origin":"Upper Egypt; Scetis desert","traditions":["Coptic Orthodox","Ethiopian Orthodox","Eastern Orthodox","Roman Catholic"],"era":"Early Christianity","roles":["Desert Father","Monastic teacher"],"recognition":"Venerated in Coptic, Eastern Orthodox and Western Christian traditions.","summary":"A major fourth-century Egyptian desert ascetic associated with the monastic communities of Scetis.","history":"Ancient accounts associate Macarius with ascetic teaching and spiritual counsel. Texts attributed to him have complex transmission histories; individual sayings should not automatically be treated as securely authored by him.","feast":"19 January (traditions vary)","sources":[["Sinaxarion — Orthodox saints archive","https://sinaxarion.ro/en"]]},{"name":"Euthymius the Great","aliases":["Euthymius of Palestine"],"dates":"377 – 473 CE","origin":"Melitene, Armenia; monastic life in Palestine","traditions":["Eastern Orthodox","Oriental Orthodox","Roman Catholic"],"era":"Early Christianity","roles":["Monastic founder","Desert Father"],"recognition":"Venerated in Eastern Christian traditions and in Western calendars.","summary":"Armenian-born monk whose community became influential in the Judean desert.","history":"Euthymius founded a lavra near Jerusalem and became an influential monastic elder. His life is preserved in later hagiographical accounts.","feast":"20 January","sources":[["Orthodox Church in America — Lives of the Saints","https://www.oca.org/saints/lives"]]},{"name":"John Climacus","aliases":["John of the Ladder","John Scholasticus"],"dates":"c. 579 – c. 649 CE","origin":"Traditionally Syria; Sinai, Egypt","traditions":["Eastern Orthodox","Coptic Orthodox","Roman Catholic"],"era":"Early Christianity","roles":["Monastic teacher","Theologian","Author"],"recognition":"Venerated in Eastern Orthodox and other Christian calendars.","summary":"Monk of Mount Sinai, remembered for The Ladder of Divine Ascent.","history":"The Ladder presents a structured account of spiritual struggle and virtues. Biographical details are limited and some dates are uncertain.","feast":"30 March; Fourth Sunday of Lent in Byzantine tradition","sources":[["Orthodox Church in America — Lives of the Saints","https://www.oca.org/saints/lives"]]},{"name":"Romanos the Melodist","aliases":["Romanus the Melodist"],"dates":"c. 490 – c. 556 CE","origin":"Emesa, Syria; Constantinople","traditions":["Eastern Orthodox","Melkite Greek Catholic","Roman Catholic"],"era":"Early Christianity","roles":["Hymnographer","Deacon"],"recognition":"Venerated in Eastern Christian traditions.","summary":"A major Byzantine hymnographer associated with the development of the kontakion.","history":"Romanos is traditionally credited with many hymns, though authorship attribution across the corpus is debated. His works shaped Byzantine liturgical poetry.","feast":"1 October","sources":[["Orthodox Church in America — Lives of the Saints","https://www.oca.org/saints/lives"]]},{"name":"Symeon the New Theologian","aliases":["Simeon the New Theologian"],"dates":"949 – 1022 CE","origin":"Galatia, Asia Minor; Constantinople","traditions":["Eastern Orthodox"],"era":"Medieval","roles":["Monastic teacher","Mystic","Theologian"],"recognition":"Venerated as a saint in the Eastern Orthodox Church.","summary":"Byzantine monk and spiritual writer known for teaching on direct experience of divine grace.","history":"Symeon served as abbot of the Monastery of St Mamas and wrote theological and mystical works. His teaching became influential in Eastern Christian spirituality.","feast":"12 March","sources":[["Orthodox Church in America — Lives of the Saints","https://www.oca.org/saints/lives"]]},{"name":"Gregory Palamas","aliases":["Gregory of Thessalonica"],"dates":"c. 1296 – 1359 CE","origin":"Constantinople; Thessalonica, Byzantine Empire","traditions":["Eastern Orthodox"],"era":"Medieval","roles":["Archbishop","Theologian","Monastic teacher"],"recognition":"Venerated as a saint in the Eastern Orthodox Church; commemorated on the Second Sunday of Great Lent.","summary":"Archbishop and theologian associated with the defence of hesychast prayer.","history":"Palamas articulated a theological defence of hesychasm and the distinction between God's essence and energies. His writings remain important in Eastern Orthodox theology.","feast":"14 November; Second Sunday of Great Lent","sources":[["Orthodox Church in America — Lives of the Saints","https://www.oca.org/saints/lives"]]},{"name":"Sergius of Radonezh","aliases":["Sergius of Radonezh"],"dates":"c. 1314 – 1392 CE","origin":"Rostov region; Radonezh, Russia","traditions":["Russian Orthodox","Eastern Orthodox"],"era":"Medieval","roles":["Monastic founder","Abbot","Spiritual teacher"],"recognition":"Venerated as a saint in the Russian Orthodox Church and widely in Eastern Orthodoxy.","summary":"Russian monastic founder associated with the Trinity Lavra of St Sergius.","history":"Sergius founded a monastic community that became the Trinity Lavra. Later Russian accounts connect him with spiritual renewal and the political life of medieval Rus'.","feast":"25 September; 5 July (discovery of relics)","sources":[["Orthodox Church in America — Lives of the Saints","https://www.oca.org/saints/lives"]]},{"name":"Charles Lwanga","aliases":["Karoli Lwanga"],"dates":"c. 1860 – 1886","origin":"Buganda, present-day Uganda","traditions":["Roman Catholic","Anglican commemorations of the Uganda Martyrs"],"era":"Modern","roles":["Martyr","Young Christian","Uganda Martyr"],"recognition":"Canonised in the Roman Catholic Church in 1964 as one of the Uganda Martyrs.","summary":"A leader among the Christian pages at the court of Kabaka Mwanga II, executed during the persecution of Christians in Buganda.","history":"Lwanga and fellow Christians were killed in 1885–1887. The historical context includes competing political, religious and court dynamics; the Catholic Church commemorates them as martyrs.","feast":"3 June","sources":[["Vatican — Canonisations and beatifications","https://www.vatican.va/news_services/liturgy/saints/index_canoniz-beat_en.html"]]},{"name":"Kizito","aliases":["Saint Kizito","St Kizito of Uganda"],"dates":"c. 1872 – 1886","origin":"Buganda, present-day Uganda","traditions":["Roman Catholic"],"era":"Modern","roles":["Martyr","Young Christian","Uganda Martyr"],"recognition":"Canonised in 1964 among the Uganda Martyrs.","summary":"One of the youngest Catholic martyrs of the 1885–1887 persecution in Buganda.","history":"Kizito was a young page in the royal court. Accounts of his age and final words vary; the secure point is his inclusion among the Uganda Martyrs canonised in 1964.","feast":"3 June","sources":[["Vatican — Canonisations and beatifications","https://www.vatican.va/news_services/liturgy/saints/index_canoniz-beat_en.html"]]},{"name":"Peter Claver","aliases":["Pedro Claver"],"dates":"1580 – 1654","origin":"Verdú, Catalonia, Spain; Cartagena, present-day Colombia","traditions":["Roman Catholic"],"era":"Early modern","roles":["Jesuit","Missionary","Advocate for enslaved people"],"recognition":"Canonised in 1888 by Pope Leo XIII.","summary":"Jesuit priest who ministered to enslaved Africans arriving in Cartagena.","history":"Claver devoted decades to pastoral care of enslaved people at the port of Cartagena. His work should be understood in the context of the Atlantic slave trade and the limits and possibilities of his historical setting.","feast":"9 September","sources":[["Vatican — Canonisations and beatifications","https://www.vatican.va/news_services/liturgy/saints/index_canoniz-beat_en.html"]]},{"name":"Juan Diego Cuauhtlatoatzin","aliases":["Juan Diego"],"dates":"c. 1474 – 1548","origin":"Cuautitlán, near Mexico City, New Spain","traditions":["Roman Catholic"],"era":"Early modern","roles":["Indigenous Christian","Lay witness"],"recognition":"Canonised by Pope John Paul II in 2002.","summary":"Indigenous Mexican Christian associated with the Guadalupe tradition.","history":"The account of Juan Diego and the apparitions of Our Lady of Guadalupe is preserved in colonial-era devotional and historical sources; scholars debate aspects of the documentary record. LUMENORA distinguishes the tradition from independently established details.","feast":"9 December","sources":[["Vatican — Canonisations and beatifications","https://www.vatican.va/news_services/liturgy/saints/index_canoniz-beat_en.html"]]},{"name":"Toribio de Mogrovejo","aliases":["Turibius of Mogrovejo"],"dates":"1538 – 1606","origin":"Mayorga, Spain; Lima, Viceroyalty of Peru","traditions":["Roman Catholic"],"era":"Early modern","roles":["Archbishop","Missionary","Church reformer"],"recognition":"Canonised in 1726 by Pope Benedict XIII.","summary":"Archbishop of Lima known for pastoral visitation, church reform and evangelisation in colonial Peru.","history":"Toribio travelled widely through his archdiocese, promoted catechesis and supported the formation of local clergy. His legacy must be studied alongside the colonial structures in which he worked.","feast":"23 March","sources":[["Vatican — Canonisations and beatifications","https://www.vatican.va/news_services/liturgy/saints/index_canoniz-beat_en.html"]]},{"name":"Alberto Hurtado","aliases":["Alberto Hurtado Cruchaga"],"dates":"1901 – 1952","origin":"Viña del Mar, Chile; Santiago","traditions":["Roman Catholic"],"era":"Modern","roles":["Jesuit","Social apostle","Founder"],"recognition":"Canonised by Pope Benedict XVI in 2005.","summary":"Chilean Jesuit priest who founded Hogar de Cristo to serve people experiencing poverty and homelessness.","history":"Hurtado combined spiritual formation with social action, labour advocacy and practical assistance. His work influenced Catholic social engagement in Chile.","feast":"18 August","sources":[["Vatican — Canonisations and beatifications","https://www.vatican.va/news_services/liturgy/saints/index_canoniz-beat_en.html"]]},{"name":"José Sánchez del Río","aliases":["Joselito"],"dates":"1913 – 1928","origin":"Sahuayo, Michoacán, Mexico","traditions":["Roman Catholic"],"era":"Modern","roles":["Young martyr","Lay witness"],"recognition":"Canonised by Pope Francis in 2016.","summary":"Mexican teenager executed during the Cristero War.","history":"Sánchez del Río was killed in the context of the Mexican government's conflict with Catholic insurgents. His canonisation recognises his martyrdom; historical treatment should explain the wider political violence and avoid romanticising the conflict.","feast":"10 February","sources":[["Vatican — Canonisations and beatifications","https://www.vatican.va/news_services/liturgy/saints/index_canoniz-beat_en.html"]]},{"name":"Miguel Pro","aliases":["Miguel Agustín Pro Juárez"],"dates":"1891 – 1927","origin":"Guadalupe, Zacatecas, Mexico; Mexico City","traditions":["Roman Catholic"],"era":"Modern","roles":["Jesuit","Priest","Martyr"],"recognition":"Beatified in 1988; his cause is recognised by the Roman Catholic Church as martyrdom.","summary":"Mexican Jesuit priest executed during the persecution of the Church in Mexico.","history":"Pro ministered clandestinely during anti-clerical repression and was executed by firing squad in 1927. The political and religious context remains important to a balanced historical account.","feast":"23 November","sources":[["Vatican — Canonisations and beatifications","https://www.vatican.va/news_services/liturgy/saints/index_canoniz-beat_en.html"]]},{"name":"Teresa of the Andes","aliases":["Teresa de Los Andes","Juana Fernández Solar"],"dates":"1900 – 1920","origin":"Santiago, Chile; Los Andes","traditions":["Roman Catholic"],"era":"Modern","roles":["Carmelite","Young saint","Mystic"],"recognition":"Canonised by Pope John Paul II in 1993.","summary":"Chilean Discalced Carmelite whose letters and spiritual writings are central to her legacy.","history":"Born Juana Fernández Solar, she entered the Carmelite monastery at Los Andes and died of typhus at age 19. Her surviving letters provide important primary material for study.","feast":"13 July","sources":[["Vatican — Canonisations and beatifications","https://www.vatican.va/news_services/liturgy/saints/index_canoniz-beat_en.html"]]},{"name":"Frances Xavier Cabrini","aliases":["Mother Cabrini","Francesca Saverio Cabrini"],"dates":"1850 – 1917","origin":"Sant'Angelo Lodigiano, Italy; missionary in the United States and the Americas","traditions":["Roman Catholic"],"era":"Modern","roles":["Missionary","Founder","Educator"],"recognition":"Canonised in 1946; recognised as the first United States citizen canonised by the Catholic Church.","summary":"Italian-born missionary who founded the Missionary Sisters of the Sacred Heart and served migrant communities.","history":"Cabrini established schools, hospitals and orphanages in response to the needs of Italian migrants and other communities. Her work crossed national borders and became a major part of Catholic migrant history.","feast":"13 November","sources":[["Vatican — Canonisations and beatifications","https://www.vatican.va/news_services/liturgy/saints/index_canoniz-beat_en.html"]]},{"name":"Katharine Drexel","aliases":["Saint Katharine Drexel"],"dates":"1858 – 1955","origin":"Philadelphia, Pennsylvania, United States","traditions":["Roman Catholic"],"era":"Modern","roles":["Religious founder","Educator","Advocate"],"recognition":"Canonised by Pope John Paul II in 2000.","summary":"American religious sister who founded the Sisters of the Blessed Sacrament and supported education for Black and Native American communities.","history":"Drexel used inherited wealth to establish schools and missions. Her legacy is discussed in relation to Catholic education, racial injustice and the histories of the communities she served.","feast":"3 March","sources":[["Vatican — Canonisations and beatifications","https://www.vatican.va/news_services/liturgy/saints/index_canoniz-beat_en.html"]]},{"name":"André Bessette","aliases":["Brother André","Alfred Bessette"],"dates":"1845 – 1937","origin":"Mont-Saint-Grégoire, Quebec, Canada; Montreal","traditions":["Roman Catholic"],"era":"Modern","roles":["Holy Cross brother","Porter","Shrine founder"],"recognition":"Canonised by Pope Benedict XVI in 2010.","summary":"Canadian Holy Cross religious brother associated with the development of Saint Joseph's Oratory in Montreal.","history":"Bessette served as doorkeeper at Notre-Dame College and became known for prayer and pastoral care. Reports of healings are religious claims and should be distinguished from documented biography.","feast":"6 January","sources":[["Vatican — Canonisations and beatifications","https://www.vatican.va/news_services/liturgy/saints/index_canoniz-beat_en.html"]]},{"name":"Marianne Cope","aliases":["Marianne of Molokaʻi","Barbara Koob"],"dates":"1838 – 1918","origin":"Heppenheim, Germany; New York; Kalaupapa, Hawaiʻi","traditions":["Roman Catholic"],"era":"Modern","roles":["Franciscan sister","Missionary","Healthcare"],"recognition":"Canonised by Pope Benedict XVI in 2012.","summary":"Franciscan sister who served people with Hansen's disease in Hawaiʻi, working alongside the community at Kalaupapa.","history":"Cope and her sisters provided care and education in Hawaiʻi. Her work should be situated within the history of leprosy settlements, colonial administration and the agency of patients themselves.","feast":"23 January","sources":[["Vatican — Canonisations and beatifications","https://www.vatican.va/news_services/liturgy/saints/index_canoniz-beat_en.html"]]},{"name":"John Bosco","aliases":["Don Bosco","Giovanni Bosco"],"dates":"1815 – 1888","origin":"Castelnuovo d'Asti, Piedmont, Italy; Turin","traditions":["Roman Catholic"],"era":"Modern","roles":["Priest","Educator","Founder"],"recognition":"Canonised by Pope Pius XI in 1934.","summary":"Italian priest who founded the Salesians and developed educational and pastoral work among young people.","history":"Bosco established the Oratory of St Francis de Sales and the Salesian Society, emphasising education, practical skills and pastoral accompaniment for disadvantaged youth.","feast":"31 January","sources":[["Vatican — Canonisations and beatifications","https://www.vatican.va/news_services/liturgy/saints/index_canoniz-beat_en.html"]]},{"name":"Francis de Sales","aliases":["Franciscus Salesius"],"dates":"1567 – 1622","origin":"Château de Sales, Savoy; Geneva region","traditions":["Roman Catholic"],"era":"Early modern","roles":["Bishop","Writer","Spiritual teacher"],"recognition":"Canonised in 1665; declared a Doctor of the Church in 1877.","summary":"Bishop of Geneva and spiritual writer known for Introduction to the Devout Life and Treatise on the Love of God.","history":"De Sales wrote for lay Christians and promoted a spirituality accessible beyond monastic life. His works remain influential in Catholic devotional and pastoral writing.","feast":"24 January","sources":[["Vatican — Canonisations and beatifications","https://www.vatican.va/news_services/liturgy/saints/index_canoniz-beat_en.html"]]},{"name":"Peter Chanel","aliases":["Pierre-Louis-Marie Chanel"],"dates":"1803 – 1841","origin":"Cuet, France; Futuna, Pacific","traditions":["Roman Catholic"],"era":"Modern","roles":["Marist missionary","Martyr"],"recognition":"Canonised in 1954.","summary":"French Marist missionary killed on the Pacific island of Futuna.","history":"Chanel arrived in Futuna in 1837 and worked in a complex local political and religious context. His death is commemorated as martyrdom; accounts should include local perspectives rather than treating Pacific communities as passive recipients.","feast":"28 April","sources":[["Vatican — Canonisations and beatifications","https://www.vatican.va/news_services/liturgy/saints/index_canoniz-beat_en.html"]]},{"name":"Jacinta Marto","aliases":["Jacinta of Fátima"],"dates":"1910 – 1920","origin":"Aljustrel, Portugal","traditions":["Roman Catholic"],"era":"Modern","roles":["Child saint","Fátima visionary"],"recognition":"Canonised by Pope Francis in 2017.","summary":"One of the three children associated with the Fátima apparitions of 1917.","history":"Jacinta and her brother Francisco were among the children who reported apparitions at Fátima. The apparitions are a matter of Catholic ecclesial recognition and devotional belief; historical analysis distinguishes testimony, later interpretation and church judgement.","feast":"20 February","sources":[["Vatican — Canonisations and beatifications","https://www.vatican.va/news_services/liturgy/saints/index_canoniz-beat_en.html"]]},{"name":"Francisco Marto","aliases":["Francisco of Fátima"],"dates":"1908 – 1919","origin":"Aljustrel, Portugal","traditions":["Roman Catholic"],"era":"Modern","roles":["Child saint","Fátima visionary"],"recognition":"Canonised by Pope Francis in 2017.","summary":"One of the three children associated with the Fátima apparitions of 1917.","history":"Francisco was the brother of Jacinta Marto. He died during the influenza pandemic after the events at Fátima. Accounts of his spiritual life are preserved in the testimony and memoirs associated with the Fátima tradition.","feast":"4 April","sources":[["Vatican — Canonisations and beatifications","https://www.vatican.va/news_services/liturgy/saints/index_canoniz-beat_en.html"]]},{"name":"Joseph Vaz","aliases":["Joseph Vaz of Goa"],"dates":"1651 – 1711","origin":"Benaulim, Goa, India; mission in Sri Lanka","traditions":["Roman Catholic","Syro-Malabar Catholic"],"era":"Early modern","roles":["Oratorian priest","Missionary"],"recognition":"Canonised by Pope Francis in 2015.","summary":"Goan priest who served Catholic communities in Sri Lanka during periods of persecution.","history":"Vaz ministered in Sri Lanka under difficult political conditions, using disguise and local networks to visit Catholic communities. He is an important figure in the connected religious histories of Goa and Sri Lanka.","feast":"16 January","sources":[["Catholic Bishops Conference of India — Saints of India","https://cbci.in/"]]},{"name":"Mariam Thresia","aliases":["Mariam Thresia Chiramel Mankidiyan"],"dates":"1876 – 1926","origin":"Puthenchira, Kerala, India","traditions":["Roman Catholic","Syro-Malabar Catholic"],"era":"Modern","roles":["Religious founder","Missionary of families"],"recognition":"Canonised by Pope Francis in 2019.","summary":"Kerala-born religious sister who founded the Congregation of the Holy Family.","history":"Mariam Thresia organised prayer, family visits and charitable service in Kerala and founded a congregation devoted to family ministry. Her life belongs to the history of women-led religious institutions in India.","feast":"8 June","sources":[["Catholic Bishops Conference of India — Saints of India","https://cbci.in/"]]},{"name":"Euphrasia Eluvathingal","aliases":["Euphrasia of the Sacred Heart","Rosa Eluvathingal"],"dates":"1877 – 1952","origin":"Kattoor, Kerala, India","traditions":["Roman Catholic","Syro-Malabar Catholic"],"era":"Modern","roles":["Religious sister","Contemplative"],"recognition":"Canonised by Pope Francis in 2014.","summary":"Syro-Malabar religious sister of the Congregation of the Mother of Carmel, remembered for contemplative prayer and community life.","history":"Born Rosa Eluvathingal, she lived as a member of the Congregation of the Mother of Carmel. Her life is documented in ecclesial biographies and community records; devotional accounts should be labelled as such.","feast":"29 August","sources":[["Catholic Bishops Conference of India — Saints of India","https://cbci.in/"]]},{"name":"Augustine Thevarparampil","aliases":["Kunjachan","Blessed Augustine Kunjachan"],"dates":"1891 – 1973","origin":"Ramapuram, Kerala, India","traditions":["Roman Catholic","Syro-Malabar Catholic"],"era":"Modern","roles":["Blessed","Diocesan priest","Pastoral ministry"],"recognition":"Beatified in 2006 by Pope Benedict XVI; not canonised.","summary":"Indian Syro-Malabar priest known for pastoral work among marginalised communities in Kerala.","history":"Thevarparampil served in Ramapuram and became known as Kunjachan. This entry is labelled Blessed, not Saint, in accordance with his current Roman Catholic recognition.","feast":"16 October","sources":[["Vatican — Canonisations and beatifications","https://www.vatican.va/news_services/liturgy/saints/index_canoniz-beat_en.html"]]},{"name":"Rani Maria","aliases":["Mariam Vattalil","Blessed Rani Maria"],"dates":"1954 – 1995","origin":"Pulluvazhy, Kerala, India; mission in Madhya Pradesh","traditions":["Roman Catholic","Syro-Malabar Catholic"],"era":"Modern","roles":["Blessed","Franciscan Clarist missionary","Martyr"],"recognition":"Beatified in 2017; not canonised.","summary":"Indian Franciscan Clarist missionary murdered in Madhya Pradesh after working with poor rural communities.","history":"Born Mariam Vattalil, she served in northern India and worked with marginalised communities. Her murder in 1995 and subsequent beatification are documented; the social and political context should be included in a full biography.","feast":"25 February","sources":[["Catholic Bishops Conference of India — Saints of India","https://cbci.in/"]]},{"name":"Theophane Koodalloor","aliases":["Theophane"],"dates":"1913 – 1968","origin":"Kottapuram and Ponnurunni, Kerala, India","traditions":["Roman Catholic","Latin Catholic"],"era":"Modern","roles":["Venerable","Capuchin priest","Servant of God"],"recognition":"The Vatican authorised a decree recognising heroic virtues on 21 February 2026; this advances the cause but is not beatification or canonisation.","summary":"Indian Capuchin priest whose cause for sainthood advanced with the 2026 decree on heroic virtues.","history":"Born Michel Koodalloor on 20 July 1913, he died on 4 April 1968 in Ponnurunni, Kerala. The Holy See's 2026 decree recognised heroic virtues; the precise canonical stage should be checked against the official cause record.","feast":"Not established here; verify against the cause's official liturgical record","sources":[["Holy See — 2026 decrees","https://www.causesanti.va/it/archivio-del-dicastero-cause-santi/promulgazione-decreti/decreti-pubblicati-nel-2026.html"]]},{"name":"Oreste Marengo","aliases":["Oreste Marengo SDB"],"dates":"1906 – 1998","origin":"Diano d'Alba, Italy; Tura, India","traditions":["Roman Catholic"],"era":"Modern","roles":["Venerable","Salesian bishop","Missionary"],"recognition":"The Vatican authorised a decree recognising heroic virtues on 24 October 2026; not beatified or canonised.","summary":"Italian-born Salesian missionary bishop who served in northeastern India.","history":"Marengo served as apostolic administrator of Tura and worked in northeastern India. The 2026 decree recognised heroic virtues, a formal stage in a Catholic cause but not canonisation.","feast":"30 July (date of death; liturgical memorial not confirmed)","sources":[["Holy See Press Office — 24 October 2026 decree","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/10/24/261024d.html"]]},{"name":"Costantino Vendrame","aliases":["Constantino Vendrame"],"dates":"1893 – 1957","origin":"San Martino di Colle Umberto, Italy; Dibrugarh, India","traditions":["Roman Catholic"],"era":"Modern","roles":["Venerable","Salesian missionary"],"recognition":"The Vatican authorised a decree recognising heroic virtues on 22 May 2026; not beatified or canonised.","summary":"Italian Salesian priest whose missionary service took place in northeastern India.","history":"Vendrame was born on 27 August 1893 and died on 30 January 1957 in Dibrugarh. The 2026 Holy See decree recognised heroic virtues; it does not itself declare him Blessed or Saint.","feast":"30 January (date of death; liturgical memorial not confirmed)","sources":[["Holy See Press Office — 22 May 2026 decree","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/05/22/260522c.html"]]},{"name":"Maria Ignazia Isacchi","aliases":["Angela Caterina Isacchi"],"dates":"1857 – 1934","origin":"Stezzano and Seriate, Italy","traditions":["Roman Catholic"],"era":"Modern","roles":["Blessed","Religious founder"],"recognition":"Beatified on 10 October 2026; the Holy See had recognised a miracle attributed to her intercession earlier in 2026.","summary":"Italian religious founder of the Ursulines of the Sacred Heart of Jesus of Asola.","history":"Born Angela Caterina Isacchi, she founded the Ursulines of the Sacred Heart of Jesus of Asola. The Vatican records her beatification on 10 October 2026 and gives her memorial as 19 August.","feast":"19 August","sources":[["Holy See Dicastery — 2026 beatifications","https://www.causesanti.va/it/celebrazioni/beatificazioni/2026/10.html"]]},{"name":"Pedro de Corpa and companions","aliases":["Georgia Martyrs","Pedro de Corpa, Blas Rodríguez, Miguel de Añón, Antonio de Badajoz, Francisco de Veráscola"],"dates":"Died 1597","origin":"Spanish Franciscan missionaries in the Guale region of present-day Georgia, United States","traditions":["Roman Catholic"],"era":"Early modern","roles":["Blesseds","Franciscan missionaries","Martyrs","Collective commemoration"],"recognition":"Beatified on 31 October 2026; five Franciscan martyrs, not a single individual.","summary":"A group of five Spanish Franciscan missionaries killed in 1597 in the region of present-day Georgia.","history":"The Holy See names Pedro de Corpa, Blas Rodríguez de Cuacos, Miguel de Añón, Antonio de Badajoz and Francisco de Veráscola. Their mission took place among Guale communities; historical presentation should include Indigenous context and avoid treating later mission narratives as neutral accounts.","feast":"22 September","sources":[["Holy See Dicastery — Georgia Martyrs","https://www.causesanti.va/it/santi-e-beati/martiri-della-georgia.html"]]},{"name":"Augusto Rafael Ramírez Monasterio","aliases":["Augusto Ramírez Monasterio"],"dates":"1937 – 1983","origin":"Guatemala City, Guatemala","traditions":["Roman Catholic"],"era":"Modern","roles":["Blessed","Franciscan priest","Martyr"],"recognition":"Beatified on 7 November 2026 by Pope Leo XIV; not canonised.","summary":"Guatemalan Franciscan priest killed in 1983 after pastoral work and public denunciation of social injustice.","history":"The official Vatican biography records his birth on 5 November 1937 and death on 7 November 1983. The decree recognises martyrdom; he was beatified in Antigua, Guatemala, on 7 November 2026.","feast":"7 November","sources":[["Holy See Dicastery — official biography","https://www.causesanti.va/it/santi-e-beati/augusto-rafael-ramirez-monasterio.html"]]},{"name":"Francisco González de Córdova and 79 companions","aliases":["Martyrs of Santander"],"dates":"Died 1936–1937","origin":"Santander region, Spain","traditions":["Roman Catholic"],"era":"Modern","roles":["Blesseds","Martyrs","Collective commemoration"],"recognition":"Beatified on 7 November 2026; group of 80 Catholic clergy, religious, seminarians and laymen.","summary":"A collective group of 80 people killed during the Spanish Civil War-era religious persecution.","history":"The Holy See describes 67 diocesan priests, three Discalced Carmelite religious, three seminarians and seven laymen killed between August 1936 and August 1937. The record is collective; do not invent individual biographies for unnamed companions.","feast":"Date of martyrdom commemoration to be confirmed from the official liturgical calendar","sources":[["Holy See Dicastery — November 2026 beatifications","https://www.causesanti.va/it/celebrazioni/beatificazioni/2026/11.html"]]},{"name":"Ignacio Aláez Vaquero and 10 companions","aliases":["Martyrs of Spain beatified 28 November 2026"],"dates":"Died during the Spanish Civil War-era persecution","origin":"Spain","traditions":["Roman Catholic"],"era":"Modern","roles":["Blesseds","Martyrs","Collective commemoration"],"recognition":"Beatified on 28 November 2026; group of eleven, including seminarian Ignacio Aláez Vaquero.","summary":"A group of diocesan priests, seminarians and laypeople beatified for martyrdom.","history":"The Holy See's November 2026 record confirms the beatification of Ignacio Aláez Vaquero and ten companions. Individual details should be added only when verified from the cause's full official dossier.","feast":"28 November","sources":[["Holy See Dicastery — November 2026 beatifications","https://www.causesanti.va/it/celebrazioni/beatificazioni/2026/11.html"]]},{"name":"Jan Świerc and 8 companions","aliases":["Salesian martyrs of Poland"],"dates":"Died during the Second World War","origin":"Poland","traditions":["Roman Catholic"],"era":"Modern","roles":["Blesseds","Salesian priests","Martyrs","Collective commemoration"],"recognition":"Beatified on 6 June 2026; collective group of nine Salesian religious.","summary":"Nine Salesian priests who continued pastoral ministry despite Nazi persecution.","history":"The Holy See's 2026 beatification record identifies Jan Świerc and eight companions as Salesian priests killed in the context of Nazi persecution. Individual biographies require separate verification.","feast":"Date to be confirmed from official liturgical calendar","sources":[["Holy See Dicastery — beatifications","https://www.causesanti.va/it/celebrazioni/beatificazioni.html"]]},{"name":"Jan Bula and Václav Drbola","aliases":["Blesseds Jan Bula and Václav Drbola"],"dates":"Died 1952","origin":"Czechoslovakia","traditions":["Roman Catholic"],"era":"Modern","roles":["Blesseds","Diocesan priests","Martyrs"],"recognition":"Beatified on 6 June 2026; not canonised.","summary":"Two Czech diocesan priests killed under communist persecution.","history":"The Holy See records their beatification in 2026. Their cases belong to the history of church-state persecution in communist Czechoslovakia.","feast":"Date to be confirmed from official liturgical calendar","sources":[["Holy See Dicastery — beatifications","https://www.causesanti.va/it/celebrazioni/beatificazioni.html"]]},{"name":"Nazareno Lanciotti","aliases":["Blessed Nazareno Lanciotti"],"dates":"1940 – 2001","origin":"Rome, Italy; Jauru, Brazil","traditions":["Roman Catholic"],"era":"Modern","roles":["Blessed","Diocesan priest","Missionary","Martyr"],"recognition":"Beatified on 13 June 2026; not canonised.","summary":"Italian diocesan priest who served poor communities in Brazil and opposed exploitation and organised crime.","history":"Lanciotti's ministry in Brazil included social and pastoral work among vulnerable people. The Holy See records his beatification in 2026; further detail should be tied to the official cause documents.","feast":"13 June","sources":[["Holy See Dicastery — beatifications","https://www.causesanti.va/it/celebrazioni/beatificazioni.html"]]},{"name":"Francesco Saverio Trương Bửu Diệp","aliases":["Francis Xavier Truong Buu Diep","Father Diep"],"dates":"1897 – 1946","origin":"An Giang, Vietnam","traditions":["Roman Catholic"],"era":"Modern","roles":["Blessed","Diocesan priest","Martyr"],"recognition":"Beatified on 2 July 2026; not canonised.","summary":"Vietnamese Catholic priest remembered for his pastoral ministry and death while seeking the release of parishioners.","history":"The Holy See records his beatification in 2026. The account of his death includes his reported effort to negotiate for the safety of people detained with him; details should be presented with source attribution.","feast":"2 July","sources":[["Holy See Dicastery — beatifications","https://www.causesanti.va/it/celebrazioni/beatificazioni.html"]]},{"name":"Fulton J. Sheen","aliases":["Fulton John Sheen","Archbishop Fulton Sheen"],"dates":"1895 – 1979","origin":"El Paso, Illinois, United States","traditions":["Roman Catholic"],"era":"Modern","roles":["Blessed","Archbishop","Television evangelist","Theologian"],"recognition":"Beatified on 24 September 2026; not canonised.","summary":"American Catholic archbishop, preacher and television broadcaster known for communicating Christian teaching to a broad audience.","history":"Sheen taught theology, served as a bishop and became widely known through radio and television. The 2026 beatification is a formal Catholic recognition, distinct from canonisation.","feast":"9 December","sources":[["Holy See Dicastery — beatifications","https://www.causesanti.va/it/celebrazioni/beatificazioni.html"]]},{"name":"Ubaldo Marchioni","aliases":["Blessed Ubaldo Marchioni"],"dates":"Died 1944","origin":"Casaglia, Italy","traditions":["Roman Catholic"],"era":"Modern","roles":["Blessed","Diocesan priest","Martyr"],"recognition":"Beatified on 27 September 2026; not canonised.","summary":"Italian parish priest killed during the Nazi massacre at Monte Sole in 1944.","history":"The Holy See's record describes Marchioni as carrying the Eucharist and sheltering people during the massacre. His case is part of the history of civilian and religious victims of wartime atrocities.","feast":"29 September (date associated with death; confirm liturgical observance)","sources":[["Holy See Dicastery — beatifications","https://www.causesanti.va/it/celebrazioni/beatificazioni.html"]]}]);
  const additionalResearchProfiles = [{"name":"Pachomius of Tabennisi","aliases":["Pachomius the Great","Abba Pachomius"],"dates":"c. 292–346 CE","origin":"Upper Egypt; associated with Tabennisi near modern Faw","traditions":["Coptic Orthodox","Roman Catholic","Eastern Orthodox"],"era":"Late Antiquity","roles":["Monastic founder","Abbot","Saint"],"recognition":"Venerated in Coptic and other historic Christian traditions; known as a foundational organiser of communal monasticism.","summary":"Egyptian Christian ascetic whose organised communities helped establish cenobitic, or communal, monastic life.","history":"The Coptic Orthodox Church dates his first organised community at Tabennisi to around 318. The Pachomian model joined prayer, work, common discipline, Scripture and mutual service under a shared rule. The Dictionary of African Christian Biography relates his conversion to the charity shown by Christians while he was a conscript in the Roman army. Precise details of the early life depend on ancient biographical traditions.","feast":"Commemorations vary by church calendar; the imported Coptic calendar records 14 Paremhat.","sources":[["Coptic Orthodox Church — Coptic Monasticism","https://copticorthodox.church/en/coptic-church/coptic-monasticism/"],["Dictionary of African Christian Biography — Pachomius","https://dacb.org/stories/egypt/pachomius/"]]},{"name":"Macarius the Great","aliases":["Macarius the Egyptian","Abba Macarius"],"dates":"c. 300–390 CE","origin":"Egypt; associated with Scetis (Wadi al-Natrun)","traditions":["Coptic Orthodox","Eastern Orthodox","Roman Catholic"],"era":"Late Antiquity","roles":["Desert Father","Monastic","Abbot","Saint"],"recognition":"Venerated in Coptic and other historic Christian traditions.","summary":"A leading Egyptian desert monastic whose community helped make Scetis one of the formative centres of Christian ascetic life.","history":"The Coptic Orthodox Church places his move to Scetis around the middle of the fourth century and describes disciples gathering around him. His reputation is preserved in collections of Desert Father sayings and later hagiographical accounts. Details such as his exact birth place and chronology vary among sources and should not be treated as certain.","feast":"Commemorations differ among calendars; the Coptic calendar includes 27 Baramhat.","sources":[["Coptic Orthodox Church — Coptic Monasticism","https://copticorthodox.church/en/coptic-church/coptic-monasticism/"],["Coptic Orthodox Diocese of New York & New England — Desert Fathers","https://nynecopts.org/new-to-orthodoxy"]]},{"name":"Shenoute of Atripe","aliases":["Shenoute the Archimandrite","Shenouda"],"dates":"c. 348–466 CE (chronology varies in scholarship)","origin":"Atripe, Upper Egypt","traditions":["Coptic Orthodox","Oriental Orthodox"],"era":"Late Antiquity","roles":["Monastic founder","Abbot","Coptic author","Saint"],"recognition":"A major saint and monastic father in the Coptic Orthodox tradition.","summary":"Abbot, reformer and prolific Coptic writer who led a large monastic federation in Upper Egypt and became one of the most influential authors of Coptic Christianity.","history":"The Claremont Coptic Encyclopedia describes Shenoute as the third leader of a community founded by his uncle Pgol and notes that under his leadership it developed into interconnected male and female monastic communities. His surviving Coptic writings are major sources for late antique Egyptian Christianity. Older ecclesiastical summaries give differing life dates; modern scholarship often places him in the late fourth to mid-fifth centuries.","feast":"Coptic commemoration: 7 Abib; calendars differ.","sources":[["Claremont Coptic Encyclopedia — Shenoute: Update","https://ccdl.claremont.edu/digital/api/collection/cce/id/2178/download"],["Coptic Orthodox Church — Coptic History","https://copticorthodox.church/en/coptic-church/coptic-history/"]]},{"name":"Bishoy of Scetis","aliases":["Pishoy","Bishoi","The Beloved of Our Good Saviour"],"dates":"c. 320–417 CE (traditional dates)","origin":"Egypt; Wilderness of Scetis","traditions":["Coptic Orthodox"],"era":"Late Antiquity","roles":["Desert Father","Monastic","Hermit","Saint"],"recognition":"Venerated as a saint in the Coptic Orthodox Church.","summary":"Egyptian desert monk remembered for a long ascetic life in the Wilderness of Scetis and for the monastic community associated with his name.","history":"The Coptic Orthodox Church's historical overview describes Bishoy as living as a solitary in the Wilderness of Sheheet for approximately 57 years. The precise chronology and many personal anecdotes belong to the hagiographical tradition; they should be distinguished from independently datable evidence.","feast":"Coptic commemoration: 8 Abib; local observances may differ.","sources":[["Coptic Orthodox Church — Coptic History","https://copticorthodox.church/en/coptic-church/coptic-history/"],["Coptic Synaxarium","https://copticchurch.net/synaxarium/all/en"]]},{"name":"Arsenius the Great","aliases":["Arsenius of Scetis","Abba Arsenius"],"dates":"c. 354–449/450 CE","origin":"Rome; later Egypt and the Egyptian desert","traditions":["Coptic Orthodox","Eastern Orthodox","Roman Catholic"],"era":"Late Antiquity","roles":["Desert Father","Monastic","Teacher","Saint"],"recognition":"Venerated in Coptic and other historic Christian traditions.","summary":"A late antique ascetic remembered as a teacher of the desert tradition and associated with the formation of Christian monastic spirituality.","history":"The Coptic Orthodox historical overview gives dates of 354–445 and associates him with the education of the imperial sons Arcadius and Honorius before his ascetic life in Egypt. Accounts of his court service and withdrawal are transmitted through later monastic biographies and sayings collections, so details should be read as ancient Christian tradition rather than modern contemporary documentation.","feast":"Commemorations vary by calendar; the Coptic Synaxarium records a feast in the Coptic year.","sources":[["Coptic Orthodox Church — Coptic History","https://copticorthodox.church/en/coptic-church/coptic-history/"],["Coptic Synaxarium","https://copticchurch.net/synaxarium/all/en"]]},{"name":"Cyril of Thessalonica","aliases":["Constantine the Philosopher","Cyril the Philosopher","Equal-to-the-Apostles Cyril"],"dates":"c. 827–869 CE","origin":"Thessalonica, Byzantine Empire","traditions":["Eastern Orthodox","Roman Catholic"],"era":"Medieval","roles":["Missionary","Scholar","Translator","Saint"],"recognition":"Venerated as a saint in Eastern Orthodox and Roman Catholic traditions; commemorated with his brother Methodius.","summary":"Byzantine missionary and scholar who, with his brother Methodius, helped develop the literary and liturgical foundations of Slavic Christianity.","history":"Academic research identifies the brothers as missionaries who promoted Slavic literacy and worship. Cyril is associated with the creation of the Glagolitic script and translation work into Old Church Slavonic. The details of the alphabet's development and the brothers' precise roles are subjects of historical scholarship; Cyril died in Rome in 869 after the mission to Moravia.","feast":"14 February in the Roman Catholic calendar; 11 May in some Orthodox calendars, with Methodius.","sources":[["Ss. Cyril and Methodius University research — Appellations and Titles","https://repository.ukim.mk/bitstreams/916a2cc7-6a4a-4a03-986c-f2bff229c7d4/download"],["Oxford Reference — Cyril and Methodius","https://www.oxfordreference.com/"]]},{"name":"Methodius of Thessalonica","aliases":["Methodius the Apostle to the Slavs","Equal-to-the-Apostles Methodius"],"dates":"c. 815–885 CE","origin":"Thessalonica, Byzantine Empire; mission in Central Europe and Moravia","traditions":["Eastern Orthodox","Roman Catholic"],"era":"Medieval","roles":["Missionary","Archbishop","Translator","Saint"],"recognition":"Venerated as a saint in Eastern Orthodox and Roman Catholic traditions.","summary":"Missionary and church leader who worked with his brother Cyril in translating Christian texts and establishing Slavic-language worship and instruction.","history":"After Cyril's death, Methodius continued the mission among Slavic peoples and served as archbishop in the region of Pannonia and Moravia. His work faced political and ecclesiastical opposition. Scholarly accounts stress the importance of the brothers' translation and educational activity while noting that later national traditions sometimes simplify the complex politics of their mission.","feast":"6 April in the Roman Catholic calendar; Orthodox commemorations often share 11 May with Cyril.","sources":[["Ss. Cyril and Methodius University research — Appellations and Titles","https://repository.ukim.mk/bitstreams/916a2cc7-6a4a-4a03-986c-f2bff229c7d4/download"],["Oxford Reference — Cyril and Methodius","https://www.oxfordreference.com/"]]},{"name":"Clement of Ohrid","aliases":["Kliment Ohridski","Clement the Wonderworker"],"dates":"c. 840–916 CE (dates approximate)","origin":"Origin disputed; major ministry in the Ohrid region","traditions":["Eastern Orthodox"],"era":"Medieval","roles":["Bishop","Missionary","Teacher","Writer","Saint"],"recognition":"Venerated as a saint in Eastern Orthodox churches, especially in the Slavic Christian world.","summary":"A leading disciple of Cyril and Methodius who helped build Slavic Christian education and literary culture in the Ohrid region.","history":"Clement worked among the Slavic communities after the expulsion of the Cyrillo-Methodian mission from Moravia. He became bishop and is associated with the Ohrid literary and educational tradition. Academic research cautions that his precise ethnic origin and some biographical details remain unresolved; his historical importance as a teacher and church organiser is much clearer.","feast":"25 November in several Orthodox calendars; dates vary.","sources":[["European Journal of Science and Theology — The Issue of the Origin of St Clement and St Naum","https://www.ejst.tuiasi.ro/Files/68/13_Ivanic.pdf"],["Ss. Cyril and Methodius University research","https://repository.ukim.mk/bitstreams/916a2cc7-6a4a-4a03-986c-f2bff229c7d4/download"]]},{"name":"Naum of Ohrid","aliases":["Saint Naum","Naum of Preslav-Ohrid"],"dates":"Died c. 910 CE","origin":"Origin uncertain; active in Bulgaria and the Ohrid region","traditions":["Eastern Orthodox"],"era":"Medieval","roles":["Monastic","Missionary","Teacher","Writer","Saint"],"recognition":"Venerated as a saint in Eastern Orthodox churches, especially in the Balkans.","summary":"A disciple of Cyril and Methodius who helped continue Slavic Christian education and monastic life in the Ohrid region.","history":"Research on the Cyrillo-Methodian disciples identifies Naum as a leading figure in the Pliska and Preslav literary environment before he continued work in the Ohrid region. A scholarly foundation account states that he founded a monastery beside Lake Ohrid around 905 and died there around 910. His exact origin remains uncertain, and later accounts of his life should be distinguished from contemporary evidence.","feast":"23 December in some Orthodox calendars; other local commemorations occur.","sources":[["Fondacija VRL — Saint Naum","https://fondacijavrl.org/en/saint-naum/"],["European Journal of Science and Theology — Clement and Naum","https://www.ejst.tuiasi.ro/Files/68/13_Ivanic.pdf"]]},{"name":"Euthymius of Tarnovo","aliases":["Patriarch Euthymius of Bulgaria","Euthymius of Bulgaria"],"dates":"c. 1320/1330–1402/1404 (dates uncertain)","origin":"Tarnovo, Second Bulgarian Empire","traditions":["Eastern Orthodox"],"era":"Medieval","roles":["Patriarch","Theologian","Writer","Monastic","Saint"],"recognition":"Venerated as a saint in the Bulgarian Orthodox tradition.","summary":"The last patriarch of the medieval Bulgarian Empire and a major scholar, editor and hagiographer associated with the Tarnovo literary school.","history":"Research describes Euthymius as a leading Bulgarian intellectual who revised liturgical texts, wrote original works and composed lives of saints. After Tarnovo fell to Ottoman forces in 1393, he was deposed and exiled, traditionally to the Bachkovo Monastery. A Bulgarian National Bank historical note stresses that the surviving factual record is sparse and gives birth and death ranges rather than exact dates.","feast":"20 January in the Bulgarian Orthodox calendar.","sources":[["Bulgarian National Bank — Saint Patriarch Euthymius (PDF)","https://www.bnb.bg/bnbweb/groups/public/documents/bnb_pressrelease/pr_20251121_100lv_a2_en.pdf"],["David Marshall Lang — The Bulgarians","https://www.promacedonia.org/en/dlb/dlb_c.htm"]]},{"name":"Enravota","aliases":["Boyan","Enravota the Martyr"],"dates":"9th century; traditionally c. 833 CE death","origin":"First Bulgarian Empire","traditions":["Eastern Orthodox"],"era":"Medieval","roles":["Martyr","Prince","Saint"],"recognition":"Commemorated by the Bulgarian Orthodox Church; the early history of his cult is debated by modern scholarship.","summary":"A prince of the First Bulgarian Empire remembered in Orthodox tradition as an early Bulgarian Christian martyr.","history":"A 2023 scholarly study examines the uncertain early evidence for Enravota's cult and asks whether his veneration can be traced securely to the medieval period. The traditional account says he was executed after embracing Christianity, but the evidence is fragmentary and the development of his cult should not be presented as uncontested fact.","feast":"28 March in the Bulgarian Orthodox calendar.","sources":[["Palaeobulgarica — The “Invention” of the Holy Martyr Enravota","https://palaeobulgarica.eu/en/848/invention-holy-martyr-enravota"],["Bulgarian Orthodox calendar listing","https://stdimitar.org/?page_id=98"]]}];
  const normalizeAdditional = value => String(value).toLowerCase().replace(/^st\.?\s*/,'').replace(/[.,]/g,'').replace(/\s+/g,' ').trim();
  const existingNames = new Set(records.flatMap(r => [r.name,...(r.aliases||[])].map(normalizeAdditional)));
  records.push(...additionalResearchProfiles.filter(r => !existingNames.has(normalizeAdditional(r.name))));
  const finalResearchProfiles = [{"name":"Gregory the Illuminator","aliases":["Gregory of Armenia","Grigor Lusavorich"],"dates":"Traditionally c. 257–331/332 CE; dates disputed","origin":"Armenia; associated with Caesarea in Cappadocia and Vagharshapat","traditions":["Armenian Apostolic","Roman Catholic","Eastern Orthodox"],"era":"Late Antiquity","roles":["Bishop","Missionary","Evangeliser","Saint"],"recognition":"Foundational saint of the Armenian Apostolic Church; venerated across several Christian traditions.","summary":"The missionary bishop remembered in Armenian tradition for leading the conversion of the Armenian kingdom to Christianity in the early fourth century and establishing its episcopal leadership.","history":"Armenian tradition associates Gregory with the conversion of King Tiridates III and the establishment of the church at Vagharshapat, later known as Etchmiadzin. The Vatican's historical commemoration describes his episcopal ordination at Caesarea and his work with Tiridates. Much of the detailed narrative comes through the History of the Armenians attributed to Agathangelos, a text compiled in the fifth century and combining historical memory, hagiography and theological narrative; dates and individual episodes therefore remain debated.","feast":"Commemorations vary; the Armenian Apostolic Church observes a multi-day feast.","sources":[["Vatican — 1700th anniversary of the Baptism of Armenia","https://www.vatican.va/content/john-paul-ii/en/apost_letters/2001/documents/hf_jp-ii_apl_20010217_battesimo-armenia.html"],["BiblicalTraining — Gregory the Illuminator and Agathangelos","https://www.biblicaltraining.org/library/gregory-the-illuminator"]]},{"name":"Mesrop Mashtots","aliases":["Saint Mesrop","Mesrob Mashtots"],"dates":"c. 362–440 CE","origin":"Taron, Armenia; active in the Armenian kingdom","traditions":["Armenian Apostolic"],"era":"Late Antiquity","roles":["Monk","Teacher","Scholar","Translator","Saint"],"recognition":"Venerated as a saint in the Armenian Apostolic Church.","summary":"Armenian monk and scholar associated with the creation of the Armenian alphabet around 404–406, enabling a major translation and literary movement.","history":"Encyclopaedia Iranica identifies the Life of Mashtots by his disciple Koriwn, written around 443–451, as the principal early source. Mashtots served at the Arsacid court before turning to religious life. With the support of Catholicos Sahak and King Vramshapuh, he developed an alphabet that enabled Scripture and other works to be translated into Classical Armenian. The alphabet's impact on Armenian literature, theology and cultural identity was profound.","feast":"Commemorated in the Armenian Apostolic calendar; date varies by calendar.","sources":[["Encyclopaedia Iranica — Mesrop Maštocʿ","https://www.iranicaonline.org/articles/mesrop-mastoc%CA%BF/"]]},{"name":"Gregory of Narek","aliases":["Grigor Narekatsi","Gregory Narekatsi"],"dates":"c. 950–1003/1005 CE","origin":"Narek, historic Armenian district of Andzevatsik (now in eastern Turkey)","traditions":["Armenian Apostolic","Roman Catholic"],"era":"Medieval","roles":["Monk","Abbot","Mystic","Poet","Doctor of the Church"],"recognition":"Venerated in the Armenian Apostolic Church; proclaimed a Doctor of the Church by Pope Francis in 2015.","summary":"Armenian monk, theologian and poet whose Book of Lamentations became a landmark of Armenian mystical and devotional literature.","history":"Gregory entered Narek Monastery, studied and taught there, and served as a priest and abbot. His celebrated Book of Lamentations, completed around 1003, consists of 95 prayer-poems. The USCCB biography places his birth around 950 and death around 1005; the Library of Congress describes his manuscript legacy and major works. His life details are relatively sparse compared with the extensive literary legacy he left.","feast":"27 February in the Roman Catholic calendar; Armenian observance differs.","sources":[["USCCB — Saint Gregory of Narek","https://www.usccb.org/prayer-worship/liturgical-year/saint-gregory-of-narek"],["Library of Congress — Gregory of Narek manuscript collection","https://www.loc.gov/item/77971104/"]]},{"name":"Nerses IV Shnorhali","aliases":["Nerses the Graceful","Nerses Shnorhali"],"dates":"1102–1173 CE","origin":"Armenian Cilicia; associated with Hromgla and the Armenian Catholicate","traditions":["Armenian Apostolic"],"era":"Medieval","roles":["Catholicos","Bishop","Theologian","Hymnographer","Poet","Saint"],"recognition":"Venerated as a saint and major teacher in the Armenian Apostolic Church.","summary":"Armenian Catholicos, theologian, poet and hymnographer known for pastoral writings and efforts toward Christian unity.","history":"Born into the Bahlavuni family, Nerses was educated in Scripture and biblical interpretation and became a close adviser to his brother Catholicos Gregory III before succeeding him. His writings include theological, pastoral and poetic works. The Armenian diocesan biography records his education, ecclesiastical career and literary interests; exact details of his early chronology and the interpretation of his ecumenical projects require specialist study.","feast":"Commemorated in the Armenian Apostolic calendar; date varies.","sources":[["Armenian Diocese — St. Nerses Shnorhali","https://arar.sci.am/Content/370076/Diocese.pdf"]]},{"name":"Täklä Haymanot of Ethiopia","aliases":["Tekle Haymanot","Takla Haymanot"],"dates":"Traditionally c. 1215–1313 CE; details vary by hagiographic tradition","origin":"Šäwa (Shoa), Ethiopia; associated with Däbrä Libanos","traditions":["Ethiopian Orthodox Tewahedo"],"era":"Medieval","roles":["Monk","Abbot","Missionary","Monastic founder","Saint"],"recognition":"One of the most widely venerated Ethiopian Orthodox saints; associated with the foundation of Däbrä Libanos.","summary":"Ethiopian monk and monastic leader whose community at Däbrä Asbo, later Däbrä Libanos, became a major centre of teaching and monastic expansion in Šäwa.","history":"The Dictionary of African Christian Biography describes his education at Däbrä Hayq and Däbrä Damo, his return to Šäwa, preaching and establishment of a monastic community. It also warns that many legendary stories accumulated around his name, including claims about the political transition of 1270. His Gädl (saint's life) is an important source for Ethiopian religious memory but must be read critically as hagiography.","feast":"24 Nähasé in the Ethiopian calendar (date conversion varies by year).","sources":[["Dictionary of African Christian Biography — Täklä-Haymanot","https://dacb.org/stories/ethiopia/takla2-haymanot/"],["Cambridge University Press — Hagiographies and the History of Medieval Ethiopia","https://www.cambridge.org/core/journals/history-in-africa/article/hagiographies-and-the-history-of-medieval-ethiopia/76F8CABFAA550B76813084B010D89678"]]},{"name":"Ewostatewos of Ethiopia","aliases":["Eustathius of Ethiopia","Maʿeqaba Egziʾ"],"dates":"c. 1273–1352 CE","origin":"Tigray, Ethiopia; associated with Däbrä Ṣärabi","traditions":["Ethiopian Orthodox Tewahedo"],"era":"Medieval","roles":["Monk","Monastic leader","Teacher","Saint"],"recognition":"Venerated in the Ethiopian Orthodox Tewahedo Church; associated with the Ewostathian monastic movement.","summary":"Influential Ethiopian monastic leader known for his strict observance of the Sabbath and for forming a network of disciples and monasteries.","history":"The Encyclopaedia Aethiopica identifies his birth name as Maʿeqaba Egziʾ and dates his life approximately 1273–1352. He was educated by his maternal uncle, entered monastic life as a youth and became a prominent teacher. His Sabbath observance generated a major ecclesiastical controversy. His biography survives through later Ethiopian hagiographic sources, which must be assessed alongside modern historical scholarship.","feast":"18 Mäskäräm in the Ethiopian calendar.","sources":[["Encyclopaedia Aethiopica — Ewosṭatewos","https://www.habeshahistory.com/encyclopedia/ewostatewos-p0504-a-y1874-v2"],["Claremont Coptic Encyclopedia — Ewostatewos bibliography and tradition","https://ccdl.claremont.edu/digital/api/collection/cce/id/840/download"]]},{"name":"Samuel of Waldebba","aliases":["Abba Samuel of Waldebba","Samuʾel of Waldǝbba"],"dates":"Flourished 14th–early 15th century CE","origin":"Traditionally born at Aksum; associated with Waldebba, Ethiopia","traditions":["Ethiopian Orthodox Tewahedo"],"era":"Late Medieval","roles":["Monk","Hermit","Monastic founder","Saint"],"recognition":"One of the celebrated Ethiopian Orthodox saints; traditionally linked with the Waldebba monastic complex.","summary":"Ethiopian ascetic remembered for his association with the monastic landscape of Waldebba, a major centre of eremitic life.","history":"The Encyclopaedia Aethiopica identifies Samuel as a celebrated saint active in the fourteenth and early fifteenth centuries and notes that his name is traditionally connected with the foundation of the Waldebba monastic complex. The principal source is a short fifteenth-century Vita. The account says he was born at Aksum, but details should be attributed to this later hagiographic source rather than treated as contemporary documentation.","feast":"Ethiopian calendar commemoration; exact Gregorian conversion varies.","sources":[["Encyclopaedia Aethiopica — Samuel of Waldebba","https://www.habeshahistory.com/encyclopedia/samu-el-of-waldebba-p0543-a-y5059-v4"]]},{"name":"Jacob of Serugh","aliases":["Mar Jacob of Serugh","Jacob of Batnan"],"dates":"c. 451–521 CE","origin":"Serugh region, northern Mesopotamia; bishop of Batnan","traditions":["Syriac Orthodox","Maronite","Church of the East (historical literary reception)"],"era":"Late Antiquity","roles":["Bishop","Theologian","Poet","Homilist","Saint"],"recognition":"Venerated in Syriac Christian traditions; his liturgical and literary reception differs among churches.","summary":"One of the greatest Syriac metrical homilists, renowned for thousands of verse homilies on biblical, theological and saintly subjects.","history":"Jacob studied in the Syriac-speaking world and served as a chorepiscopus before becoming bishop of Batnan in 519. He died in 521. Modern scholarship has shown that manuscript discoveries changed scholarly assessments of his Christological positions; his writings must be read within the theological debates of the late fifth and early sixth centuries rather than assigned simplistic later labels.","feast":"Commemorations vary among Syriac calendars.","sources":[["Cambridge University Press — Manuscript Discoveries and Debates: Jacob of Serugh","https://www.cambridge.org/core/journals/harvard-theological-review/article/abs/manuscript-discoveries-and-debates-over-orthodoxy-in-early-christian-studies-the-case-of-the-syriac-poettheologian-jacob-of-serugh/DD876270B0760B42D56F21885F350787"],["Assyria Living Archive — Jacob of Serugh","https://www.assyrialivingarchive.org/articles/reference-jacob-of-serugh/"]]},{"name":"Abba Zämikaʾel Arägawi","aliases":["Za-Mikael Arägawi","Aragawi","Abba Arägawi"],"dates":"Traditionally 5th–6th century CE; exact dates unknown","origin":"Aksumite Ethiopia; associated with Däbrä Damo in Tigray","traditions":["Ethiopian Orthodox Tewahedo"],"era":"Late Antiquity (traditional dating)","roles":["Monk","Missionary","Monastic founder","One of the Nine Saints"],"recognition":"Venerated in Ethiopian Orthodox tradition as one of the Nine Saints.","summary":"An Ethiopian Orthodox saint traditionally remembered as a leading member of the Nine Saints and founder of the monastery at Däbrä Damo.","history":"The Encyclopaedia Aethiopica places the Nine Saints in the traditional account of the spread of monasticism in Aksum in the late fifth or early sixth century. Arägawi is associated with Däbrä Damo. The earliest surviving hagiographies were written centuries after the period they describe, and no contemporary evidence establishes his personal biography or exact origins. His profile therefore records the tradition, not a fully recoverable modern biography.","feast":"14 Ṭəqəmt in the Ethiopian calendar.","sources":[["Encyclopaedia Aethiopica — Nine Saints","https://www.habeshahistory.com/encyclopedia/nine-saints-p1215-b-y0936-v3"],["Library of Congress — Nine Saints calendar names and traditions","https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/22/00/19/51/2022001951/2022001951.pdf"]]},{"name":"Abba Gärima","aliases":["Abba Garima","Yeshaq of Ethiopia","Isaac of Garima"],"dates":"Traditionally 5th–6th century CE; exact dates unknown","origin":"Aksumite Ethiopia; associated with the monastery of Madara / Abba Garima","traditions":["Ethiopian Orthodox Tewahedo"],"era":"Late Antiquity (traditional dating)","roles":["Monk","Missionary","Monastic founder","One of the Nine Saints"],"recognition":"Venerated in Ethiopian Orthodox tradition as one of the Nine Saints.","summary":"A saint of the Ethiopian Orthodox tradition associated with the Nine Saints and with the monastery and manuscript heritage bearing his name.","history":"The Encyclopaedia Aethiopica lists Gärima among the Nine Saints and identifies a fifteenth-century Vita as one of the important hagiographic sources for the group. The tradition associates him with the foundation of a monastery. The famous Garima Gospels are linked by tradition to him, but the precise historical relationship between the saint and the manuscripts should not be overstated without specialist manuscript evidence.","feast":"17 Säne in the Ethiopian calendar.","sources":[["Encyclopaedia Aethiopica — Nine Saints","https://www.habeshahistory.com/encyclopedia/nine-saints-p1215-b-y0936-v3"],["Dictionary of African Christian Biography — Guba and Nine Saints references","https://dacb.org/stories/ethiopia/guba/"]]},{"name":"Abba Päntälewon","aliases":["Pantelewon","Pantaleon of Ethiopia"],"dates":"Traditionally 5th–6th century CE; exact dates unknown","origin":"Aksumite Ethiopia; associated with a monastic community near Aksum","traditions":["Ethiopian Orthodox Tewahedo"],"era":"Late Antiquity (traditional dating)","roles":["Monk","Missionary","Monastic founder","One of the Nine Saints"],"recognition":"Venerated in Ethiopian Orthodox tradition as one of the Nine Saints.","summary":"A member of the traditional Nine Saints, remembered in Ethiopian hagiography as a monastic founder and teacher.","history":"The Encyclopaedia Aethiopica identifies Päntälewon among the Nine Saints and notes that one of the earliest surviving Acts associated with the group is his fourteenth-century hagiography. Traditions connect him with a monastery near Aksum. The source material is much later than the period attributed to him, so specific life events and origins remain uncertain.","feast":"6 Ṭəqəmt in the Ethiopian calendar.","sources":[["Encyclopaedia Aethiopica — Nine Saints","https://www.habeshahistory.com/encyclopedia/nine-saints-p1215-b-y0936-v3"]]},{"name":"Abba Afṣe","aliases":["Abba Afse","Afse of Ethiopia"],"dates":"Traditionally 5th–6th century CE; exact dates unknown","origin":"Traditionally associated with Asia Minor and the Aksumite region of Ethiopia","traditions":["Ethiopian Orthodox Tewahedo"],"era":"Late Antiquity (traditional dating)","roles":["Monk","Missionary","Monastic founder","One of the Nine Saints"],"recognition":"Venerated in Ethiopian Orthodox tradition as one of the Nine Saints.","summary":"A member of the traditional Nine Saints, associated in Ethiopian sources with the spread of monastic Christianity and a church near Yeha.","history":"The Encyclopaedia Aethiopica includes Afṣe in the traditional Nine Saints list and notes that the surviving Acts attributed to him belong to later periods. A modern scholarly treatment cautions that the group’s origins and identities cannot be securely reconstructed from contemporary evidence. The association with Yeha belongs to Ethiopian ecclesiastical tradition.","feast":"29 Gǝnbot in the Ethiopian calendar.","sources":[["Encyclopaedia Aethiopica — Nine Saints","https://www.habeshahistory.com/encyclopedia/nine-saints-p1215-b-y0936-v3"],["Library of Congress — Nine Saints and commemorations","https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/22/00/19/51/2022001951/2022001951.pdf"]]},{"name":"Abba Guba","aliases":["Guba of Ethiopia","Abba Gubba"],"dates":"Traditionally 5th–6th century CE; exact dates unknown","origin":"Traditionally from Cilicia; associated with the Aksumite region of Ethiopia","traditions":["Ethiopian Orthodox Tewahedo"],"era":"Late Antiquity (traditional dating)","roles":["Monk","Missionary","One of the Nine Saints"],"recognition":"Venerated in Ethiopian Orthodox tradition as one of the Nine Saints.","summary":"An Ethiopian Orthodox saint traditionally counted among the Nine Saints and associated with the early spread of monastic life in the Aksumite kingdom.","history":"The Dictionary of African Christian Biography says Guba reputedly came from Cilicia, spent time with Abba Päntälewon and later went into the desert of Bäräka. The same source notes manuscript confusion in which Guba and Afṣe sometimes appear as a group of ninety saints. These details derive from later hagiographic traditions and should not be presented as contemporary biography.","feast":"Commemorated with Afṣe on 29 Genbot in the Ethiopian calendar.","sources":[["Dictionary of African Christian Biography — Guba","https://dacb.org/stories/ethiopia/guba/"],["Encyclopaedia Aethiopica — Nine Saints","https://www.habeshahistory.com/encyclopedia/nine-saints-p1215-b-y0936-v3"]]},{"name":"Abba Alef","aliases":["Alef of Ethiopia","Abba ʾAlef"],"dates":"Traditionally 5th–6th century CE; exact dates unknown","origin":"Traditionally associated with Caesarea and the Aksumite region of Ethiopia","traditions":["Ethiopian Orthodox Tewahedo"],"era":"Late Antiquity (traditional dating)","roles":["Monk","Missionary","Monastic founder","One of the Nine Saints"],"recognition":"Venerated in Ethiopian Orthodox tradition as one of the Nine Saints.","summary":"A figure in the Ethiopian Orthodox tradition of the Nine Saints, traditionally associated with the foundation of a monastery at Behzā.","history":"The Encyclopaedia Aethiopica includes Alef in the traditional list and notes that the group is known chiefly through hagiographic texts written centuries after the period to which the saints are assigned. Later lists differ in names and spellings. The specific foundation tradition for Alef should be treated as a church memory rather than a securely documented contemporary event.","feast":"11 Mäggabit in the Ethiopian calendar.","sources":[["Encyclopaedia Aethiopica — Nine Saints","https://www.habeshahistory.com/encyclopedia/nine-saints-p1215-b-y0936-v3"],["Library of Congress — Nine Saints and commemorations","https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/22/00/19/51/2022001951/2022001951.pdf"]]},{"name":"Abba Yəmʿata","aliases":["Yemata","Yem'ata of Ethiopia"],"dates":"Traditionally 5th–6th century CE; exact dates unknown","origin":"Aksumite Ethiopia; associated with Garʿalta in Tigray","traditions":["Ethiopian Orthodox Tewahedo"],"era":"Late Antiquity (traditional dating)","roles":["Monk","Missionary","Monastic founder","One of the Nine Saints"],"recognition":"Venerated in Ethiopian Orthodox tradition as one of the Nine Saints.","summary":"An Ethiopian Orthodox saint traditionally associated with the Nine Saints and with a monastery in the Garʿalta region.","history":"The Encyclopaedia Aethiopica includes Yəmʿata in the traditional Nine Saints list and notes that the hagiographic record for several members is late and uneven. The monastery association is part of Ethiopian tradition; contemporary evidence for his personal chronology and origins is not available.","feast":"18 Ṭəqəmt in the Ethiopian calendar.","sources":[["Encyclopaedia Aethiopica — Nine Saints","https://www.habeshahistory.com/encyclopedia/nine-saints-p1215-b-y0936-v3"],["Library of Congress — Nine Saints and commemorations","https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/22/00/19/51/2022001951/2022001951.pdf"]]},{"name":"Abba Liqanos","aliases":["Likānos","Likanos of Ethiopia"],"dates":"Traditionally 5th–6th century CE; exact dates unknown","origin":"Aksumite Ethiopia; associated with Däbrä Qwänäṣel","traditions":["Ethiopian Orthodox Tewahedo"],"era":"Late Antiquity (traditional dating)","roles":["Monk","Missionary","Monastic founder","One of the Nine Saints"],"recognition":"Venerated in Ethiopian Orthodox tradition as one of the Nine Saints.","summary":"A member of the traditional Nine Saints, associated with the establishment of a monastic centre in the Aksumite region.","history":"The Encyclopaedia Aethiopica and Library of Congress materials list Liqanos among the Nine Saints and preserve a monastery association. The available evidence is mediated through later Ethiopian hagiography and calendar traditions. No contemporary biography or secure life dates are known.","feast":"28 Ḫəḍar in the Ethiopian calendar.","sources":[["Encyclopaedia Aethiopica — Nine Saints","https://www.habeshahistory.com/encyclopedia/nine-saints-p1215-b-y0936-v3"],["Library of Congress — Nine Saints and commemorations","https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/22/00/19/51/2022001951/2022001951.pdf"]]},{"name":"Abba Ṣəḥma","aliases":["Sehma","Sihima of Ethiopia"],"dates":"Traditionally 5th–6th century CE; exact dates unknown","origin":"Traditionally associated with Antioch and the Aksumite region of Ethiopia","traditions":["Ethiopian Orthodox Tewahedo"],"era":"Late Antiquity (traditional dating)","roles":["Monk","Missionary","Monastic founder","One of the Nine Saints"],"recognition":"Venerated in Ethiopian Orthodox tradition as one of the Nine Saints.","summary":"A figure in the Ethiopian Orthodox tradition of the Nine Saints, remembered as one of the monks associated with the early monastic expansion in Aksum.","history":"The Encyclopaedia Aethiopica lists Ṣəḥma among the traditional Nine Saints and notes that some Acts attributed to members of the group are much later than the period described. The tradition associates him with a monastic site at Sedenya. Exact origins, dates and personal episodes cannot be independently established from contemporary evidence.","feast":"16 Ṭərr in the Ethiopian calendar.","sources":[["Encyclopaedia Aethiopica — Nine Saints","https://www.habeshahistory.com/encyclopedia/nine-saints-p1215-b-y0936-v3"],["Library of Congress — Nine Saints and commemorations","https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/22/00/19/51/2022001951/2022001951.pdf"]]}];
  const normalizeFinalResearch = value => String(value).toLowerCase().replace(/^st\.?\s*/,'').replace(/[.,]/g,'').replace(/\s+/g,' ').trim();
  const namesAlreadyInCatalogue = new Set(records.flatMap(r => [r.name,...(r.aliases||[])].map(normalizeFinalResearch)));
  records.push(...finalResearchProfiles.filter(r => !namesAlreadyInCatalogue.has(normalizeFinalResearch(r.name))));
  const finalCopticProfiles = [{"name":"Ammonius of Nitria","aliases":["Amoun the Great","Ammon the Nitrian"],"dates":"c. 290–347 CE (traditional dates)","origin":"Egypt; associated with Nitria and Kellia","traditions":["Coptic Orthodox","Eastern Orthodox"],"era":"Late Antiquity","roles":["Desert Father","Monastic founder","Saint"],"recognition":"Venerated in Coptic and Eastern Christian monastic traditions.","summary":"Egyptian desert ascetic traditionally associated with the establishment of the monastic settlements of Nitria and Kellia.","history":"The Coptic Orthodox Church's historical overview places Amoun's establishment of a monastic settlement in the Nitrian mountain around 325 and notes the later spread of monastic life toward Kellia. A Coptic Orthodox Diocese guide preserves a later account of his marriage and ascetic vocation. The personal details belong to monastic tradition and should not be treated as contemporary documentation.","feast":"Calendar commemorations vary.","sources":[["Coptic Orthodox Church — Coptic History","https://copticorthodox.church/en/coptic-church/coptic-history/"],["Coptic Orthodox Diocese of New York & New England — Desert Fathers","https://nynecopts.org/new-to-orthodoxy"]]},{"name":"John the Dwarf","aliases":["John Colobos","John the Little","John the Short"],"dates":"4th–5th century CE; exact dates uncertain","origin":"Oxyrhynchus region, Egypt; later Scetis","traditions":["Coptic Orthodox","Eastern Orthodox"],"era":"Late Antiquity","roles":["Desert Father","Monk","Abba","Saint"],"recognition":"Venerated in Coptic and Eastern Orthodox traditions as a Desert Father.","summary":"An influential Egyptian desert monk remembered in the Apophthegmata Patrum for teachings on humility, obedience and spiritual discipline.","history":"The Claremont Coptic Encyclopedia identifies him with the John known as 'the Little' and notes that the principal evidence comes from the sayings collections and a later Coptic panegyric by Zacharias of Sakha. The same entry warns that several monks named John appear in the sources and that some popular anecdotes have been misattributed to him. His biography must therefore remain cautious.","feast":"Coptic commemoration: 20 Pashons in some calendars; other calendars differ.","sources":[["Claremont Coptic Encyclopedia — John Colobos","https://ccdl.claremont.edu/digital/api/collection/cce/id/1113/download"],["Syriac Manuscript Catalogue — Lives of Desert Saints","https://www.syri.ac/digimss/faceted?items_per_page=100&page=1"]]},{"name":"Serapion of Thmuis","aliases":["Serapion the Scholastic","Serapion of Lower Egypt"],"dates":"Died c. 362 CE","origin":"Egypt; bishop of Thmuis in the Nile Delta","traditions":["Coptic Orthodox","Eastern Orthodox","Roman Catholic"],"era":"Late Antiquity","roles":["Bishop","Theologian","Confessor","Writer","Saint"],"recognition":"Venerated in Coptic and other historic Christian traditions; commemorated on 21 March in some calendars.","summary":"Fourth-century Egyptian bishop, theologian and correspondent of Athanasius, remembered for his defence of Nicene Christianity and writings against Manichaeism.","history":"Research identifies Serapion as a bishop of Thmuis before the middle of the fourth century and a participant in theological controversies of the period. His works include Against the Manichees and writings on the divinity of the Holy Spirit; an ancient euchologion is associated with his name, although authorship of individual prayers is debated. Several Egyptian monks bore the name Serapion, so he must not be conflated with Serapion of Scetis or other homonymous figures.","feast":"21 March in Coptic and some Orthodox calendars.","sources":[["Orthodox Church in America — Saint Serapion, Bishop of Thmuis","https://www.oca.org/saints/lives/1984/03/21/205346-saint-serapion-bishop-of-thmuis-in-lower-egypt"],["ARCE — Serapion of Thmuis’s Memory in Egypt","https://arce.org/wp-content/uploads/files-imported/documents/ARCE%20Abstract%20BOOKLET%20copy%281%29_0.pdf"],["Claremont Coptic Encyclopedia — Synaxarion","https://ccdl.libraries.claremont.edu/digital/collection/cce/id/1792"]]},{"name":"Maximus and Domitius of Scetis","aliases":["Saints Maximus and Domitius","Maximos and Domitios"],"dates":"4th century CE; traditional dates uncertain","origin":"Traditionally Roman imperial family; associated with Scetis, Egypt","traditions":["Coptic Orthodox"],"era":"Late Antiquity","roles":["Monastics","Brothers","Desert saints","Collective commemoration"],"recognition":"Venerated together in the Coptic Orthodox tradition; historical details derive chiefly from later hagiography.","summary":"Two brothers remembered in Coptic monastic tradition as young men who entered the Egyptian desert and became associated with the early Scetis monastic community.","history":"The Coptic Orthodox Church's history associates them with Macarius the Great and records their early deaths in the desert. The Claremont Coptic Encyclopedia notes that their names appear in a later Life of the brothers and that the account's chronology and authorship are debated. The foundation story of Dayr al-Baramus is remembered in the tradition, but the personal details should be labelled hagiographical rather than treated as independently confirmed history.","feast":"Coptic calendar commemorations include 14 and 17 Tobi; local usage varies.","sources":[["Coptic Orthodox Church — Coptic History","https://copticorthodox.church/en/coptic-church/coptic-history/"],["Coptic AI / Claremont Coptic Encyclopedia — Maximus and Domitius","https://coptic-ai.com/en/articles/1306-maximus-and-domitius-saints"]]}];
  const normalizeCoptic = value => String(value).toLowerCase().replace(/^st\.?\s*/,'').replace(/[.,]/g,'').replace(/\s+/g,' ').trim();
  const copticKnownNames = new Set(records.flatMap(r => [r.name,...(r.aliases||[])].map(normalizeCoptic)));
  records.push(...finalCopticProfiles.filter(r => !copticKnownNames.has(normalizeCoptic(r.name))));
  const late2026Profiles = [{"name":"Cecília (Zdenka) Schelingová","aliases":["Sister Zdenka","Sister Sidonia","Cecilia Schelingova"],"dates":"1916–1955","origin":"Krivá and Trnava, Slovakia","traditions":["Roman Catholic"],"era":"Modern","roles":["Religious sister","Nurse","Martyr","Blessed"],"recognition":"Beatified in 2003. On 21 November 2026 the Holy See recognised a miracle attributed to her intercession, authorising her canonisation; the canonisation ceremony had not yet taken place as of 30 November 2026.","summary":"A Slovak Sister of Charity remembered for nursing and for assisting persecuted priests under the communist regime. She was imprisoned, tortured and died after her release.","history":"The Holy See decree gives her birth as 24 December 1916 in Krivá and death as 31 July 1955 in Trnava. The 21 November 2026 decree recognised a miracle attributed to her intercession. This is authorisation for canonisation, not evidence that the canonisation ceremony has already occurred.","feast":"Commemorations follow the Roman Catholic calendar; consult the official liturgical calendar.","sources":[["Holy See Press Office — Decrees, 21 November 2026","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/11/21/261121c.html"]]},{"name":"Rosa Staltari","aliases":["Sister Rosa Staltari"],"dates":"3 May 1951 – 4 January 1974","origin":"Antonimina and Palermo, Italy","traditions":["Roman Catholic"],"era":"Modern","roles":["Religious sister","Educator","Venerable"],"recognition":"Venerable. A miracle attributed to her intercession was recognised on 21 November 2026; beatification was therefore authorised but the beatification ceremony had not yet taken place as of 30 November 2026.","summary":"An Italian religious sister of the Daughters of Mary Most Holy Co-Redemptrix, remembered for her consecrated life and service.","history":"The Holy See decree records her birth on 3 May 1951 in Antonimina and death on 4 January 1974 in Palermo. The decree of 21 November 2026 recognises a miracle attributed to her intercession. Do not label her Blessed until the beatification is celebrated.","feast":"No universal liturgical feast assigned in the cited decree.","sources":[["Holy See Press Office — Decrees, 21 November 2026","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/11/21/261121c.html"]]},{"name":"José Gómez Llor and 54 companions","aliases":["Martyrs of the Diocese of Cartagena","Spanish Civil War martyrs of Cartagena"],"dates":"Killed between 1936 and 1939","origin":"Various locations in Spain; Diocese of Cartagena","traditions":["Roman Catholic"],"era":"Modern","roles":["Collective martyr commemoration","Diocesan clergy","Religious","Lay faithful"],"recognition":"The Holy See recognised their martyrdom on 21 November 2026 and authorised their beatification; the ceremony had not yet taken place as of 30 November 2026. Collective entry: 55 people, not one individual.","summary":"A group of 55 diocesan priests, seminarians, religious and lay faithful killed during the Spanish Civil War persecution of the 1930s.","history":"The Holy See decree recognises that José Gómez Llor and 54 companions were killed in hatred of the faith between 1936 and 1939 in various locations in Spain. This entry intentionally remains collective because the decree announcement does not provide a complete individual biography for every companion.","feast":"No feast day assigned here pending the beatification celebration.","sources":[["Holy See Press Office — Decrees, 21 November 2026","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/11/21/261121c.html"]]},{"name":"Angelo Lolli","aliases":[],"dates":"21 August 1880 – 17 April 1958","origin":"Ravenna, Italy","traditions":["Roman Catholic"],"era":"Modern","roles":["Diocesan priest","Founder","Venerable"],"recognition":"Venerable: heroic virtues recognised by the Holy See on 21 November 2026.","summary":"An Italian diocesan priest associated with the foundation of the Work of Saint Thérèse of the Child Jesus and the Little Family of Saint Thérèse of the Child Jesus.","history":"The 21 November 2026 Holy See decree records his birth and death dates and identifies the two works he founded. Recognition of heroic virtues does not itself constitute beatification.","feast":"No liturgical feast assigned at this stage.","sources":[["Holy See Press Office — Decrees, 21 November 2026","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/11/21/261121c.html"]]},{"name":"Abundio García Román","aliases":["Abundio Garcia Roman"],"dates":"14 December 1906 – 30 November 1989","origin":"Jaraicejo and Madrid, Spain","traditions":["Roman Catholic"],"era":"Modern","roles":["Diocesan priest","Founder","Venerable"],"recognition":"Venerable: heroic virtues recognised by the Holy See on 21 November 2026.","summary":"A Spanish priest associated with the Hermandades del Trabajo and the Missionaries of Labour.","history":"The Holy See decree of 21 November 2026 records his birth in Jaraicejo and death in Madrid and identifies the labour-related associations he founded. The decree recognises heroic virtues; it is not beatification or canonisation.","feast":"No liturgical feast assigned at this stage.","sources":[["Holy See Press Office — Decrees, 21 November 2026","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/11/21/261121c.html"]]},{"name":"Giulia Gabrieli","aliases":[],"dates":"3 March 1997 – 19 August 2011","origin":"Bergamo, Italy","traditions":["Roman Catholic"],"era":"Modern","roles":["Lay faithful","Young Christian witness","Venerable"],"recognition":"Venerable: heroic virtues recognised by the Holy See on 21 November 2026.","summary":"An Italian young lay Catholic whose cause was advanced through recognition of heroic virtues.","history":"The Holy See decree records her birth and death in Bergamo. The recognition of heroic virtues is a formal stage in the Catholic cause process, not beatification or canonisation.","feast":"No liturgical feast assigned at this stage.","sources":[["Holy See Press Office — Decrees, 21 November 2026","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/11/21/261121c.html"]]},{"name":"Friedrich Kaiser Depel","aliases":["Friedrich Kaiser"],"dates":"24 May 1903 – 26 September 1993","origin":"Born in Dülmen, Germany; died in Lima, Peru","traditions":["Roman Catholic"],"era":"Modern","roles":["Missionary bishop","Founder","Venerable"],"recognition":"Venerable: heroic virtues recognised by the Holy See on 24 October 2026.","summary":"A German-born missionary bishop who served in Peru and founded the Congregation of the Missionary Sisters of Jesus, Word and Victim.","history":"The 24 October 2026 Holy See decree identifies him as the first prelate of the territorial prelature of Caravelí and records the congregation he founded. The decree recognises heroic virtues only.","feast":"No liturgical feast assigned at this stage.","sources":[["Holy See Press Office — Decrees, 24 October 2026","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/10/24/261024d.html"]]},{"name":"Domenico Pogliani","aliases":[],"dates":"18 December 1838 – 25 July 1921","origin":"Milan and Arizzano, Italy","traditions":["Roman Catholic"],"era":"Modern","roles":["Diocesan priest","Founder","Venerable"],"recognition":"Venerable: heroic virtues recognised by the Holy See on 24 October 2026.","summary":"An Italian diocesan priest who founded the Holy Family Institute.","history":"The Holy See decree of 24 October 2026 records his birth in Milan, death in Arizzano and foundation of the Holy Family Institute. No further biographical detail is inferred from the decree.","feast":"No liturgical feast assigned at this stage.","sources":[["Holy See Press Office — Decrees, 24 October 2026","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/10/24/261024d.html"]]},{"name":"Alessandro Vitetti","aliases":[],"dates":"12 October 1915 – 24 February 1995","origin":"Cirò and Cariati, Italy","traditions":["Roman Catholic"],"era":"Modern","roles":["Diocesan priest","Venerable"],"recognition":"Venerable: heroic virtues recognised by the Holy See on 24 October 2026.","summary":"An Italian diocesan priest whose cause advanced with the Holy See's recognition of heroic virtues.","history":"The decree of 24 October 2026 records his birth in Cirò and death in Cariati. More detailed claims about his ministry require consultation of the diocesan cause and primary records.","feast":"No liturgical feast assigned at this stage.","sources":[["Holy See Press Office — Decrees, 24 October 2026","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/10/24/261024d.html"]]},{"name":"Daniele of San Giovanni Rotondo","aliases":["Michele Natale","Daniele da San Giovanni Rotondo"],"dates":"11 March 1919 – 6 July 1994","origin":"San Giovanni Rotondo, Italy","traditions":["Roman Catholic"],"era":"Modern","roles":["Capuchin friar","Venerable"],"recognition":"Venerable: heroic virtues recognised by the Holy See on 24 October 2026.","summary":"An Italian Capuchin friar whose cause was advanced through recognition of heroic virtues.","history":"The Holy See decree identifies him by his religious name Daniele of San Giovanni Rotondo and his birth name Michele Natale, recording his birth and death in San Giovanni Rotondo. The decree does not provide a full life narrative.","feast":"No liturgical feast assigned at this stage.","sources":[["Holy See Press Office — Decrees, 24 October 2026","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/10/24/261024d.html"]]},{"name":"Margarita Bavosi","aliases":["Luminosa"],"dates":"19 September 1941 – 7 March 1985","origin":"Buenos Aires, Argentina; died in Albano Laziale, Italy","traditions":["Roman Catholic"],"era":"Modern","roles":["Lay faithful","Consecrated member of the Focolare Movement","Venerable"],"recognition":"Venerable: heroic virtues recognised by the Holy See on 24 October 2026.","summary":"An Argentine laywoman and consecrated member of the Work of Mary, known as the Focolare Movement.","history":"The Holy See decree records her birth in Buenos Aires, death in Albano Laziale and membership in the Work of Mary. It recognises heroic virtues, not beatification.","feast":"No liturgical feast assigned at this stage.","sources":[["Holy See Press Office — Decrees, 24 October 2026","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/10/24/261024d.html"]]},{"name":"Gabriele Maria","aliases":["Gilberto Nicolas","Gabriele Maria (Gilberto Nicolas)"],"dates":"c. 1460 – 27 August 1532","origin":"Near Riom, France; died in Rodez, France","traditions":["Roman Catholic"],"era":"Early modern","roles":["Franciscan priest","Co-founder","Blessed"],"recognition":"The Holy See confirmed his cult since time immemorial (equipollent beatification) on 21 February 2026. This is not a recent ordinary canonisation.","summary":"A Franciscan priest and co-founder of the Order of the Most Holy Annunciation of the Blessed Virgin Mary, whose longstanding cult was confirmed by the Holy See.","history":"The 21 February 2026 decree identifies him as born Gilberto Nicolas, around 1460 near Riom, and records his death in Rodez on 27 August 1532. The decree describes confirmation of cult since time immemorial, an equipollent beatification.","feast":"Consult the relevant Franciscan and local liturgical calendars.","sources":[["Holy See Press Office — Decrees, 21 February 2026","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/02/21/260221e.html"]]},{"name":"Béchara Abou-Mourad","aliases":["Selim Abou-Mourad","Béchara Abou Mourad"],"dates":"19 May 1853 – 22 February 1930","origin":"Zahlé, Lebanon; died in Sidon, Lebanon","traditions":["Melkite Greek Catholic"],"era":"Modern","roles":["Melkite priest","Basilian Salvatorian","Venerable"],"recognition":"A miracle attributed to his intercession was recognised by the Holy See on 21 February 2026; beatification was thereby authorised, with the celebration pending as of 30 November 2026.","summary":"A Melkite priest of the Basilian Salvatorian Order, born Selim, whose cause advanced after recognition of a miracle attributed to his intercession.","history":"The Holy See decree records his birth in Zahlé and death in Sidon and identifies his religious order. The miracle decree is a step toward beatification; he should not be described as already Blessed until the rite occurs.","feast":"No liturgical feast assigned at this stage.","sources":[["Holy See Press Office — Decrees, 21 February 2026","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/02/21/260221e.html"]]},{"name":"Francesco Lombardi","aliases":[],"dates":"24 February 1851 – 12 February 1922","origin":"Terzorio and Bussana, Italy","traditions":["Roman Catholic"],"era":"Modern","roles":["Diocesan priest","Venerable"],"recognition":"Venerable: heroic virtues recognised by the Holy See on 21 February 2026.","summary":"An Italian diocesan priest whose cause advanced through recognition of heroic virtues.","history":"The Holy See decree records his birth in Terzorio and death in Bussana. Further details of his pastoral work require diocesan documentation and are not inferred here.","feast":"No liturgical feast assigned at this stage.","sources":[["Holy See Press Office — Decrees, 21 February 2026","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/02/21/260221e.html"]]},{"name":"Theophane (Michael Koodalloor)","aliases":["Theophane","Michel Koodalloor"],"dates":"20 July 1913 – 4 April 1968","origin":"Kottapuram and Ponnurunni, Kerala, India","traditions":["Roman Catholic"],"era":"Modern","roles":["Capuchin priest","Indian Christian figure","Venerable"],"recognition":"Venerable: heroic virtues recognised by the Holy See on 21 February 2026.","summary":"An Indian Capuchin priest whose cause advanced with the Holy See's recognition of heroic virtues.","history":"The 21 February 2026 decree records his birth in Kottapuram and death in Ponnurunni. The decree establishes his current cause status; further biographical detail should be added only from Capuchin or diocesan records.","feast":"No liturgical feast assigned at this stage.","sources":[["Holy See Press Office — Decrees, 21 February 2026","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/02/21/260221e.html"]]},{"name":"Fausto Gei","aliases":[],"dates":"24 March 1927 – 28 March 1968","origin":"Brescia, Italy","traditions":["Roman Catholic"],"era":"Modern","roles":["Lay faithful","Silent Workers of the Cross","Venerable"],"recognition":"Venerable: heroic virtues recognised by the Holy See on 21 February 2026.","summary":"An Italian layman associated with the Silent Workers of the Cross, whose cause advanced with recognition of heroic virtues.","history":"The Holy See decree records his birth and death in Brescia and his membership in the Silent Workers of the Cross Association. It does not provide a complete biography.","feast":"No liturgical feast assigned at this stage.","sources":[["Holy See Press Office — Decrees, 21 February 2026","https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/02/21/260221e.html"]]}];
  records.push(
    {name:"Daniel Comboni",aliases:["Daniele Comboni"],dates:"1831–1881",origin:"Limone sul Garda, Italy; missionary bishop in Central Africa",traditions:["Roman Catholic"],era:"19th century",roles:["Missionary","Bishop","Founder"],recognition:"Canonised by Pope John Paul II in 2003; Roman Catholic recognition.",summary:"Italian missionary and bishop who developed a plan for African-led evangelisation and founded missionary institutes.",history:"See the expanded, source-linked biography below. His legacy should be studied critically in the context of nineteenth-century missionary expansion and colonial power.",feast:"10 October",sources:[["Holy See — Daniel Comboni biography","https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20031005_comboni_en.html"]]},
    {name:"Josef Freinademetz",aliases:["Joseph Freinademetz","Joseph of Shandong"],dates:"1852–1908",origin:"Oies, South Tyrol; missionary in Shandong, China",traditions:["Roman Catholic"],era:"19th–20th century",roles:["Missionary","Priest"],recognition:"Canonised by Pope John Paul II in 2003; Roman Catholic recognition.",summary:"South Tyrolean priest of the Society of the Divine Word who served Christian communities in China.",history:"See the expanded, source-linked biography below. Further research should include Chinese local histories and the late Qing context.",feast:"28 January",sources:[["Holy See — Josef Freinademetz biography","https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20031005_freinademetz_en.html"]]},
    {name:"Gianna Beretta Molla",aliases:["Saint Gianna Molla","Gianna Beretta"],dates:"1922–1962",origin:"Magenta, Italy",traditions:["Roman Catholic"],era:"20th century",roles:["Physician","Mother","Lay saint"],recognition:"Canonised by Pope John Paul II in 2004; Roman Catholic recognition.",summary:"Italian physician, wife and mother whose life combined medical practice, family life and charitable service.",history:"See the expanded, source-linked biography below. Her medical circumstances are not a universal clinical or ethical directive.",feast:"28 April",sources:[["Holy See — Gianna Beretta Molla biography","https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20040516_beretta-molla_en.html"]]}
  );
  records.push(...[
    {name:"Giuseppe Moscati",aliases:["Saint Giuseppe Moscati","Giuseppe Moscati of Naples"],dates:"1880–1927",origin:"Benevento and Naples, Italy",traditions:["Roman Catholic"],era:"20th century",roles:["Physician","Researcher","Lay saint"],recognition:"Canonised by Pope John Paul II in 1987; Roman Catholic recognition.",summary:"Italian physician and researcher remembered for clinical service, scientific work and care for patients unable to pay.",history:"See the expanded source-linked biography. His medical work should also be studied through histories of medicine in Naples.",feast:"12 April",sources:[["Dicastery for the Causes of Saints — Giuseppe Moscati","https://www.causesanti.va/it/santi-e-beati/giuseppe-moscati.html"]]},
    {name:"Mary Faustina Kowalska",aliases:["Helena Kowalska","Saint Faustina","Maria Faustyna Kowalska"],dates:"1905–1938",origin:"Głogowiec and Kraków, Poland",traditions:["Roman Catholic"],era:"20th century",roles:["Religious sister","Mystic"],recognition:"Canonised by Pope John Paul II in 2000; Roman Catholic recognition.",summary:"Polish religious sister whose diary and spirituality became central to the modern Catholic devotion to Divine Mercy.",history:"Reported mystical experiences are presented as her recorded religious testimony, not independently verifiable historical events.",feast:"5 October",sources:[["Holy See — Mary Faustina Kowalska biography","https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20000430_faustina_en.html"]]},
    {name:"Marcellin Champagnat",aliases:["Marcellin Joseph Benoît Champagnat","Saint Marcellin Champagnat"],dates:"1789–1840",origin:"Marlhes, France",traditions:["Roman Catholic"],era:"19th century",roles:["Priest","Founder","Educator"],recognition:"Canonised by Pope John Paul II in 1999; Roman Catholic recognition.",summary:"French priest who founded the Little Brothers of Mary, known as the Marist Brothers, to educate young people.",history:"See the expanded source-linked biography and Marist institutional history.",feast:"6 June",sources:[["Holy See — Marcellin Champagnat biography","https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_19990418_champagnat_en.html"]]},
    {name:"John Calabria",aliases:["Giovanni Calabria","Saint John Calabria"],dates:"1873–1954",origin:"Verona, Italy",traditions:["Roman Catholic"],era:"20th century",roles:["Priest","Founder","Charitable worker"],recognition:"Canonised by Pope John Paul II in 1999; Roman Catholic recognition.",summary:"Italian priest who founded communities serving poor, abandoned, sick and elderly people.",history:"See the expanded source-linked biography, including the congregations he founded and their international work.",feast:"4 December",sources:[["Holy See — John Calabria biography","https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_19990418_giovanni-calabria_en.html"]]},
    {name:"Agostina Livia Pietrantoni",aliases:["Sister Agostina","Livia Pietrantoni"],dates:"1864–1894",origin:"Pozzaglia Sabina, Italy; served in Rome",traditions:["Roman Catholic"],era:"19th century",roles:["Religious sister","Nurse","Martyr"],recognition:"Canonised by Pope John Paul II in 1999; Roman Catholic recognition.",summary:"Italian Sister of Charity who served as a nurse at Rome's Santo Spirito Hospital and was killed in 1894.",history:"See the expanded source-linked biography. Devotional descriptions of her final moments are distinguished from independently documented details.",feast:"13 November",sources:[["Holy See — Agostina Livia Pietrantoni biography","https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_19990418_pietrantoni_en.html"]]}
  ]);
  records.push(...[
    {name:"Giuseppe Maria Tomasi",aliases:["Joseph Mary Tomasi","Giuseppe Tomasi"],dates:"1649–1713",origin:"Licata, Sicily; later Rome, Italy",traditions:["Roman Catholic"],era:"17th–18th century",roles:["Cardinal","Theatine","Liturgical scholar"],recognition:"Canonised by Pope John Paul II in 1986; Roman Catholic recognition.",summary:"Theatine cardinal and scholar of biblical, patristic and liturgical sources who published important early liturgical texts.",history:"See the expanded biography and his published editions as primary sources for his scholarship.",feast:"3 January",sources:[["Holy See — Giuseppe Maria Tomasi biography","https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_19861012_tomasi_it.html"]]},
    {name:"Eustochia Smeraldo Calafato",aliases:["Eustochia Calafato","Smeralda Cofino"],dates:"1434–1485",origin:"Messina, Sicily, Italy",traditions:["Roman Catholic"],era:"15th century",roles:["Poor Clare","Reformer"],recognition:"Canonised by Pope John Paul II in 1988; Roman Catholic recognition.",summary:"Sicilian Poor Clare associated with a strict Franciscan observance and the reform of religious life in Messina.",history:"See the expanded biography; mystical and miracle traditions are distinguished from institutional history.",feast:"20 January",sources:[["Holy See — Eustochia Calafato biography","https://www.vatican.va/content/dam/wss/news_services/liturgy/saints/ns_lit_doc_19880611_calafato_it.html"]]},
    {name:"Ezequiel Moreno y Díaz",aliases:["Ezequiel Moreno","Ezechiel Moreno"],dates:"1848–1906",origin:"Alfaro, Spain; missionary in the Philippines and bishop in Colombia",traditions:["Roman Catholic"],era:"19th–20th century",roles:["Augustinian Recollect","Missionary","Bishop"],recognition:"Canonised by Pope John Paul II in 1992; Roman Catholic recognition.",summary:"Augustinian Recollect missionary in the Philippines and bishop of Pasto in Colombia.",history:"See the expanded biography and the notes on the Colombian historical context.",feast:"19 August",sources:[["Holy See — Ezequiel Moreno biography","https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_19921011_moreno-y-diaz_sp.html"]]},
    {name:"Mutien-Marie Wiaux",aliases:["Louis-Joseph Wiaux","Brother Mutien-Marie"],dates:"1841–1917",origin:"Mellet and Malonne, Belgium",traditions:["Roman Catholic"],era:"19th–20th century",roles:["De La Salle Brother","Teacher","Catechist"],recognition:"Canonised by Pope John Paul II in 1989; Roman Catholic recognition.",summary:"Belgian De La Salle Brother remembered for teaching, catechesis and patient service to students.",history:"See the expanded biography and the wider history of De La Salle education.",feast:"30 January",sources:[["Holy See — Mutien-Marie Wiaux biography","https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_19891210_muziano_wiaux_fr.html"]]}
  ]);
  records.push(...[
    {name:"Joseph Marello",aliases:["Giuseppe Marello","Saint Joseph Marello"],dates:"1844–1895",origin:"Turin, San Martino Alfieri and Asti, Italy",traditions:["Roman Catholic"],era:"19th century",roles:["Priest","Bishop","Founder"],recognition:"Canonised by Pope John Paul II in 2001; Roman Catholic recognition.",summary:"Italian priest and bishop who founded the Oblates of Saint Joseph and promoted education and pastoral care.",history:"See the expanded source-linked biography.",feast:"30 May",sources:[["Holy See — Joseph Marello biography","https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20011125_marello_en.html"]]},
    {name:"Paula Montal Fornés de San José de Calasanz",aliases:["Paula Montal","Paula Montal Fornés","Paula Montal de San José de Calasanz"],dates:"1799–1889",origin:"Arenys de Mar, Catalonia, Spain",traditions:["Roman Catholic"],era:"19th century",roles:["Founder","Educator"],recognition:"Canonised by Pope John Paul II in 2001; Roman Catholic recognition.",summary:"Catalan educator who founded the Daughters of Mary Religious of the Pious Schools and promoted girls' education.",history:"See the expanded source-linked biography.",feast:"26 February",sources:[["Holy See — Paula Montal biography","https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20011125_montal-fornes-de-calasanz_en.html"]]},
    {name:"Léonie Françoise De Sales Aviat",aliases:["Léonie Aviat","Leonie Aviat","Françoise de Sales Aviat"],dates:"1844–1914",origin:"Sézanne, France; later Perugia, Italy",traditions:["Roman Catholic"],era:"19th–20th century",roles:["Founder","Educator","Religious sister"],recognition:"Canonised by Pope John Paul II in 2001; Roman Catholic recognition.",summary:"French religious founder who supported and educated young women working in textile factories.",history:"See the expanded source-linked biography and the historical context of women's industrial labour.",feast:"10 January",sources:[["Holy See — Léonie Aviat biography","https://press.vatican.va/news_services/liturgy/saints/ns_lit_doc_20011125_de-sales-aviat_en.html"]]},
    {name:"Maria Crescentia Höss",aliases:["Crescentia Höss","Maria Crescentia Hoess","Crescentia Hoess"],dates:"1682–1744",origin:"Kaufbeuren, Bavaria, Germany",traditions:["Roman Catholic"],era:"18th century",roles:["Franciscan tertiary","Monastic superior","Spiritual counsellor"],recognition:"Canonised by Pope John Paul II in 2001; Roman Catholic recognition.",summary:"Bavarian Franciscan tertiary who served as novice mistress and superior and was sought as a spiritual counsellor.",history:"See the expanded source-linked biography; reports of visions and favours are devotional testimony.",feast:"5 April",sources:[["Holy See — Maria Crescentia Höss biography","https://www.vatican.va/content/dam/wss/news_services/liturgy/saints/ns_lit_doc_20011125_hoss_en.html"]]},
    {name:"Ignatius of Santhià",aliases:["Ignatius of Santhia","Ignazio da Santhià","Lorenzo Maurizio Belvisotti"],dates:"1686–1770",origin:"Santhià and Turin, Piedmont, Italy",traditions:["Roman Catholic"],era:"18th century",roles:["Capuchin","Priest","Spiritual director"],recognition:"Canonised by Pope John Paul II in 2002; Roman Catholic recognition.",summary:"Capuchin priest and spiritual director who served as novice master and chaplain to the sick during wartime.",history:"See the expanded source-linked biography.",feast:"21 September",sources:[["Holy See — Ignatius of Santhià biography","https://www.vatican.va/news_services/liturgy/2002/documents/ns_lit_doc_20020519_ignazio_en.html"]]}
  ]);
  records.push(...[
    {name:"Alphonsus de Orozco",aliases:["Alonso de Orozco","Alonso de Orozco y Montalvo","Saint Alphonsus de Orozco"],dates:"1500–1591",origin:"Oropesa, Toledo and Madrid, Spain",traditions:["Roman Catholic"],era:"16th century",roles:["Augustinian","Priest","Preacher","Writer"],recognition:"Canonised by Pope John Paul II in 2002; Roman Catholic recognition.",summary:"Spanish Augustinian preacher and author who served as royal preacher while maintaining a life of poverty and care for the poor.",history:"See the expanded source-linked biography and his published spiritual writings.",feast:"19 September",sources:[["Holy See — Alphonsus de Orozco biography","https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20020519_orozco_en.html"]]},
    {name:"Humilis de Bisignano",aliases:["Humilis of Bisignano","Umile da Bisignano","Luca Antonio Pirozzo"],dates:"1582–1637",origin:"Bisignano, Calabria, Italy",traditions:["Roman Catholic"],era:"17th century",roles:["Friar Minor","Religious brother"],recognition:"Canonised by Pope John Paul II in 2002; Roman Catholic recognition.",summary:"Calabrian Franciscan friar remembered for humble community service and intense prayer.",history:"See the expanded source-linked biography. Extraordinary experiences are identified as hagiographical testimony.",feast:"26 November",sources:[["Holy See — Humilis de Bisignano biography","https://www.vatican.va/news_services/liturgy/2002/documents/ns_lit_doc_20020519_umile_en.html"]]},
    {name:"Benedetta Cambiagio Frassinello",aliases:["Benedetta Cambiagio","Benedetta Frassinello"],dates:"1791–1858",origin:"Langasco, Pavia and Ronco Scrivia, Italy",traditions:["Roman Catholic"],era:"19th century",roles:["Founder","Educator","Religious sister"],recognition:"Canonised by Pope John Paul II in 2002; Roman Catholic recognition.",summary:"Italian educator and foundress who developed schools for poor girls with the unusual support of her husband, Giovanni Frassinello.",history:"See the expanded source-linked biography and the context of girls' education in nineteenth-century Italy.",feast:"21 March",sources:[["Holy See — Benedetta Cambiagio Frassinello biography","https://press.vatican.va/news_services/liturgy/2002/documents/ns_lit_doc_20020519_benedetta_en.html"]]},
    {name:"Pauline of the Agonizing Heart of Jesus",aliases:["Amabile Lucia Visintainer","Paulina of the Agonizing Heart of Jesus","Mother Pauline"],dates:"1865–1942",origin:"Vigolo Vattaro, Italy; Nova Trento and São Paulo, Brazil",traditions:["Roman Catholic"],era:"19th–20th century",roles:["Founder","Religious sister","Missionary"],recognition:"Canonised by Pope John Paul II in 2002; Roman Catholic recognition.",summary:"Italian-born Brazilian religious founder who established the Little Sisters of the Immaculate Conception and served orphans, the sick and formerly enslaved people.",history:"See the expanded source-linked biography and the history of Italian migration and social care in Brazil.",feast:"9 July",sources:[["Holy See — Pauline of the Agonizing Heart of Jesus biography","https://press.vatican.va/news_services/liturgy/2002/documents/ns_lit_doc_20020519_paulina_en.html"]]}
  ]);
  records.push(...[
    {name:"Pedro Poveda Castroverde",aliases:["Pedro Poveda","Saint Pedro Poveda"],dates:"1874–1936",origin:"Linares, Spain; ministry in Guadix, Covadonga and Madrid",traditions:["Roman Catholic"],era:"20th century",roles:["Priest","Founder","Educator","Martyr"],recognition:"Canonised by Pope John Paul II in 2003; Roman Catholic recognition.",summary:"Spanish priest and martyr who founded the Teresian Association and promoted teacher formation and Christian education.",history:"See the expanded source-linked biography and the context of the Spanish Civil War.",feast:"28 July",sources:[["Holy See — Pedro Poveda biography","https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20030504_poveda-castroverde_en.html"]]},
    {name:"José María Rubio y Peralta",aliases:["José María Rubio","Jose Maria Rubio","José María Rubio Peralta"],dates:"1864–1929",origin:"Dalías and Madrid, Spain",traditions:["Roman Catholic"],era:"20th century",roles:["Jesuit","Priest","Pastoral worker"],recognition:"Canonised by Pope John Paul II in 2003; Roman Catholic recognition.",summary:"Spanish Jesuit priest known for pastoral ministry, confession, spiritual direction and social work in poor neighbourhoods of Madrid.",history:"See the expanded source-linked biography.",feast:"2 May",sources:[["Holy See — José María Rubio biography","https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20030504_rubio-peralta_en.html"]]},
    {name:"Genoveva Torres Morales",aliases:["Genoveva Torres","Saint Genoveva Torres"],dates:"1870–1956",origin:"Almenara, Valencia and Zaragoza, Spain",traditions:["Roman Catholic"],era:"20th century",roles:["Founder","Religious sister"],recognition:"Canonised by Pope John Paul II in 2003; Roman Catholic recognition.",summary:"Spanish religious founder who established a congregation supporting women living alone and in poverty.",history:"See the expanded source-linked biography and the congregation's history.",feast:"5 January",sources:[["Holy See — Genoveva Torres biography","https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20030504_torres-morales_en.html"]]},
    {name:"Maria De Mattias",aliases:["Maria de Mattias","Saint Maria De Mattias"],dates:"1805–1866",origin:"Vallecorsa and Rome, Italy",traditions:["Roman Catholic"],era:"19th century",roles:["Founder","Educator","Catechist"],recognition:"Canonised by Pope John Paul II in 2003; Roman Catholic recognition.",summary:"Italian religious founder who established the Sisters Adorers of the Blood of Christ and promoted education and catechesis.",history:"See the expanded source-linked biography and her writings.",feast:"20 August",sources:[["Holy See — Maria De Mattias biography","https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20030518_de-mattias_en.html"]]}
  ]);
  const normalizeLate2026 = value => String(value).toLowerCase().replace(/^st\.?\s*/,'').replace(/[.,]/g,'').replace(/\s+/g,' ').trim();
  const late2026Known = new Set(records.flatMap(r => [r.name,...(r.aliases||[])].map(normalizeLate2026)));
  records.push(...late2026Profiles.filter(r => !late2026Known.has(normalizeLate2026(r.name))));
  const normalizeName = value => String(value).toLowerCase().replace(/^st\.?\s*/,'').replace(/[.,]/g,'').trim();
  const reviewedNames = new Set(records.flatMap(r => [r.name,...r.aliases].map(normalizeName)));
  records.push(...(window.LUMENORA_CALENDAR_SAINTS || []).filter(([name]) => !reviewedNames.has(normalizeName(name))).map(([name, traditions, roles, feasts, urls, sourceKeys, recognizedBy, recognitionScope, isCollective]) => ({
    name, aliases: [], dates: "Historical dates are not supplied in this calendar index.",
    origin: "Not specified in the calendar source.", traditions, era: "Calendar index", roles: isCollective ? [...roles, "Collective commemoration"] : roles,
    recognition: recognizedBy ? ("The upstream calendar dataset attributes recognition to " + recognizedBy + (recognitionScope ? " (scope recorded as: " + recognitionScope + ")" : "") + ". This attribution is reported from that source and is not a claim of universal recognition.") : "Listed in a tradition-specific liturgical calendar dataset. This is not a claim of universal recognition or a separate formal canonisation decree.",
    summary: "A name recorded in the liturgical calendar. The source classifies this entry as " + roles.join(", ") + (isCollective ? ". This may be a collective commemoration rather than one individual." : "."),
    history: "Commemoration: " + feasts.join("; ") + ". This is a source-attributed calendar research record, not a completed scholarly biography. The calendar supplies no verified birth/death dates or life narrative for this entry. Liturgical dates are commemorations, not life dates.",
    researchStatus: urls.length ? "Source-linked index record: consult the linked life/reference and verify its claims independently." : "Calendar-only index record: no individual life URL was supplied in the imported source.",
    biographyStatus: "A full individual biography has not yet been independently researched and written by LUMENORA.",
    feast: feasts.join("; "),
    sources: [...urls.map(url => ["Open linked life / reference", url]), ...sourceKeys.map(key => [key === "oca_julian" ? "Orthodox Church in America (OCA) base calendar" : key === "neobyzantine_hagiographies" ? "Neobyzantine hagiography index (metadata only)" : key + " calendar dataset", key === "oca_julian" ? "https://github.com/nikolareljin/orthodox-calendar/blob/main/backend/app/data/oca_julian.json" : key === "neobyzantine_hagiographies" ? "https://github.com/nikolareljin/orthodox-calendar/blob/main/backend/app/data/neobyzantine_hagiographies.json" : "https://github.com/nikolareljin/orthodox-calendar/blob/main/backend/app/data/traditions/" + key + "_saints.json"])]
  })));
  const vaticanIndexUrl = "https://www.vatican.va/news_services/liturgy/saints/index_saints_en.html";
  const alreadyListed = new Set(records.map(r => normalizeName(r.name)));
  records.push(...(window.LUMENORA_VATICAN_INDEX || [])
    .filter(name => !alreadyListed.has(normalizeName(name)))
    .map(name => ({
      name, indexLabel: "VATICAN CANONISATION INDEX · NOT A BIOGRAPHY", aliases: [], dates: "Not supplied in the canonisation index.",
      origin: "Not supplied in this index record.",
      traditions: ["Roman Catholic"], era: "Calendar index", roles: ["Saint"],
      recognition: "Listed by the Holy See among saints canonised during the pontificate of Pope John Paul II. This is a Roman Catholic recognition record, not a claim of universal recognition by every Christian tradition.",
      summary: "A saint named in the Vatican's historical canonisation list. LUMENORA has added this source-linked index entry; a full individual biography has not yet been independently researched.",
      history: "The Vatican historical list records this person among canonisations during the pontificate of John Paul II. This index entry does not infer a birth date, death date, feast day, birthplace or life narrative where those details have not yet been separately checked.",
      researchStatus: "Official-source index record. Consult the Vatican list for the canonisation context; a dedicated biography and additional primary sources remain to be researched.",
      biographyStatus: "A full individual biography has not yet been independently researched and written by LUMENORA.",
      feast: "Not supplied in this canonisation index record.",
      sources: [["Holy See — Saints canonised during the pontificate of John Paul II", vaticanIndexUrl]]
    })));
  const researchedBiographies = Object.assign({}, window.LUMENORA_BIOGRAPHIES || {}, window.LUMENORA_BIOGRAPHIES_BATCH_2 || {}, window.LUMENORA_BIOGRAPHIES_BATCH_3 || {}, window.LUMENORA_BIOGRAPHIES_BATCH_4 || {}, window.LUMENORA_BIOGRAPHIES_BATCH_5 || {}, window.LUMENORA_BIOGRAPHIES_BATCH_6 || {}, window.LUMENORA_BIOGRAPHIES_BATCH_7 || {}, window.LUMENORA_BIOGRAPHIES_BATCH_8 || {}, window.LUMENORA_BIOGRAPHIES_BATCH_9 || {}, window.LUMENORA_BIOGRAPHIES_BATCH_10 || {}, window.LUMENORA_BIOGRAPHIES_BATCH_11 || {}, window.LUMENORA_BIOGRAPHIES_BATCH_12 || {}, window.LUMENORA_BIOGRAPHIES_BATCH_13 || {}, window.LUMENORA_BIOGRAPHIES_BATCH_14 || {}, window.LUMENORA_BIOGRAPHIES_BATCH_15 || {}, window.LUMENORA_BIOGRAPHIES_BATCH_16 || {}, window.LUMENORA_BIOGRAPHIES_BATCH_17 || {}, window.LUMENORA_BIOGRAPHIES_BATCH_18 || {});
  for (const record of records) {
    const supplement = researchedBiographies[record.name];
    if (!supplement) continue;
    Object.assign(record, supplement);
    if (typeof record.traditions === "string") record.traditions = record.traditions.split(";").map(v => v.trim()).filter(Boolean);
    if (typeof record.roles === "string") record.roles = record.roles.split(";").map(v => v.trim()).filter(Boolean);
    record.summary = supplement.summary || (supplement.biography.slice(0, 205).trim() + "…");
    delete record.biographyStatus;
    delete record.indexLabel;
    record.biographyDepth = "Expanded source-grounded biography";
  }
  const $ = id => document.getElementById(id);
  const search = $("saints-search"), tradition = $("saints-tradition"), era = $("saints-era"), role = $("saints-role"), recordStatus = $("saints-record-type");
  const results = $("saints-results"), status = $("saints-status"), empty = $("saints-empty"), loadMore = $("saints-load-more");
  const pageSize = 60;
  let shown = pageSize;
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  function render(){
    const q = search.value.trim().toLowerCase();
    const list = records.filter(r => {
      const hay = [r.name,...(r.aliases||[]),r.summary,r.origin,...(Array.isArray(r.roles)?r.roles:[r.roles||""])].join(" ").toLowerCase();
      return (!q || hay.includes(q)) && (!tradition.value || r.traditions.includes(tradition.value)) && (!era.value || r.era===era.value) && (!role.value || r.roles.includes(role.value)) && (!recordStatus.value || (recordStatus.value === "index" ? !!r.biographyStatus : !r.biographyStatus));
    });
    $("saints-count").textContent = records.length;
    const visible = list.slice(0, shown);
    status.textContent = "Showing " + visible.length + " of " + list.length + " matching entries (" + records.length + " total directory entries). This is an expanding research catalogue, not a complete global count.";
    empty.hidden = list.length !== 0;
    loadMore.hidden = visible.length >= list.length;
    loadMore.textContent = "Load next " + Math.min(pageSize, list.length - visible.length) + " entries";
    results.innerHTML = visible.map((r,i) => `
      <article class="saint-card">
        <div class="saint-card-top"><span>${esc(r.era)}</span><span>${r.biographyStatus ? (r.indexLabel || "CALENDAR INDEX · NOT A BIOGRAPHY") : r.biographyDepth ? "EXPANDED SOURCE-GROUNDED BIOGRAPHY" : "CURATED PROFILE · BIOGRAPHY DEPTH VARIES"}</span></div>
        <h3>${esc(r.name)}</h3><p class="saint-dates">${esc(r.dates)} · ${esc(r.origin)}</p>
        <p>${esc(r.summary)}</p>
        <div class="saint-tags">${r.traditions.map(t=>`<span>${esc(t)}</span>`).join("")}</div>
        <details><summary>Read profile &amp; research notes</summary>
          <dl><dt>Recognition</dt><dd>${esc(r.recognition)}</dd>${r.biography?'<dt>Biography</dt><dd>'+esc(r.biography)+'</dd>':''}<dt>Life and work / calendar evidence</dt><dd>${esc(r.history)}</dd>${r.researchStatus?'<dt>Research status</dt><dd>'+esc(r.researchStatus)+'</dd>':''}${r.biographyStatus?'<dt>Biography status</dt><dd>'+esc(r.biographyStatus)+'</dd>':''}<dt>Roles</dt><dd>${esc(r.roles.join(", "))}</dd><dt>Commemoration</dt><dd>${esc(r.feast)}</dd><dt>Other names</dt><dd>${esc(r.aliases.join("; "))}</dd></dl>
          <div class="saint-source-links"><strong>Source links and research starting points</strong>${r.sources.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])} ↗</a>`).join("")}</div>
        </details>
      </article>`).join("");
  }
  [search,tradition,era,role,recordStatus].forEach(el=>el.addEventListener("input",()=>{shown=pageSize;render();}));
  loadMore.addEventListener("click",()=>{shown+=pageSize;render();});
  render();
})();