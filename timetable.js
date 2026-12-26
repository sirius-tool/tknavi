/* 立川駅周辺の時刻表（2026-12-25 作成）。臨時列車など運転日が限られる列車は省略。
   1時間ごとに | で区切り、大文字=種別、2桁=分、小文字・!=行き先や注意 */
(()=>{
const A='00091827364554',B='03122130394857',C='061524334251';
// [路線名, 始まりの時, 平日, 土曜, 日祝(省略時は土曜と同じ)]
const T=[
['中央線 東京方面',4,
'324454|041420263134405158|0406O1113C172225C293139434751 5456|0103T0708111316T2021232528303335373941444648505355 58|01050811L13172023T2627313538L444550T5356|L020306081317L202730C34374449C5354L59|00O04091519C2328L313539C4349C5257|L010508O12162226L2932C3641C455255|C000508C1218L22s23O2729C3538L43s46C5155|C010408C1317L20s24O282935C3842L47s50C5356|C0106C1017L21s23O2730C3438L42s46C4956C59|06C101318L20sO2629C33373 9L42s46C5054L58s|00C04081116C202328L32s3437404346C5053L58s|000204M07o1118C2224L27s283234L39s4246C49525558|04C081115L20s21C26293035L39s41O4648515457|M00o03081217L20s2427C3133363 9L42c45485359|C020510L13s161923C2730353843 46L51s5457|C010409L15s16192227C30343941L44s485357|0004C081316L22s25C303437C42485358|F04k09F13m2037F51m|F12mF33k',
'344556|04152631404557|0409C13182428C323641C44485457|O0104111619C2224 2730M32oC354045C495359|03O060913L1618C2327O31333841L4548C5158|L0406O101319L2225C2931 3538C43 4751L5658|O02M04o06C111317C2125L3033C3642C4651C5457|01L06071 1O1517C2327L2934O3843C4649O5357|C0206C1015L19s22C2528O3336L42s44C4751O5457|C0207C1015L20s23C2630O3437L44s46C5052O5658|C0307C1113L19s21C2530O3437L42s43C4750O5457|C0207C1117L21s24C2730O3438L42s44C475154L59s|0005H0910C1518C2229L34s363945C495255L59s|01C05M08o10C141521H24L28s3137L42s46C4951H5557M59o|0509C1216L20s2430O343538L41s45C485258|C030814L19s2225C293239L45c475357|C02061012L16s1923C283337C4045L52s5459|0409L14s1620C242831 3540L44s47C5056|0004081318L23s26C3040455258|05112138F51m|F12mF33k'],
['中央線 八王子・大月方面',4,
'4056e|1625e304154|0820344453|00061117L21a253241 48L53ag57|00h060913 19L25b29354347 5355t|L00fg030810t1317t2124t28tL31a3336tM38h4144t47h50e56tL59fg|010812t1518L25a27t33414 4t4750tL54fg57|0816eL22a27384245t48eL54f56|03t1015L22a2432h38e4548tL53f55|051014tL22a2327t35e4049L55f57|05e1420tL24a283541t46L54f55|07e1018L22a3038 44t4751hL55f57|05101417eL22a25353946L54f57|031216L24a2629h3440e4550L57f59|03h091215t1821L27a29e333742e4855gL59r|0003t0913t1621L28a31M34h40e434852g|L00r021220e23tL28a293539e454957|04M12h1521L25a27t30404854|031115t22L27f293234t38434 6t4953t58|061419L28f3234t374450t57e|00t0410t1619t2832t3843t50t',
'4056e|1623e293954|0610e1932 4151|0313L21a263347L53ag5458|040914t18L24b334451L57fg58|041012t18L23a27M33h384351e54tL58fg|0307h1218L24a3135h4246L53fg57h|000713eL22a23t27313944L52f54|01e0617L23a2427t33e4148tL52f55|010913h16L22a23t31e3843L52f54|0107t10e15L23a25313848L53f54h|01e0615L23a253236t4049L52f54t|01051317L21a27e354047L56f58|051218L24a293438e4450L57f|0005h1118L25a2629t34e3742e48L55r58|03gM10h1219L26a283641e43t4651gL57r59h|020712e18L25a27M32h3540e46t5154h59|1418hL24a2531374353t57|041520L24f28t333641t495359t|021519L26f334154|01e07t132431t3642t50t'],
['青梅線 青梅方面',4,
'46|05142835i4553i56|0307i1014w212431i3743i46w5458i|021116i1926w3038i4550j56|06i102226i30404953i57|06i132229i394857i|0416333948|0417264051|0617264251|0217274251|0817273851|0516254151|0616i24374855i|011015i223141i4752|00i071625i31374449i53|05i1018293646 53i55|01w05102126i324253|000919 27w3743i5059|0815i203246|0211234059|05i1423',
'46|0519 3443i57|051927i3539i4859|03i11H1522i3036i4047j56|06H1220i253948w52|02H0716i25354656|0413253951|0316293646|0310263946|0311263947|021729404959|1128364756|1013i23334255|011624i314052|0110i15294553|0821273846i57|0920304252|0007243445|0109213752|082342|05i1421'],
['南武線 川崎方面',4,
'46|143150|0010183040475157|06111519252938465259|07182534394758|08162534425057|0515R24273745R5457|'+'0715R24273745R5457|'.repeat(5)+'071626344149|001020334554|0413192434434855|00081625324454|00101827344252|00091726334555|061928374857|04132544u|02u',
'46|143350|0720314249|021225324353|01081926384957|05R151825R353846R5558|'+'06R151826R353846R5558|'.repeat(5)+'06R151828R38424956|020914222935424957|04132128374957|051324344656|0820324253|0315243347|0116294255|0721324554|04142544u|02u'],
['多摩モノレール 上北台方面',5,
'3448|061827384858|0815222936425056|031017253240475559q|0510162327q334251|00102131394656|061423314151|011121314151|011122324252|021222324252|021222324252|02122232425157|0513202734414956|0412202836435157|0411192735435058|071626354555|051525344454|041425364859|143255',
['3448|0619304050',A,B,C,A,B,C,A,B,C,A,B,C,A,'031222324252|021121314459|14294559|143255'].join('|')],
['多摩モノレール 多摩センター方面',5,
'14284255|06172632374756|041218253138455258|041016212633414958|07162535435257!|0207!1320304050|000920304050|001020314151|011121314151|011121314151|01112131414652|0111192634414956|0312202836445058|0512192634425058|061423334250|00102029394959|0818314455|07183348|082849',
['14284356|0717283950|00102030394857',C,A,B,C,A,B,C,A,B,C,A,B,'061525354555|0515263951|03183349|082849'].join('|')],
['立川バス 立川国際中等→立川駅北口',6,
'133555|194758|1642|0126|1352|37|22|0716|03214448|1021313555|193954|1939|0522|1555|34|13',
'26|042444|042444|042751|1438|012548|103557|2244|0950|1337|002556|2145|0752|38|1653',
'20|0141|012141|0126|1156|41|26|1156|41|2656|2146|1136|21|0650|30']
];
const MARK={C:'中特',O:'青特',T:'通特',L:'特急',M:'むさしの',H:'ホリデー快速',R:'快速',F:'各停'};
const DEST={s:'新宿',o:'大宮',c:'千葉',k:'武蔵小金井',m:'三鷹',t:'豊田',h:'八王子',e:'大月',f:'甲府',g:'河口湖',r:'竜王',a:'松本',b:'白馬',i:'五日市',w:'河辺',j:'拝島',u:'中原',q:'高松','!':'一部日のみ'};
const LINK=['https://timetables.jreast.co.jp/timetable/list0958.html','https://www.tama-monorail.co.jp/','https://transfer-cloud.navitime.biz/tachikawabus?feature=timetable'];

// 0〜2時台は前日のダイヤとして扱う
const svc=()=>new Date(Date.now()-3*36e5);
function dayType(d){
  const md=(d.getMonth()+1)+'.'+d.getDate();
  const hol='1.11 2.11 2.23 3.22 4.29 5.3 5.4 5.5 7.19 8.11 9.20 9.23 10.11 11.3 11.23'.split(' ');
  if(['12.30','12.31','1.1','1.2','1.3'].includes(md)||d.getDay()===0||(d.getFullYear()===2027&&hol.includes(md)))return 2;
  return d.getDay()===6?1:0;
}

// 路線iの曜日kの発車一覧
const list=(i,k)=>{
  const [,start,wd,sat,hol=sat]=T[i];
  return [wd,sat,hol][k].split('|').flatMap((row,n)=>[...row.replace(/ /g,'').matchAll(/([A-Z]?)(\d\d)([a-z!]*)/g)].map(([,m,min,d])=>(
    {h:start+n,min,t:(start+n)*60+ +min,note:[MARK[m],...[...d].map(c=>DEST[c])].filter(Boolean).join(' ')})));
};
const left=m=>m>0?`あと${m>=60?Math.floor(m/60)+'時間':''}${m%60}分`:'まもなく';

const root=document.getElementById('ttp');
root.innerHTML=`<style>
#ttp button{font:inherit;color:var(--fg);background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:10px}
#ttp .bd button{display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;margin-top:6px;text-align:left}
#ttp .bd b{font-size:18px;white-space:nowrap;font-variant-numeric:tabular-nums}#ttp .bd small{display:block}
#ttp .dy{display:flex;gap:6px;margin:8px 0}#ttp .dy button{flex:1}
#ttp button.on{border-color:var(--a);box-shadow:inset 0 0 0 2px var(--a);font-weight:700}
#ttp h3{font-size:15px;margin:16px 4px 4px}
#ttp table{width:100%;border-collapse:collapse;background:var(--card);font-variant-numeric:tabular-nums}
#ttp th,#ttp td{border:1px solid var(--bd);padding:6px;vertical-align:top}#ttp th{width:3.2em}
#ttp td span{display:inline-block;min-width:2.4em;margin:0 6px 2px 0;font-size:16px}
#ttp small{font-size:11px;font-weight:400;color:var(--mut)}#ttp .past{opacity:.4}#ttp .next{outline:2px solid var(--a);border-radius:4px}
</style><h3>次の発車まで（選ぶと時刻表を表示）</h3><div class="bd"></div><h3 class="nm"></h3>
<div class="dy">${['平日','土曜','日祝'].map((n,i)=>`<button data-d="${i}">${n}</button>`).join('')}</div><div class="out"></div>`;
const $q=c=>root.querySelector(c);
let line=0,day=dayType(svc());

function draw(){
  const s=svc(),now=s.getHours()*60+s.getMinutes()+180,today=dayType(s);
  $q('.bd').innerHTML=T.map(([name],i)=>{
    const e=list(i,today).find(x=>x.t>=now);
    return `<button data-i="${i}" class="${i===line?'on':''}"><span>${name}<small>${e?`${e.h%24}:${e.min} 発 ${e.note}`:''}</small></span><b>${e?left(e.t-now):'本日終了'}</b></button>`;
  }).join('');
  const name=T[line][0];
  const link=`<a href="${LINK[name.startsWith('立川バス')?2:name.startsWith('多摩')?1:0]}" target="_blank" rel="noopener">公式の時刻表</a>`;
  $q('.nm').textContent=name;
  root.querySelectorAll('.dy button').forEach(b=>b.classList.toggle('on',+b.dataset.d===day));
  const rows={};let found=false;
  for(const e of list(line,day)){
    let cls='';
    if(day===today){
      if(e.t<now)cls='past';
      else if(!found){cls='next';found=true}
    }
    (rows[e.h]||=[]).push(`<span class="${cls}">${e.min}${e.note?`<small> ${e.note}</small>`:''}</span>`);
  }
  $q('.out').innerHTML=`<table>${Object.keys(rows).map(h=>`<tr><th>${h%24}時</th><td>${rows[h].join('')}</td></tr>`).join('')}</table>
<p class="wxn">行き先の表示がない列車は、選んだ方面の主な行き先（中央線の下りは高尾、南武線は川崎）です。ダイヤ改正や臨時運行があるため、${link}も確認してください。</p>`;
}
root.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.i)line=+b.dataset.i;else day=+b.dataset.d;
  draw();
};
window.ttShow=()=>{day=dayType(svc());draw()};
const tick=()=>{if(!root.hidden&&!document.hidden)draw()};
setInterval(tick,15000);
document.addEventListener('visibilitychange',tick);
})();
