const SCRIPT_URL="https://script.google.com/macros/s/AKfycbyG6UwMnFo2L4rYW25Dfljy9jMzvcMRWQOHfQkf1mFeMsAxIN1tXCu56jr4kg-ZfEsm/exec";

function generateCert(){

const regno=document.getElementById("regno").value.trim();

fetch(SCRIPT_URL+"?regno="+encodeURIComponent(regno))
.then(res=>res.json())
.then(data=>{

if(data.status==="success"){

document.getElementById("studentName").innerText=data.name;
document.getElementById("workshopTitle").innerText=data.workshop;
document.getElementById("date").innerText="Date: "+data.date;

document.getElementById("certificate").style.display="flex";
document.getElementById("pngBtn").style.display="inline-block";
document.getElementById("pdfBtn").style.display="inline-block";
document.getElementById("msg").innerText="";

}else{

document.getElementById("msg").innerText="❌ Registration Number not found";
document.getElementById("certificate").style.display="none";

}

});

}

/* PNG */

function downloadPNG(){

html2canvas(document.getElementById("certificate"),{scale:2}).then(canvas=>{

const link=document.createElement("a");
link.download="certificate.png";
link.href=canvas.toDataURL();
link.click();

});

}

/* PDF */

function downloadPDF(){

html2canvas(document.getElementById("certificate"),{scale:2}).then(canvas=>{

const img=canvas.toDataURL("image/png");

const { jsPDF }=window.jspdf;
const pdf=new jsPDF("landscape","mm","a4");

pdf.addImage(img,"PNG",10,10,277,190);
pdf.save("certificate.pdf");

});

}