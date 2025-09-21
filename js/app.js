function switchTo(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}
document.querySelectorAll('.tab').forEach(btn=>btn.addEventListener('click',()=>switchTo(btn.dataset.target)));

const messageBox=document.getElementById('messageBox');
const lockWrap=document.getElementById('lockWrap');
const lockStatus=document.getElementById('lockStatus');
const flatSelect=document.getElementById('flatSelect');
const parkingSelect=document.getElementById('parkingSelect');
const parkingBtn=document.getElementById('parkingBtn');
const gateLeft=document.querySelector('.gate.left');
const gateRight=document.querySelector('.gate.right');
const logList=document.getElementById('logList');
const familyList=document.getElementById('familyList');
const settingsFamily=document.getElementById('settingsFamily');
const settingsFaces=document.getElementById('settingsFaces');

const familyForm=document.getElementById('familyForm');
const showFamilyFormBtn=document.getElementById('showFamilyFormBtn');
const saveFamilyBtn=document.getElementById('saveFamilyBtn');
const cancelFamilyBtn=document.getElementById('cancelFamilyBtn');

const faceForm=document.getElementById('faceForm');
const showFaceFormBtn=document.getElementById('showFaceFormBtn');
const saveFaceBtn=document.getElementById('saveFaceBtn');
const cancelFaceBtn=document.getElementById('cancelFaceBtn');
const facePhoto=document.getElementById('facePhoto');
const facePreview=document.getElementById('facePreview');

const mainFlatSelect=document.getElementById('mainFlatSelect');
const notifToggle=document.getElementById('notifToggle');
const callNotifToggle=document.getElementById('callNotifToggle');
const dndToggle=document.getElementById('dndToggle');
const logoutBtn=document.getElementById('logoutBtn');

let idSeq=1;let editingFamily=null;let editingFace=null;

function showMessage(text){messageBox.textContent=text;setTimeout(()=>{messageBox.textContent=""},2000);}
function addLog(type,text){const ts=new Date().toLocaleTimeString();const li=document.createElement('li');li.textContent=`${ts} — [${type}] ${text}`;logList.prepend(li);}

// дверь
lockWrap.addEventListener('click',()=>{
  const flat=flatSelect.value;
  if(!lockWrap.classList.contains('open')){
    lockWrap.classList.add('open');
    lockStatus.textContent='Дверь открыта';
    showMessage(`✅ Дверь открыта (${flat})`);
    addLog('Доступ',`Дверь открыта (${flat})`);
    setTimeout(()=>{
      lockWrap.classList.remove('open');
      lockStatus.textContent='Дверь закрыта';
      showMessage(`🔒 Дверь закрыта (${flat})`);
      addLog('Доступ',`Дверь закрыта (${flat})`);
    },3000);
  }
});

// паркинг
parkingBtn.addEventListener('click',()=>{
  const parking=parkingSelect.value;
  gateLeft.classList.add('open');gateRight.classList.add('open');
  showMessage(`✅ ${parking} открыт`);
  addLog('Паркинг',`${parking} открыт`);
  setTimeout(()=>{gateLeft.classList.remove('open');gateRight.classList.remove('open');},3000);
});

// утилита
function createListItem(text,type,id,img){
  const li=document.createElement('li');li.dataset.id=id;
  const span=document.createElement('span');span.className='item-text';span.textContent=text;li.appendChild(span);
  if(img){const pic=document.createElement('img');pic.src=img;pic.style.width="32px";pic.style.height="32px";pic.style.borderRadius="50%";li.appendChild(pic);}
  const actions=document.createElement('span');actions.className='log-actions';
  const editBtn=document.createElement('button');editBtn.textContent='✏️';
  editBtn.onclick=()=>{if(type==='family'){editingFamily=li;document.getElementById('familyName').value=text.split(' ')[1];familyForm.classList.remove('hidden');}else{editingFace=li;document.getElementById('faceName').value=text.replace(/^Лицо /,'').split(' (')[0];faceForm.classList.remove('hidden');}};
  const delBtn=document.createElement('button');delBtn.textContent='🗑';
  delBtn.onclick=()=>{if(confirm('Удалить запись?')){addLog(type==='family'?'Семья':'FaceID',`Удалён: ${text}`);li.remove();}};
  actions.appendChild(editBtn);actions.appendChild(delBtn);li.appendChild(actions);return li;
}

// семья
showFamilyFormBtn.onclick=()=>{editingFamily=null;familyForm.classList.remove('hidden');};
cancelFamilyBtn.onclick=()=>familyForm.classList.add('hidden');
saveFamilyBtn.onclick=()=>{
  const name=document.getElementById('familyName').value.trim();const role=document.getElementById('familyRole').value;const flat=document.getElementById('familyFlat').value;
  if(!name)return;
  const text=`${role} ${name} (${flat})`;
  const id=`fam-${idSeq++}`;
  const li=createListItem(text,'family',id);
  settingsFamily.appendChild(li);familyList.prepend(li.cloneNode(true));
  addLog('Семья',`Добавлен ${text}`);familyForm.classList.add('hidden');
};

// лицо
showFaceFormBtn.onclick=()=>{editingFace=null;facePreview.classList.add('hidden');faceForm.classList.remove('hidden');};
cancelFaceBtn.onclick=()=>faceForm.classList.add('hidden');
facePhoto.onchange=e=>{if(e.target.files[0]){facePreview.src=URL.createObjectURL(e.target.files[0]);facePreview.classList.remove('hidden');}};
saveFaceBtn.onclick=()=>{
  const name=document.getElementById('faceName').value.trim();const flat=document.getElementById('faceFlat').value;
  if(!name)return;
  const text=`Лицо ${name} (${flat})`;const id=`face-${idSeq++}`;
  const img=facePreview.src&&!facePreview.classList.contains('hidden')?facePreview.src:null;
  const li=createListItem(text,'face',id,img);settingsFaces.appendChild(li);
  addLog('FaceID',`Добавлено лицо ${name} (${flat})`);faceForm.classList.add('hidden');
};

// общие настройки
mainFlatSelect.onchange=()=>{showMessage(`🏢 Основная квартира: ${mainFlatSelect.value}`)};
notifToggle.onchange=()=>{showMessage(`🔔 Уведомления ${notifToggle.checked?'вкл':'выкл'}`)};
callNotifToggle.onchange=()=>{showMessage(`📞 Звонки на телефон ${callNotifToggle.checked?'вкл':'выкл'}`)};
dndToggle.onchange=()=>{showMessage(`🌙 Не беспокоить ночью ${dndToggle.checked?'вкл':'выкл'}`)};
logoutBtn.onclick=()=>{showMessage('🚪 Вы вышли')};
