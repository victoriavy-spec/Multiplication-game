const wardrobeItems = [
  { id:"comb", icon:"🪮", name:"מַסְרֵק הַקֶּסֶם", detail:"מסדר את השיער ומוסיף סרט ורוד", category:"hair", categoryName:"שֵׂעָר", sprite:"assets/noa-neat-v2.png" },
  { id:"dressRose", icon:"👗", name:"שִׂמְלַת הַוְּרָדִים", detail:"שמלה ורודה עם חגורה מוזהבת", category:"dress", categoryName:"שְׂמָלוֹת", sprite:"assets/noa-dress-rose-v2.png" },
  { id:"dressViolet", icon:"👗", name:"שִׂמְלַת הַסִּגָּלִיּוֹת", detail:"שמלה סגולה עם שכבות חגיגיות", category:"dress", categoryName:"שְׂמָלוֹת", sprite:"assets/noa-dress-violet-v2.png" },
  { id:"dressMint", icon:"👗", name:"שִׂמְלַת הַנַּעֲנָע", detail:"שמלה ירקרקה עם תחרה לבנה", category:"dress", categoryName:"שְׂמָלוֹת", sprite:"assets/noa-dress-mint-v3.png" },
  { id:"dressStar", icon:"👗", name:"שִׂמְלַת שְׁמֵי הַלַּיְלָה", detail:"שמלה כחולה עם כוכבים מוזהבים", category:"dress", categoryName:"שְׂמָלוֹת", sprite:"assets/noa-dress-star-v2.png" },
  { id:"shoesPurple", icon:"👟", name:"נַעֲלֵי הַכּוֹכָבִים", detail:"נעליים סגולות עם פס מוזהב", category:"shoes", categoryName:"נַעֲלַיִם" },
  { id:"shoesPink", icon:"👟", name:"נַעֲלֵי הַסֻּכָּרִיָּה", detail:"נעליים ורודות עם נקודות לבנות", category:"shoes", categoryName:"נַעֲלַיִם" },
  { id:"crown", icon:"👑", name:"כֶּתֶר הָאוֹר", detail:"כתר מוזהב משובץ באבנים", category:"head", categoryName:"אַבִּיזָרִים" },
  { id:"headband", icon:"🎀", name:"קֶשֶׁר הַפַּרְפַּר", detail:"קשת ורודה וחגיגית לשיער", category:"head", categoryName:"אַבִּיזָרִים" },
  { id:"necklace", icon:"💎", name:"שַׁרְשֶׁרֶת הַלֵּב", detail:"שרשרת מוזהבת עם תליון ורוד", category:"jewelry", categoryName:"תַּכְשִׁיטִים" }
];

const toys = [
  { id:"teddy", icon:"🧸", name:"דובי חיבוקים", cost:6 }, { id:"doll", icon:"🪆", name:"בובת הפתעה", cost:8 },
  { id:"unicorn", icon:"🦄", name:"חד־קרן נוצץ", cost:10 }, { id:"ball", icon:"⚽", name:"כדור אלופות", cost:7 },
  { id:"rocket", icon:"🚀", name:"טיל לחלל", cost:12 }, { id:"puzzle", icon:"🧩", name:"פאזל צבעוני", cost:9 },
  {id:"train",icon:"🚂",name:"רכבת קסומה",cost:11},{id:"robot",icon:"🤖",name:"רובוט חכם",cost:14},{id:"kite",icon:"🪁",name:"עפיפון",cost:8},{id:"yo_yo",icon:"🪀",name:"יו־יו",cost:7},{id:"drum",icon:"🥁",name:"תוף",cost:10},{id:"guitar",icon:"🎸",name:"גיטרה",cost:15},{id:"camera",icon:"📷",name:"מצלמה",cost:13},{id:"paint",icon:"🎨",name:"ערכת ציור",cost:12},{id:"book",icon:"📕",name:"ספר סיפורים",cost:9},{id:"globe_toy",icon:"🌍",name:"גלובוס",cost:14},{id:"dino",icon:"🦕",name:"דינוזאור",cost:11},{id:"butterfly",icon:"🦋",name:"פרפר קסום",cost:8},{id:"crown_toy",icon:"👑",name:"כתר משחק",cost:10},{id:"wand",icon:"🪄",name:"שרביט",cost:12},{id:"music_box",icon:"🎵",name:"תיבת נגינה",cost:15},{id:"snow_globe",icon:"🔮",name:"כדור שלג",cost:16},{id:"duck",icon:"🦆",name:"ברווז צעצוע",cost:7},{id:"penguin",icon:"🐧",name:"פינגווין",cost:10},{id:"panda",icon:"🐼",name:"פנדה",cost:12},{id:"fox",icon:"🦊",name:"שועל",cost:12},{id:"whale",icon:"🐳",name:"לווייתן",cost:13},{id:"car",icon:"🚗",name:"מכונית",cost:9},{id:"plane",icon:"✈️",name:"מטוס",cost:14},{id:"chess",icon:"♟️",name:"ערכת שחמט",cost:17}
];

const roomItems = [
  { id:"sofa", icon:"🛋️", name:"סַפַּת מַמְתַּקִּים", cost:15, kind:"room" },
  { id:"armchair", icon:"🪑", name:"כֻּרְסַת עֲנָנִים", cost:13, kind:"room" },
  { id:"beanbag", icon:"🟣", name:"פּוּף סִגָּלִי", cost:9, kind:"room" },
  { id:"plant", icon:"🪴", name:"עֲצִיץ הַמַּזָּל", cost:8, kind:"room" },
  { id:"books", icon:"📚", name:"סִפְרֵי הַקֶּסֶם", cost:7, kind:"room" },
  { id:"mirror", icon:"🪞", name:"מַרְאַת הַכּוֹכָבִים", cost:12, kind:"room" },
  { id:"music", icon:"🎵", name:"רַדְיוֹ הָרִקּוּדִים", cost:10, kind:"room" },
  { id:"cat", icon:"🐱", name:"הֶחָתוּל לוּלִי", cost:12, kind:"room" },
  { id:"catbed", icon:"🐱", name:"פִּנַּת הֶחָתוּל", cost:11, kind:"room" }
];

