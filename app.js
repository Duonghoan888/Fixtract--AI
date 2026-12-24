const DB_KEY = 'fixtrack_ai_v1';
const AI_ENDPOINT_KEY = 'fixtrack_ai_endpoint_v1';
const defaultData = { tickets: [], notes: [], cases: [], parts: [], memos: [], serviceTickets: [] };
let data = loadData();
let deferredInstallPrompt = null;
let editingTicketId = null;

// Luôn hiện màn hình chọn vai trò khi mở app; không thay đổi dữ liệu nghiệp vụ.
const roleScreen=document.getElementById('roleScreen');
const appShell=document.getElementById('appShell');
const roleChoices=document.getElementById('roleChoices');
const roleComingSoon=document.getElementById('roleComingSoon');
function returnToRoleSelection(){appShell.hidden=true;roleScreen.hidden=false;roleChoices.hidden=false;roleComingSoon.hidden=true;document.getElementById('rolePrompt').textContent='Bạn sử dụng FixTrack với vai trò nào?';window.scrollTo({top:0,behavior:'auto'});}
document.querySelectorAll('[data-role]').forEach(button=>button.addEventListener('click',()=>{
 const role=button.dataset.role;
 if(role==='technician'){roleScreen.hidden=true;appShell.hidden=false;showView('home');return;}
 document.getElementById('rolePrompt').textContent='Bạn đã chọn:';
 document.getElementById('roleComingTitle').textContent=role==='citizen'?'Vai trò người dân':'Vai trò trung tâm bảo hành';
 roleChoices.hidden=true;roleComingSoon.hidden=false;
}));
document.getElementById('backToRoles').addEventListener('click',()=>{document.getElementById('rolePrompt').textContent='Bạn sử dụng FixTrack với vai trò nào?';roleChoices.hidden=false;roleComingSoon.hidden=true;});
document.getElementById('switchRoleBtn').addEventListener('click',returnToRoleSelection);

function loadData(){ try { return {...defaultData,...JSON.parse(localStorage.getItem(DB_KEY)||'{}')}; } catch { return structuredClone(defaultData); } }
function saveData(){ localStorage.setItem(DB_KEY, JSON.stringify(data)); renderAll(); }
function toast(message){ const el=document.getElementById('toast'); el.textContent=message; el.classList.add('show'); clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove('show'),2600); }
function money(value){ return new Intl.NumberFormat('vi-VN').format(Number(value)||0)+'đ'; }
function escapeHtml(value=''){ return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function showView(name,scrollTarget){ document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id===name+'View')); document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===name)); window.scrollTo({top:0,behavior:'smooth'}); if(scrollTarget){setTimeout(()=>{const target=document.getElementById(scrollTarget);if(target)target.scrollIntoView({behavior:'smooth',block:'start'});},180);} }
function showTicketTab(tab){const saved=tab==='saved';document.getElementById('ticketCreatePane').hidden=saved;document.getElementById('ticketSavedPane').hidden=!saved;document.querySelectorAll('[data-ticket-tab]').forEach(b=>{const active=b.dataset.ticketTab===tab;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));});window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('[data-ticket-tab]').forEach(b=>b.addEventListener('click',()=>showTicketTab(b.dataset.ticketTab)));
function showKnowledgeTab(tab){const saved=tab==='saved';document.getElementById('knowledgeCreatePane').hidden=saved;document.getElementById('knowledgeSavedPane').hidden=!saved;document.querySelectorAll('[data-knowledge-tab]').forEach(b=>{const active=b.dataset.knowledgeTab===tab;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));});window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('[data-knowledge-tab]').forEach(b=>b.addEventListener('click',()=>showKnowledgeTab(b.dataset.knowledgeTab)));
function showDiagnosisTab(tab){const saved=tab==='saved';document.getElementById('diagnosisCreatePane').hidden=saved;document.getElementById('diagnosisSavedPane').hidden=!saved;document.querySelectorAll('[data-diagnosis-tab]').forEach(b=>{const active=b.dataset.diagnosisTab===tab;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));});window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('[data-diagnosis-tab]').forEach(b=>b.addEventListener('click',()=>showDiagnosisTab(b.dataset.diagnosisTab)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{showView(b.dataset.go,b.dataset.scrollTarget||null);if(b.dataset.ticketDestination==='saved')showTicketTab('saved');if(b.dataset.knowledgeDestination==='saved')showKnowledgeTab('saved');if(b.dataset.diagnosisDestination==='saved')showDiagnosisTab('saved');if(b.dataset.memoDestination==='saved')showMemoTab('saved');if(b.dataset.go==='services')showServiceTab('create');}));
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>{showView(b.dataset.view);if(b.dataset.view==='tickets')showTicketTab('create');if(b.dataset.view==='knowledge')showKnowledgeTab('create');if(b.dataset.view==='parts')showPartsTab('library');}));

function renderAll(){
 document.getElementById('activeCount').textContent=data.tickets.filter(t=>t.status!=='Hoàn thành').length;
 document.getElementById('caseCount').textContent=data.cases.length;
 document.getElementById('knowledgeHomeCount').textContent=data.notes.length;
 document.getElementById('ticketTotal').textContent=data.tickets.length+' phiếu';
 document.getElementById('ticketTabCount').textContent=data.tickets.length;
 document.getElementById('knowledgeTabCount').textContent=data.notes.length;
 document.getElementById('knowledgeTotal').textContent=data.notes.length+' hồ sơ';
 const ticketList=document.getElementById('ticketList');
 ticketList.innerHTML=data.tickets.length?data.tickets.map(t=>`<article class="list-card" data-ticket-card="${t.id}"><div class="list-meta">${escapeHtml(t.receivedDate||t.date||'')} ${t.dueDate?' · Hẹn trả: '+escapeHtml(t.dueDate):''}</div><div class="ticket-status">${escapeHtml(t.status||'Mới tiếp nhận')}</div><h3>${escapeHtml(t.device)} ${t.brand?'· '+escapeHtml(t.brand):''} ${t.model?'· '+escapeHtml(t.model):''}</h3><p><b>${escapeHtml(t.customer)}</b> ${t.phone?'· '+escapeHtml(t.phone):''}</p>${t.address?`<p>${escapeHtml(t.address)}</p>`:''}<p>${escapeHtml(t.issue)}</p>${t.serial?`<p class="ticket-detail"><b>Serial:</b> ${escapeHtml(t.serial)}</p>`:''}${t.warrantyStatus?`<p class="ticket-detail"><b>Bảo hành:</b> ${escapeHtml(t.warrantyStatus)}</p>`:''}${t.inspectionResult?`<p class="ticket-detail"><b>Kết quả kiểm tra:</b> ${escapeHtml(t.inspectionResult)}</p>`:''}${t.repairPlan?`<p class="ticket-detail"><b>Phương án sửa:</b> ${escapeHtml(t.repairPlan)}</p>`:''}${t.replacedParts?`<p class="ticket-detail"><b>Linh kiện thay:</b> ${escapeHtml(t.replacedParts)}</p>`:''}${t.notes?`<p class="ticket-detail"><b>Ghi chú:</b> ${escapeHtml(t.notes)}</p>`:''}${t.photo?`<img class="ticket-photo-thumb" src="${t.photo}" alt="Ảnh thiết bị">`:''}<p>Chi phí: <b>${money((t.labor||0)+(t.parts||0))}</b> · Thanh toán: ${escapeHtml(t.paymentMethod||'Chưa thanh toán')}</p><div class="list-actions"><button class="small-button" data-pdf-ticket="${t.id}">Xuất PDF</button><button class="small-button" data-share-ticket="${t.id}">Chia sẻ qua Zalo</button><button class="small-button" data-edit-ticket="${t.id}">Cập nhật phiếu</button><button class="small-button danger" data-delete-ticket="${t.id}">Xóa</button></div></article>`).join(''):'<div class="list-card"><p>Chưa có phiếu sửa chữa. Hãy tạo phiếu đầu tiên.</p></div>';
 const knowledgeList=document.getElementById('knowledgeList');
 knowledgeList.innerHTML=data.notes.length?data.notes.map(n=>`<article class="list-card"><div class="list-meta">${escapeHtml(n.device)} · ${escapeHtml([n.brand,n.model].filter(Boolean).join(' / ')||'Chưa ghi hãng')} · ${escapeHtml(n.date)}</div><h3>${escapeHtml(n.title)}</h3><p>${escapeHtml(n.content)}</p><div class="note-media-list" data-note-media="${n.id}"></div><div class="list-actions"><button class="small-button danger" data-delete-note="${n.id}">Xóa ghi chú</button></div></article>`).join(''):'<div class="list-card"><p>Kho kiến thức đang trống. Hãy lưu lại một ca sửa chữa đã xác nhận.</p></div>';
 hydrateNoteMedia();
 const caseList=document.getElementById('caseList');
 document.getElementById('caseTotal').textContent=data.cases.length+' hồ sơ';
 document.getElementById('caseTabCount').textContent=data.cases.length;
 caseList.innerHTML=data.cases.length?data.cases.map(c=>`<article class="list-card"><div class="list-meta">${escapeHtml(c.date||'')} · ${escapeHtml(c.device||'')}</div><h3>${escapeHtml((c.brand||'')+' '+(c.model||''))}</h3><p><b>Triệu chứng:</b> ${escapeHtml(c.symptoms||'')}</p>${c.code?`<p><b>Mã lỗi:</b> ${escapeHtml(c.code)}</p>`:''}${c.measurements?`<p><b>Số đo:</b> ${escapeHtml(c.measurements)}</p>`:''}<p><b>Nhóm nguyên nhân:</b> ${escapeHtml((c.plan?.hypotheses||[]).map(h=>h.name).join('; '))}</p><p><b>Tiến độ checklist:</b> ${(c.checks||[]).length}/${(c.plan?.steps||[]).length} bước đã đánh dấu</p><div class="list-actions"><button class="small-button danger" data-delete-case="${c.id}">Xóa ca</button></div></article>`).join(''):'<div class="list-card"><p>Chưa có ca chẩn đoán nào được lưu. Sau khi phân tích, nhấn “Lưu ca chẩn đoán”.</p></div>';  renderHomeTicketSearch();
  renderParts();
  renderMemos();
 renderServices();
}


