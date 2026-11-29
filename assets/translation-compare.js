(() => {
"use strict";
const books=[
["Genesis","Gen",50],["Exodus","Exod",40],["Leviticus","Lev",27],["Numbers","Num",36],["Deuteronomy","Deut",34],["Joshua","Josh",24],["Judges","Judg",21],["Ruth","Ruth",4],["1 Samuel","1Sam",31],["2 Samuel","2Sam",24],["1 Kings","1Kgs",22],["2 Kings","2Kgs",25],["1 Chronicles","1Chr",29],["2 Chronicles","2Chr",36],["Ezra","Ezra",10],["Nehemiah","Neh",13],["Esther","Esth",10],["Job","Job",42],["Psalms","Ps",150],["Proverbs","Prov",31],["Ecclesiastes","Eccl",12],["Song of Solomon","Song",8],["Isaiah","Isa",66],["Jeremiah","Jer",52],["Lamentations","Lam",5],["Ezekiel","Ezek",48],["Daniel","Dan",12],["Hosea","Hos",14],["Joel","Joel",3],["Amos","Amos",9],["Obadiah","Obad",1],["Jonah","Jonah",4],["Micah","Mic",7],["Nahum","Nah",3],["Habakkuk","Hab",3],["Zephaniah","Zeph",3],["Haggai","Hag",2],["Zechariah","Zech",14],["Malachi","Mal",4],["Matthew","Matt",28],["Mark","Mark",16],["Luke","Luke",24],["John","John",21],["Acts","Acts",28],["Romans","Rom",16],["1 Corinthians","1Cor",16],["2 Corinthians","2Cor",13],["Galatians","Gal",6],["Ephesians","Eph",6],["Philippians","Phil",4],["Colossians","Col",4],["1 Thessalonians","1Thess",5],["2 Thessalonians","2Thess",3],["1 Timothy","1Tim",6],["2 Timothy","2Tim",4],["Titus","Titus",3],["Philemon","Phlm",1],["Hebrews","Heb",13],["James","Jas",5],["1 Peter","1Pet",5],["2 Peter","2Pet",3],["1 John","1John",5],["2 John","2John",1],["3 John","3John",1],["Jude","Jude",1],["Revelation","Rev",22]
];
const versions={kjv:"King James Version (KJV)",asv:"American Standard Version (ASV, 1901)",web:"World English Bible (WEB)"};
const root="https://raw.githubusercontent.com/midvash/bible-data/main/versions/en/";
const $=id=>document.getElementById(id);
const bookSel=$("compare-book"),chapterSel=$("compare-chapter"),vA=$("version-a"),vB=$("version-b"),search=$("compare-search");
let dataA=null,dataB=null,ticket=0;
books.forEach((b,i)=>{const o=document.createElement("option");o.value=i;o.textContent=b[0];bookSel.append(o);});
function setStatus(s){$("compare-status").textContent=s;}
function fillChapters(){chapterSel.replaceChildren();for(let n=1;n<=books[Number(bookSel.value)][2];n++){const o=document.createElement("option");o.value=n;o.textContent="Chapter "+n;chapterSel.append(o);}}
function showVerses(target,data,book,chapter,term){
 const host=$(target),count=$(target==="text-a"?"count-a":"count-b");host.replaceChildren();
 const entry=data?.chapters?.find(c=>Number(c.chapter)===Number(chapter));
 if(!entry){host.textContent="This chapter is not present in the selected source.";count.textContent="";return 0;}
 let shown=0;
 entry.verses.forEach(v=>{const ref=book[0]+" "+chapter+":"+v.number;const content=String(v.text||"");if(term&&!content.toLocaleLowerCase().includes(term)&&!ref.toLocaleLowerCase().includes(term))return;const p=document.createElement("p"),sup=document.createElement("sup");sup.textContent=v.number;p.append(sup,document.createTextNode(" "+content));host.append(p);shown++;});
 count.textContent=entry.verses.length+" VERSES";return shown;
}
function render(){const book=books[Number(bookSel.value)],chapter=Number(chapterSel.value),term=search.value.trim().toLocaleLowerCase();$("title-a").textContent=book[0]+" "+chapter;$("title-b").textContent=book[0]+" "+chapter;$("version-a-label").textContent=versions[vA.value].toUpperCase();$("version-b-label").textContent=versions[vB.value].toUpperCase();const a=showVerses("text-a",dataA,book,chapter,term),b=showVerses("text-b",dataB,book,chapter,term);setStatus(term?a+" matching verse(s) in "+versions[vA.value]+" · "+b+" in "+versions[vB.value]:"Showing "+book[0]+" "+chapter+".");}
async function load(){const id=++ticket,book=books[Number(bookSel.value)],chapter=Number(chapterSel.value),va=vA.value,vb=vB.value;dataA=dataB=null;search.value="";$("title-a").textContent=book[0]+" "+chapter;$("title-b").textContent=book[0]+" "+chapter;$("text-a").textContent="Loading "+versions[va]+"…";$("text-b").textContent="Loading "+versions[vb]+"…";setStatus("Fetching both translation texts…");
 try{const [ra,rb]=await Promise.all([fetch(root+va+"/books/"+book[1]+".json"),fetch(root+vb+"/books/"+book[1]+".json")]);if(!ra.ok||!rb.ok)throw new Error("A translation source could not be reached.");const [a,b]=await Promise.all([ra.json(),rb.json()]);if(id!==ticket)return;dataA=a;dataB=b;render();}
 catch(e){if(id!==ticket)return;$("text-a").textContent="Unable to load this passage. Check your internet connection and try again.";$("text-b").textContent="Unable to load this passage. Check your internet connection and try again.";setStatus(e.message);}}
bookSel.addEventListener("change",()=>{fillChapters();load();});chapterSel.addEventListener("change",load);vA.addEventListener("change",load);vB.addEventListener("change",load);search.addEventListener("input",()=>{if(dataA&&dataB)render();});$("compare-clear").addEventListener("click",()=>{search.value="";if(dataA&&dataB)render();search.focus();});fillChapters();load();
})();