const specificRoomItems=[
  {id:"blender",icon:"🥤",name:"בְּלֶנְדֶּר",cost:10},{id:"toaster",icon:"🍞",name:"טוֹסְטֶר",cost:9},{id:"dishes",icon:"🍽️",name:"צַלָּחוֹת וְכוֹסוֹת",cost:8},{id:"fridge",icon:"🧊",name:"מְקָרֵר",cost:16},
  {id:"bed",icon:"🛏️",name:"מִטָּה",cost:16},{id:"nightstand",icon:"🗄️",name:"שִׁדַּת לַיְלָה",cost:10},{id:"bedlamp",icon:"💡",name:"מְנוֹרַת לַיְלָה",cost:8},{id:"blankets",icon:"🧺",name:"סַל שְׂמִיכוֹת",cost:9},
  {id:"lounger",icon:"🪑",name:"כִּסֵּא שֶׁמֶשׁ",cost:11},{id:"bistro",icon:"☕",name:"שֻׁלְחַן מִרְפֶּסֶת",cost:12},{id:"planter",icon:"🌺",name:"אַדְנִית פְּרָחִים",cost:9},{id:"lantern",icon:"🏮",name:"פָּנָס",cost:8},
  {id:"swing",icon:"🎠",name:"נַדְנֵדָה",cost:15},{id:"bench",icon:"🪑",name:"סַפְסַל גִּנָּה",cost:13},{id:"watering",icon:"🚿",name:"מַשְׁקֶה",cost:8},{id:"flowercart",icon:"🌼",name:"עֶגְלַת פְּרָחִים",cost:12},
  {id:"bathtub",icon:"🛁",name:"אַמְבַּטְיָה",cost:16},{id:"towels",icon:"🧻",name:"מַתְלֶה מַגָּבוֹת",cost:9},{id:"laundry",icon:"🧺",name:"סַל כְּבִיסָה",cost:10},{id:"soap",icon:"🧼",name:"מַעֲרֶכֶת סַבּוֹנִים",cost:8},
  {id:"toychest",icon:"🧰",name:"אַרְגַּז צַעֲצוּעִים",cost:13},{id:"dollhouse",icon:"🏠",name:"בֵּית בֻּבּוֹת",cost:15},{id:"blocks",icon:"🧱",name:"קֻבִּיּוֹת",cost:9},{id:"easel",icon:"🖼️",name:"כַּן צִיּוּר",cost:11},
  {id:"deskchair",icon:"🪑",name:"כִּסֵּא לִמּוּד",cost:12},{id:"globe",icon:"🌍",name:"גְּלוֹבּוּס",cost:11},{id:"pencils",icon:"✏️",name:"כּוֹס עֶפְרוֹנוֹת",cost:7},{id:"readlamp",icon:"🔦",name:"מְנוֹרַת קְרִיאָה",cost:9},
  {id:"vanity",icon:"🪞",name:"שֻׁלְחַן אִפּוּר",cost:15},{id:"dressrack",icon:"👗",name:"מַתְלֶה שְׂמָלוֹת",cost:13},{id:"shoerack",icon:"👠",name:"מַדַּף נַעֲלַיִם",cost:11},{id:"jewelbox",icon:"💍",name:"קֻפְסַת תַּכְשִׁיטִים",cost:10}
].map((item)=>({...item,kind:"room",emoji:true}));
roomItems.push(...specificRoomItems);

const rooms = [
  {id:"living",name:"הַסָּלוֹן",icon:"🛋️",table:2,bg:"assets/noa-room-v2.png",items:["sofa","armchair","plant","cat","catbed"]},
  {id:"kitchen",name:"הַמִּטְבָּח",icon:"🧁",table:5,bg:"assets/bg-kitchen-v1.png",items:["blender","toaster","dishes","fridge"]},
  {id:"bedroom",name:"חֲדַר הַשֵּׁנָה",icon:"🛏️",table:3,bg:"assets/bg-bedroom-v1.png",items:["bed","nightstand","bedlamp","blankets"]},
  {id:"balcony",name:"הַמִּרְפֶּסֶת",icon:"🌤️",table:4,bg:"assets/bg-balcony-v1.png",items:["lounger","bistro","planter","lantern"]},
  {id:"yard",name:"הֶחָצֵר",icon:"🌷",table:6,bg:"assets/bg-yard-v1.png",items:["swing","bench","watering","flowercart"]},
  {id:"bathroom",name:"הָאַמְבַּטְיָה",icon:"🫧",table:7,bg:"assets/bg-bathroom-v1.png",items:["bathtub","towels","laundry","soap"]},
  {id:"playroom",name:"חֲדַר הַמִּשְׂחָקִים",icon:"🧸",table:8,bg:"assets/bg-playroom-v1.png",items:["toychest","dollhouse","blocks","easel"]},
  {id:"study",name:"חֲדַר הַלִּמּוּד",icon:"📚",table:9,bg:"assets/bg-study-v1.png",items:["deskchair","globe","pencils","readlamp"]},
  {id:"dressing",name:"חֲדַר הָאַרוֹנוֹת",icon:"🎀",table:10,bg:"assets/bg-dressing-v1.png",items:["vanity","dressrack","shoerack","jewelbox"]}
];

const saved = JSON.parse(localStorage.getItem("noaMultiplyPlayer") || "{}");
const migratedWardrobe = [...new Set((Array.isArray(saved.wardrobe) ? saved.wardrobe : []).map((id) => id === "dress" ? "dressRose" : id === "shoes" ? "shoesPurple" : id))];
const inferredEquipped = {
  hair: migratedWardrobe.includes("comb") ? "comb" : null,
  dress: migratedWardrobe.find((id) => id.startsWith("dress")) || null,
  shoes: migratedWardrobe.find((id) => id.startsWith("shoes")) || null,
  head: migratedWardrobe.find((id) => ["crown","headband"].includes(id)) || null,
  jewelry: migratedWardrobe.includes("necklace") ? "necklace" : null
};

