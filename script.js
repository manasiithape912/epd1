let state = {
  lang:'en',
  name:''
};

function go(n){
  for(let i=0;i<=10;i++){
    let s=document.getElementById('s'+i);
    if(s) s.style.display = i===n?'block':'none';
  }

  let bar=document.getElementById('progressBar');
  bar.style.width = (n*10)+"%";
}

function setLang(lang,el){
  state.lang=lang;

  document.querySelectorAll('.chip').forEach(c=>c.classList.remove('on'));
  el.classList.add('on');
}

function saveName(){
  let name=document.getElementById('inp-name').value;

  if(name===""){
    alert("Enter name");
    return;
  }

  state.name=name;
  go(10);
  buildReport();
}

function buildReport(){
  document.getElementById('report-box').innerHTML = `
    <p><b>Name:</b> ${state.name}</p>
    <p><b>Language:</b> ${state.lang}</p>
  `;
}

function downloadPDF(){
  const { jsPDF } = window.jspdf;
  let pdf = new jsPDF();

  pdf.text("Aarogya Click Report",20,20);
  pdf.text("Name: "+state.name,20,40);

  pdf.save("report.pdf");
}

function restart(){
  location.reload();
}

go(0);