// Danh bạ linh kiện: thư viện tham khảo + danh sách riêng lưu trên thiết bị.
const PART_LIBRARY = [
 {code:'TNY278GN',category:'IC nguồn',manufacturer:'Power Integrations',func:'IC nguồn offline tích hợp MOSFET, thường gặp trong mạch nguồn flyback công suất nhỏ.',pkg:'DIP-8C',note:'Đối chiếu datasheet đúng mã TNY278GN và điều kiện thiết kế trước khi thay.'},
 {code:'TNY277P',category:'IC nguồn',manufacturer:'Power Integrations',func:'IC nguồn offline tích hợp MOSFET.',pkg:'DIP-8B',note:'Không mặc định thay chéo với TNY278 nếu chưa so sánh giới hạn điện và chân.'},
 {code:'TNY280',category:'IC nguồn',manufacturer:'Power Integrations',func:'IC nguồn offline tích hợp MOSFET.',pkg:'Tùy hậu tố',note:'Kiểm tra chính xác hậu tố và package trên linh kiện.'},
 {code:'VIPer12A',category:'IC nguồn',manufacturer:'STMicroelectronics',func:'IC nguồn switching offline tích hợp MOSFET.',pkg:'DIP-8 / SO-8 tùy phiên bản',note:'Kiểm tra datasheet theo đúng package và phiên bản.'},
 {code:'SIM6822M',category:'IC công suất',manufacturer:'Sanken',func:'IC công suất tích hợp điều khiển và tầng công suất cho ứng dụng động cơ.',pkg:'Đối chiếu datasheet',note:'Cần so sánh sơ đồ chân, điện áp bus và cấu hình động cơ theo bo mạch.'},
 {code:'ULN2004A',category:'IC điều khiển',manufacturer:'Texas Instruments và hãng khác',func:'Mảng transistor Darlington 7 kênh, dùng điều khiển tải dòng nhỏ.',pkg:'DIP-16 / SO-16',note:'Kiểm tra điện áp tải, dòng từng kênh và sơ đồ chân.'},
 {code:'LM358',category:'IC điều khiển',manufacturer:'Nhiều nhà sản xuất',func:'Khuếch đại thuật toán kép, dùng trong mạch xử lý tín hiệu tương tự.',pkg:'DIP-8 / SO-8 tùy phiên bản',note:'Kiểm tra dải nguồn và giới hạn common-mode.'},
 {code:'PC817',category:'Opto / cách ly',manufacturer:'Nhiều nhà sản xuất',func:'Optocoupler transistor để cách ly tín hiệu.',pkg:'DIP-4',note:'CTR khác nhau theo cấp và nhà sản xuất; cần kiểm tra đúng mã.'},
 {code:'IRFZ44N',category:'MOSFET / Transistor',manufacturer:'Nhiều nhà sản xuất',func:'MOSFET kênh N công suất, thường dùng trong mạch đóng cắt.',pkg:'TO-220',note:'Đối chiếu VDS, RDS(on), điện tích cổng và điều kiện tản nhiệt.'},
 {code:'2N7000',category:'MOSFET / Transistor',manufacturer:'Nhiều nhà sản xuất',func:'MOSFET kênh N tín hiệu nhỏ.',pkg:'TO-92 tùy nhà sản xuất',note:'Kiểm tra pinout theo datasheet; pinout có thể khác giữa package.'},
 {code:'1N4007',category:'Diode',manufacturer:'Nhiều nhà sản xuất',func:'Diode chỉnh lưu thông dụng.',pkg:'DO-41',note:'Kiểm tra điện áp ngược, dòng và tốc độ phục hồi theo ứng dụng.'},
 {code:'BT136',category:'Khác',manufacturer:'Nhiều nhà sản xuất',func:'Triac điều khiển tải xoay chiều.',pkg:'TO-220AB tùy phiên bản',note:'Cần đối chiếu dòng, điện áp, độ nhạy cổng và sơ đồ chân.'}
];
let editingPartId=null;
function partText(p){return [p.code,p.category,p.manufacturer,p.func,p.pkg,p.equivalent,p.specs,p.notes,p.note].filter(Boolean).join(' ');}
function partCard(p,custom=false){
 const safe=(v)=>escapeHtml(v||'');
 return `<article class="list-card part-card"><div class="part-card-top"><span class="part-category">${safe(p.category)}</span>${custom?'<span class="part-own-label">Của tôi</span>':'<span class="part-library-label">Thư viện</span>'}</div><h3>${safe(p.code)}</h3>${p.manufacturer?`<p><b>Hãng:</b> ${safe(p.manufacturer)}</p>`:''}${p.func?`<p>${safe(p.func)}</p>`:''}${p.pkg?`<p><b>Package:</b> ${safe(p.pkg)}</p>`:''}${p.equivalent?`<p><b>Tương đương:</b> ${safe(p.equivalent)}</p>`:''}${p.specs?`<p><b>Thông số / chân:</b> ${safe(p.specs)}</p>`:''}${p.note?`<p class="part-note">${safe(p.note)}</p>`:''}${p.notes?`<p><b>Ghi chú:</b> ${safe(p.notes)}</p>`:''}${custom?`<div class="list-actions"><button type="button" class="small-button" data-edit-part="${p.id}">Sửa</button><button type="button" class="small-button danger" data-delete-part="${p.id}">Xóa</button></div>`:''}</article>`;
}
function renderParts(){
 const q=(document.getElementById('partsLibrarySearch')?.value||'').trim().toLocaleLowerCase('vi-VN');
 const category=document.getElementById('partsCategoryFilter')?.value||'';
 const library=PART_LIBRARY.filter(p=>(!category||p.category===category)&&(!q||partText(p).toLocaleLowerCase('vi-VN').includes(q)));
 document.getElementById('partsLibraryList').innerHTML=library.length?library.map(p=>partCard(p)).join(''):'<div class="list-card"><p>Không tìm thấy linh kiện phù hợp.</p></div>';
 const sq=(document.getElementById('partsSavedSearch')?.value||'').trim().toLocaleLowerCase('vi-VN');
 const mine=(data.parts||[]).filter(p=>!sq||partText(p).toLocaleLowerCase('vi-VN').includes(sq));
 document.getElementById('myPartsCount').textContent=(data.parts||[]).length;
 document.getElementById('partsHomeCount').textContent=PART_LIBRARY.length+(data.parts||[]).length;
 document.getElementById('myPartsList').innerHTML=mine.length?mine.map(p=>partCard(p,true)).join(''):'<div class="list-card"><p>Bạn chưa lưu linh kiện riêng. Chọn “Thêm linh kiện” để tạo danh bạ của mình.</p></div>';
}
function showPartsTab(tab){
 const map={library:'partsLibraryPane',saved:'partsSavedPane',add:'partsAddPane'};
 Object.entries(map).forEach(([key,id])=>document.getElementById(id).hidden=key!==tab);
 document.querySelectorAll('[data-parts-tab]').forEach(b=>{const active=b.dataset.partsTab===tab;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));});
 if(tab!=='add')renderParts();
 window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('[data-parts-tab]').forEach(b=>b.addEventListener('click',()=>showPartsTab(b.dataset.partsTab)));