const state = {
  name: typeof saved.name === "string" ? saved.name : "", table:2, queue:[], current:null, completed:0, target:4,
  attempts:0, hints:0, correct:0, streak:0, sound:true, locked:false, seriesRewarded:false,
  coins:Number(saved.coins)||0, wardrobeTokens:Number(saved.wardrobeTokens)||0, wardrobe:migratedWardrobe,
  equipped:{...inferredEquipped,...(saved.equipped||{})}, toyCollection:Array.isArray(saved.toyCollection)?saved.toyCollection:[],
  roomCollection:Array.isArray(saved.roomCollection)?saved.roomCollection:[], selectedToy:null, purchaseChallenge:null,
  roomTokens:Number(saved.roomTokens)||0, prizeTokens:Number(saved.prizeTokens)||0,
  roomPositionsByRoom:saved.roomPositionsByRoom||{living:(saved.roomPositions||{})},
  roomCollections:saved.roomCollections||{living:(Array.isArray(saved.roomCollection)?saved.roomCollection:[])},
  unlockedRooms:Array.isArray(saved.unlockedRooms)?saved.unlockedRooms:["living"],currentRoomId:saved.currentRoomId||"living",
  gameMode:"practice",examScore:0,examAnswered:0,
  gameActive:false, wardrobeMode:"closet", rewardOptions:[], roomRewardOptions:[]
};
if(!state.unlockedRooms.includes(state.currentRoomId))state.currentRoomId="living";

const $ = (id) => document.getElementById(id);
const screens = [$("welcomeScreen"),$("gameScreen"),$("finishScreen"),$("collectionScreen")];

function normalizePlayerName(name){return name.trim().toLocaleLowerCase("he-IL")}
function readProfiles(){try{return JSON.parse(localStorage.getItem("noaMultiplyProfiles")||"{}")||{}}catch(_){return {}}}
function playerSnapshot(){return {name:state.name,coins:state.coins,wardrobeTokens:state.wardrobeTokens,wardrobe:state.wardrobe,equipped:state.equipped,toyCollection:state.toyCollection,roomTokens:state.roomTokens,prizeTokens:state.prizeTokens,roomPositionsByRoom:state.roomPositionsByRoom,roomCollections:state.roomCollections,unlockedRooms:state.unlockedRooms,currentRoomId:state.currentRoomId}}
function savePlayer(){const snapshot=playerSnapshot();localStorage.setItem("noaMultiplyPlayer",JSON.stringify(snapshot));if(state.name){const profiles=readProfiles();profiles[normalizePlayerName(state.name)]=snapshot;localStorage.setItem("noaMultiplyProfiles",JSON.stringify(profiles));if($("saveStatus"))$("saveStatus").textContent=`המשחק של ${state.name} נשמר אוטומטית ✓`}}
function switchPlayer(name,autoStart=""){const cleanName=name.trim();if(!cleanName)return;if(state.name)savePlayer();const profiles=readProfiles(),profile=profiles[normalizePlayerName(cleanName)]||{name:cleanName};localStorage.setItem("noaMultiplyPlayer",JSON.stringify(profile));if(autoStart)sessionStorage.setItem("noaMultiplyAutoStart",autoStart);location.reload()}
function loadNamedPlayer(){const entered=$("playerName").value.trim();if(!entered){$("nameFeedback").textContent="כתבי שם כדי להיכנס למשחק שמור.";$("playerName").focus();return}if(normalizePlayerName(entered)===normalizePlayerName(state.name||"")){$("nameFeedback").textContent=`המשחק של ${state.name} כבר פתוח ונשמר אוטומטית.`;return}switchPlayer(entered)}
function openResetDialog(){$("resetDialogText").textContent=state.name?`כל ההתקדמות, המטבעות והפריטים של ${state.name} יימחקו.`:"כל ההתקדמות, המטבעות והפריטים יימחקו.";$("resetDialog").showModal()}
function resetCurrentGame(){const profiles=readProfiles();if(state.name)delete profiles[normalizePlayerName(state.name)];localStorage.setItem("noaMultiplyProfiles",JSON.stringify(profiles));localStorage.removeItem("noaMultiplyPlayer");sessionStorage.removeItem("noaMultiplyAutoStart");location.reload()}
function showScreen(screen){screens.forEach((item)=>item.classList.toggle("hidden",item!==screen))}
function setLayer(id,visible){$(id).classList.toggle("hidden-layer",!visible)}
function activeRoom(){return rooms.find((room)=>room.id===state.currentRoomId)||rooms[0]}
function activeRoomCollection(){state.roomCollections[state.currentRoomId]??=[];return state.roomCollections[state.currentRoomId]}
function activeRoomPositions(){state.roomPositionsByRoom[state.currentRoomId]??={};return state.roomPositionsByRoom[state.currentRoomId]}
function nextRoom(){const index=rooms.findIndex((room)=>room.id===state.currentRoomId);return index>=0&&index<rooms.length-1?rooms[index+1]:null}

function renderRoomMap(){
  $("roomMap").innerHTML=rooms.map((room)=>{const unlocked=state.unlockedRooms.includes(room.id),active=room.id===state.currentRoomId;return `<button class="room-tab ${active?"active":""} ${unlocked?"":"locked"}" data-room-tab="${room.id}" ${unlocked?"":'aria-haspopup="dialog"'}><span>${unlocked?room.icon:"🔒"}</span><strong>${room.name}</strong><small>${unlocked?`כֶּפֶל ${room.table}`:"נָעוּל"}</small></button>`}).join("");
  document.querySelectorAll("[data-room-tab]").forEach((button)=>button.addEventListener("click",()=>handleRoomTab(button.dataset.roomTab)));
}
function selectRoom(id){if(!state.unlockedRooms.includes(id))return;state.gameActive=false;state.currentRoomId=id;state.table=activeRoom().table;savePlayer();updatePlayerUI();returnHome()}
function handleRoomTab(id){if(state.unlockedRooms.includes(id))return selectRoom(id);const index=rooms.findIndex((room)=>room.id===id),firstLocked=rooms.findIndex((room)=>!state.unlockedRooms.includes(room.id)),room=rooms[index];$("lockedRoomIcon").textContent=index===firstLocked?"✨":"🔒";$("lockedRoomTitle").textContent=room.name;if(index===firstLocked){const prerequisite=rooms[index-1];$("lockedRoomText").textContent=`כדי לפתוח את החדר צריך לעבור בוחן של 10 תרגילים בכפל של ${prerequisite.table}. האם את מוכנה לבוחן?`;$("startUnlockExam").classList.remove("hidden");$("startUnlockExam").dataset.room=id}else{$("lockedRoomText").textContent="יש לסיים את השלבים והחדרים הקודמים לפני שאפשר לפתוח את החדר הזה.";$("startUnlockExam").classList.add("hidden")}$("lockedRoomDialog").showModal()}
function beginLockedRoomExam(){const targetId=$("startUnlockExam").dataset.room,index=rooms.findIndex((room)=>room.id===targetId);if(index<1)return;$("lockedRoomDialog").close();state.currentRoomId=rooms[index-1].id;state.table=rooms[index-1].table;savePlayer();updatePlayerUI();startGame("exam")}

