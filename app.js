const DB_KEY = 'fixtrack_ai_v1';
const defaultData = { tickets: [], notes: [], cases: [] };
let data = loadData();
let deferredInstallPrompt = null;

function loadData(){ try { return {...defaultData,...JSON.parse(localStorage.getItem(DB_KEY)||'{}')}; } catch { return structuredClone(defaultData); } }
function saveData(){ localStorage.setItem(DB_KEY, JSON.stringify(data)); renderAll(); }
function toast(message){ const el=document.getElementById('toast'); el.textContent=message; el.classList.add('show'); clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove('show'),2600); }
function money(value){ return new Intl.NumberFormat('vi-VN').format(Number(value)||0)+'đ'; }
function escapeHtml(value=''){ return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function showView(name){ document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id===name+'View')); document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===name)); window.scrollTo({top:0,behavior:'smooth'}); }
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.go)));
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.view)));

function renderAll(){
 document.getElementById('activeCount').textContent=data.tickets.filter(t=>t.status!=='Hoàn thành').length;
 document.getElementById('caseCount').textContent=data.cases.length;
 document.getElementById('ticketTotal').textContent=data.tickets.length+' phiếu';
 const ticketList=document.getElementById('ticketList');
 ticketList.innerHTML=data.tickets.length?data.tickets.map(t=>`<article class="list-card"><div class="list-meta">${escapeHtml(t.date)} · ${escapeHtml(t.status)}</div><h3>${escapeHtml(t.device)} ${t.model?'· '+escapeHtml(t.model):''}</h3><p><b>${escapeHtml(t.customer)}</b> ${t.phone?'· '+escapeHtml(t.phone):''}</p><p>${escapeHtml(t.issue)}</p><p>Chi phí dự kiến: <b>${money(t.labor+t.parts)}</b></p><div class="list-actions"><button class="small-button" data-status="${t.id}">Đổi trạng thái</button><button class="small-button danger" data-delete-ticket="${t.id}">Xóa</button></div></article>`).join(''):'<div class="list-card"><p>Chưa có phiếu sửa chữa. Hãy tạo phiếu đầu tiên.</p></div>';
 const knowledgeList=document.getElementById('knowledgeList');
 knowledgeList.innerHTML=data.notes.length?data.notes.map(n=>`<article class="list-card"><div class="list-meta">${escapeHtml(n.device)} · ${escapeHtml(n.brand||'Chưa ghi hãng')} · ${escapeHtml(n.date)}</div><h3>${escapeHtml(n.title)}</h3><p>${escapeHtml(n.content)}</p><div class="list-actions"><button class="small-button danger" data-delete-note="${n.id}">Xóa ghi chú</button></div></article>`).join(''):'<div class="list-card"><p>Kho kiến thức đang trống. Hãy lưu lại một ca sửa chữa đã xác nhận.</p></div>';
 const caseList=document.getElementById('caseList');
 document.getElementById('caseTotal').textContent=data.cases.length+' ca';
 caseList.innerHTML=data.cases.length?data.cases.map(c=>`<article class="list-card"><div class="list-meta">${escapeHtml(c.date||'')} · ${escapeHtml(c.device||'')}</div><h3>${escapeHtml((c.brand||'')+' '+(c.model||''))}</h3><p><b>Triệu chứng:</b> ${escapeHtml(c.symptoms||'')}</p>${c.code?`<p><b>Mã lỗi:</b> ${escapeHtml(c.code)}</p>`:''}${c.measurements?`<p><b>Số đo:</b> ${escapeHtml(c.measurements)}</p>`:''}<p><b>Nhóm nguyên nhân:</b> ${escapeHtml((c.plan?.hypotheses||[]).map(h=>h.name).join('; '))}</p><p><b>Tiến độ checklist:</b> ${(c.checks||[]).length}/${(c.plan?.steps||[]).length} bước đã đánh dấu</p><div class="list-actions"><button class="small-button danger" data-delete-case="${c.id}">Xóa ca</button></div></article>`).join(''):'<div class="list-card"><p>Chưa có ca chẩn đoán nào được lưu. Sau khi phân tích, nhấn “Lưu ca chẩn đoán”.</p></div>';
}