document.getElementById('partsLibrarySearch').addEventListener('input',renderParts);
document.getElementById('partsCategoryFilter').addEventListener('change',renderParts);
document.getElementById('partsSavedSearch').addEventListener('input',renderParts);
document.getElementById('partForm').addEventListener('submit',e=>{
 e.preventDefault();
 const p={id:editingPartId||Date.now(),code:document.getElementById('partCode').value.trim(),category:document.getElementById('partCategory').value,manufacturer:document.getElementById('partManufacturer').value.trim(),func:document.getElementById('partFunction').value.trim(),pkg:document.getElementById('partPackage').value.trim(),equivalent:document.getElementById('partEquivalent').value.trim(),specs:document.getElementById('partSpecs').value.trim(),notes:document.getElementById('partNotes').value.trim()};
 if(!p.code){toast('Vui lòng nhập mã linh kiện.');return;}
 if(editingPartId){data.parts=(data.parts||[]).map(x=>x.id===editingPartId?p:x);}else{data.parts=data.parts||[];data.parts.unshift(p);}
 saveData();resetPartForm();showPartsTab('saved');toast(editingPartId?'Đã cập nhật linh kiện.':'Đã lưu linh kiện.');
});
function resetPartForm(){editingPartId=null;document.getElementById('partForm').reset();document.getElementById('partFormTitle').textContent='Thêm linh kiện vào danh bạ';document.getElementById('savePartBtn').textContent='＋ Lưu linh kiện';document.getElementById('cancelPartEdit').hidden=true;}
function editPart(id){const p=(data.parts||[]).find(x=>String(x.id)===String(id));if(!p)return;editingPartId=p.id;showView('parts');showPartsTab('add');document.getElementById('partFormTitle').textContent='Cập nhật linh kiện';document.getElementById('savePartBtn').textContent='✓ Lưu cập nhật';document.getElementById('cancelPartEdit').hidden=false;for(const [id,key] of [['partCode','code'],['partCategory','category'],['partManufacturer','manufacturer'],['partFunction','func'],['partPackage','pkg'],['partEquivalent','equivalent'],['partSpecs','specs'],['partNotes','notes']])document.getElementById(id).value=p[key]||'';}
document.getElementById('cancelPartEdit').addEventListener('click',()=>{resetPartForm();showPartsTab('saved');});
document.getElementById('myPartsList').addEventListener('click',e=>{
 const edit=e.target.closest('[data-edit-part]');if(edit){editPart(edit.dataset.editPart);return;}
 const del=e.target.closest('[data-delete-part]');if(del&&confirm('Xóa linh kiện này khỏi danh bạ của bạn?')){data.parts=(data.parts||[]).filter(p=>String(p.id)!==String(del.dataset.deletePart));saveData();toast('Đã xóa linh kiện.');}
});


// Ghi chú tổng hợp: lưu trữ nội dung đa lĩnh vực độc lập với hồ sơ kỹ thuật.

// Phiếu dịch vụ lắp đặt, vệ sinh và bảo dưỡng – kho dữ liệu độc lập.
let editingServiceId=null;
function serviceShareText(s){return `PHIẾU DỊCH VỤ FIXTRACK AI
Mã phiếu: ${s.id||''}
Khách hàng: ${s.customer||''}
Điện thoại: ${s.phone||''}
Địa chỉ: ${s.address||''}
Loại dịch vụ: ${s.type||''}
Thiết bị / hạng mục: ${s.device||''}
Hãng / Model: ${[s.brand,s.model].filter(Boolean).join(' / ')}
Ngày thực hiện: ${s.date||''}
Ngày hẹn tiếp theo: ${s.nextDate||''}
Yêu cầu: ${s.request||''}
Công việc đã thực hiện: ${s.work||''}
Vật tư: ${s.materials||''}
Ghi chú: ${s.notes||''}
Tiền công: ${money(s.labor||0)}
Vật tư / phụ phí: ${money(s.extra||0)}
TỔNG CỘNG: ${money((s.labor||0)+(s.extra||0))}
Trạng thái: ${s.status||''}
Thanh toán: ${s.payment||''}`;}
function servicePrintHtml(s){
 const rows=[['Mã phiếu',s.id],['Khách hàng',s.customer],['Số điện thoại',s.phone],['Địa chỉ thực hiện',s.address],['Loại dịch vụ',s.type],['Thiết bị / hạng mục',s.device],['Hãng sản xuất',s.brand],['Model',s.model],['Ngày thực hiện',s.date],['Ngày hẹn tiếp theo',s.nextDate],['Nội dung yêu cầu',s.request],['Công việc đã thực hiện',s.work],['Vật tư sử dụng',s.materials],['Ghi chú / dặn dò',s.notes],['Trạng thái',s.status],['Thanh toán',s.payment]];
 const esc=v=>escapeHtml(v||'').replace(/\n/g,'<br>');
 return `<div class="ticket-print-sheet"><h1>PHIẾU LẮP ĐẶT & DỊCH VỤ</h1><p class="print-sub">FixTrack AI · Trợ lý kỹ thuật</p><table>${rows.filter(r=>r[1]!==undefined&&r[1]!==null&&r[1]!=='').map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</table><p class="print-total">Tiền công: ${money(s.labor||0)}<br>Vật tư / phụ phí: ${money(s.extra||0)}<br><strong>TỔNG CỘNG: ${money((s.labor||0)+(s.extra||0))}</strong></p><p class="print-date">Ngày xuất phiếu: ${new Date().toLocaleString('vi-VN')}</p><p class="print-date">Khách hàng xác nhận: ____________________　Kỹ thuật viên: ____________________</p></div>`;
}
function printService(s){
 let area=document.getElementById('ticketPrintArea');if(area)area.remove();
 area=document.createElement('section');area.id='ticketPrintArea';area.innerHTML=servicePrintHtml(s);document.body.appendChild(area);document.body.classList.add('printing-ticket');
 const cleanup=()=>{document.body.classList.remove('printing-ticket');const el=document.getElementById('ticketPrintArea');if(el)el.remove();window.removeEventListener('afterprint',cleanup);};
 window.addEventListener('afterprint',cleanup,{once:true});
 try{window.focus();window.print();}catch(err){cleanup();toast('Không thể mở chức năng in. Hãy dùng Chrome để xuất PDF.');}
 setTimeout(cleanup,120000);
}
function renderServices(){
 const services=Array.isArray(data.serviceTickets)?data.serviceTickets:[];
 const count=document.getElementById('serviceCount');if(count)count.textContent=services.length;
 const tabCount=document.getElementById('serviceTabCount');if(tabCount)tabCount.textContent=services.length;
 const active=document.getElementById('serviceActiveCount');if(active)active.textContent=services.filter(s=>!['Hoàn thành','Đã bàn giao','Đã hủy'].includes(s.status)).length;
 const q=(document.getElementById('serviceSearch')?.value||'').trim().toLocaleLowerCase('vi-VN');
 const status=document.getElementById('serviceStatusFilter')?.value||'';
 const filtered=services.filter(s=>(!status||s.status===status)&&(!q||[s.customer,s.phone,s.address,s.type,s.device,s.brand,s.model,s.request,s.work,s.materials].filter(Boolean).join(' ').toLocaleLowerCase('vi-VN').includes(q))).sort((x,y)=>(y.updatedAt||y.createdAt||0)-(x.updatedAt||x.createdAt||0));
 const total=document.getElementById('serviceTotal');if(total)total.textContent=filtered.length+' phiếu';
 const list=document.getElementById('serviceList');if(!list)return;
 list.innerHTML=filtered.length?filtered.map(s=>`<article class="list-card service-card"><div class="list-meta">${escapeHtml(s.date||'')} · ${escapeHtml(s.type||'')}</div><div class="ticket-status">${escapeHtml(s.status||'Mới tiếp nhận')}</div><h3>${escapeHtml(s.device||'Dịch vụ')}${s.brand?' · '+escapeHtml(s.brand):''}</h3><p><b>${escapeHtml(s.customer||'')}</b>${s.phone?' · '+escapeHtml(s.phone):''}</p>${s.address?`<p>${escapeHtml(s.address)}</p>`:''}${s.request?`<p><b>Yêu cầu:</b> ${escapeHtml(s.request)}</p>`:''}<p><b>Đã thực hiện:</b> ${escapeHtml(s.work||'')}</p>${s.materials?`<p><b>Vật tư:</b> ${escapeHtml(s.materials)}</p>`:''}${s.notes?`<p><b>Ghi chú:</b> ${escapeHtml(s.notes)}</p>`:''}<p>Chi phí: <b>${money((s.labor||0)+(s.extra||0))}</b> · Thanh toán: ${escapeHtml(s.payment||'Chưa thanh toán')}</p><div class="list-actions"><button class="small-button" data-service-pdf="${s.id}">Xuất PDF</button><button class="small-button" data-service-share="${s.id}">Chia sẻ Zalo</button><button class="small-button" data-service-edit="${s.id}">Cập nhật phiếu</button><button class="small-button danger" data-service-delete="${s.id}">Xóa</button></div></article>`).join(''):'<div class="list-card"><p>Chưa có phiếu dịch vụ phù hợp. Hãy tạo phiếu đầu tiên.</p></div>';
}
function showServiceTab(tab){
 const saved=tab==='saved';document.getElementById('serviceCreatePane').hidden=saved;document.getElementById('serviceSavedPane').hidden=!saved;
 document.querySelectorAll('[data-service-tab]').forEach(b=>{const active=b.dataset.serviceTab===tab;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));});
 if(saved)renderServices();window.scrollTo({top:0,behavior:'smooth'});
}
function resetServiceForm(){
 editingServiceId=null;document.getElementById('serviceForm').reset();document.getElementById('serviceFormTitle').textContent='Tạo phiếu dịch vụ mới';document.getElementById('saveServiceBtn').textContent='＋ Lưu phiếu dịch vụ';document.getElementById('cancelServiceEdit').hidden=true;document.getElementById('serviceLabor').value='0';document.getElementById('serviceExtra').value='0';document.getElementById('serviceDate').value=new Date().toISOString().slice(0,10);
}
function editService(id){
 const s=(data.serviceTickets||[]).find(x=>String(x.id)===String(id));if(!s)return;editingServiceId=s.id;showView('services');showServiceTab('create');
 document.getElementById('serviceFormTitle').textContent='Cập nhật phiếu dịch vụ';document.getElementById('saveServiceBtn').textContent='✓ Lưu cập nhật';document.getElementById('cancelServiceEdit').hidden=false;
 const map={serviceCustomer:'customer',servicePhone:'phone',serviceAddress:'address',serviceType:'type',serviceDevice:'device',serviceBrand:'brand',serviceModel:'model',serviceDate:'date',serviceNextDate:'nextDate',serviceRequest:'request',serviceWork:'work',serviceMaterials:'materials',serviceNotes:'notes',serviceLabor:'labor',serviceExtra:'extra',serviceStatus:'status',servicePayment:'payment'};
 Object.entries(map).forEach(([id,key])=>{document.getElementById(id).value=s[key]??'';});
}
document.querySelectorAll('[data-service-tab]').forEach(b=>b.addEventListener('click',()=>showServiceTab(b.dataset.serviceTab)));
document.getElementById('serviceForm').addEventListener('submit',e=>{
 e.preventDefault();const now=Date.now();const old=editingServiceId?(data.serviceTickets||[]).find(s=>s.id===editingServiceId):null;
 const val=id=>document.getElementById(id).value.trim();
 const s={...(old||{}),id:editingServiceId||now,customer:val('serviceCustomer'),phone:val('servicePhone'),address:val('serviceAddress'),type:val('serviceType'),device:val('serviceDevice'),brand:val('serviceBrand'),model:val('serviceModel'),date:val('serviceDate'),nextDate:val('serviceNextDate'),request:val('serviceRequest'),work:val('serviceWork'),materials:val('serviceMaterials'),notes:val('serviceNotes'),labor:Number(val('serviceLabor'))||0,extra:Number(val('serviceExtra'))||0,status:val('serviceStatus'),payment:val('servicePayment'),createdAt:old?.createdAt||now,updatedAt:now};
 if(!s.customer||!s.device||!s.date){toast('Vui lòng nhập khách hàng, hạng mục và ngày thực hiện.');return;}
 data.serviceTickets=Array.isArray(data.serviceTickets)?data.serviceTickets:[];
 if(editingServiceId)data.serviceTickets=data.serviceTickets.map(x=>x.id===editingServiceId?s:x);else data.serviceTickets.unshift(s);
 saveData();resetServiceForm();showServiceTab('saved');toast(editingServiceId?'Đã cập nhật phiếu dịch vụ.':'Đã lưu phiếu dịch vụ.');
});
document.getElementById('cancelServiceEdit').addEventListener('click',()=>{resetServiceForm();showServiceTab('saved');});
document.getElementById('serviceSearch').addEventListener('input',renderServices);
document.getElementById('serviceStatusFilter').addEventListener('change',renderServices);
document.getElementById('serviceList').addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;
 const id=Number(b.dataset.servicePdf||b.dataset.serviceShare||b.dataset.serviceEdit||b.dataset.serviceDelete);if(!id)return;
 const s=(data.serviceTickets||[]).find(x=>Number(x.id)===id);if(!s)return;
 if(b.dataset.servicePdf){printService(s);return;}
 if(b.dataset.serviceShare){const text=serviceShareText(s);try{if(navigator.share)await navigator.share({title:'Phiếu dịch vụ FixTrack AI',text});else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);toast('Đã sao chép nội dung phiếu. Mở Zalo và dán để gửi.');}else window.prompt('Sao chép nội dung phiếu để gửi qua Zalo:',text);}catch(err){if(err.name!=='AbortError')toast('Không thể mở bảng chia sẻ. Bạn có thể xuất PDF rồi gửi qua Zalo.');}return;}
 if(b.dataset.serviceEdit){editService(id);return;}
 if(b.dataset.serviceDelete&&confirm('Xóa phiếu dịch vụ này?')){data.serviceTickets=data.serviceTickets.filter(x=>Number(x.id)!==id);saveData();toast('Đã xóa phiếu dịch vụ.');}
});