function updatePlayerUI(){
  const room=activeRoom(),collection=activeRoomCollection(),positions=activeRoomPositions(),upNext=nextRoom();state.table=room.table;
  $("coinCount").textContent=state.coins; $("shopCoins").textContent=state.coins;
  $("tokenBadge").classList.add("hidden");
  $("wardrobeTokenCount").textContent=state.wardrobeTokens;
  $("playerNameDisplay").textContent=state.name||"הַכּוֹכֶבֶת";
  if($("saveStatus"))$("saveStatus").textContent=state.name?`המשחק של ${state.name} נשמר אוטומטית ✓`:"ההתקדמות נשמרת אוטומטית לפי השם שלך 💾";
  $("currentRoomIcon").textContent=room.icon;$("currentRoomName").textContent=room.name;$("currentRoomTable").textContent=`משחקים בכפל של ${room.table} • ארבעה תרגילים`;
  $("examButton").classList.toggle("hidden",!upNext||state.unlockedRooms.includes(upNext.id));
  if(upNext)$("examButton").textContent=`מבחן ×${room.table} לפתיחת ${upNext.name}`;
  $("avatarCard").querySelector(".avatar-stage").style.backgroundImage=`url("${room.bg}")`;
  renderRoomMap();
  setLayer("hairMessy",state.equipped.hair!=="comb"); setLayer("hairNeat",state.equipped.hair==="comb"); setLayer("messyMarks",state.equipped.hair!=="comb");
  ["dressRose","dressViolet","dressMint","dressStar"].forEach((id)=>setLayer(`${id}Layer`,state.equipped.dress===id));
  ["shoesPurple","shoesPink"].forEach((id)=>setLayer(`${id}Layer`,state.equipped.shoes===id));
  setLayer("crownLayer",state.equipped.head==="crown"); setLayer("headbandLayer",state.equipped.head==="headband"); setLayer("necklaceLayer",state.equipped.jewelry==="necklace");
  const spriteState=state.equipped.dress||(state.equipped.hair==="comb"?"comb":"messy");
  const spriteItem=wardrobeItems.find((item)=>item.id===spriteState);
  $("noaSprite").src=spriteItem?.sprite||"assets/noa-messy-v2.png";
  $("noaSprite").alt=spriteState==="messy"?"נועה עם שיער בלונדיני ארוך ומבולגן ובגדי התחלה מרופטים":"נועה לבושה בפריטים שנבחרו מהמלתחה";
  const collected=wardrobeItems.filter((item)=>state.wardrobe.includes(item.id)&&item.sprite);
  $("ownedWardrobe").innerHTML=`<button class="wardrobe-thumb ${spriteState==="messy"?"selected":""}" data-quick-wear="messy"><img src="assets/noa-messy-v2.png" alt=""/><small>בִּגְדֵי הַהַתְחָלָה</small></button>`+collected.map((item)=>`<button class="wardrobe-thumb ${spriteState===item.id?"selected":""}" data-quick-wear="${item.id}"><img src="${item.sprite}" alt=""/><small>${item.name}</small></button>`).join("");
  document.querySelectorAll("[data-quick-wear]").forEach((button)=>button.addEventListener("click",()=>quickWear(button.dataset.quickWear)));
  const collectedToys=toys.filter((toy)=>state.toyCollection.includes(toy.id));
  $("homeToyCollection").innerHTML=collectedToys.length?collectedToys.map((toy)=>`<span class="toy-chip" title="${toy.name}">${toy.icon}</span>`).join(""):"<i>המדף מחכה לצעצוע הראשון</i>";
  $("roomToyCollection").innerHTML="";
  const defaultSpots=[{x:5,y:57},{x:25,y:53},{x:67,y:57},{x:83,y:42}];
  $("roomDecor").innerHTML=roomItems.filter((item)=>collection.includes(item.id)).map((item,index)=>{const position=positions[item.id]||(item.emoji?defaultSpots[index%defaultSpots.length]:null),placed=position?`left:${position.x}%;top:${position.y}%;right:auto;bottom:auto;`:"",artClass=item.emoji?"room-emoji-item":`room-item-art room-art-${item.id}`;return `<span class="room-decor-item ${artClass}" data-room="${item.id}" role="button" tabindex="0" aria-label="${item.name}, אפשר לגרור" title="גרירה מזיזה; לחיצה כפולה מחזירה למקום" style="animation-delay:${index*70}ms;${placed}">${item.emoji?item.icon:""}</span>`}).join("");
  enableRoomDragging();
  renderCollectionWall();
}

function quickWear(id){if(id==="messy"){state.equipped.hair=null;state.equipped.dress=null}else{const item=wardrobeItems.find((entry)=>entry.id===id);if(!item||!state.wardrobe.includes(id))return;state.equipped[item.category]=id;if(item.category==="dress")state.equipped.hair="comb"}savePlayer();updatePlayerUI();ping(520,.06)}

