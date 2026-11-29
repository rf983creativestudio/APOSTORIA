const readings={
genesis:{title:"Genesis 1:1–5",verses:[
["1","In the beginning God created the heaven and the earth."],
["2","And the earth was without form, and void; and darkness was upon the face of the deep. And the Spirit of God moved upon the face of the waters."],
["3","And God said, Let there be light: and there was light."],
["4","And God saw the light, that it was good: and God divided the light from the darkness."],
["5","And God called the light Day, and the darkness he called Night. And the evening and the morning were the first day."]]},
psalm:{title:"Psalm 23",verses:[
["1","The LORD is my shepherd; I shall not want."],
["2","He maketh me to lie down in green pastures: he leadeth me beside the still waters."],
["3","He restoreth my soul: he leadeth me in the paths of righteousness for his name's sake."],
["4","Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me."],
["5","Thou preparest a table before me in the presence of mine enemies: thou anointest my head with oil; my cup runneth over."],
["6","Surely goodness and mercy shall follow me all the days of my life: and I will dwell in the house of the LORD for ever."]]},
john1:{title:"John 1:1–5",verses:[
["1","In the beginning was the Word, and the Word was with God, and the Word was God."],
["2","The same was in the beginning with God."],
["3","All things were made by him; and without him was not any thing made that was made."],
["4","In him was life; and the life was the light of men."],
["5","And the light shineth in darkness; and the darkness comprehended it not."]]},
john3:{title:"John 3:16–17",verses:[
["16","For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life."],
["17","For God sent not his Son into the world to condemn the world; but that the world through him might be saved."]]},
romans:{title:"Romans 8:28–30",verses:[
["28","And we know that all things work together for good to them that love God, to them who are the called according to his purpose."],
["29","For whom he did foreknow, he also did predestinate to be conformed to the image of his Son, that he might be the firstborn among many brethren."],
["30","Moreover whom he did predestinate, them he also called: and whom he called, them he also justified: and whom he justified, them he also glorified."]]}
};
const select=document.getElementById("passage-select"),search=document.getElementById("passage-search"),title=document.getElementById("passage-title"),textBox=document.getElementById("passage-text"),status=document.getElementById("search-status");
function render(){
 const key=select.value, reading=readings[key], term=search.value.trim().toLowerCase();
 title.textContent=reading.title;textBox.replaceChildren();
 const matches=reading.verses.filter(([n,t])=>!term||t.toLowerCase().includes(term)||(reading.title+" "+n).toLowerCase().includes(term));
 matches.forEach(([n,t])=>{const p=document.createElement("p");const num=document.createElement("sup");num.textContent=n;p.append(num,document.createTextNode(" "+t));textBox.append(p);});
 status.textContent=term?(matches.length?matches.length+" matching verse(s) in "+reading.title:"No matches in this passage. Try another passage."):"Showing "+reading.verses.length+" verses from "+reading.title+".";
}
select.addEventListener("change",render);search.addEventListener("input",render);
document.getElementById("search-clear").addEventListener("click",()=>{search.value="";render();search.focus();});
render();