resetServiceForm();

let editingMemoId=null;
function memoSearchText(m){return [m.title,m.category,m.content,m.tags].filter(Boolean).join(' ').toLocaleLowerCase('vi-VN');}
function renderMemos(){
 const memos=Array.isArray(data.memos)?data.memos:[];
 const q=(document.getElementById('memoSearch')?.value||'').trim().toLocaleLowerCase('vi-VN');
 const category=document.getElementById('memoCategoryFilter')?.value||'';
 const list=memos.filter(m=>(!category||m.category===category)&&(!q||memoSearchText(m).includes(q))).sort((x,y)=>(y.updatedAt||y.createdAt||0)-(x.updatedAt||x.createdAt||0));
 const count=document.getElementById('memoCount');if(count)count.textContent=memos.length;
 const tabCount=document.getElementById('memoTabCount');if(tabCount)tabCount.textContent=memos.length;
 const total=document.getElementById('memoTotal');if(total)total.textContent=list.length+' ghi chú';
 const target=document.getElementById('memoList');if(!target)return;
 target.innerHTML=list.length?list.map(m=>`<article class="list-card memo-card"><div class="memo-card-meta"><span class="memo-category">${escapeHtml(m.category||'Khác')}</span><span class="list-meta">${escapeHtml(m.date||'')}</span></div><h3>${escapeHtml(m.title)}</h3><p class="memo-content">${escapeHtml(m.content).replace(/\n/g,'<br>')}</p>${m.tags?`<p class="memo-tags"><b>Từ khóa:</b> ${escapeHtml(m.tags)}</p>`:''}<div class="list-actions"><button type="button" class="small-button" data-edit-memo="${m.id}">Sửa ghi chú</button><button type="button" class="small-button danger" data-delete-memo="${m.id}">Xóa</button></div></article>`).join(''):'<div class="list-card"><p>'+(q||category?'Không tìm thấy ghi chú phù hợp.':'Chưa có ghi chú nào. Hãy tạo ghi chú đầu tiên để lưu thông tin ở mọi lĩnh vực.')+'</p></div>';
}
function showMemoTab(tab){
 const saved=tab==='saved';
 document.getElementById('memoCreatePane').hidden=saved;
 document.getElementById('memoSavedPane').hidden=!saved;
 document.querySelectorAll('[data-memo-tab]').forEach(b=>{const active=b.dataset.memoTab===tab;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));});
 if(saved)renderMemos();
 window.scrollTo({top:0,behavior:'smooth'});
}
function resetMemoForm(){
 editingMemoId=null;document.getElementById('memoForm').reset();
 document.getElementById('memoFormTitle').textContent='Ghi chú mới';
 document.getElementById('saveMemoBtn').textContent='Lưu ghi chú';
 document.getElementById('cancelMemoEdit').hidden=true;
}
function editMemo(id){
 const memo=(data.memos||[]).find(m=>String(m.id)===String(id));if(!memo)return;
 editingMemoId=memo.id;showView('memos');showMemoTab('create');
 document.getElementById('memoFormTitle').textContent='Cập nhật ghi chú';
 document.getElementById('saveMemoBtn').textContent='Lưu cập nhật';
 document.getElementById('cancelMemoEdit').hidden=false;
 document.getElementById('memoTitle').value=memo.title||'';
 document.getElementById('memoCategory').value=memo.category||'Khác';
 document.getElementById('memoContent').value=memo.content||'';
 document.getElementById('memoTags').value=memo.tags||'';
}
document.querySelectorAll('[data-memo-tab]').forEach(b=>b.addEventListener('click',()=>showMemoTab(b.dataset.memoTab)));
document.getElementById('memoForm').addEventListener('submit',e=>{
 e.preventDefault();
 const now=Date.now();
 const previous=editingMemoId?(data.memos||[]).find(m=>m.id===editingMemoId):null;
 const memo={id:editingMemoId||now,title:document.getElementById('memoTitle').value.trim(),category:document.getElementById('memoCategory').value,content:document.getElementById('memoContent').value.trim(),tags:document.getElementById('memoTags').value.trim(),date:previous?.date||new Date(now).toLocaleDateString('vi-VN'),createdAt:previous?.createdAt||now,updatedAt:now};
 if(!memo.title||!memo.content){toast('Vui lòng nhập tiêu đề và nội dung ghi chú.');return;}
 data.memos=Array.isArray(data.memos)?data.memos:[];
 if(editingMemoId)data.memos=data.memos.map(m=>m.id===editingMemoId?memo:m);else data.memos.unshift(memo);
 saveData();resetMemoForm();showMemoTab('saved');toast(editingMemoId?'Đã cập nhật ghi chú.':'Đã lưu ghi chú.');
});
document.getElementById('cancelMemoEdit').addEventListener('click',()=>{resetMemoForm();showMemoTab('saved');});
document.getElementById('memoSearch').addEventListener('input',renderMemos);
document.getElementById('memoCategoryFilter').addEventListener('change',renderMemos);
document.getElementById('memoList').addEventListener('click',e=>{
 const edit=e.target.closest('[data-edit-memo]');if(edit){editMemo(edit.dataset.editMemo);return;}
 const del=e.target.closest('[data-delete-memo]');
 if(del&&confirm('Bạn có chắc muốn xóa ghi chú này?')){data.memos=(data.memos||[]).filter(m=>String(m.id)!==String(del.dataset.deleteMemo));saveData();toast('Đã xóa ghi chú.');}
});