function enableRoomDragging(){
  const stage=$("avatarCard").querySelector(".avatar-stage");
  document.querySelectorAll(".room-decor-item").forEach((item)=>{
    item.addEventListener("pointerdown",(event)=>{
      if($("welcomeScreen").classList.contains("hidden"))return;
      event.preventDefault();item.classList.add("dragging");item.setPointerCapture?.(event.pointerId);
      const stageRect=stage.getBoundingClientRect(),itemRect=item.getBoundingClientRect();
      const offsetX=event.clientX-itemRect.left,offsetY=event.clientY-itemRect.top;
      const move=(moveEvent)=>{const maxX=stageRect.width-itemRect.width,maxY=stageRect.height-itemRect.height;const left=Math.max(0,Math.min(maxX,moveEvent.clientX-stageRect.left-offsetX));const top=Math.max(0,Math.min(maxY,moveEvent.clientY-stageRect.top-offsetY));item.style.left=`${left/stageRect.width*100}%`;item.style.top=`${top/stageRect.height*100}%`;item.style.right="auto";item.style.bottom="auto"};
      const finish=()=>{item.classList.remove("dragging");const left=parseFloat(item.style.left)||0,top=parseFloat(item.style.top)||0;activeRoomPositions()[item.dataset.room]={x:Number(left.toFixed(2)),y:Number(top.toFixed(2))};savePlayer();item.removeEventListener("pointermove",move);item.removeEventListener("pointerup",finish);item.removeEventListener("pointercancel",finish)};
      item.addEventListener("pointermove",move);item.addEventListener("pointerup",finish);item.addEventListener("pointercancel",finish);
    });
    item.addEventListener("dblclick",()=>{delete activeRoomPositions()[item.dataset.room];savePlayer();updatePlayerUI()});
  });
}

function createPicker(){
  for(let number=2;number<=10;number+=1){const button=document.createElement("button");button.className=`table-chip${number===state.table?" selected":""}`;button.textContent=number;button.type="button";button.setAttribute("aria-label",`לוח הכפל של ${number}`);button.addEventListener("click",()=>{state.table=number;document.querySelectorAll(".table-chip").forEach((chip)=>chip.classList.remove("selected"));button.classList.add("selected");ping(380,.06)});$("tablePicker").appendChild(button)}
}

function buildQueue(){const factors=state.gameMode==="exam"?[1,2,3,4,5,6,7,8,9,10]:[2,3,4,5,6,7,8,9,10];for(let index=factors.length-1;index>0;index-=1){const randomIndex=Math.floor(Math.random()*(index+1));[factors[index],factors[randomIndex]]=[factors[randomIndex],factors[index]]}state.queue=factors.slice(0,state.target).map((factor)=>({a:state.table,b:factor}))}

function startGame(mode="practice"){
  const entered=$("playerName").value.trim();
  if(!entered){$("nameFeedback").textContent="כִּתְבִי אֶת הַשֵּׁם שֶׁלָּךְ כְּדֵי שֶׁנּוּכַל לְהַתְחִיל.";$("playerName").focus();return}
  if(normalizePlayerName(entered)!==normalizePlayerName(state.name||"")){switchPlayer(entered,mode);return}
  state.name=entered;savePlayer();updatePlayerUI();$("nameFeedback").textContent="";
  Object.assign(state,{gameMode:mode,target:mode==="exam"?10:4,completed:0,attempts:0,hints:0,correct:0,streak:0,locked:false,seriesRewarded:false,gameActive:true,rewardOptions:[],roomRewardOptions:[],examScore:0,examAnswered:0});state.table=activeRoom().table;buildQueue();
  $("gameScreen").classList.toggle("exam-mode",mode==="exam");$("examBanner").classList.toggle("hidden",mode!=="exam");
  $("resumeButton").classList.add("hidden");
  $("gameAvatarSlot").appendChild($("avatarCard"));$("moodBubble").textContent=`${state.name}, אנחנו צוות!`;showScreen($("gameScreen"));nextQuestion();
}

function nextQuestion(){
  if(state.completed>=state.target)return state.gameMode==="exam"?finishExam():finishGame();state.current=state.queue.shift();state.attempts=0;state.locked=false;
  $("answerInput").value="";$("answerInput").className="";$("feedback").className="feedback";$("feedback").textContent="אפשר לספור את הקבוצות, לא צריך למהר.";$("strategyBox").classList.add("hidden");$("strategyButton").classList.remove("hidden");$("checkButton").disabled=false;
  $("equation").textContent=`${state.current.a} × ${state.current.b}`;$("visualCaption").textContent=`${state.current.a} קבוצות, בכל קבוצה ${state.current.b}`;$("moodBubble").textContent="חושבות יחד 💜";renderGroups();renderAttempts();updateProgress();setTimeout(()=>$("answerInput").focus(),120);
}

function renderGroups(){const{a,b}=state.current;const root=$("groups");root.innerHTML="";root.setAttribute("aria-label",`${a} קבוצות של ${b} נקודות`);for(let groupIndex=0;groupIndex<a;groupIndex+=1){const group=document.createElement("div");group.className="group";group.style.gridTemplateColumns=`repeat(${Math.min(b,5)}, 1fr)`;group.style.animationDelay=`${groupIndex*45}ms`;group.setAttribute("aria-label",`קבוצה ${groupIndex+1}: ${b} נקודות`);for(let dotIndex=0;dotIndex<b;dotIndex+=1){const dot=document.createElement("span");dot.className="dot";group.appendChild(dot)}root.appendChild(group)}}
function renderAttempts(){const root=$("attemptDots");root.innerHTML="";for(let index=0;index<3;index+=1){const dot=document.createElement("span");if(index<state.attempts)dot.className="used";root.appendChild(dot)}}

