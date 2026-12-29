'use strict';
/* Kalorienschätzung für Mahlzeiten: Richtwerte, kcal je 100 g (Nudeln, Reis usw. roh).
   Zeile: Namen | kcal je 100 g | Gramm je Stück bzw. übliche Portion | Gramm je EL (optional) | gekocht: kcal,Portion (optional) */
const FOOD_RAW = `
skyr|63|200
magerquark,quark|68|250
griechischer joghurt|115|150
naturjoghurt,joghurt|62|150
hüttenkäse,körniger frischkäse|90|200
frischkäse|230|30
feta,hirtenkäse|265|75
mozzarella|245|125
parmesan|400|20|8
gouda,käse,reibekäse,emmentaler|350|30|8
halloumi|320|100
ricotta|150|100
camembert,brie|300|40
milch|50|200
buttermilch|38|250
haferdrink,hafermilch|45|200
mandeldrink,mandelmilch|20|200
kokosmilch|180|200
sahne|300|100
kochsahne,cremefine|150|100
crème fraîche,creme fraiche|300|50
schmand|240|50
saure sahne|115|50
butter|740|10|12
margarine|700|10|12
ei,eier|140|58
eiweiß,eiklar|50|33
hähnchenbrust,hähnchenbrustfilet,hähnchen,hühnchen,hähnchenfilet,hähnchenfleisch,huhn,poulet,chicken|108|150
hähnchenschenkel|180|150
pute,putenbrust,putenfilet,putenschnitzel,putenfleisch|107|150
putenaufschnitt,putenbrustaufschnitt|105|30
hackfleisch,gemischtes hack|240|125
rinderhack,rinderhackfleisch|210|125
tatar|120|125
rindfleisch,rindersteak,steak,rinderfilet|140|180
schweinefilet|106|150
schweinefleisch,kotelett,schnitzel|150|150
speck,bacon,speckwürfel|300|30
schinken,kochschinken|115|30
salami|370|25
wurst,bratwurst,würstchen|290|100
lachs,lachsfilet|200|140
räucherlachs|180|60
thunfisch|115|120
kabeljau,seelachs,dorsch,fisch,fischfilet|82|150
forelle|115|150
garnelen,shrimps,garnele|85|125
fischstäbchen|200|30
tofu|125|150
räuchertofu|165|100
tempeh|175|100
sojagranulat,sojaschnetzel|340|40
kichererbsen|120|120
kidneybohnen,schwarze bohnen,weiße bohnen,bohnen|105|120
grüne bohnen|32|150
linsen,rote linsen|340|60||115,150
erbsen|80|100
edamame|120|100
mais|85|100
nudeln,nudel,spaghetti,pasta,penne,fusilli,tagliatelle,lasagneplatten,makkaroni|355|80||150,200
vollkornnudeln|340|80||140,200
gnocchi|165|200
glasnudeln|350|50||85,150
mie-nudeln,mienudeln|355|75||140,180
reis,basmatireis,jasminreis|350|70||130,180
vollkornreis,naturreis|350|70||125,180
milchreis|115|250
quinoa|365|60||120,180
bulgur|345|60||95,180
couscous|360|60||120,180
hirse|360|60||120,180
kartoffel,kartoffeln,ofenkartoffeln,bratkartoffeln|75|90
süßkartoffel,süßkartoffeln|86|200
kartoffelpüree,kartoffelbrei|90|200
pommes|280|150
haferflocken|370|50|8
müsli|370|50|10
granola,knuspermüsli|450|45|10
porridge,haferbrei|95|300
brot,vollkornbrot,roggenbrot|225|45
toast,toastbrot|260|25
brötchen,semmel|270|60
baguette|260|60
knäckebrot|340|10
reiswaffel,reiswaffeln|385|8
wrap,wraps,tortilla,tortillas|300|62
bagel|270|85
croissant|400|60
mehl|345|30|10
paniermehl,semmelbrösel|355|20|10
speisestärke,stärke|350|10|10
blätterteig|380|135
pizzateig|270|200
apfel,äpfel|54|150
banane,bananen|90|120
birne,birnen|55|150
orange,orangen|45|150
mandarine,mandarinen,clementine|48|60
kiwi,kiwis|55|75
mango|60|200
ananas|52|125
trauben,weintrauben|70|125
beeren,beerenmix|45|100
erdbeere,erdbeeren|32|15
himbeeren|40|100
heidelbeeren,blaubeeren|45|100
wassermelone|35|250
melone|45|200
pfirsich,nektarine|42|120
pflaume,pflaumen|47|35
obstsalat,obst|55|200
datteln,dattel|280|10
rosinen|300|20|10
zitronensaft,limettensaft|25|15
zitrone,zitronen,limette,limetten|30|60
avocado,avocados|160|120
tomate,tomaten|18|80
cherrytomaten,kirschtomaten,cocktailtomaten|20|15
gehackte tomaten,passierte tomaten,dosentomaten|25|200
tomatensauce,tomatensoße|50|125
tomatenmark|80|15
getrocknete tomaten|220|20
gurke,salatgurke|13|400
gewürzgurke,gewürzgurken|15|40
paprika|30|160
zucchini|19|200
aubergine|24|250
karotte,karotten,möhre,möhren|39|80
brokkoli,broccoli|34|200
blumenkohl|25|200
spinat,blattspinat|23|125
rahmspinat|60|150
champignon,champignons,pilze|21|15
zwiebel,zwiebeln|38|80
frühlingszwiebel,frühlingszwiebeln,lauchzwiebel,lauchzwiebeln|32|20
schalotte,schalotten|40|25
knoblauch,knoblauchzehe,knoblauchzehen|140|3
ingwer|65|5
lauch,porree|30|150
sellerie|20|100
kürbis,hokkaido|40|200
rote bete|43|100
kohlrabi|25|150
weißkohl,rotkohl,spitzkohl,wirsing,kohl|27|200
sauerkraut|19|150
spargel|18|250
fenchel|25|200
radieschen|15|10
rucola|25|40
salat,blattsalat,kopfsalat,eisbergsalat,feldsalat,römersalat|15|80
gemüse,ofengemüse,pfannengemüse,mischgemüse,tk-gemüse|40|200
oliven|150|30
sprossen|30|40
olivenöl,rapsöl,sonnenblumenöl,sesamöl,kokosöl,öl|885|10|10
mandeln,mandel|600|1
walnüsse,walnuss|680|4
cashews,cashewkerne|570|25
erdnüsse|590|25
nüsse|610|25
pinienkerne|670|15|10
sonnenblumenkerne,kürbiskerne|580|15|10
chiasamen|440|10|10
leinsamen|500|10|10
sesam|570|5|9
erdnussbutter,erdnussmus,mandelmus,nussmus|610|15|15
tahini|610|15|15
hummus|250|50|20
pesto|430|30|15
guacamole|155|50|20
mayonnaise,mayo|700|15|15
ketchup|105|15|15
senf|90|10|10
sojasauce,sojasoße|60|15|15
tzatziki|90|50|20
kräuterquark|100|100|25
dressing,vinaigrette|250|25|12
bratensauce,bratensoße,sauce,soße|80|80
curry-paste,currypaste|100|20|15
zucker|400|10|12
honig|305|15|20
ahornsirup,agavendicksaft|270|15|18
marmelade,konfitüre|250|20|18
apfelmus|65|100
nutella,nuss-nougat-creme|540|15|15
schokolade,zartbitterschokolade|540|20
backkakao,kakao,kakaopulver|350|10|8
eis|200|60
kuchen|330|100
keks,kekse|480|10
chips|535|30
gummibärchen|340|30
popcorn|400|25
proteinpulver,eiweißpulver,whey|380|30|10
proteinriegel,eiweißriegel|350|50
proteinshake,eiweißshake|60|300
müsliriegel|420|25
smoothie|55|250
orangensaft,apfelsaft,saft|45|200
cola,limonade|42|330
bier|43|500
wein,rotwein,weißwein|80|200
cappuccino|35|180
latte macchiato|45|250
gemüsebrühe,brühe|3|250
spaghetti bolognese,nudeln bolognese|140|400
bolognese|130|180
lasagne|145|400
pizza|250|350
burger|240|250
döner|215|350
sushi|150|250
chili con carne|105|400
chili sin carne|85|400
curry|110|400
suppe,gemüsesuppe,tomatensuppe|45|350
kürbissuppe|60|350
linsensuppe|75|400
linsensalat|130|250
kartoffelsalat|130|200
nudelsalat|180|200
thunfischsalat|110|250
caesar salad|150|300
griechischer salat|90|300
shakshuka|85|350
risotto|140|350
auflauf,nudelauflauf,gemüseauflauf|140|350
omelett,omelette|160|180
rührei|170|150
pfannkuchen|215|80
bowl,buddha bowl|125|400
flammkuchen|240|250
salz,pfeffer,gewürze,kräuter,petersilie,basilikum,oregano,thymian,rosmarin,koriander,minze,dill,schnittlauch,paprikapulver,currypulver,kurkuma,kreuzkümmel,zimt,chili,chiliflocken,muskat,vanille,süßstoff,backpulver,natron,hefe,knoblauchpulver,zwiebelpulver,lorbeer,lorbeerblatt,wasser,tee,kaffee,mineralwasser,espresso,balsamico,essig,balsamicoessig,apfelessig,eiswürfel|0|5
`;
const FOODS = {};
FOOD_RAW.trim().split('\n').forEach(l => { const [n,k,p,el,ck] = l.split('|'), f = { k:+k, p:+p, el:+el||15, ck:ck?ck.split(',').map(Number):null };
  n.split(',').forEach(x => { FOODS[x] = { ...f, n:x }; }); });