const ticketPhotoInput=document.getElementById('ticketPhoto');
ticketPhotoInput.addEventListener('change',async()=>{const file=ticketPhotoInput.files[0],preview=document.getElementById('ticketPhotoPreview');if(!file){preview.hidden=true;return;}if(file.size>12*1024*1024){ticketPhotoInput.value='';preview.hidden=true;toast('Ảnh phải nhỏ hơn 12 MB.');return;}try{preview.src=await imageAsDataUrl(file);preview.hidden=false;}catch{preview.hidden=true;toast('Không đọc được ảnh đã chọn.');}});
const deviceSelect=document.getElementById('ticketDevice'),brandSelect=document.getElementById('ticketBrand');
function updateCustomTicketFields(){const show=deviceSelect.value==='Khác'||brandSelect.value==='Khác';document.getElementById('customDeviceFields').hidden=!show;document.getElementById('ticketDeviceOther').required=deviceSelect.value==='Khác';document.getElementById('ticketBrandOther').required=brandSelect.value==='Khác';}
deviceSelect.addEventListener('change',updateCustomTicketFields);brandSelect.addEventListener('change',updateCustomTicketFields);
const receivedDateInput=document.getElementById('receivedDate');receivedDateInput.value=new Date().toISOString().slice(0,10);
function resetTicketEditor(){editingTicketId=null;const form=document.getElementById('ticketForm');form.reset();form.querySelector('h3').textContent='Tạo phiếu mới';form.querySelector('button[type=submit]').textContent='＋ Lưu phiếu sửa chữa';document.getElementById('cancelTicketEdit').hidden=true;document.getElementById('laborCost').value='0';document.getElementById('partCost').value='0';receivedDateInput.value=new Date().toISOString().slice(0,10);document.getElementById('ticketPhotoPreview').hidden=true;document.getElementById('customDeviceFields').hidden=true;ticketPhotoInput.value='';}
function editTicket(id){const t=data.tickets.find(x=>String(x.id)===String(id));if(!t)return;editingTicketId=t.id;ticketPhotoInput.value='';showView('tickets');showTicketTab('create');const form=document.getElementById('ticketForm');form.querySelector('h3').textContent='Cập nhật phiếu sửa chữa';form.querySelector('button[type=submit]').textContent='✓ Lưu cập nhật';document.getElementById('cancelTicketEdit').hidden=false;
 const set=(id,value)=>{const el=document.getElementById(id);if(el)el.value=value??'';};
 set('customerName',t.customer);set('customerPhone',t.phone);set('customerAddress',t.address);set('ticketModel',t.model);set('ticketSerial',t.serial);set('receivedDate',t.receivedDate||new Date().toISOString().slice(0,10));set('dueDate',t.dueDate);set('warrantyStatus',t.warrantyStatus||'Chưa xác định');set('ticketIssue',t.issue);set('inspectionResult',t.inspectionResult);set('repairPlan',t.repairPlan);set('replacedParts',t.replacedParts);set('ticketNotes',t.notes);set('laborCost',t.labor||0);set('partCost',t.parts||0);set('ticketStatus',t.status||'Mới tiếp nhận');set('paymentMethod',t.paymentMethod||'Chưa thanh toán');
 const devices=[...deviceSelect.options].map(o=>o.value);if(devices.includes(t.device)){deviceSelect.value=t.device;document.getElementById('ticketDeviceOther').value='';}else{deviceSelect.value='Khác';document.getElementById('ticketDeviceOther').value=t.device||'';}
 const brands=[...brandSelect.options].map(o=>o.value);if(brands.includes(t.brand||'')){brandSelect.value=t.brand||'';document.getElementById('ticketBrandOther').value='';}else{brandSelect.value='Khác';document.getElementById('ticketBrandOther').value=t.brand||'';}updateCustomTicketFields();
 const preview=document.getElementById('ticketPhotoPreview');if(t.photo){preview.src=t.photo;preview.hidden=false;}else preview.hidden=true;window.scrollTo({top:0,behavior:'smooth'});
}
document.getElementById('cancelTicketEdit').addEventListener('click',()=>{resetTicketEditor();toast('Đã hủy chỉnh sửa.');});
document.getElementById('ticketForm').addEventListener('submit',async e=>{e.preventDefault();const photoFile=ticketPhotoInput.files[0];if(photoFile&&photoFile.size>12*1024*1024){toast('Ảnh phải nhỏ hơn 12 MB.');return;}const submit=e.target.querySelector('button[type=submit]');submit.disabled=true;try{const old=editingTicketId?data.tickets.find(x=>String(x.id)===String(editingTicketId)):null;const uploadedPhoto=await imageAsDataUrl(photoFile);const device=deviceSelect.value==='Khác'?document.getElementById('ticketDeviceOther').value.trim():deviceSelect.value;const brand=brandSelect.value==='Khác'?document.getElementById('ticketBrandOther').value.trim():brandSelect.value;if(!device){toast('Vui lòng chọn thiết bị.');return;}const t={...(old||{}),id:old?old.id:Date.now(),date:old?.date||new Date().toLocaleDateString('vi-VN'),receivedDate:receivedDateInput.value,dueDate:document.getElementById('dueDate').value,customer:document.getElementById('customerName').value.trim(),phone:document.getElementById('customerPhone').value.trim(),address:document.getElementById('customerAddress').value.trim(),device,brand,model:document.getElementById('ticketModel').value.trim(),serial:document.getElementById('ticketSerial').value.trim(),warrantyStatus:document.getElementById('warrantyStatus').value,issue:document.getElementById('ticketIssue').value.trim(),inspectionResult:document.getElementById('inspectionResult').value.trim(),repairPlan:document.getElementById('repairPlan').value.trim(),replacedParts:document.getElementById('replacedParts').value.trim(),notes:document.getElementById('ticketNotes').value.trim(),labor:Number(document.getElementById('laborCost').value)||0,parts:Number(document.getElementById('partCost').value)||0,status:document.getElementById('ticketStatus').value,paymentMethod:document.getElementById('paymentMethod').value,photo:uploadedPhoto||old?.photo||null};if(old){data.tickets=data.tickets.map(x=>String(x.id)===String(old.id)?t:x);}else data.tickets.unshift(t);saveData();resetTicketEditor();toast(old?'Đã cập nhật phiếu sửa chữa.':'Đã lưu phiếu sửa chữa.');}catch(err){console.error(err);toast('Không thể lưu phiếu. Hãy thử ảnh có dung lượng nhỏ hơn.');}finally{submit.disabled=false;}});

function renderHomeTicketSearch(){
 const input=document.getElementById('homeTicketSearch');
 const box=document.getElementById('homeTicketSearchResults');
 if(!input||!box)return;
 const q=input.value.trim().toLocaleLowerCase('vi-VN');
 if(!q){box.innerHTML='<p class="helper">Tìm nhanh phiếu sửa chữa đã lưu trên thiết bị.</p>';return;}
 const matches=data.tickets.filter(t=>[t.id,t.customer,t.phone,t.address,t.device,t.brand,t.model,t.serial,t.status,t.issue,t.receivedDate,t.date].join(' ').toLocaleLowerCase('vi-VN').includes(q));
 box.innerHTML=matches.length?matches.slice(0,12).map(t=>`<button type="button" class="home-search-result" data-home-ticket="${t.id}"><span class="home-result-main"><b>${escapeHtml(t.customer||'Khách chưa có tên')}</b><small>${escapeHtml([t.device,t.brand,t.model].filter(Boolean).join(' · '))}</small><small>${escapeHtml(t.phone||'Chưa có số điện thoại')} · Mã phiếu ${escapeHtml(t.id)}</small></span><span class="home-result-status">${escapeHtml(t.status||'Mới tiếp nhận')}</span></button>`).join(''):`<div class="home-search-empty">Không tìm thấy phiếu phù hợp.</div>`;
}
const homeTicketSearch=document.getElementById('homeTicketSearch');
homeTicketSearch.addEventListener('input',renderHomeTicketSearch);
document.getElementById('homeTicketSearchResults').addEventListener('click',e=>{
 const result=e.target.closest('[data-home-ticket]');if(!result)return;
 showView('tickets');showTicketTab('saved');
 const card=document.querySelector(`[data-ticket-card="${CSS.escape(result.dataset.homeTicket)}"]`);
 if(card){card.scrollIntoView({behavior:'smooth',block:'center'});card.classList.add('search-highlight');setTimeout(()=>card.classList.remove('search-highlight'),1800);}
});