function checkAnswer(){if(state.locked)return;const raw=$("answerInput").value.trim();if(!/^\d+$/.test(raw)){$("feedback").textContent="כתבי מספר בתיבה, ואז נבדוק יחד.";$("answerInput").focus();return}const expected=state.current.a*state.current.b;const answer=Number(raw);state.attempts+=1;renderAttempts();if(state.gameMode==="exam")return handleExamAnswer(answer,expected);if(answer===expected)handleCorrect();else handleWrong(answer,expected)}
function handleExamAnswer(answer,expected){state.locked=true;state.completed+=1;state.examAnswered+=1;$("checkButton").disabled=true;if(answer===expected){state.examScore+=1;$("answerInput").className="correct";$("feedback").className="feedback success";$("feedback").textContent="נכון!";ping(620,.08)}else{$("answerInput").className="wrong";$("feedback").className="feedback try-again";$("feedback").textContent=`התשובה היא ${expected}. ממשיכות לתרגיל הבא.`;ping(190,.06)}updateProgress();setTimeout(nextQuestion,1000)}
function handleCorrect(){state.locked=true;state.correct+=1;state.completed+=1;state.streak+=1;state.coins+=2;savePlayer();updatePlayerUI();updateProgress();$("answerInput").className="correct";$("feedback").className="feedback success";$("feedback").textContent="בדיוק! הרווחת 2 מטבעות 🪙";$("checkButton").disabled=true;$("moodBubble").textContent="יש! הצלחנו! ✨";ping(540,.09);setTimeout(()=>ping(720,.12),110);setTimeout(nextQuestion,950)}
function handleWrong(answer,expected){state.streak=0;$("answerInput").className="wrong";$("feedback").className="feedback try-again";$("feedback").textContent=state.attempts===1?`${answer>expected?"המספר קצת גדול מדי":"המספר קצת קטן מדי"}. נסי לספור קבוצה־קבוצה.`:"כמעט שם. הרמז מפרק את הדרך לצעדים קטנים.";$("moodBubble").textContent="טעות היא חלק מהדרך ♡";if(state.attempts>1)showStrategy();ping(190,.06);setTimeout(()=>{$("answerInput").className="";$("answerInput").select()},430)}
function showStrategy(){const{a,b}=state.current;$("strategyBox").textContent=b<=6?`אפשר לחבר: ${Array(b).fill(a).join(" + ")}`:`אפשר לחשוב על ${a} × ${b-1}, ואז להוסיף עוד ${a}.`;$("strategyBox").classList.remove("hidden");$("strategyButton").classList.add("hidden")}
function requestHint(){if($("strategyBox").classList.contains("hidden"))state.hints+=1;showStrategy();ping(420,.05)}
function updateProgress(){$("progressFill").style.width=`${(state.completed/state.target)*100}%`;$("progressText").textContent=`${state.completed} מתוך ${state.target}`}

function makeRewardOptions(){const available=wardrobeItems.filter((item)=>!state.wardrobe.includes(item.id));for(let index=available.length-1;index>0;index-=1){const randomIndex=Math.floor(Math.random()*(index+1));[available[index],available[randomIndex]]=[available[randomIndex],available[index]]}state.rewardOptions=available.slice(0,4).map((item)=>item.id)}
function renderWardrobeChoices(){
  const rewardMode=state.wardrobeMode==="reward";
  const items=rewardMode?wardrobeItems.filter((item)=>item.sprite&&state.rewardOptions.includes(item.id)):wardrobeItems.filter((item)=>item.sprite&&state.wardrobe.includes(item.id));
  $("wardrobeTitle").textContent=rewardMode?"אַרְבָּעָה פְּרִיטִים — שְׁתֵּי בְּחִירוֹת":"מַחְלִיפוֹת בְּגָדִים";
  $("wardrobeText").textContent=rewardMode?"קִרְאִי אֶת שְׁמוֹת הַפְּרִיטִים וּבַחֲרִי אֵילוּ שְׁנַיִם יִצְטָרְפוּ לַמֶּלְתָּחָה.":"בחרי פריט שכבר אספת כדי להלביש בו את נועה.";
  $("wardrobeTokenLine").classList.toggle("hidden",!rewardMode);$("wardrobeTokenCount").textContent=state.wardrobeTokens;
  $("wardrobeEmpty").classList.toggle("hidden",items.length>0);
  $("wardrobeChoices").innerHTML=(rewardMode?`<div class="reward-four-note">הבחירה היא מתוך ארבעה פריטים בלבד</div>`:"")+items.map((item)=>{const owned=state.wardrobe.includes(item.id);const equipped=state.equipped[item.category]===item.id;const disabled=rewardMode&&state.wardrobeTokens<1&&!owned;const status=equipped?"לָבוּשׁ עַכְשָׁיו":owned?"לִלְבֹּשׁ":disabled?"הַבְּחִירוֹת נִגְמְרוּ":"לִבְחֹר";return `<button class="choice-card ${owned?"owned":""} ${equipped?"equipped":""}" data-wardrobe="${item.id}" ${disabled?"disabled":""}><strong>${item.name}</strong><em>${item.detail}</em><span class="choice-status">${status}</span></button>`}).join("");
  document.querySelectorAll("[data-wardrobe]").forEach((button)=>button.addEventListener("click",()=>chooseOrEquip(button.dataset.wardrobe)));
}
function openWardrobe(mode="closet"){state.wardrobeMode=mode;if(mode==="reward"&&state.rewardOptions.length===0)makeRewardOptions();renderWardrobeChoices();$("wardrobeDialog").showModal()}
function chooseOrEquip(id){const item=wardrobeItems.find((entry)=>entry.id===id);if(!item)return;const owned=state.wardrobe.includes(id);if(!owned){if(state.wardrobeMode!=="reward"||state.wardrobeTokens<1||!state.rewardOptions.includes(id))return;state.wardrobe.push(id);state.wardrobeTokens-=1}state.equipped[item.category]=id;savePlayer();updatePlayerUI();renderWardrobeChoices();$("moodBubble").textContent="איזה יופי! ✨";ping(620,.08);setTimeout(()=>ping(820,.13),100)}