const FOOD_NAMES = Object.keys(FOODS).sort((a,b) => b.length-a.length);
/* Bei diesen Wörtern bedeutet ein vorangestelltes Wort oft etwas ganz anderes (z. B. Fleischsalat). */
const NO_COMPOUND = new Set(['salat','butter','eis','bowl','curry','wein','kohl','hefe','chili','essig','wasser','sauce','soße','milch','kuchen','mais','saft','suppe','auflauf']);
const L = 'a-zäöüßéèî';
function findFood(s){
  for(const n of FOOD_NAMES) if(new RegExp(`(^|[^${L}])${n}(n|en|e|s)?($|[^${L}])`).test(s)) return FOODS[n];
  for(const n of FOOD_NAMES) if(n.length>=4 && !NO_COMPOUND.has(n) && new RegExp(`[${L}]${n}($|[^${L}])`).test(s)) return FOODS[n];
  return null;
}
const FRAC = { '½':.5,'¼':.25,'¾':.75,'⅓':1/3,'⅔':2/3 };
const UNITS = [['kg',()=>1000],['ml',()=>1],['gramm|gr|g',()=>1],['liter|l',()=>1000],['el|esslöffel',f=>f.el],['tl|teelöffel',f=>f.el/3],
  ['prisen?|msp\\.?|messerspitzen?',()=>0.5],['zehen?',()=>3],['scheiben?',f=>f.p<60?f.p:30],['handvoll',()=>30],['dosen?',()=>240],['becher',()=>200],
  ['tassen?',()=>200],['gläser|glas',()=>200],['bund',()=>30],['kugeln?',f=>f.p],['packungen|packung|pck\\.?|päckchen|pkg\\.?',f=>Math.max(f.p,200)],['stücke?|stk\\.?|portionen|portion',f=>f.p]];