document.getElementById('ticketForm').addEventListener('submit',e=>{e.preventDefault();const t={id:Date.now(),date:new Date().toLocaleDateString('vi-VN'),customer:document.getElementById('customerName').value.trim(),phone:document.getElementById('customerPhone').value.trim(),address:document.getElementById('customerAddress').value.trim(),device:document.getElementById('ticketDevice').value.trim(),model:document.getElementById('ticketModel').value.trim(),issue:document.getElementById('ticketIssue').value.trim(),labor:Number(document.getElementById('laborCost').value)||0,parts:Number(document.getElementById('partCost').value)||0,status:'Mới tiếp nhận'};data.tickets.unshift(t);saveData();e.target.reset();document.getElementById('laborCost').value='0';document.getElementById('partCost').value='0';toast('Đã lưu phiếu sửa chữa.');});

document.getElementById('ticketList').addEventListener('click',e=>{const id=Number(e.target.dataset.deleteTicket||e.target.dataset.status);if(!id)return;if(e.target.dataset.deleteTicket){if(confirm('Xóa phiếu sửa chữa này?')){data.tickets=data.tickets.filter(t=>t.id!==id);saveData();toast('Đã xóa phiếu.');}}else{const t=data.tickets.find(x=>x.id===id);const states=['Mới tiếp nhận','Đang kiểm tra','Đang sửa chữa','Chờ linh kiện','Hoàn thành'];t.status=states[(states.indexOf(t.status)+1)%states.length];saveData();toast('Đã cập nhật trạng thái.');}});

document.getElementById('knowledgeForm').addEventListener('submit',e=>{e.preventDefault();data.notes.unshift({id:Date.now(),date:new Date().toLocaleDateString('vi-VN'),title:document.getElementById('noteTitle').value.trim(),device:document.getElementById('noteDevice').value,brand:document.getElementById('noteBrand').value.trim(),content:document.getElementById('noteContent').value.trim()});saveData();e.target.reset();toast('Đã lưu ghi chú kỹ thuật.');});
document.getElementById('knowledgeList').addEventListener('click',e=>{const id=Number(e.target.dataset.deleteNote);if(id&&confirm('Xóa ghi chú này?')){data.notes=data.notes.filter(n=>n.id!==id);saveData();toast('Đã xóa ghi chú.');}});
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

document.getElementById('calcCurrent').addEventListener('click',()=>{const v=Number(document.getElementById('ohmVoltage').value),r=Number(document.getElementById('ohmResistance').value);document.getElementById('currentResult').textContent=Number.isFinite(v)&&Number.isFinite(r)&&r>0?'Dòng điện: '+(v/r*1000).toFixed(3)+' mA':'Vui lòng nhập điện áp và điện trở hợp lệ.';});
document.getElementById('calcPower').addEventListener('click',()=>{const v=Number(document.getElementById('powerVoltage').value),i=Number(document.getElementById('powerCurrent').value);document.getElementById('powerResult').textContent=Number.isFinite(v)&&Number.isFinite(i)?'Công suất: '+(v*i).toFixed(2)+' W':'Vui lòng nhập điện áp và dòng điện.';});

document.getElementById('exportData').addEventListener('click',()=>{const blob=new Blob([JSON.stringify({...data,exportedAt:new Date().toISOString()},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='FixTrackAI_Backup_'+new Date().toISOString().slice(0,10)+'.json';a.click();URL.revokeObjectURL(url);toast('Đã tạo tệp sao lưu.');});
document.getElementById('importData').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{const parsed=JSON.parse(await file.text());if(!Array.isArray(parsed.tickets)||!Array.isArray(parsed.notes)||!Array.isArray(parsed.cases))throw new Error('invalid');if(confirm('Khôi phục sẽ thay thế dữ liệu hiện tại trên thiết bị. Bạn đã sao lưu dữ liệu cũ chưa?')){data={tickets:parsed.tickets,notes:parsed.notes,cases:parsed.cases};saveData();toast('Đã khôi phục dữ liệu.');}}catch{toast('Tệp sao lưu không hợp lệ.');}e.target.value='';});

window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstallPrompt=e;const btn=document.getElementById('installBtn');btn.hidden=false;btn.addEventListener('click',async()=>{if(!deferredInstallPrompt)return;deferredInstallPrompt.prompt();await deferredInstallPrompt.userChoice;deferredInstallPrompt=null;btn.hidden=true;},{once:true});});
if('serviceWorker' in navigator && location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
renderAll();