function makeRoomRewardOptions(){const allowed=new Set(activeRoom().items),collection=activeRoomCollection();const pool=[...wardrobeItems.filter((item)=>item.sprite&&!state.wardrobe.includes(item.id)).map((item)=>({key:`wardrobe:${item.id}`})),...roomItems.filter((item)=>allowed.has(item.id)&&!collection.includes(item.id)).map((item)=>({key:`room:${item.id}`}))];for(let index=pool.length-1;index>0;index-=1){const randomIndex=Math.floor(Math.random()*(index+1));[pool[index],pool[randomIndex]]=[pool[randomIndex],pool[index]]}state.roomRewardOptions=pool.slice(0,4).map((item)=>item.key)}
function renderRoomRewards(){$("roomRewardEmpty").classList.toggle("hidden",state.roomRewardOptions.length>0);$("roomRewardChoices").innerHTML=state.roomRewardOptions.map((key)=>{const[kind,id]=key.split(":"),item=kind==="wardrobe"?wardrobeItems.find((entry)=>entry.id===id):roomItems.find((entry)=>entry.id===id);const art=kind==="wardrobe"?`<img class="prize-clothing-img" src="${item.sprite}" alt=""/>`:item.emoji?`<span class="room-choice-icon room-emoji-preview">${item.icon}</span>`:`<span class="room-choice-icon room-item-art room-art-${id}"></span>`;return `<button class="room-choice-card" data-prize="${key}" ${state.prizeTokens<1?"disabled":""}>${art}<strong>${item.name}</strong><small>${kind==="wardrobe"?"פריט לבוש לנועה":"פריט חדש לחדר"}</small></button>`}).join("");document.querySelectorAll("[data-prize]").forEach((button)=>button.addEventListener("click",()=>chooseRoomReward(button.dataset.prize)))}
function openRoomRewards(){if(state.roomRewardOptions.length===0)makeRoomRewardOptions();renderRoomRewards();$("roomRewardDialog").showModal()}
function chooseRoomReward(key){if(state.prizeTokens<1||!state.roomRewardOptions.includes(key))return;const[kind,id]=key.split(":");if(kind==="wardrobe"){const item=wardrobeItems.find((entry)=>entry.id===id);if(!state.wardrobe.includes(id))state.wardrobe.push(id);state.equipped[item.category]=id;if(item.category==="dress")state.equipped.hair="comb"}else if(!activeRoomCollection().includes(id))activeRoomCollection().push(id);state.prizeTokens-=1;savePlayer();updatePlayerUI();renderRoomRewards();$("moodBubble").textContent="בחירה נהדרת! ✨";ping(580,.08);setTimeout(()=>{$("roomRewardDialog").close();returnHome()},650)}

function renderCollectionWall(){
  if(!$("collectionWall"))return;
  $("collectionTitle").textContent=`קיר האוצרות של ${state.name||"הכוכבת"}`;
  $("collectionWall").innerHTML=toys.map((item,index)=>{const owned=state.toyCollection.includes(item.id);return `<button class="collection-slot ${owned?"owned":"ghost"}" data-collection-id="${item.id}" aria-label="${owned?item.name:`${item.name}, עדיין לא נקנה`}" title="${owned?item.name:"לחצי כדי לקנות בחנות"}"><span class="slot-number">${index+1}</span><b>${item.icon}</b><small>${item.name}</small></button>`}).join("");
  document.querySelectorAll("[data-collection-id]").forEach((button)=>button.addEventListener("click",()=>{const id=button.dataset.collectionId;if(!state.toyCollection.includes(id))openShop(id)}));
}
function showCollection(){state.gameActive=false;renderCollectionWall();showScreen($("collectionScreen"))}
function renderShop(focusId=""){
  $("shopCoins").textContent=state.coins;
  const ownedItems=toys.filter((item)=>state.toyCollection.includes(item.id));
  $("toyCollection").innerHTML=ownedItems.length?ownedItems.map((item)=>`<span class="toy-on-shelf" title="${item.name}">${item.icon}</span>`).join(""):"<i>המדפים מחכים לפריט הראשון שלך</i>";
  $("shopItems").innerHTML=toys.map((item)=>{const owned=state.toyCollection.includes(item.id),poor=state.coins<item.cost;return `<article class="shop-card ${owned?"owned":""} ${poor&&!owned?"too-expensive":""} ${focusId===item.id?"shop-focus":""}" data-shop-card="${item.id}"><div class="shop-toy">${item.icon}</div><strong>${item.name}</strong><span class="shop-kind">פריט ללוח האוסף</span><span>${owned?"כבר באוסף ✓":`${item.cost} מטבעות`}</span><button class="shop-buy" data-shop-id="toy:${item.id}" ${owned||poor?"disabled":""}>${owned?"נאסף":poor?"חסרים מטבעות":"לקנייה"}</button></article>`}).join("");
  document.querySelectorAll("[data-shop-id]").forEach((button)=>button.addEventListener("click",()=>startPurchase(button.dataset.shopId)));
  if(focusId)setTimeout(()=>document.querySelector(`[data-shop-card="${focusId}"]`)?.scrollIntoView({block:"center",behavior:"smooth"}),80);
}
function openShop(focusId=""){renderShop(focusId);$("shopDialog").showModal()}
function startPurchase(key){const[,id]=key.split(":"),item=toys.find((entry)=>entry.id===id);if(!item||state.toyCollection.includes(id)||state.coins<item.cost)return;state.selectedToy={...item,kind:"toy"};state.purchaseChallenge={a:state.table,b:2+Math.floor(Math.random()*9)};$("purchaseToyIcon").textContent=item.icon;$("purchaseTitle").textContent=`${item.name} כמעט שלך!`;$("purchaseEquation").textContent=`${state.purchaseChallenge.a} × ${state.purchaseChallenge.b} = ?`;$("purchaseAnswer").value="";$("purchaseFeedback").textContent="";$("purchaseFeedback").className="purchase-feedback";$("shopDialog").close();$("purchaseDialog").showModal();setTimeout(()=>$("purchaseAnswer").focus(),100)}
function checkPurchase(){const raw=$("purchaseAnswer").value.trim();if(!/^\d+$/.test(raw)){$("purchaseFeedback").textContent="כתבי מספר כדי להשלים את הקנייה.";$("purchaseFeedback").className="purchase-feedback error";return}const expected=state.purchaseChallenge.a*state.purchaseChallenge.b;if(Number(raw)!==expected){$("purchaseFeedback").textContent=Number(raw)>expected?"קצת גדול מדי — נסי שוב.":"קצת קטן מדי — נסי שוב.";$("purchaseFeedback").className="purchase-feedback error";ping(190,.06);$("purchaseAnswer").select();return}state.coins-=state.selectedToy.cost;state.toyCollection.push(state.selectedToy.id);savePlayer();updatePlayerUI();$("purchaseFeedback").textContent=`נכון! ${state.selectedToy.name} נוסף ללוח האוסף 🎉`;$("purchaseFeedback").className="purchase-feedback ok";$("purchaseCheck").disabled=true;ping(560,.08);setTimeout(()=>ping(760,.12),100);setTimeout(()=>{$("purchaseDialog").close();$("purchaseCheck").disabled=false;openShop()},1100)}
function cancelPurchase(){$("purchaseDialog").close();openShop()}

