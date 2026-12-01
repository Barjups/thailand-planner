const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const app=fs.readFileSync(__dirname+'/app.js','utf8'),feature=fs.readFileSync(__dirname+'/planner-features.js','utf8');
const ctx=vm.createContext({console,alert:m=>{throw Error(m)},document:{getElementById:()=>({children:[{}]})}});
vm.runInContext(fs.readFileSync(__dirname+'/planner-core.js','utf8')+`\nconst thaiDateAsISO=s=>s||'';\n`+feature.slice(feature.indexOf('const plannerZone='),feature.indexOf('function plannerFlightDuration'))+`\nlet tripData={flights:[]},thaiFlightEditIndex=-1;function thaiFlightModalClose(){} function saveDataToSheet(){} function renderApp(){} function thaiUrl(x){return x;} function thaiReadFlightMain(){return {from:'FCO',to:'DOH',date:'2026-12-26',depart:'15:00',arrivalDate:'2026-12-26',arrive:'22:30',price:'1400',route:'Andata',reference:'ABC123',costCurrency:'EUR',budgetMode:'auto',bookingGroup:''}} function thaiReadExtraLeg(){return {from:'DOH',to:'BKK',date:'2026-12-27',depart:'01:00',arrivalDate:'2026-12-27',arrive:'12:00'}}\n`+app.slice(app.indexOf('        function thaiSaveFlight(e)'),app.indexOf('        function thaiDeleteFlight'))+'\nthaiSaveFlight({preventDefault(){}});',ctx);
assert.equal(vm.runInContext('tripData.flights.length',ctx),2);
assert.equal(vm.runInContext('tripData.flights[0].bookingGroup===tripData.flights[1].bookingGroup',ctx),true);
assert.equal(vm.runInContext('tripData.flights.reduce((s,f)=>s+Number(f.price),0)',ctx),1400);
assert.equal(vm.runInContext('thaiFlightLayover(tripData.flights[1])',ctx),'Scalo a DOH · 2h 30m');
console.log('PASS: shared flight group, single booking price and timezone-aware layover');
