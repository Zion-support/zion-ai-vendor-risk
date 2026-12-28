const assert = require('node:assert/strict');
const {test} = require('node:test');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const read = file => readFileSync(join(__dirname, '..', file), 'utf8');
const languages = ['', 'pt/', 'fr/', 'de/', 'es/'];
const suite = ["ai-compliance-auditor", "security-awareness-coach", "zion-ai-vendor-risk", "zion-ai-threat-modeler"];
for (const path of languages) {
  const page = read(path + 'index.html');
  test((path || 'en') + ' review form, translations and related apps', () => {
    assert.equal(page.match(/type="checkbox"/g).length, 4);
    assert.equal(page.match(/aria-current="page"/g).length, 1);
    const header = page.match(/<header>[\s\S]*?<\/header>/)[0];
    assert.equal(header.match(/<a [^>]*hreflang=/g).length, 5);
    assert.equal(page.match(/<a [^>]*hreflang=/g).length, 7); // One additional localized extension guide; header unchanged.
    assert.match(page, /method="dialog"/);
    for (const app of suite) {
      assert.ok(page.includes('https://ziontechgroup.com/' + app + '/' + path + '"'));
    }
    assert.ok(page.includes('/discovery/#dq'));
    assert.doesNotMatch(page, /discovery-written-pilot-brief|\$99/);
    assert.doesNotMatch(read('review.js'), /fetch\(|localStorage|innerHTML|XMLHttpRequest/);
  });
}

const vm=require('node:vm');
const contracts={
  "en": {
    "note": "Fictional case: access to Site A’s ticket queue is approved through 10 January. The supplier requests access through 12 January, but the authorized owner has not accepted the extension in writing. If the records and expiry for the requested period are not confirmed, leave the second box unmarked even when the other three steps are evidenced. Keep the original expiry; do not grant or extend access from the request alone. Record the request, proposed date, owner and acceptance reference separately; 4 / 4 still requires a human decision.",
    "label": "Review the separate fictional extension request example",
    "limit": "The separate guide illustrates retaining an original obligation date until authorized written acceptance. It does not manage access, transfer checklist state or approve an extension.",
    "href": "https://ziontechgroup.com/contract-obligation-tracker/#extension-example",
    "lang": "en"
  },
  "pt": {
    "note": "Caso fictício: o acesso à fila de chamados do local A está aprovado até 10 de janeiro. O fornecedor solicita acesso até 12 de janeiro, mas o responsável autorizado ainda não aceitou a extensão por escrito. Se os registros e a validade do período solicitado não estão confirmados, deixe a segunda caixa desmarcada, mesmo com evidências das outras três etapas. Mantenha o vencimento original; não conceda nem prorrogue o acesso só com a solicitação. Registre separadamente o pedido, a data proposta, o responsável e a referência do aceite; 4 / 4 ainda exige decisão humana.",
    "label": "Veja o exemplo separado de solicitação fictícia de prorrogação",
    "limit": "O guia separado ilustra manter o prazo original de uma obrigação até o aceite autorizado por escrito. Não gerencia acessos, transfere estados do checklist nem aprova prorrogações.",
    "href": "https://ziontechgroup.com/contract-obligation-tracker/index-pt-br.html#extension-example",
    "lang": "pt-BR"
  },
  "es": {
    "note": "Caso ficticio: el acceso a la cola de tickets del sitio A está aprobado hasta el 10 de enero. El proveedor solicita acceso hasta el 12 de enero, pero la persona autorizada aún no ha aceptado la ampliación por escrito. Si no están confirmados los registros y la caducidad del periodo solicitado, deja la segunda casilla sin marcar aunque haya evidencia de los otros tres pasos. Conserva el vencimiento original; no concedas ni amplíes el acceso solo con la solicitud. Registra por separado la petición, la fecha propuesta, la persona responsable y la referencia de aceptación; 4 / 4 sigue requiriendo una decisión humana.",
    "label": "Consulta el ejemplo independiente de solicitud ficticia de prórroga",
    "limit": "La guía independiente ilustra conservar el plazo original de una obligación hasta la aceptación autorizada por escrito. No gestiona accesos, transfiere estados de la lista ni aprueba ampliaciones.",
    "href": "https://ziontechgroup.com/contract-obligation-tracker/index-es.html#extension-example",
    "lang": "es"
  },
  "fr": {
    "note": "Cas fictif : l’accès à la file de tickets du site A est approuvé jusqu’au 10 janvier. Le fournisseur demande un accès jusqu’au 12 janvier, mais le responsable habilité n’a pas accepté la prolongation par écrit. Si les dossiers et la date d’expiration pour la période demandée ne sont pas confirmés, laissez la deuxième case décochée même si les trois autres étapes sont documentées. Conservez l’expiration initiale ; n’accordez ni ne prolongez l’accès sur la seule demande. Consignez séparément la demande, la date proposée, le responsable et la référence de l’accord ; 4 / 4 nécessite toujours une décision humaine.",
    "label": "Consulter l’exemple distinct de demande fictive de prolongation",
    "limit": "Le guide distinct illustre le maintien de l’échéance initiale d’une obligation jusqu’à l’accord écrit autorisé. Il ne gère pas les accès, ne transfère pas l’état de la liste et n’approuve aucune prolongation.",
    "href": "https://ziontechgroup.com/contract-obligation-tracker/index-fr.html#extension-example",
    "lang": "fr"
  },
  "de": {
    "note": "Fiktiver Fall: Der Zugriff auf die Ticketwarteschlange von Standort A ist bis zum 10. Januar genehmigt. Der Lieferant beantragt Zugriff bis zum 12. Januar, doch die befugte verantwortliche Person hat die Verlängerung nicht schriftlich bestätigt. Sind Datensätze und Ablaufdatum für den beantragten Zeitraum nicht bestätigt, lassen Sie das zweite Kästchen frei, auch wenn die anderen drei Schritte belegt sind. Behalten Sie das ursprüngliche Ablaufdatum bei; gewähren oder verlängern Sie Zugriff nicht allein aufgrund des Antrags. Erfassen Sie Antrag, vorgeschlagenen Termin, Verantwortlichen und Zustimmungsreferenz getrennt; auch 4 / 4 erfordert eine menschliche Entscheidung.",
    "label": "Das separate fiktive Beispiel zum Verlängerungsantrag prüfen",
    "limit": "Der separate Leitfaden zeigt, wie die ursprüngliche Verpflichtungsfrist bis zur befugten schriftlichen Zustimmung beibehalten wird. Er verwaltet keine Zugriffe, übernimmt keinen Prüflistenstatus und genehmigt keine Verlängerung.",
    "href": "https://ziontechgroup.com/contract-obligation-tracker/index-de.html#extension-example",
    "lang": "de"
  }
};
function staticCheck(html,v){
 const note='<p id="access-expiry-example">'+v.note+'</p>';
 const link='<a id="extension-request-link" href="'+v.href+'" lang="'+v.lang+'" hreflang="'+v.lang+'" aria-describedby="extension-request-note">'+v.label+'</a>';
 assert.ok(html.includes(note));assert.ok(html.includes(link));assert.ok(html.includes('<p id="extension-request-note">'+v.limit+'</p>'));
 assert.equal((html.match(/(?:^|\s)id="extension-request-link"/g)||[]).length,1);
 assert.ok(html.includes('<html lang="'+v.lang+'">'));assert.ok(read('README.md').includes(v.href));assert.equal(new URL(v.href).search,'');
}
function exercise(html,lang){
 const element=()=>({textContent:'',children:[],fn:{},
  replaceChildren(...children){this.children=children;},append(...children){this.children.push(...children);},
  addEventListener(e,f){this.fn[e]=f;},focus(){this.focused=true;}
 });
 const labels=JSON.parse(html.match(/<script id="labels" type="application\/json">([\s\S]*?)<\/script>/)[1]);
 const items=Array.from(html.matchAll(/<label><input type="checkbox"><span>([^<]+)<\/span><\/label>/g),m=>m[1]);
 const fields=items.map(x=>({checked:false,closest:()=>({textContent:x})}));
 const progress=element(),open=element(),form=element(),label={textContent:JSON.stringify(labels)};
 vm.runInNewContext(read('review.js'),{document:{getElementById:id=>({open,review:form,progress,labels:label}[id]),querySelectorAll:()=>fields,createElement:element}});
 const result=()=>[open.children[0]?.textContent,open.children[1]?.children.map(c=>c.textContent)];
 assert.equal(progress.textContent,labels[2]+' · 0 / 4');
 for(const i of [0,2,3])fields[i].checked=true;
 form.fn.input();assert.equal(progress.textContent,labels[2]+' · 3 / 4');
 let prevented=false;form.fn.submit({preventDefault(){prevented=true;}});assert.ok(prevented);
 assert.deepEqual(result(),[labels[3],[items[1]]]);assert.equal(open.focused,true);
 fields[1].checked=true;form.fn.input();form.fn.submit({preventDefault(){}});
 assert.deepEqual(result(),[labels[2]+' · 4 / 4',[labels[4]]]);
 form.fn.reset({preventDefault(){}});assert.ok(fields.every(x=>!x.checked));assert.equal(progress.textContent,labels[2]+' · 0 / 4');assert.equal(open.children.length,0);
}
for(const [code,v] of Object.entries(contracts)){
 test(code+' native extension request and independent human decision',()=>{
  const page=read((code==='en'?'':code+'/')+'index.html');staticCheck(page,v);
  assert.throws(()=>staticCheck(page.replace(v.href,'https://ziontechgroup.com/'),v));
  assert.throws(()=>staticCheck(page.replace('id="extension-request-link"','data-id="extension-request-link"'),v));
  assert.throws(()=>staticCheck(page.replace(v.note,'Automatic access granted'),v));
  exercise(page,v.lang);
 });
}
