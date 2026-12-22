/* Gerador local do script de batismo. Nenhuma ficha é armazenada ou enviada por este código. */
(function(root){
'use strict';
const MODELO = "import pyautogui as pa\nimport time\n#pa.PAUSE = 1\n\npa.press('win')\ntime.sleep(1)\n\npa.write('edge')\ntime.sleep(1)\n\npa.press('enter')\ntime.sleep(1)\n\npa.write(\"https://secretaria.ieadcuiaba.com\")\ntime.sleep(1)\npa.press('enter')\ntime.sleep(1)\npa.click(x=797, y=744)\ntime.sleep(5)\npa.click(x=948, y=847)\ntime.sleep(1)\n\npa.press('enter')\npa.click(x=34, y=158)\ntime.sleep(1)\n\npa.click(x=128, y=257)\ntime.sleep(1)\npa.press('enter')\n\npa.click(x=331, y=322)\ntime.sleep(1)\npa.press('enter')\n\n# CPF\npa.click(x=516, y=602)\npa.write(__CPF__)\ntime.sleep(1)\n\n# Tipo de membro\npa.click(x=916, y=602)\ntime.sleep(1)\n\n# Selecionar MEMBRO\npa.click(x=899, y=667)\ntime.sleep(1)\n\n# Nome\npa.click(x=1140, y=598)\npa.write(__NOME__)\ntime.sleep(1)\n\n# Sobrenome\npa.click(x=626, y=680)\npa.write(__SOBRENOME__)\ntime.sleep(1)\n\n# Estado civil\npa.click(x=888, y=676)\ntime.sleep(1)\npa.click(x=882, y=753)\n\n# Selecionar SOLTEIRO(A)\npa.click(x=914, y=741)\ntime.sleep(1)\n\n# Data de nascimento\npa.click(x=1106, y=682)\npa.write(__NASC_DIGITOS__)\ntime.sleep(1)\n\n# Sexo\npa.click(x=1296, y=686)\ntime.sleep(1)\n\n# Selecionar sexo\npa.click(x=1309, y=809)\ntime.sleep(1)\n\n#scroll down para baixo\npa.click(x=1903, y=999)\npa.click(x=1903, y=999)\npa.click(x=1903, y=999)\npa.click(x=1903, y=999)\npa.click(x=1903, y=999)\npa.click(x=1903, y=999)\npa.click(x=1903, y=999)\npa.click(x=1903, y=999)\npa.click(x=1903, y=999)\npa.click(x=1903, y=999)\npa.click(x=1903, y=999)\ntime.sleep(1)\n\n# CEP\npa.click(x=340, y=425)\ntime.sleep(1)\npa.click(x=340, y=425)\ntime.sleep(1)\npa.write(__CEP__)\ntime.sleep(1)\n# lupa do cep\npa.click(x=530, y=435)\npa.click(x=530, y=435)\n\n# cidade onde mora\npa.click(x=773, y=519)\npa.write(__MUNICIPIO__)\npa.click(x=651, y=651)\n\n# scroll down para baixo novamente\npa.click(x=1903, y=999)\npa.click(x=1903, y=999)\npa.click(x=1903, y=999)\npa.click(x=1903, y=999)\npa.click(x=1903, y=999)\npa.click(x=1903, y=999)\n\n# onde sera o batismo nas aguas dados ministeriais\npa.click(x=607, y=659)\npa.click(x=607, y=659)\ntime.sleep(1)\npa.click(x=619, y=718)\ntime.sleep(1)\npa.write('CUIABA')\npa.click(x=558, y=787)\n\n# data do batismo nas aguas\npa.click(x=1060, y=670)\npa.write('27/12/2026')\ntime.sleep(0.5)\n\n# scroll down para cima\npa.click(x=1905, y=110)\npa.click(x=1905, y=110)\npa.click(x=1905, y=110)\npa.click(x=1905, y=110)\npa.click(x=1905, y=110)\npa.click(x=1905, y=110)\npa.click(x=1905, y=110)\npa.click(x=1905, y=110)\npa.click(x=1905, y=110)\npa.click(x=1905, y=110)\npa.click(x=1905, y=110)\npa.click(x=1905, y=110)\n\n# clique Dados adicionais\npa.click(x=363, y=275)\ntime.sleep(1)\n\n#Dados adicionais cadastros\npa.click(x=524, y=371)\ntime.sleep(3)\npa.write('BRASILEIRO')\ntime.sleep(1)\n\npa.click(x=789, y=389)\npa.write(__NATURALIDADE__)\ntime.sleep(1)\n\npa.click(x=1037, y=391)\npa.write(__CPF__)\ntime.sleep(1)\n\npa.click(x=1274, y=393)\npa.write(__NASC_FORMATADA__)\ntime.sleep(1)\n\npa.click(x=1577, y=387)\npa.write('ssp-mt')\ntime.sleep(1)\n\npa.click(x=278, y=652)\npa.write(__CELULAR__)\ntime.sleep(2)\n\npa.click(x=753, y=641)\npa.click(x=753, y=641)\npa.write(__EMAIL__)\ntime.sleep(1)\n\npa.click(x=369, y=863)\ntime.sleep(2)\npa.write(__PAI__)\ntime.sleep(1)\n\npa.click(x=632, y=865)\npa.write(__MAE__)\n\npa.click(x=1903, y=999)\npa.click(x=1903, y=999)\npa.click(x=1903, y=999)\npa.click(x=1903, y=999)\npa.click(x=1903, y=999)\n\npa.click(x=327, y=872)\npa.write('null')\n\npa.click(x=1905, y=110)\npa.click(x=1905, y=110)\npa.click(x=1905, y=110)\npa.click(x=1905, y=110)\npa.click(x=1905, y=110)\npa.click(x=1905, y=110)\npa.click(x=1905, y=110)\npa.click(x=1905, y=110)\npa.click(x=1905, y=110)\npa.click(x=1905, y=110)\npa.click(x=1905, y=110)\n\npa.alert(\n    'Confira antes de salvar:\\n'\n)\n\npa.click(x=1535, y=332)\n";
const texto = v => String(v ?? '').trim();
const ascii = v => texto(v).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[\x00-\x1f\x7f]/g,' ').replace(/[^\x20-\x7e]/g,'').trim();
const norm = v => ascii(v).toLowerCase().replace(/\s+/g,' ');
const digitos = v => texto(v).replace(/\D/g,'');
const literal = v => "'" + (ascii(v)||'Null').replace(/\\/g,'\\\\').replace(/'/g,"\\'") + "'";
function dataBR(v) {
 const s=texto(v); let a=s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
 if(a) return a[3]+'/'+a[2]+'/'+a[1];
 if(/^\d{2}\/\d{2}\/\d{4}$/.test(s)) return s;
 return '';
}
function cpfValido(c) {
 if(!/^\d{11}$/.test(c)||/^(\d)\1{10}$/.test(c))return false;
 for(let n=9;n<=10;n++){
  let sum=0;for(let i=0;i<n;i++)sum+=Number(c[i])*(n+1-i);
  let d=(sum*10)%11;if(d===10)d=0;if(d!==Number(c[n]))return false;
 }return true;
}
function gerar(d) {
 if(!['batismo','membro'].includes(norm(d.tipo)))throw Error('Informe uma ficha de batismo ou de membro.');
 if(norm(d.tipo)==='batismo'&&(norm(d.sexo)!=='masculino'||!['solteiro(a)','solteiro'].includes(norm(d.civil))))throw Error('O modelo atual tem coordenadas somente para Masculino e Solteiro(a). A ficha pode ser enviada normalmente; outros perfis precisam de coordenadas próprias.');
 if(norm(d.municipio)!=='cuiaba')throw Error('As posições de seleção de município fornecidas foram para Cuiabá. Envie a ficha normalmente; outro município precisa de conferência das coordenadas.');
 const cpf=digitos(d.cpf), cep=digitos(d.cep), nasc=dataBR(d.nascimento);
 if(!cpfValido(cpf))throw Error('Informe um CPF válido para gerar o Python.');
 if(cep.length!==8||!nasc)throw Error('Informe CEP com 8 dígitos e data de nascimento para gerar o Python.');
 const [dia,mes,ano]=nasc.split('/').map(Number), dt=new Date(Date.UTC(ano,mes-1,dia));
 if(dt.getUTCFullYear()!==ano||dt.getUTCMonth()!==mes-1||dt.getUTCDate()!==dia)throw Error('Data de nascimento inválida.');
 let nome=ascii(d.nome), sobrenome=ascii(d.sobrenome);
 if(!nome||!sobrenome)throw Error('Preencha nome e sobrenome.');
 if(norm(nome).endsWith(' '+norm(sobrenome)))nome=nome.slice(0,nome.length-sobrenome.length).trim();
 const valores={CPF:cpf,NOME:nome,SOBRENOME:sobrenome,NASC_DIGITOS:digitos(nasc),NASC_FORMATADA:nasc,CEP:cep,MUNICIPIO:ascii(d.municipio),NATURALIDADE:ascii(d.naturalidade),CELULAR:digitos(d.celular),EMAIL:d.email,PAI:d.pai,MAE:d.mae};
 let modelo=MODELO;
 if(norm(d.tipo)==='membro'){
  modelo=modelo.replace(/# Estado civil[\s\S]*?(?=# Data de nascimento)/,'');
  modelo=modelo.replace(/# Sexo[\s\S]*?(?=#scroll down)/,'');
  modelo=modelo.replace(/# onde sera o batismo nas aguas dados ministeriais[\s\S]*?(?=# scroll down para cima)/,'');
  modelo=modelo.replace(/pa\.click\(x=327, y=872\)\npa\.write\('null'\)\n/,'');
  modelo=modelo.replace(/pa\.click\(x=1535, y=332\)\s*$/,'# Preencha os demais dados e salve manualmente.\n');
 }
 const codigo=modelo.replace(/__([A-Z_]+)__/g,(_,k)=>literal(valores[k]));
 const arquivo='cadastro_'+norm(d.tipo)+'_'+norm(nome+'_'+sobrenome).replace(/[^a-z0-9]+/g,'_').replace(/^_+|_+$/g,'').slice(0,65)+'.py';
 return {codigo,arquivo};
}
function lerFicha(s) {
 const d={tipo:''};
 const mapa={'cpf':'cpf','nome':'nome','sobrenome':'sobrenome','estado civil':'civil','data de nascimento':'nascimento','naturalidade':'naturalidade','sexo':'sexo','cep':'cep','municipio':'municipio','celular / whatsapp':'celular','celular':'celular','e-mail':'email','email':'email','nome do pai':'pai','nome da mae':'mae'};
 let fichas=0;
 for(const linha of texto(s).split(/\r?\n/)){
  const l=linha.replace(/\*/g,'').trim();
  if(norm(l)==='inscricao para batismo nas aguas'||norm(l)==='cadastro de membro'){fichas++;d.tipo=norm(l).startsWith('inscricao')?'batismo':'membro';continue;}
  const p=l.indexOf(':'); if(p<0)continue;
  const k=mapa[norm(l.slice(0,p))];
  if(k){if(k==='cpf'&&d.cpf)throw Error('Cole uma ficha de cada vez.');d[k]=l.slice(p+1).trim();}
 }
 if(fichas!==1)throw Error('Cole uma ficha completa de batismo ou de membro recebida pelo WhatsApp, uma de cada vez.');
 return d;
}
function baixar(result){
 const blob=new Blob([result.codigo],{type:'text/plain;charset=utf-8'});
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=result.arquivo;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
root.CadastroPython=Object.freeze({gerar,lerFicha,baixar});
})(typeof globalThis==='object'?globalThis:window);