function ticketShareText(t){return `PHIẾU SỬA CHỮA FIXTRACK AI
Khách hàng: ${t.customer||''}
Điện thoại: ${t.phone||''}
Địa chỉ: ${t.address||''}
Thiết bị: ${t.device||''}
Hãng: ${t.brand||''}
Model: ${t.model||''}
Serial: ${t.serial||''}
Ngày nhận: ${t.receivedDate||t.date||''}
Ngày hẹn trả: ${t.dueDate||''}
Bảo hành: ${t.warrantyStatus||''}
Tình trạng: ${t.issue||''}
Kết quả kiểm tra: ${t.inspectionResult||''}
Phương án sửa chữa: ${t.repairPlan||''}
Linh kiện thay thế: ${t.replacedParts||''}
Ghi chú: ${t.notes||''}
Tiền công: ${money(t.labor||0)}
Tiền linh kiện: ${money(t.parts||0)}
Tổng cộng: ${money((t.labor||0)+(t.parts||0))}
Trạng thái: ${t.status||''}
Thanh toán: ${t.paymentMethod||''}`;}
function ticketPrintHtml(t){
 const rows=[['Mã phiếu',t.id],['Khách hàng',t.customer],['Số điện thoại',t.phone],['Địa chỉ',t.address],['Thiết bị',t.device],['Hãng sản xuất',t.brand],['Model',t.model],['Số serial',t.serial],['Ngày tiếp nhận',t.receivedDate||t.date],['Ngày hẹn trả',t.dueDate],['Tình trạng bảo hành',t.warrantyStatus],['Tình trạng / yêu cầu',t.issue],['Kết quả kiểm tra',t.inspectionResult],['Phương án sửa chữa',t.repairPlan],['Linh kiện đã thay thế',t.replacedParts],['Ghi chú',t.notes],['Trạng thái phiếu',t.status],['Phương thức thanh toán',t.paymentMethod]];
 const esc=s=>escapeHtml(s||'').replace(/\n/g,'<br>');
 return `<div class="ticket-print-sheet"><h1>PHIẾU SỬA CHỮA</h1><p class="print-sub">FixTrack AI · Trợ lý kỹ thuật</p><table>${rows.filter(r=>r[1]!==undefined&&r[1]!==null&&r[1]!=='').map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</table>${t.photo?`<h3>Ảnh thiết bị trước khi sửa</h3><img class="print-photo" src="${t.photo}" alt="Ảnh thiết bị">`:''}<p class="print-total">Tiền công: ${money(t.labor||0)}<br>Tiền linh kiện: ${money(t.parts||0)}<br><strong>TỔNG CỘNG: ${money((t.labor||0)+(t.parts||0))}</strong></p><p class="print-date">Ngày xuất phiếu: ${new Date().toLocaleString('vi-VN')}</p></div>`;
}
function printTicket(t){
 let area=document.getElementById('ticketPrintArea');if(area)area.remove();
 area=document.createElement('section');area.id='ticketPrintArea';area.innerHTML=ticketPrintHtml(t);document.body.appendChild(area);
 document.body.classList.add('printing-ticket');
 const cleanup=()=>{document.body.classList.remove('printing-ticket');const el=document.getElementById('ticketPrintArea');if(el)el.remove();window.removeEventListener('afterprint',cleanup);};
 window.addEventListener('afterprint',cleanup,{once:true});
 // Gọi print ngay trong lượt bấm của người dùng để Android Chrome không mất user activation.
 try{window.focus();window.print();}catch(err){cleanup();console.error('Print failed:',err);toast('Trình duyệt không hỗ trợ mở hộp thoại in. Hãy mở FixTrack bằng Chrome để xuất PDF.');}
 setTimeout(cleanup,120000);
}
document.getElementById('ticketList').addEventListener('click',async e=>{
 const action=e.target.closest('button');if(!action)return;const pdfId=Number(action.dataset.pdfTicket),shareId=Number(action.dataset.shareTicket);
 if(pdfId){const t=data.tickets.find(x=>x.id===pdfId);if(!t)return;printTicket(t);return;}
 if(shareId){const t=data.tickets.find(x=>x.id===shareId);if(!t)return;const text=ticketShareText(t);try{if(navigator.share){await navigator.share({title:'Phiếu sửa chữa FixTrack AI',text});}else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);toast('Đã sao chép nội dung phiếu. Mở Zalo và dán để gửi.');}else{window.prompt('Sao chép nội dung phiếu để gửi qua Zalo:',text);}}catch(err){if(err.name!=='AbortError')toast('Không thể mở bảng chia sẻ. Bạn có thể xuất PDF rồi gửi qua Zalo.');}return;}
 const editId=action.dataset.editTicket;if(editId){editTicket(editId);return;}const id=Number(action.dataset.deleteTicket);if(!id)return;if(action.dataset.deleteTicket&&confirm('Xóa phiếu sửa chữa này?')){data.tickets=data.tickets.filter(t=>t.id!==id);saveData();toast('Đã xóa phiếu.');}
});

