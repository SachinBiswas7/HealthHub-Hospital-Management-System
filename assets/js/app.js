'use strict';
const doctors = [
  { id: 'john-s', name: 'Dr. John Doe', specialty: 'surgeon', label: 'Surgery', qualification: 'MBBS, MS (General Surgery)' },
  { id: 'jane-s', name: 'Dr. Jane Smith', specialty: 'surgeon', label: 'Surgery', qualification: 'MBBS, FRCS (General Surgery)' },
  { id: 'jane-m', name: 'Dr. Jane Smith', specialty: 'medicine', label: 'Medicine', qualification: 'Sample doctor profile' },
  { id: 'john-m', name: 'Dr. John Doe', specialty: 'medicine', label: 'Medicine', qualification: 'Sample doctor profile' },
  { id: 'john-c', name: 'Dr. John Doe', specialty: 'cardiologist', label: 'Cardiology', qualification: 'Sample doctor profile' },
  { id: 'jane-c', name: 'Dr. Jane Smith', specialty: 'cardiologist', label: 'Cardiology', qualification: 'Sample doctor profile' },
  { id: 'mark-d', name: 'Dr. Mark Johnson', specialty: 'dermatologist', label: 'Dermatology', qualification: 'Sample doctor profile' },
  { id: 'emily-d', name: 'Dr. Emily Brown', specialty: 'dermatologist', label: 'Dermatology', qualification: 'Sample doctor profile' }
];
const services = [
  ['Find a doctor','finddoctor.html','doctor directory surgery medicine cardiology dermatology'],
  ['Book a doctor','doctorbooking.html','appointment physician specialist'],
  ['ICU / CCU booking','icubooking.html','ward cabin hospital critical care'],
  ['Send an enquiry','inquary.html','contact inquiry message'],
  ['Health packages','package.html','checkup tests diagnostic package price'],
  ['About HealthHub','aboutus.html','project information'],['Login','login.html','account sign in'],
  ['Service categories','index.html#service','emergency specialized diagnostic maternity surgery rehabilitation']
];
const params = new URLSearchParams(location.search);
function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
const search = document.querySelector('[data-site-search]');
if (search) {
  search.querySelector('button').disabled = false;
  search.addEventListener('submit', event => {
    event.preventDefault();
    const query = search.querySelector('input').value.trim().toLowerCase();
    const target = document.querySelector('[data-search-results]');
    target.replaceChildren();
    if (!query) return;
    const matches = services.filter(([name,,keywords]) => (name + ' ' + keywords).toLowerCase().includes(query));
    if (doctors.some(d => (d.name+' '+d.label).toLowerCase().includes(query))) {
      matches.unshift(['Matching doctor profiles','finddoctor.html?q='+encodeURIComponent(query),'']);
    }
    if (!matches.length) target.append(el('p','No matching page. Try “doctor”, “ICU”, or “package”.'));
    for (const [name,url] of matches) { const a=el('a',name); a.href=url; target.append(a); }
  });
}
const list = document.getElementById('doctor-list');
if (list) {
  const field = document.getElementById('doctor-search');
  const filter = document.getElementById('department-filter');
  field.value = params.get('q') || '';
  function renderDoctors() {
    const query = field.value.trim().toLowerCase();
    const results = doctors.filter(d => (!filter.value || filter.value===d.specialty) && (d.name+' '+d.label+' '+d.specialty+' '+d.qualification).toLowerCase().includes(query));
    list.replaceChildren();
    document.getElementById('doctor-count').textContent = results.length + ' sample profiles';
    for (const d of results) {
      const card=el('article','','doctor-card');
      const photo=el('img'); photo.src='assets/images/doctor.jpg'; photo.alt='Sample doctor illustration'; photo.loading='lazy';
      const a=el('a','Preview appointment','button button-outline');
      a.href='doctorbooking.html?specialty='+encodeURIComponent(d.specialty)+'&doctor='+encodeURIComponent(d.id);
      card.append(photo,el('p',d.label,'specialty'),el('h3',d.name),el('p',d.qualification),a);
      list.append(card);
    }
    if (!results.length) list.append(el('p','No sample doctors match your search.'));
  }
  field.addEventListener('input',renderDoctors);filter.addEventListener('change',renderDoctors);renderDoctors();
}
const specialty = document.getElementById('specialty');
const doctor = document.getElementById('doctor');
if (specialty && doctor) {
  function populate() {
    doctor.replaceChildren(new Option('Choose a doctor',''));
    for (const d of doctors.filter(item=>item.specialty===specialty.value)) doctor.add(new Option(d.name,d.id));
    doctor.disabled=!specialty.value;
  }
  specialty.value=params.get('specialty') || '';
  if(!specialty.value) specialty.value='';
  populate();
  doctor.value=params.get('doctor') || '';
  if(!doctor.value) doctor.value='';
  specialty.addEventListener('change',populate);
  specialty.form.addEventListener('reset',()=>queueMicrotask(populate));
}
const today=new Date();
const dateMin=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
document.querySelectorAll('input[type=date]').forEach(input=>input.min=dateMin);
const feedback = {
  appointment:'Appointment form completed. No actual appointment was created.',
  ward:'Ward request preview completed. No bed was reserved.',
  enquiry:'Enquiry preview completed. No message was sent.',
  package:'Package booking preview completed. No appointment was made.',
  account:'Account form preview completed. No credentials were stored or verified.'
};
document.querySelectorAll('form[data-demo]').forEach(form=>{
  form.querySelector('button[type=submit]').disabled=false;
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!form.checkValidity()) return;
    form.querySelector('.form-status').textContent=feedback[form.dataset.demo];
    form.reset();
  });
});
