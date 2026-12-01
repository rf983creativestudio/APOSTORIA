# APOSTORIA

> Repository slug is still `APOSTORIA`; the public repository rename is pending. The deployed GitHub Pages path therefore remains `/APOSTORIA/` until the repository is renamed in GitHub settings.

**What Is the World Worth Without the Soul?**

APOSTORIA is an independent worldwide knowledge and research platform exploring Christian scriptures, ideas, history, traditions, people and places. It is officially owned and developed by **RF983 Creative Studios**.

## Website and publishing

- Live website: https://rf983creativestudio.github.io/APOSTORIA/
- Repository: https://github.com/rf983creativestudio/APOSTORIA
- Built with static HTML, CSS and JavaScript.
- GitHub Pages deployment uses branch `main` and repository root; no build step is required.

## Editorial approach

See [Editorial Policy](editorial-policy.html). APOSTORIA distinguishes biblical texts, historical evidence, official church teaching, scholarly interpretation, traditional belief and devotional reflection. It is not a church, denomination or religious authority. Profiles identify the tradition and scope of recognition rather than implying a universal Christian register.

## Saints directory — current scope

The worldwide [Saints & Holy People directory](saints.html) currently displays **5,017 directory entries**: **252 curated profile-level records of varying depth (not all complete biographies)**, **4,710 calendar/index-era records after deduplication and biography upgrades**, and **55 Vatican canonisation-index-only entries**. The imported calendar component originates from 15 source datasets in the [Orthodox Calendar project](https://github.com/nikolareljin/orthodox-calendar); the index-era figure also includes Vatican-list names that have been upgraded with individual biographies. The Holy See historical list contains 98 names; 43 are already represented by curated or calendar-derived records and are not duplicated. The remaining 55 Vatican-only entries are explicitly marked as canonisation-index records, not completed biographies. The 5,017 figure is a catalogue-entry count, not a definitive count of unique saints worldwide.

The calendar compilation currently includes **737 collective commemorations** and **3,594 entries with an external reference URL before name-overlap filtering**. These figures describe the imported source data, not independently verified biographies. A source link is a research starting point, not proof that every linked claim has been independently checked by APOSTORIA. The directory visibly distinguishes curated biographies from calendar-only entries and preserves tradition, feast date and available source provenance.

The first eleven expanded biographical releases add **62 individual, source-grounded profiles** from Holy See biographies: Marguerite Bourgeoys, Jeanne Delanoue, Paola Frassinetti, Francis Anthony Fasani, Lawrence Ruiz, Dominic Ibáñez de Erquicia, James Kyushei Tomonaga, Simón de Rojas, Rose Philippine Duchesne, Magdalen of Canossa and Clelia Barbieri; Gaspar Bertoni, Richard Pampuri, Marie Marguerite d’Youville, Raphael Kalinowski, Claude La Colombière, Claudine Thévenet, Teresa de los Andes, Eugene de Mazenod, Jean-Gabriel Perboyre and Teresa Benedicta of the Cross (Edith Stein); Josephine Bakhita, Katharine Drexel, Daniel Comboni, Josef Freinademetz and Gianna Beretta Molla; Giuseppe Moscati, Mary Faustina Kowalska, Marcellin Champagnat, John Calabria and Agostina Livia Pietrantoni; Giuseppe Maria Tomasi, Eustochia Smeraldo Calafato, Ezequiel Moreno y Díaz and Mutien-Marie Wiaux; Miguel Febres Cordero, María Rosa Molas y Vallvé and Enrique de Ossó y Cervelló; Luigi Scrosoppi, Agostino Roscelli, Bernard of Corleone and Rafqa Pietra Choboq Ar-Rayès; Luigi Orione, Hannibal Mary di Francia, Josep Manyanet y Vives, Nimatullah Kassab Al-Hardini and Paola Elisabetta Cerioli; Joseph Marello, Paula Montal Fornés de San José de Calasanz, Léonie Françoise de Sales Aviat, Maria Crescentia Höss and Ignatius of Santhià; Alphonsus de Orozco, Humilis de Bisignano, Benedetta Cambiagio Frassinello, Pauline of the Agonizing Heart of Jesus and Gaetano Errico; Pedro Poveda Castroverde, José María Rubio y Peralta, Genoveva Torres Morales, Ángela de la Cruz and Maria De Mattias. Their summaries are published in `assets/saints-biographies-batch-1.js` and `assets/saints-biographies-batch-2.js` and `assets/saints-biographies-batch-3.js` and `assets/saints-biographies-batch-4.js` and `assets/saints-biographies-batch-5.js` and `assets/saints-biographies-batch-6.js` and `assets/saints-biographies-batch-7.js` and `assets/saints-biographies-batch-8.js` and `assets/saints-biographies-batch-9.js` and `assets/saints-biographies-batch-10.js` and `assets/saints-biographies-batch-11.js`, loaded by the Saints page, and linked to the Vatican source notices. These are church-published biographies, not independently peer-reviewed academic biographies. The remaining catalogue entries still require individual research; the 5,004-entry count must not be confused with biography completion.

The directory also includes dedicated [Apostles](apostles.html) and [Saints of India](saints-india.html) collections. The India collection separates Indian-born and Indian-origin people from missionaries and other figures connected with India. Recognition labels such as Servant of God, Venerable, Blessed/beatified and canonised saint are not interchangeable.

## 2026 cause-status discipline

The directory records recent Holy See decrees without promoting candidates prematurely. For example, a decree recognising heroic virtues makes a person Venerable; recognition of a miracle may authorise a future beatification or canonisation, but the person does not acquire the next title until the relevant act/ceremony occurs. Collective martyr groups remain collective records unless individual biographies are independently sourced. See the official Holy See notices linked in individual profiles and [the Dicastery for the Causes of Saints](https://www.causesanti.va/).

## Research limitations

This is a growing research catalogue, not a definitive census of all saints in every Christian tradition. No single universal list or exact global total exists. Early hagiographies may preserve important community memory while being written centuries after the events they describe. Such evidence is identified as tradition or later hagiography rather than presented as contemporary documentation. Missing dates, disputed identities, miracle claims and uncertain feast days are not invented to fill fields.

## Third-party data and licensing

The imported calendar data is attributed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). APOSTORIA preserves source attribution and the MIT licence notice for the upstream Orthodox Calendar project. External Bible and research sources have their own licences and terms; see the relevant reader pages and notices.

## Main features

- Bible reader and English translation comparison.
- Multilingual Bible library.
- Bible study centre.
- Saints and holy people directory with search, filters and progressive loading.
- Apostles directory.
- Saints of India collection.
- Topic directories for Christian knowledge, history, traditions, people, places, festivals, resources and glossary.

Feature availability and source coverage vary by page; readers should consult each page's notes and source attribution.


## Christian History & Knowledge Atlas

The [Knowledge Atlas](atlas.html) is a connected research workspace containing a searchable historical timeline, interactive map of historically significant locations, early Christian and later historical documents catalogue, church-tradition comparison directory, Christian art and symbolism guide, and an interactive curated knowledge graph. The map uses Leaflet and OpenStreetMap tiles and requires an internet connection for map tiles; the location directory remains available as a fallback. External document links point to third-party editions whose translations and rights statements remain with their respective hosts. Timeline dates may be approximate, and the atlas distinguishes historical evidence from later tradition and theological interpretation.


Knowledge Atlas research scope: a growing, source-linked index rather than an exhaustive history. Chronological estimates, later traditions and historical evidence must be distinguished; external editions and translations require individual verification.

## Saints biography research inventory

The machine-readable [`saints biography research inventory`](assets/saints-biography-research-index.json) records the imported calendar source rows, outbound reference coverage, collective commemorations and source datasets. The consolidated biography collection currently contains 105 expanded individual biographies across eighteen published batches. The calendar references are research leads, not verified biographies; many point to general reference pages and require individual source assessment. This inventory is not described as 5,017 completed biographies.


## Biography research progress

The expanded collection currently contains 105 individual, source-linked biographies across eighteen batches. Batch 18 adds Perpetua, Moses the Black, Cyprian of Carthage, Athanasius of Alexandria, Ephrem the Syrian, Macrina the Younger, Isaac of Nineveh, Gregory of Narek, John Chrysostom and Basil of Caesarea. The 5,017 catalogue entries are not 5,017 completed biographies; each new profile is added only when its identity and source trail can be responsibly described.


The consolidated [`SAINTS-BIOGRAPHIES-COLLECTION.md`](SAINTS-BIOGRAPHIES-COLLECTION.md) contains all 105 expanded biographies currently published across eighteen batches. Batch 13's five Indian Christian profiles have a dedicated [source audit](assets/saints-biography-batch-13-research.json).


## Latest biography expansion — batch 17

The expanded collection now contains **105 individual biographies across 18 releases**. Batch 17 adds Nino of Georgia and Olga of Kyiv (Orthodox traditions), Kateri Tekakwitha, Damien of Molokai, Andrew Kim Taegon, Peter To Rot, Oscar Romero, Charles Lwanga, Mary MacKillop and Marianne Cope. The additions span Georgia, Ukraine, Indigenous North America, Hawai‘i, Korea, Papua New Guinea, El Salvador, Uganda and Australia. Profiles are source-linked and preserve distinctions between historical evidence, ecclesiastical tradition and later hagiography. The full consolidated export is [SAINTS-BIOGRAPHIES-COLLECTION.md](SAINTS-BIOGRAPHIES-COLLECTION.md); the batch source audit is [assets/saints-biography-batch-17-research.json](assets/saints-biography-batch-17-research.json).


## Early Christianity expansion — batch 18

The expanded biography collection now contains **105 individual biographies across 18 releases**. Batch 18 adds Perpetua, Moses the Black, Cyprian of Carthage, Athanasius of Alexandria, Ephrem the Syrian, Macrina the Younger, Isaac of Nineveh, Gregory of Narek, John Chrysostom and Basil of Caesarea. These profiles deepen APOSTORIA’s coverage of early North African, Egyptian, Syriac, Armenian and Cappadocian Christianity. The consolidated collection is [SAINTS-BIOGRAPHIES-COLLECTION.md](SAINTS-BIOGRAPHIES-COLLECTION.md), and the research audit is [assets/saints-biography-batch-18-research.json](assets/saints-biography-batch-18-research.json).


## Phase 1 — Research Foundation

The [Research Foundation](research-foundation.html) adds three searchable collections:

- **Christian Encyclopedia:** 28 orientation entries covering scripture, theology, worship, institutions, movements, councils and Christian traditions.
- **Church Fathers & Early Christian Writers:** 24 concise profiles spanning early Christian communities, Greek and Latin writers, Syriac Christianity and later Byzantine and Armenian voices. The term “Church Fathers” is treated as historically and confessionally variable.
- **Primary Sources Library:** 22 document guides spanning early Christian letters and manuals, apologetic and theological works, councils and creeds, monastic rules, Reformation confessions and modern church documents.

Each record includes a research link and a short context note. These are curated starting points, not a claim of exhaustive coverage or a substitute for critical editions. Source editions, translations, dates and copyright conditions should be checked before quotation or reuse. The Research Foundation is static, searchable in the browser and requires no account or paid service.
