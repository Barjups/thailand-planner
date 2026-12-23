import runpy
from pathlib import Path
q=runpy.run_path(str(Path(__file__).with_name("test-browser.py")))
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path="/usr/bin/chromium",args=["--no-sandbox"]);p,errors=q["load"](b);q["ready"](p)
 assert p.evaluate("!plannerAlerts().some(a=>a.title.includes('fuori itinerario')&&a.detail.includes('EY'))")
 p.evaluate("switchTab('today')");assert p.locator('.v16-night').count()==1
 p.locator('#v16-next').click();assert p.locator('#thai-today-day').input_value()=='1'
 p.locator('#v16-prev').click();assert p.locator('#thai-today-day').input_value()=='0'
 p.evaluate("tripData.days[0].hotel.cancelBy=tripData.days[0].date;thaiRenderToday()")
 assert p.locator('#v16-deadlines').inner_text().find('Scadenza cancellazione')>=0
 p.evaluate("tripData.expenses.push({_uid:'manual-test',title:'Unrelated',amount:999,payer:'Laura'});tripData.days[0].activities.push({_uid:'zero-test',title:'Zero',cost:0});")
 assert p.evaluate("!plannerAlerts().some(a=>a.detail.includes('Zero'))")
 p.evaluate("tripData.expenses.pop();tripData.days[0].activities.pop();plannerQuickExpense()")
 p.locator('#planner-sheet-fields input[name=amount]').fill('385,00');p.locator('#planner-sheet-fields label').filter(has_text='Laura').first.click();p.locator('#planner-sheet-submit').click()
 assert p.evaluate("tripData.expenses.at(-1)._originalCurrency==='THB' && tripData.expenses.at(-1).amount===10 && tripData.expenses.at(-1).payer==='Laura'")
 p.evaluate("switchTab('notes')");assert 'emergenza' in p.locator('#v16-essential').inner_text()
 p.evaluate("plannerRenderExtras()")
 if p.evaluate('plannerAlertActions.length'):
  p.evaluate('plannerAlertToggle(0,true)');assert p.evaluate('plannerIgnored().length===1');p.evaluate('plannerAlertToggle(0,false)');assert p.evaluate('plannerIgnored().length===0')
 assert not errors,errors
 print('PASS: navigation, hotel, cancellation, international flights, unlinked expenses, THB quick expense, essential notes, ignore/restore.');b.close()