// Tệp ảnh/video lưu trong IndexedDB riêng để không làm đầy localStorage chứa dữ liệu phiếu.
const NOTE_MEDIA_DB='fixtrack_note_media_v1',NOTE_MEDIA_STORE='attachments';
function openNoteMediaDB(){return new Promise((resolve,reject)=>{if(!('indexedDB' in window)){reject(new Error('Trình duyệt không hỗ trợ lưu tệp dung lượng lớn.'));return;}const req=indexedDB.open(NOTE_MEDIA_DB,1);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(NOTE_MEDIA_STORE))req.result.createObjectStore(NOTE_MEDIA_STORE);};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
async function putNoteMedia(key,file){const db=await openNoteMediaDB();return new Promise((resolve,reject)=>{const tx=db.transaction(NOTE_MEDIA_STORE,'readwrite');tx.objectStore(NOTE_MEDIA_STORE).put(file,key);tx.oncomplete=()=>{db.close();resolve(key);};tx.onerror=()=>{db.close();reject(tx.error);};});}
async function getNoteMedia(key){const db=await openNoteMediaDB();return new Promise((resolve,reject)=>{const req=db.transaction(NOTE_MEDIA_STORE,'readonly').objectStore(NOTE_MEDIA_STORE).get(key);req.onsuccess=()=>{const value=req.result;db.close();resolve(value||null);};req.onerror=()=>{db.close();reject(req.error);};});}
async function deleteNoteMedia(key){const db=await openNoteMediaDB();return new Promise(resolve=>{const tx=db.transaction(NOTE_MEDIA_STORE,'readwrite');tx.objectStore(NOTE_MEDIA_STORE).delete(key);tx.oncomplete=tx.onerror=()=>{db.close();resolve();};});}
async function hydrateNoteMedia(){document.querySelectorAll('[data-note-media]').forEach(async box=>{const note=data.notes.find(n=>String(n.id)===box.dataset.noteMedia);if(!note||!note.mediaKeys?.length)return;for(const key of note.mediaKeys){try{const file=await getNoteMedia(key);if(!file||!box.isConnected)continue;const url=URL.createObjectURL(file);const el=file.type.startsWith('video/')?document.createElement('video'):document.createElement('img');el.src=url;if(el.tagName==='VIDEO'){el.controls=true;el.playsInline=true;}else{el.alt='Ảnh kỹ thuật đã lưu';}el.className='note-media-preview';box.appendChild(el);}catch(err){console.warn('Không tải được tệp đính kèm',err);}}});}
const noteMediaInputs=['noteImageGallery','noteImageCamera','noteVideoGallery','noteVideoCamera'].map(id=>document.getElementById(id));
const noteDeviceSelect=document.getElementById('noteDevice');noteDeviceSelect.addEventListener('change',()=>{document.getElementById('noteDeviceOtherWrap').hidden=noteDeviceSelect.value!=='Khác';});
function selectedNoteMedia(){return noteMediaInputs.flatMap(input=>Array.from(input.files||[]));}
function updateNoteMediaSelection(){const files=selectedNoteMedia();document.getElementById('noteMediaSelection').textContent=files.length?`Đã chọn ${files.length} tệp: ${files.map(f=>f.name).join(', ')}`:'Chưa chọn tệp đính kèm.';}
noteMediaInputs.forEach(input=>input.addEventListener('change',updateNoteMediaSelection));
document.getElementById('knowledgeForm').addEventListener('submit',async e=>{e.preventDefault();const files=selectedNoteMedia();if(files.some(f=>f.size>50*1024*1024)){toast('Mỗi video/ảnh phải nhỏ hơn 50 MB.');return;}const submit=e.target.querySelector('button[type=submit]');submit.disabled=true;try{const id=Date.now(),mediaKeys=[];for(let i=0;i<files.length;i++){const key=`note-${id}-${i}`;await putNoteMedia(key,files[i]);mediaKeys.push(key);}const brandSelect=document.getElementById('noteBrand').value;const brand=brandSelect==='Khác'?document.getElementById('noteBrandOther').value.trim():brandSelect;data.notes.unshift({id,date:new Date().toLocaleDateString('vi-VN'),title:document.getElementById('noteTitle').value.trim(),device:document.getElementById('noteDevice').value==='Khác'?document.getElementById('noteDeviceOther').value.trim():document.getElementById('noteDevice').value,brand,model:document.getElementById('noteModel').value.trim(),content:document.getElementById('noteContent').value.trim(),mediaKeys});saveData();e.target.reset();updateNoteMediaSelection();toast('Đã lưu hồ sơ kỹ thuật và tệp đính kèm.');}catch(err){console.error(err);toast('Không lưu được tệp. Kiểm tra dung lượng trống trên thiết bị.');}finally{submit.disabled=false;}});
document.getElementById('knowledgeList').addEventListener('click',async e=>{const id=Number(e.target.dataset.deleteNote);if(id&&confirm('Xóa ghi chú này và các tệp đính kèm?')){const note=data.notes.find(n=>n.id===id);for(const key of note?.mediaKeys||[])await deleteNoteMedia(key);data.notes=data.notes.filter(n=>n.id!==id);saveData();toast('Đã xóa ghi chú.');}});
document.getElementById('caseList').addEventListener('click',e=>{const id=Number(e.target.dataset.deleteCase);if(id&&confirm('Xóa ca chẩn đoán này?')){data.cases=data.cases.filter(c=>c.id!==id);saveData();toast('Đã xóa ca chẩn đoán.');}});

const diagnosisImage=document.getElementById('diagnosisImage');
diagnosisImage.addEventListener('change',()=>{const file=diagnosisImage.files[0];const preview=document.getElementById('imagePreview');if(!file){preview.hidden=true;return;}const reader=new FileReader();reader.onload=()=>{preview.src=reader.result;preview.hidden=false;};reader.readAsDataURL(file);});
function buildDiagnosticPlan(device, symptoms, code, measurements){
 const text=(symptoms+' '+code+' '+measurements).toLowerCase();
 const steps=[
  'Xác nhận model, điện áp định mức và điều kiện xuất hiện lỗi; ghi lại mã lỗi trước khi xóa.',
  'Ngắt nguồn trước khi tháo giắc hoặc kiểm tra cơ khí; quan sát dấu cháy, oxy hóa, ẩm nước và dây đứt.',
  'Kiểm tra nguồn cấp, giắc nối và dây dẫn theo sơ đồ đúng model; chỉ đo khi đã chọn đúng thang đo.',
  'Đo cảm biến, tải và nguồn điều khiển theo thông số tài liệu; ghi rõ nhiệt độ/điều kiện đo để đối chiếu.',
  'Sau mỗi phép kiểm tra, chỉ kết luận khi có kết quả đo xác nhận; không thay linh kiện theo phỏng đoán.'
 ];
 const hypotheses=[];
 const add=(name,why,check)=>hypotheses.push({name,why,check});
 if(/máy giặt/.test(device.toLowerCase())){
  if(/không xả|còn nước|không thoát|bơm xả/.test(text)){
   add('Đường thoát nước hoặc bơm xả','Có biểu hiện nước không thoát hoặc còn nước trong lồng.','Kiểm tra lọc rác, ống xả, cánh bơm và điện áp cấp bơm theo đúng model.');
   steps.unshift('Ưu tiên kiểm tra tắc nghẽn đường xả và tình trạng kẹt cánh bơm trước khi kết luận hỏng bơm.');
  }
  if(/không vắt|không quay|không giặt|motor|động cơ/.test(text)){
   add('Truyền động, động cơ hoặc mạch điều khiển','Thiết bị không quay hoặc không thực hiện chu trình vắt.','Kiểm tra tải cơ khí, dây/giắc motor, cảm biến tốc độ và mạch công suất theo sơ đồ.');
  }
  if(/không cấp nước|không vào nước|nước yếu/.test(text)) add('Nguồn nước, van cấp hoặc cảm biến mức','Triệu chứng liên quan đến cấp nước.','Kiểm tra áp lực nước, lưới lọc van, cuộn van và đường tín hiệu cảm biến mức.');
 }
 if(/tủ lạnh/.test(device.toLowerCase())){
  if(/không lạnh|kém lạnh|ngăn mát nóng|đóng tuyết/.test(text)){
   add('Luồng gió và hệ thống xả đá','Hiện tượng nhiệt độ không đạt có thể liên quan luồng gió hoặc đóng tuyết.','Kiểm tra quạt, đường gió, gioăng cửa và dấu hiệu đóng tuyết; phân biệt lỗi điều khiển với lỗi hệ thống lạnh.');
   add('Cảm biến và điều khiển máy nén','Cảm biến sai lệch hoặc điều khiển không đúng có thể làm máy chạy bất thường.','Đo cảm biến ở nhiệt độ đã biết, so với bảng điện trở đúng model; kiểm tra lệnh chạy máy nén.');
  }
  if(/không chạy|không hoạt động|mất nguồn/.test(text)) add('Nguồn cấp và bo điều khiển','Thiết bị không hoạt động hoặc không có lệnh chạy.','Kiểm tra nguồn vào, cầu chì và nguồn thứ cấp; không thao tác phần sơ cấp khi chưa đủ điều kiện an toàn.');
 }
 if(/điều hòa/.test(device.toLowerCase())){
  if(/không lạnh|kém lạnh|không mát/.test(text)){
   add('Lưu lượng gió và trao đổi nhiệt','Dàn bẩn, quạt yếu hoặc lọc tắc có thể làm giảm khả năng làm lạnh.','Kiểm tra lọc, dàn trao đổi nhiệt, quạt và nhiệt độ gió hồi/gió cấp.');
   add('Cảm biến và điều khiển','Tín hiệu cảm biến hoặc điều khiển máy nén có thể không phù hợp.','Đo cảm biến theo nhiệt độ thực tế và tài liệu model; kiểm tra mã lỗi và trạng thái máy nén.');
   add('Mạch lạnh','Chỉ xem xét sau khi đã loại trừ lỗi gió và điều khiển.','Đánh giá áp suất/nhiệt độ bằng quy trình chuyên môn; không nạp gas chỉ dựa trên biểu hiện kém lạnh.');
  }
 }
 if(/máy sấy/.test(device.toLowerCase())){
  if(/không nóng|không sấy|lâu khô|dr/.test(text)){
   add('Luồng gió và đường thoát ẩm','Tắc lọc hoặc đường gió làm giảm hiệu quả sấy.','Kiểm tra lọc xơ vải, đường gió, quạt và đường thoát nước ngưng nếu có.');
   add('Cảm biến nhiệt và mạch gia nhiệt','Cảm biến hoặc phần gia nhiệt có thể không hoạt động đúng.','Đo cảm biến ở nhiệt độ biết trước, kiểm tra cầu chì nhiệt và tải gia nhiệt theo sơ đồ.');
  }
 }
 if(/bếp từ/.test(device.toLowerCase())){
  if(/e1|không nóng|không nhận nồi|báo lỗi/.test(text)){
   add('Nồi nấu và nhận diện tải','Nồi không phù hợp hoặc tiếp xúc không tốt có thể gây lỗi nhận nồi.','Thử nồi tương thích, kiểm tra mặt kính và vùng đặt nồi.');
   add('Cảm biến nhiệt và mạch công suất','Lỗi cảm biến hoặc công suất có thể làm bếp ngắt/báo lỗi.','Kiểm tra quạt, cảm biến nhiệt, nguồn DC bus và linh kiện công suất theo tài liệu; chú ý điện áp nguy hiểm.');
  }
 }
 if(!hypotheses.length) add('Chưa đủ dữ kiện để khoanh vùng','Triệu chứng hiện tại chưa khớp quy tắc chẩn đoán cơ bản.','Bổ sung thời điểm phát sinh lỗi, trạng thái đèn/màn hình, tiếng động, điều kiện tải và số đo đã thực hiện.');
 return {hypotheses,steps};
}

let latestDiagnosis=null;
document.getElementById('diagnosisForm').addEventListener('submit',e=>{
 e.preventDefault();
 const get=id=>document.getElementById(id).value.trim();
 const device=get('deviceType'),brand=get('brand'),model=get('model'),code=get('errorCode'),symptoms=get('symptoms'),measurements=get('measurements');
 const plan=buildDiagnosticPlan(device,symptoms,code,measurements);
 latestDiagnosis={device,brand,model,code,symptoms,measurements,plan,checks:[]};
 const result=document.getElementById('diagnosisResult');
 result.innerHTML=`<span class="result-tag">HƯỚNG CHẨN ĐOÁN THAM KHẢO</span><h3>Khoanh vùng nguyên nhân</h3><p><b>${escapeHtml(device)}</b> · ${escapeHtml(brand)} ${escapeHtml(model)} ${code?'· Mã lỗi '+escapeHtml(code):''}</p><p><b>Triệu chứng:</b> ${escapeHtml(symptoms)}</p>${measurements?`<p><b>Số đo:</b> ${escapeHtml(measurements)}</p>`:''}<div class="diagnosis-block"><h4>Nhóm nguyên nhân cần kiểm tra</h4>${plan.hypotheses.map((h,i)=>`<article class="hypothesis"><b>${i+1}. ${escapeHtml(h.name)}</b><p>${escapeHtml(h.why)}</p><p><b>Kiểm tra:</b> ${escapeHtml(h.check)}</p></article>`).join('')}</div><div class="diagnosis-block"><h4>Trình tự kiểm tra</h4><ol class="diagnostic-steps">${plan.steps.map((step,i)=>`<li><label class="step-check"><input type="checkbox" data-diagnostic-step="${i}"><span>${escapeHtml(step)}</span></label></li>`).join('')}</ol></div><p class="safety-note"><b>An toàn:</b> Cô lập nguồn trước khi tháo lắp. Phần nguồn sơ cấp, tụ điện và mạch inverter có thể còn điện áp nguy hiểm. Chỉ đo khi có đủ chuyên môn và dụng cụ phù hợp.</p><button class="secondary-button" id="saveCase">Lưu ca chẩn đoán</button>`;
 result.hidden=false;
 result.querySelectorAll('[data-diagnostic-step]').forEach(input=>input.addEventListener('change',()=>{const index=Number(input.dataset.diagnosticStep);if(input.checked&&!latestDiagnosis.checks.includes(index))latestDiagnosis.checks.push(index);else latestDiagnosis.checks=latestDiagnosis.checks.filter(x=>x!==index);}));
 document.getElementById('saveCase').addEventListener('click',()=>{if(!latestDiagnosis)return;data.cases.unshift({id:Date.now(),date:new Date().toLocaleString('vi-VN'),...latestDiagnosis});saveData();toast('Đã lưu ca chẩn đoán và tiến độ kiểm tra.');});
 result.scrollIntoView({behavior:'smooth',block:'start'});
});


// Kết nối AI qua máy chủ trung gian; tuyệt đối không đặt API key trong trình duyệt.
const aiEndpointInput=document.getElementById('aiEndpoint');
const aiConnectionStatus=document.getElementById('aiConnectionStatus');
const aiResult=document.getElementById('aiResult');
function getAiEndpoint(){return (localStorage.getItem(AI_ENDPOINT_KEY)||'').trim().replace(/\/$/,'');}
function updateAiStatus(message,ok=false){aiConnectionStatus.textContent=message;aiConnectionStatus.className=ok?'status-ready':'status-pending';}
if(aiEndpointInput){aiEndpointInput.value=getAiEndpoint();updateAiStatus(getAiEndpoint()?'Đã lưu địa chỉ':'Chưa cấu hình');}
document.getElementById('saveAiEndpoint').addEventListener('click',()=>{
 const value=aiEndpointInput.value.trim().replace(/\/$/,'');
 if(value && !/^https:\/\//i.test(value)){toast('Địa chỉ máy chủ phải bắt đầu bằng https://');return;}
 localStorage.setItem(AI_ENDPOINT_KEY,value);updateAiStatus(value?'Đã lưu địa chỉ':'Chưa cấu hình');toast(value?'Đã lưu địa chỉ máy chủ AI.':'Đã xóa địa chỉ máy chủ.');
});
async function imageAsDataUrl(file){
 if(!file)return null;
 if(!file.type.startsWith('image/'))throw new Error('Tệp ảnh không hợp lệ.');
 const source=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);});
 const img=await new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=reject;image.src=source;});
 const scale=Math.min(1,1600/Math.max(img.width,img.height));const canvas=document.createElement('canvas');canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
 return canvas.toDataURL('image/jpeg',0.82);
}
document.getElementById('aiDiagnoseBtn').addEventListener('click',async()=>{
 const endpoint=getAiEndpoint();if(!endpoint){toast('Vào Cài đặt để nhập địa chỉ máy chủ AI trước.');showView('settings');return;}
 const get=id=>document.getElementById(id).value.trim();
 const payload={device:get('deviceType'),brand:get('brand'),model:get('model'),errorCode:get('errorCode'),symptoms:get('symptoms'),measurements:get('measurements')};
 if(!payload.symptoms){toast('Vui lòng nhập triệu chứng trước.');return;}
 const button=document.getElementById('aiDiagnoseBtn');button.disabled=true;button.textContent='Đang gửi dữ liệu đến AI…';aiResult.hidden=false;aiResult.innerHTML='<p>Đang phân tích triệu chứng và số đo. Vui lòng chờ…</p>';
 try{
  const file=diagnosisImage.files[0];if(file && file.size>12*1024*1024)throw new Error('Ảnh gốc lớn hơn 12 MB. Vui lòng chọn ảnh nhỏ hơn.');
  payload.image=await imageAsDataUrl(file);
  const response=await fetch(endpoint+'/diagnose',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
  const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||'Máy chủ AI trả về lỗi '+response.status);
  if(!result.analysis)throw new Error('Máy chủ không trả về nội dung phân tích.');
  const text=result.analysis;
  aiResult.innerHTML='<span class="result-tag">PHÂN TÍCH TỪ AI TRỰC TUYẾN</span><h3>Kết quả hỗ trợ kỹ thuật</h3><div class="ai-answer"></div><p class="safety-note"><b>Lưu ý:</b> Đây là gợi ý hỗ trợ, không thay thế sơ đồ service manual và phép đo xác nhận. Không cấp điện hoặc đo mạch điện áp cao nếu chưa đủ điều kiện an toàn.</p><button class="secondary-button" id="saveAiNote" type="button">Lưu kết quả vào Kho kiến thức</button>';
  const answer=aiResult.querySelector('.ai-answer');answer.textContent=text;
  document.getElementById('saveAiNote').addEventListener('click',()=>{data.notes.unshift({id:Date.now(),date:new Date().toLocaleDateString('vi-VN'),title:'AI hỗ trợ: '+(payload.brand+' '+payload.model).trim()+' – '+payload.device,device:payload.device,brand:payload.brand,content:'Triệu chứng: '+payload.symptoms+'\nMã lỗi: '+payload.errorCode+'\nSố đo: '+payload.measurements+'\n\nPhân tích AI:\n'+text});saveData();toast('Đã lưu kết quả AI vào Kho kiến thức.');});
  updateAiStatus('Kết nối thành công',true);aiResult.scrollIntoView({behavior:'smooth',block:'start'});
 }catch(error){aiResult.innerHTML='<span class="result-tag">CHƯA HOÀN TẤT</span><p>'+escapeHtml(error.message||'Không thể kết nối máy chủ AI.')+'</p><p class="helper">Kiểm tra URL Worker, kết nối Internet và cấu hình máy chủ. Checklist cơ bản vẫn dùng được bình thường.</p>';updateAiStatus('Lỗi kết nối');}
 finally{button.disabled=false;button.textContent='✦ Phân tích bằng AI trực tuyến';}
});

