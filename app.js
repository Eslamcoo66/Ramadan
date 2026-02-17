const groups = {
  A: ["أصدقاء عبدالوهاب","شباب الشوكة","محلة كيل","أصدقاء حوش عيسي","شباب كوم البوص","الغراقة الغربية"],
  B: ["الشوكة الحاجر","الريف المصري","الصوالحية","أصدقاء محمد فؤاد","الزمالكاوية","البرنوجي"],
  E: ["ممتاز","كوم البوص","نجع العزايم","عزبة الست","أنصاف","أصدقاء أسامة الجارحي"],
  F: ["نجوم بطورس","الديابة","كوم القناطر","المحطة","الحريفة","الغراقة الشرقية"]
};

let tableData = {};

// تحميل البيانات من LocalStorage
function loadData() {
  const saved = localStorage.getItem('ramadanTournament');
  if(saved){ tableData = JSON.parse(saved); }
}

// حفظ البيانات في LocalStorage
function saveData() {
  localStorage.setItem('ramadanTournament', JSON.stringify(tableData));
}

function initGroup(group) {
  if(!tableData[group]){
    tableData[group] = {};
    groups[group].forEach(team => {
      tableData[group][team] = { ل:0, ف:0, ت:0, خ:0, ج:0, د:0, فرق:0, نقاط:0 };
    });
  }
}

function updateTeamSelects(group) {
  const t1 = document.getElementById('team1');
  const t2 = document.getElementById('team2');
  t1.innerHTML = t2.innerHTML = '';
  groups[group].forEach(team => {
    const opt1 = document.createElement('option'); opt1.text=team; opt1.value=team;
    const opt2 = document.createElement('option'); opt2.text=team; opt2.value=team;
    t1.add(opt1); t2.add(opt2);
  });
}

function updateTable(group) {
  const tbody = document.querySelector("#tableRanking tbody");
  tbody.innerHTML = '';
  const sorted = Object.entries(tableData[group]).sort((a,b) => b[1].نقاط - a[1].نقاط || b[1].فرق - a[1].فرق);
  sorted.forEach(([team, stats]) => {
    const row = `<tr>
      <td>${team}</td>
      <td>${stats.ل}</td><td>${stats.ف}</td><td>${stats.ت}</td><td>${stats.خ}</td>
      <td>${stats.ج}</td><td>${stats.д}</td><td>${stats.فرق}</td><td>${stats.نقاط}</td>
    </tr>`;
    tbody.innerHTML += row;
  });
}

document.getElementById('groupSelect').addEventListener('change', e => {
  const group = e.target.value;
  initGroup(group);
  updateTeamSelects(group);
  updateTable(group);
});

document.getElementById('matchForm').addEventListener('submit', e => {
  e.preventDefault();
  const group = document.getElementById('groupSelect').value;
  const t1 = document.getElementById('team1').value;
  const t2 = document.getElementById('team2').value;
  if(t1 === t2){ alert("اختر فريقين مختلفين"); return; }
  const s1 = parseInt(document.getElementById('score1').value);
  const s2 = parseInt(document.getElementById('score2').value);

  // تحديث الفريق 1
  tableData[group][t1].ل +=1;
  tableData[group][t1].ج += s1;
  tableData[group][t1].د += s2;
  tableData[group][t1].فرق = tableData[group][t1].ج - tableData[group][t1].د;
  if(s1>s2){ tableData[group][t1].ف +=1; tableData[group][t1].نقاط +=3; }
  else if(s1===s2){ tableData[group][t1].ت +=1; tableData[group][t1].نقاط +=1; }
  else{ tableData[group][t1].خ +=1; }

  // تحديث الفريق 2
  tableData[group][t2].ل +=1;
  tableData[group][t2].ج += s2;
  tableData[group][t2].د += s1;
  tableData[group][t2].فرق = tableData[group][t2].ج - tableData[group][t2].د;
  if(s2>s1){ tableData[group][t2].ف +=1; tableData[group][t2].نقاط +=3; }
  else if(s1===s2){ tableData[group][t2].ت +=1; tableData[group][t2].نقاط +=1; }
  else{ tableData[group][t2].خ +=1; }

  saveData();
  updateTable(group);
});

// التهيئة
loadData();
initGroup('A');
updateTeamSelects('A');
updateTable('A');

// تسجيل خدمة PWA
if('serviceWorker' in navigator){
  navigator.serviceWorker.register('sw.js')
    .then(()=>console.log('Service Worker مسجل'))
    .catch(()=>console.log('Service Worker فشل'));
}