/* Ergebnis: { kcal, hits:[{n,g,kcal}], miss:[…] } */
function estimateFood(text){
  const hits=[], miss=[];
  String(text||'').toLowerCase().replace(/\([^)]*\)/g,' ').replace(/(\d),(\d)/g,'$1.$2').split(/[\n,;+&•]|\s(?:und|mit|auf|dazu|plus|in|an)\s/).forEach(raw=>{
    let s=raw.trim().replace(/^[-–*]\s*/,''); if(!/[a-zäöü]/.test(s)) return;
    const f=findFood(s); if(!f){ miss.push(s); return; }
    let q=null, rest=s, m;
    if(m=s.match(/^(?:ca\.?\s*|etwa\s*)?(\d+)?\s*([½¼¾⅓⅔])/)) { q=(+m[1]||0)+FRAC[m[2]]; rest=s.slice(m[0].length); }
    else if(m=s.match(/^(?:ca\.?\s*|etwa\s*)?(\d+)\s*\/\s*(\d+)/)) { q=+m[1]/(+m[2]||1); rest=s.slice(m[0].length); }
    else if(m=s.match(/^(?:ca\.?\s*|etwa\s*)?(\d+(?:\.\d+)?)(?:\s*[-–]\s*\d+(?:\.\d+)?)?/)) { q=+m[1]; rest=s.slice(m[0].length); }
    else if(m=s.match(/^(eine?r?|halbe[rs]?)\s/)) { q=m[1][0]==='h'?.5:1; rest=s.slice(m[0].length); }
    else if(m=s.match(/(\d+(?:\.\d+)?)\s*(g|ml)\s*$/)) { q=+m[1]; rest=m[2]; }
    const cooked = f.ck && /gekocht|gegart/.test(s), k = cooked?f.ck[0]:f.k, p = cooked?f.ck[1]:f.p;
    let g = (q??1)*p;
    if(q===null&&f.p<20&&f.k&&/mandel|erdbeere|tomaten|champignon|walnuss|walnüsse|pilze/.test(f.n)) g=/erdbeere|tomaten|champignon|pilze/.test(f.n)?100:25;
    rest=rest.trim();
    for(const [u,fn] of UNITS) if(new RegExp(`^(?:${u})(?=$|[^${L}])`).test(rest)){ g=(q??1)*fn(f); break; }
    hits.push({ n:f.n, g:Math.round(g), kcal:g*k/100 });
  });
  return { kcal:Math.round(hits.reduce((a,h)=>a+h.kcal,0)), hits, miss };
}