document.getElementById('calcCurrent').addEventListener('click',()=>{const v=Number(document.getElementById('ohmVoltage').value),r=Number(document.getElementById('ohmResistance').value);document.getElementById('currentResult').textContent=Number.isFinite(v)&&Number.isFinite(r)&&r>0?'Dòng điện: '+(v/r*1000).toFixed(3)+' mA':'Vui lòng nhập điện áp và điện trở hợp lệ.';});
document.getElementById('calcPower').addEventListener('click',()=>{const v=Number(document.getElementById('powerVoltage').value),i=Number(document.getElementById('powerCurrent').value);document.getElementById('powerResult').textContent=Number.isFinite(v)&&Number.isFinite(i)?'Công suất: '+(v*i).toFixed(2)+' W':'Vui lòng nhập điện áp và dòng điện.';});

document.getElementById('exportData').addEventListener('click',()=>{const blob=new Blob([JSON.stringify({...data,exportedAt:new Date().toISOString()},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='FixTrackAI_Backup_'+new Date().toISOString().slice(0,10)+'.json';a.click();URL.revokeObjectURL(url);toast('Đã tạo tệp sao lưu.');});
document.getElementById('importData').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{const parsed=JSON.parse(await file.text());if(!Array.isArray(parsed.tickets)||!Array.isArray(parsed.notes)||!Array.isArray(parsed.cases))throw new Error('invalid');if(confirm('Khôi phục sẽ thay thế dữ liệu hiện tại trên thiết bị. Bạn đã sao lưu dữ liệu cũ chưa?')){data={tickets:parsed.tickets,notes:parsed.notes,cases:parsed.cases,parts:Array.isArray(parsed.parts)?parsed.parts:[],memos:Array.isArray(parsed.memos)?parsed.memos:[],serviceTickets:Array.isArray(parsed.serviceTickets)?parsed.serviceTickets:[]};saveData();toast('Đã khôi phục dữ liệu.');}}catch{toast('Tệp sao lưu không hợp lệ.');}e.target.value='';});

window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstallPrompt=e;const btn=document.getElementById('installBtn');btn.hidden=false;btn.addEventListener('click',async()=>{if(!deferredInstallPrompt)return;deferredInstallPrompt.prompt();await deferredInstallPrompt.userChoice;deferredInstallPrompt=null;btn.hidden=true;},{once:true});});
if('serviceWorker' in navigator && location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js?v=0.5.1',{updateViaCache:'none'}).then(reg=>reg.update()).catch(()=>{}));
renderAll();
