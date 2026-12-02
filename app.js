const STORAGE_KEY = 'taskflow_tasks_v1';
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
let currentFilter = 'all';
let editingId = null;
const $ = (id) => document.getElementById(id);
const today = new Date();
$('today').textContent = today.toLocaleDateString('en-IN', { weekday:'short', day:'numeric', month:'short', year:'numeric' });
const sampleTasks = [
  {id:crypto.randomUUID(),title:'Complete AI/ML assignment',description:'Review the questions and submit before the deadline.',priority:'High',due:dateOffset(1),status:'pending'},
  {id:crypto.randomUUID(),title:'Practice JavaScript fundamentals',description:'Revise arrays, objects and DOM manipulation.',priority:'Medium',due:dateOffset(2),status:'pending'},
  {id:crypto.randomUUID(),title:'Update project documentation',description:'Add setup instructions and screenshots to README.',priority:'Low',due:dateOffset(-1),status:'completed'}
];
if (!tasks.length) { tasks = sampleTasks; persist(); }
function dateOffset(n){const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)}
function persist(){localStorage.setItem(STORAGE_KEY,JSON.stringify(tasks));}
function escapeHTML(value=''){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function prettyDate(value){if(!value)return 'No date';const d=new Date(value+'T00:00:00');return d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});}
function render(){
 const total=tasks.length,done=tasks.filter(t=>t.status==='completed').length,pending=total-done,pct=total?Math.round(done/total*100):0;
 $('total-count').textContent=total;$('pending-count').textContent=pending;$('completed-count').textContent=done;$('progress-label').textContent=pct+'%';$('progress-bar').style.width=pct+'%';
 $('nav-all').textContent=total;$('nav-pending').textContent=pending;$('nav-completed').textContent=done;
 document.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('selected',b.classList.contains('filter-btn')&&b.dataset.filter===currentFilter));
 document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.filter===currentFilter));
 const q=$('search').value.trim().toLowerCase();
 const visible=tasks.filter(t=>(currentFilter==='all'||t.status===currentFilter)&&(`${t.title} ${t.description}`.toLowerCase().includes(q)));
 $('task-list').innerHTML=visible.map(t=>`<div class="task-row">
  <div class="task-name"><button class="check-btn ${t.status==='completed'?'done':''}" data-action="toggle" data-id="${t.id}" title="Toggle completion">${t.status==='completed'?'✓':''}</button><div><div class="task-title ${t.status==='completed'?'completed-text':''}">${escapeHTML(t.title)}</div>${t.description?`<div class="task-desc">${escapeHTML(t.description)}</div>`:''}</div></div>
  <div><span class="priority ${t.priority}">${t.priority}</span></div>
  <div class="due ${t.due&&t.due<dateOffset(0)&&t.status!=='completed'?'overdue':''}">${prettyDate(t.due)}</div>
  <div><span class="status ${t.status}">${t.status==='completed'?'Completed':'In progress'}</span></div>
  <div class="actions"><button class="icon-btn" data-action="edit" data-id="${t.id}" title="Edit task">✎</button><button class="icon-btn" data-action="delete" data-id="${t.id}" title="Delete task">⌫</button></div>
 </div>`).join('');
 $('empty-state').classList.toggle('show',visible.length===0);$('showing-count').textContent=`Showing ${visible.length} of ${total} tasks`;
}
function showToast(message){$('toast').textContent=message;$('toast').classList.add('show');setTimeout(()=>$('toast').classList.remove('show'),2100)}
function openModal(task=null){editingId=task?.id||null;$('modal-title').textContent=task?'Edit task':'Create a task';$('task-title').value=task?.title||'';$('task-description').value=task?.description||'';$('task-date').value=task?.due||'';$('task-priority').value=task?.priority||'Medium';$('task-status').value=task?.status||'pending';$('modal-backdrop').hidden=false;$('task-title').focus();}
function closeModal(){$('modal-backdrop').hidden=true;editingId=null;$('task-form').reset();}
$('add-task-btn').addEventListener('click',()=>openModal());$('empty-add').addEventListener('click',()=>openModal());$('close-modal').addEventListener('click',closeModal);$('cancel-modal').addEventListener('click',closeModal);
$('modal-backdrop').addEventListener('click',e=>{if(e.target===$('modal-backdrop'))closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
$('task-form').addEventListener('submit',e=>{e.preventDefault();const data={title:$('task-title').value.trim(),description:$('task-description').value.trim(),due:$('task-date').value,priority:$('task-priority').value,status:$('task-status').value};if(!data.title)return;if(editingId){tasks=tasks.map(t=>t.id===editingId?{...t,...data}:t);showToast('Task updated successfully');}else{tasks.unshift({id:crypto.randomUUID(),...data});showToast('Task created successfully');}persist();closeModal();render();});
document.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b)return;const id=b.dataset.id,action=b.dataset.action,task=tasks.find(t=>t.id===id);if(!task)return;if(action==='toggle'){task.status=task.status==='completed'?'pending':'completed';persist();render();showToast(task.status==='completed'?'Task marked completed':'Task moved to in progress');}if(action==='edit')openModal(task);if(action==='delete'&&confirm(`Delete “${task.title}”?`)){tasks=tasks.filter(t=>t.id!==id);persist();render();showToast('Task deleted');}});
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{currentFilter=b.dataset.filter;render()}));$('search').addEventListener('input',render);
render();