function finishGame(){
  if(!state.seriesRewarded){state.prizeTokens+=1;state.seriesRewarded=true;makeRoomRewardOptions();savePlayer();updatePlayerUI()}state.gameActive=false;$("resumeButton").classList.add("hidden");
  showScreen($("finishScreen"));$("finishHeading").textContent=`${state.name}, את אלופה!`;$("finishText").textContent=`סיימת ארבעה תרגילים בכפל של ${state.table}. בחרי פרס אחד מתוך ארבעה פריטים.`;$("correctStat").textContent=state.correct;$("coinStat").textContent=state.coins;$("itemStat").textContent=state.wardrobe.length+state.toyCollection.length+activeRoomCollection().length;$("finishPrizeButton").classList.toggle("hidden",state.roomRewardOptions.length===0);$("moodBubble").textContent="עשינו את זה! ★";ping(520,.08);setTimeout(()=>ping(680,.08),100);setTimeout(()=>ping(840,.14),220);if(state.roomRewardOptions.length>0)setTimeout(openRoomRewards,650)
}
function finishExam(){const passed=state.examScore>=8,upNext=nextRoom();state.gameActive=false;$("resumeButton").classList.add("hidden");if(passed&&upNext){if(!state.unlockedRooms.includes(upNext.id))state.unlockedRooms.push(upNext.id);state.currentRoomId=upNext.id;state.table=upNext.table;savePlayer();updatePlayerUI()}showScreen($("finishScreen"));$("finishHeading").textContent=passed?"החדר הבא נפתח! ✨":"כמעט הצלחת";$("finishText").textContent=passed&&upNext?`${upNext.name} פתוח עכשיו. בו מתרגלים כפל של ${upNext.table}.`:`ענית נכון על ${state.examScore} מתוך 10. צריך לפחות 8 כדי לפתוח את החדר הבא.`;$("correctStat").textContent=state.examScore;$("coinStat").textContent=state.coins;$("itemStat").textContent=state.unlockedRooms.length;$("finishPrizeButton").classList.add("hidden");ping(passed?760:260,.12)}
function returnHome(){$("avatarHome").appendChild($("avatarCard"));$("moodBubble").textContent=state.equipped.hair?"מוכנה לעוד מסע!":"עוד לא התארגנתי...";$("resumeButton").classList.toggle("hidden",!state.gameActive);showScreen($("welcomeScreen"))}
function resumeGame(){if(!state.gameActive)return;$("gameAvatarSlot").appendChild($("avatarCard"));$("resumeButton").classList.add("hidden");showScreen($("gameScreen"));setTimeout(()=>$("answerInput").focus(),100)}
function printRoom(){returnHome();$("printTitle").textContent=`החדר של ${state.name||"הכוכבת"}`;setTimeout(()=>window.print(),180)}
function ping(frequency,duration){if(!state.sound)return;try{const context=new(window.AudioContext||window.webkitAudioContext)(),oscillator=context.createOscillator(),gain=context.createGain();oscillator.frequency.value=frequency;oscillator.type="sine";gain.gain.setValueAtTime(.055,context.currentTime);gain.gain.exponentialRampToValueAtTime(.001,context.currentTime+duration);oscillator.connect(gain);gain.connect(context.destination);oscillator.start();oscillator.stop(context.currentTime+duration)}catch(_){}}

createPicker();$("playerName").value=state.name;updatePlayerUI();
$("playerName").addEventListener("input",(event)=>{const typed=event.target.value.trim(),profiles=readProfiles(),hasSave=Boolean(profiles[normalizePlayerName(typed)]);$("playerNameDisplay").textContent=typed||state.name||"הַכּוֹכֶבֶת";$("nameFeedback").textContent=typed&&normalizePlayerName(typed)!==normalizePlayerName(state.name||"")?(hasSave?"מצאנו משחק שמור בשם הזה — לחצי על כניסה.":"זהו שם חדש — המשחק יתחיל מההתחלה."):""});
$("loadPlayerButton").addEventListener("click",loadNamedPlayer);$("playerName").addEventListener("keydown",(event)=>{if(event.key==="Enter")loadNamedPlayer()});$("resetButton").addEventListener("click",openResetDialog);$("confirmResetButton").addEventListener("click",resetCurrentGame);
$("startButton").addEventListener("click",()=>startGame("practice"));$("examButton").addEventListener("click",()=>startGame("exam"));$("startUnlockExam").addEventListener("click",beginLockedRoomExam);$("resumeButton").addEventListener("click",resumeGame);$("homeButton").addEventListener("click",returnHome);$("againButton").addEventListener("click",returnHome);$("finishShopButton").addEventListener("click",()=>openShop());$("finishPrizeButton").addEventListener("click",openRoomRewards);$("wardrobeButton").addEventListener("click",()=>openWardrobe("closet"));$("shopButton").addEventListener("click",()=>openShop());$("collectionButton").addEventListener("click",showCollection);$("printButton").addEventListener("click",printRoom);$("checkButton").addEventListener("click",checkAnswer);$("answerInput").addEventListener("keydown",(event)=>{if(event.key==="Enter")checkAnswer()});$("answerInput").addEventListener("input",(event)=>{event.target.value=event.target.value.replace(/\D/g,"")});$("strategyButton").addEventListener("click",requestHint);$("purchaseCheck").addEventListener("click",checkPurchase);$("purchaseAnswer").addEventListener("keydown",(event)=>{if(event.key==="Enter")checkPurchase()});$("purchaseAnswer").addEventListener("input",(event)=>{event.target.value=event.target.value.replace(/\D/g,"")});$("cancelPurchase").addEventListener("click",cancelPurchase);
$("soundButton").addEventListener("click",()=>{state.sound=!state.sound;$("soundButton").textContent=state.sound?"♫":"♩";$("soundButton").setAttribute("aria-label",state.sound?"כיבוי צלילים":"הפעלת צלילים");ping(440,.06)});
document.querySelectorAll("[data-close]").forEach((button)=>button.addEventListener("click",()=>$(button.dataset.close).close()));
const autoStartMode=sessionStorage.getItem("noaMultiplyAutoStart");if(autoStartMode){sessionStorage.removeItem("noaMultiplyAutoStart");setTimeout(()=>startGame(autoStartMode),80)}
