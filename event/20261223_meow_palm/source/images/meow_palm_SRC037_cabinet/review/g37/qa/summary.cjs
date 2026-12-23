const fs=require('fs');
const report=['Zh','En','Ko','Th'].flatMap(x=>JSON.parse(fs.readFileSync('./test'+x+'/audit.json')));
console.log(report.length,'runs',report.filter(d=>d.passed).length,'passed',report.filter(d=>d.buttons?.length===5).length,'five-button runs',report.filter(d=>d.balance).length,'coin runs',report.filter(d=>d.touchCancel).length,'touchCancel');
fs.writeFileSync('trial37-audit.json',JSON.stringify(report,null,2));
