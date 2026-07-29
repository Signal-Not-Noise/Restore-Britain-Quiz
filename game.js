/**
 * WORD NERD — Word Card Challenge
 * Timed progressive anagram browser game
 */

(function () {
  'use strict';

  // ---------- Level configuration (from design) ----------
  const LEVELS = [
    // minValid = minimum EVERYDAY words that must be formable before a round starts
    { level: 1, wordLength: 4, letterMin: 9, letterMax: 10, minValid: 12 },
    { level: 2, wordLength: 5, letterMin: 10, letterMax: 11, minValid: 10 },
    { level: 3, wordLength: 6, letterMin: 10, letterMax: 11, minValid: 8 },
    { level: 4, wordLength: 7, letterMin: 11, letterMax: 12, minValid: 6 },
    { level: 5, wordLength: 8, letterMin: 12, letterMax: 13, minValid: 5 },
  ];

  const ROUND_SECONDS = 120;
  const VOWELS = 'AEIOU';
  // High-value pad letters (Countdown / Scrabble-friendly) — never pad with Q/X/Z/J
  const PAD_LETTERS = 'EEAARRIIOOTTNNSSLDUHCMGPB';
  const VOWEL_WEIGHTS = { A: 10, E: 14, I: 8, O: 8, U: 3 };
  const CONSONANT_WEIGHTS = {
    B: 2, C: 3, D: 5, F: 2, G: 3, H: 3, L: 6,
    M: 3, N: 7, P: 3, R: 8, S: 8, T: 8, W: 2, Y: 2,
    // Rare letters kept at 0 weight for random pad (seeds may still introduce them)
    J: 0, K: 1, Q: 0, V: 1, X: 0, Z: 0,
  };

  // Everyday words used to BUILD letter sets + score playability.
  // Full dictionary still accepts any valid English word the player finds.
  const COMMON_WORDS = {
    4: [
      'able','acid','aged','also','area','army','away','baby','back','ball','band','bank','base','bath','bear','beat','been','beer','bell','belt','best','bill','bird','blow','blue','boat','body','bomb','bond','bone','book','boom','born','boss','both','bowl','bulk','burn','bush','busy','call','calm','came','camp','card','care','case','cash','cast','cell','chat','chip','city','club','coal','coat','code','cold','come','cook','cool','cope','copy','core','cost','crew','crop','dark','data','date','dawn','days','dead','deal','dean','dear','debt','deep','deny','desk','dial','diet','disc','disk','does','done','door','dose','down','draw','drew','drop','drug','dual','duty','each','earn','ease','east','easy','edge','else','even','ever','evil','exit','face','fact','fail','fair','fall','farm','fast','fate','fear','feed','feel','feet','fell','felt','file','fill','film','find','fine','fire','firm','fish','five','flat','flow','food','foot','ford','form','fort','four','free','from','fuel','full','fund','gain','game','gate','gave','gear','gene','gift','girl','give','glad','goal','goes','gold','golf','gone','good','gray','grew','grey','grow','gulf','hair','half','hall','hand','hang','hard','harm','hate','have','head','hear','heat','held','hell','help','here','hero','high','hill','hire','hold','hole','holy','home','hope','host','hour','huge','hung','hunt','hurt','idea','inch','into','iron','item','jack','jane','jean','john','join','jump','jury','just','keen','keep','kent','kept','kick','kill','kind','king','knee','knew','know','lack','lady','laid','lake','land','lane','last','late','lead','left','less','life','lift','like','line','link','list','live','load','loan','lock','logo','long','look','lord','lose','loss','lost','love','luck','made','mail','main','make','male','many','mark','mass','matt','meal','mean','meat','meet','menu','mere','mike','mile','milk','mind','mine','miss','mode','mood','moon','more','most','move','much','must','name','navy','near','neck','need','news','next','nice','nick','nine','none','nose','note','okay','once','only','onto','open','oral','over','pace','pack','page','paid','pain','pair','palm','park','part','pass','past','path','peak','pick','pink','pipe','plan','play','plot','plug','plus','poll','pool','poor','port','post','pull','pure','push','race','rail','rain','rank','rare','rate','read','real','rear','rely','rent','rest','rice','rich','ride','ring','rise','risk','road','rock','role','roll','roof','room','root','rose','rule','rush','ruth','safe','said','sake','sale','salt','same','sand','save','seat','seed','seek','seem','seen','self','sell','send','sept','ship','shop','shot','show','shut','sick','side','sign','site','size','skin','slip','slow','snow','soft','soil','sold','sole','some','song','soon','sort','soul','spot','star','stay','step','stop','such','suit','sure','take','tale','talk','tall','tank','tape','task','team','tech','tell','tend','term','test','text','than','that','them','then','they','thin','this','thus','till','time','tiny','told','toll','tone','tony','took','tool','tour','town','tree','trip','true','tune','turn','twin','type','unit','upon','used','user','vary','vast','very','vice','view','vote','wage','wait','wake','walk','wall','want','ward','warm','wash','wave','ways','weak','wear','week','well','went','were','west','what','when','whom','wide','wife','wild','will','wind','wine','wing','wire','wise','wish','with','wood','word','wore','work','yard','yeah','year','your','zero','zone'
    ],
    5: [
      'about','above','abuse','actor','acute','admit','adopt','adult','after','again','agent','agree','ahead','alarm','album','alert','alike','alive','allow','alone','along','alter','among','anger','angle','angry','apart','apple','apply','arena','argue','arise','array','aside','asset','audio','audit','avoid','award','aware','badly','baker','bases','basic','basis','beach','began','begin','begun','being','below','bench','billy','birth','black','blame','blind','block','blood','blow','board','boost','booth','bound','brain','brand','bread','break','breed','brief','bring','broad','broke','brown','build','built','buyer','cable','calif','carry','catch','cause','chain','chair','chart','chase','cheap','check','chest','chief','child','china','chose','civil','claim','class','clean','clear','click','clock','close','coach','coast','could','count','court','cover','craft','crash','cream','crime','cross','crowd','crown','curve','cycle','daily','dance','dated','dealt','death','debut','delay','depth','doing','doubt','dozen','draft','drama','drawn','dream','dress','drill','drink','drive','drove','dying','eager','early','earth','eight','elite','empty','enemy','enjoy','enter','entry','equal','error','event','every','exact','exist','extra','faith','false','fault','fiber','field','fifth','fifty','fight','final','first','fixed','flash','fleet','floor','fluid','focus','force','forth','forty','forum','found','frame','frank','fraud','fresh','front','fruit','fully','funny','giant','given','glass','globe','going','grace','grade','grand','grant','grass','great','green','gross','group','grown','guard','guess','guest','guide','happy','harry','heart','heavy','hence','henry','horse','hotel','house','human','ideal','image','index','inner','input','issue','japan','jimmy','joint','jones','judge','known','label','large','laser','later','laugh','layer','learn','lease','least','leave','legal','level','lewis','light','limit','links','lives','local','logic','loose','lower','lucky','lunch','lying','magic','major','maker','march','maria','match','maybe','mayor','meant','media','metal','might','minor','minus','mixed','model','money','month','moral','motor','mount','mouse','mouth','movie','music','needs','never','newly','night','noise','north','noted','novel','nurse','occur','ocean','offer','often','order','other','ought','paint','panel','paper','party','peace','peter','phase','phone','photo','piece','pilot','pitch','place','plain','plane','plant','plate','point','pound','power','press','price','pride','prime','print','prior','prize','proof','proud','prove','queen','quick','quiet','quite','radio','raise','range','rapid','ratio','reach','ready','refer','right','rival','river','robin','roger','roman','rough','round','route','royal','rural','scale','scene','scope','score','sense','serve','seven','shall','shape','share','sharp','sheet','shelf','shell','shift','shirt','shock','shoot','short','shown','sides','sight','since','sixth','sixty','sized','skill','sleep','slide','small','smart','smile','smith','smoke','solid','solve','sorry','sound','south','space','spare','speak','speed','spend','spent','split','spoke','sport','staff','stage','stake','stand','start','state','steam','steel','stick','still','stock','stone','stood','store','storm','story','strip','stuck','study','stuff','style','sugar','suite','super','sweet','table','taken','taste','taxes','teach','teeth','terry','texas','thank','theft','their','theme','there','these','thick','thing','think','third','those','three','threw','throw','tight','times','tired','title','today','topic','total','touch','tough','tower','track','trade','train','treat','trend','trial','tried','tries','truck','truly','trust','truth','twice','under','undue','union','unity','until','upper','upset','urban','usage','usual','valid','value','video','virus','visit','vital','voice','waste','watch','water','wheel','where','which','while','white','whole','whose','woman','women','world','worry','worse','worst','worth','would','wound','write','wrong','wrote','yield','young','youth'
    ],
    6: [
      'accept','access','across','acting','action','active','actual','advice','advise','affect','afford','afraid','agency','agenda','almost','always','amount','animal','annual','answer','anyone','anyway','appear','around','arrive','artist','aspect','assess','assign','assist','assume','attack','attend','author','avenue','backed','barely','battle','beauty','became','become','before','behalf','behind','belief','belong','berlin','better','beyond','bishop','border','bottle','bottom','bought','branch','breath','bridge','bright','broken','budget','burden','bureau','button','camera','cancer','cannot','carbon','career','castle','casual','caught','center','centre','chance','change','charge','choice','choose','chosen','church','circle','client','closed','closer','coffee','column','combat','coming','common','comply','copper','corner','costly','county','couple','course','covers','create','credit','crisis','custom','damage','danger','dealer','debate','decade','decide','defeat','defend','define','degree','demand','depend','deputy','desert','design','desire','detail','detect','device','dialog','differ','dinner','direct','doctor','dollar','domain','double','driven','driver','during','easily','eating','editor','effect','effort','either','eleven','emerge','empire','employ','enable','ending','energy','engage','engine','enough','ensure','entire','entity','equity','escape','estate','ethnic','exceed','except','excess','expand','expect','expert','export','extend','extent','fabric','facing','factor','failed','fairly','fallen','family','famous','father','fellow','female','figure','filing','finger','finish','fiscal','flight','flying','follow','forced','forest','forget','formal','format','former','foster','fought','fourth','french','friend','future','garden','gather','gender','german','global','golden','ground','growth','handed','handle','happen','hardly','headed','health','height','hidden','holder','honest','impact','import','impose','income','indeed','injury','inside','intend','intent','invest','island','itself','jersey','joseph','junior','killed','labour','latest','latter','launch','lawyer','leader','league','leaves','legacy','length','lesson','letter','lights','likely','linked','liquid','listen','little','living','losing','london','looking','magazine','manage','manner','manual','margin','marine','marked','market','martin','master','matter','mature','medium','member','memory','mental','merely','merger','method','middle','miller','mining','minute','mirror','mobile','modern','modest','module','moment','morris','mostly','mother','motion','moving','murder','museum','mutual','myself','narrow','nation','native','nature','nearby','nearly','nights','nobody','normal','notice','notion','number','object','obtain','office','offset','online','option','orange','origin','output','oxford','packed','palace','parent','partly','patent','people','period','permit','person','phrase','picked','planet','player','please','plenty','pocket','police','policy','prefer','pretty','prince','prison','profit','proper','proven','public','purple','purpose','pushed','random','rarely','rather','rating','reader','really','reason','recall','recent','record','reduce','reform','regard','regime','region','relate','relief','remain','remote','remove','repair','repeat','replay','report','rescue','resort','result','retail','retain','return','reveal','review','reward','riding','rising','robust','ruling','safety','salary','sample','saving','saying','scheme','school','screen','search','season','second','secret','sector','secure','seeing','select','seller','senior','series','server','settle','severe','sexual','should','signal','signed','silent','silver','simple','simply','single','sister','slight','smooth','social','solely','sought','source','soviet','speech','spirit','spoken','spread','spring','square','stable','status','steady','stolen','strain','stream','street','stress','strict','strike','string','strong','struck','studio','submit','sudden','suffer','summer','summit','supply','surely','survey','switch','symbol','system','taking','talent','target','taught','temple','tenant','tender','tennis','thanks','theory','thirty','though','threat','thrown','ticket','timely','timing','tissue','toward','travel','treaty','trying','twelve','twenty','unable','unique','united','unless','unlike','update','useful','valley','varied','vendor','versus','victim','vision','visual','volume','walker','wealth','weekly','weight','wholly','window','winner','winter','within','wonder','worker','wright','writer','yellow'
    ],
    7: [
      'ability','absence','academy','account','accused','achieve','acquire','address','advance','adverse','advised','adviser','against','airline','airport','alcohol','alleged','already','analyst','ancient','another','anxiety','anxious','anybody','applied','propose','arrange','arrival','article','assault','assumed','assured','attempt','attract','auction','average','backing','balance','banking','barrier','battery','bearing','beating','because','bedroom','believe','beneath','benefit','besides','between','billion','binding','brother','brought','burning','cabinet','caliber','calling','capable','capital','captain','caption','capture','careful','carrier','caution','ceiling','central','centric','century','certain','chamber','channel','chapter','charity','chronic','circuit','classes','classic','climate','closing','closure','clothes','collect','college','combine','command','comment','compact','company','compare','compete','complex','concept','concern','concert','conduct','confirm','connect','consent','consist','contact','contain','content','contest','context','control','convert','correct','council','counsel','counter','country','crucial','crystal','culture','current','cutting','dealing','decided','decline','default','defence','deficit','deliver','density','deposit','desktop','despite','destroy','develop','devoted','diamond','digital','discuss','disease','display','dispute','distant','diverse','divided','drawing','driving','dynamic','eastern','economy','edition','elderly','element','engaged','enhance','essence','evening','evident','exactly','examine','example','excited','exclude','exhibit','expense','explain','explore','express','extreme','factory','faculty','failing','failure','fashion','feature','federal','feeling','fiction','fifteen','filling','finance','finding','fishing','fitness','foreign','forever','formula','fortune','forward','founder','freedom','further','gallery','gateway','general','genetic','genuine','gigabit','greater','hanging','heading','healthy','hearing','heavily','helpful','helping','herself','highway','himself','history','holding','holiday','housing','however','hundred','husband','illegal','illness','imagine','imaging','improve','include','initial','inquiry','insight','install','instant','instead','intense','interim','involve','jointly','journal','journey','justice','justify','keeping','killing','kingdom','knowing','landing','largely','lasting','leading','learned','leisure','liberal','liberty','library','license','limited','listing','logical','loyalty','machine','manager','married','massive','maximum','meaning','measure','medical','meeting','mention','message','million','mineral','minimal','minimum','missing','mission','mistake','mixture','monitor','monthly','morning','musical','mystery','natural','neither','nervous','network','neutral','notable','nothing','nowhere','nuclear','nursing','obvious','offense','officer','ongoing','opening','operate','opinion','optical','organic','outcome','outdoor','outlook','outside','overall','pacific','package','painted','parking','partial','partner','passage','passing','passion','passive','patient','pattern','payable','payment','penalty','pending','pension','percent','perfect','perform','perhaps','phoenix','picking','picture','pioneer','plastic','pointed','popular','portion','poverty','precise','predict','premier','premium','prepare','present','prevent','primary','printer','privacy','private','problem','proceed','process','produce','product','profile','program','project','promise','promote','protect','protein','protest','provide','publish','purpose','pushing','qualify','quality','quarter','radical','railway','readily','reading','reality','realize','receipt','receive','recover','reflect','regular','related','release','remains','removal','removed','replace','request','require','reserve','resolve','respect','respond','restore','retired','revenue','reverse','rollout','routine','running','satisfy','science','section','segment','serious','service','serving','session','setting','seventh','several','shortly','showing','silence','silicon','similar','sitting','sixteen','skilled','smoking','society','somehow','someone','speaker','special','species','sponsor','station','storage','strange','stretch','student','studied','subject','succeed','success','suggest','summary','support','suppose','supreme','surface','surgery','surplus','survive','suspect','sustain','teacher','telecom','telling','tension','theatre','therapy','thereby','thought','through','tonight','totally','touched','towards','traffic','tragedy','training','transit','tourist','turning','typical','uniform','unknown','unusual','upgrade','upscale','utility','variety','various','vehicle','venture','version','veteran','victory','viewing','village','violent','virtual','visible','waiting','walking','wanting','warning','warrant','wearing','weather','webcast','website','wedding','weekend','welcome','welfare','western','whereas','whereby','whether','willing','winning','without','witness','working','writing','written'
    ],
    8: [
      'absolute','abstract','academic','accepted','accident','accuracy','accurate','achieved','acquired','activity','actually','addition','adequate','adjacent','adjusted','advanced','advisory','advocate','affected','aircraft','alliance','although','aluminum','analysis','announce','anything','anywhere','apparent','appendix','approach','approval','argument','artistic','assembly','assuming','athletic','attached','attitude','attorney','audience','autonomy','aviation','bachelor','bacteria','baseball','bathroom','becoming','benjamin','birthday','boundary','breaking','breeding','building','bulletin','business','calendar','campaign','capacity','casualty','catching','category','catholic','cautious','cellular','ceremony','chairman','champion','chemical','children','circular','civilian','clearing','clinical','clothing','collapse','colonial','colorful','commence','commerce','commonly','compiler','complain','complete','composed','compound','comprise','computer','conclude','concrete','conflict','confused','congress','consider','constant','consumer','continue','contract','contrary','contrast','convince','corridor','coverage','covering','creation','creative','creature','criminal','critical','crossing','cultural','currency','customer','database','daughter','daylight','deadline','deciding','decision','decrease','deferred','definite','delicate','delivery','describe','designer','detailed','diabetes','dialogue','diameter','directly','director','disabled','disaster','disclose','discount','discover','disorder','disposal','distance','distinct','district','dividend','division','doctrine','document','domestic','dominant','dominate','doubtful','dramatic','dressing','dropping','duration','dynamics','earnings','economic','educated','efficacy','eighteen','election','electric','eligible','emerging','emphasis','employee','endeavor','engaging','engineer','enormous','entirely','entrance','envelope','equality','equation','estimate','evaluate','eventual','everyday','everyone','evidence','exchange','exciting','exercise','explicit','exposure','extended','exterior','external','facility','familiar','featured','feedback','festival','finished','firewall','flagship','flexible','floating','football','foothill','forecast','foremost','formerly','fourteen','fraction','franklin','frequent','friendly','frontier','function','generate','generous','genomics','goodwill','governor','graduate','graphics','grateful','guardian','guidance','handling','hardware','heritage','highway','historic','homeless','homepage','hospital','humanity','identify','identity','ideology','imperial','incident','included','increase','indicate','indirect','industry','informal','informed','inherent','initiate','innocent','inspired','instance','integral','intended','interact','interest','interior','internal','internet','interval','intimate','intranet','invasion','involved','isolated','judgment','judicial','junction','keyboard','landlord','language','lawsuit','learning','leverage','lifetime','lighting','likewise','limiting','literary','location','magazine','magnetic','maintain','majority','managing','mandate','manifold','manual','marriage','material','maturity','maximize','meantime','measured','medicine','medieval','membrane','memorial','merchant','midnight','military','minimize','minister','ministry','minority','mobility','modeling','moderate','momentum','monetary','moreover','mortgage','mountain','mounting','movement','multiple','national','negative','nineteen','northern','notebook','numerous','observer','occasion','offering','official','offshore','operator','opponent','opposite','optimism','optional','ordinary','organize','original','overcome','overhead','overseas','overview','painting','parallel','parental','password','peculiar','perceived','periodic','personal','persuade','petition','physical','pipeline','platform','pleasant','pleasure','politics','portable','portrait','position','positive','possible','powerful','practice','precious','pregnant','presence','preserve','pressing','pressure','previous','princess','printing','priority','probable','probably','producer','profound','progress','property','proposal','prospect','protocol','provided','provider','province','publicly','purchase','pursuant','quantity','question','rational','reaction','received','receiver','recovery','regional','register','relation','relative','relevant','reliable','reliance','religion','remember','renowned','repeated','reporter','republic','required','research','reserved','resident','resigned','resource','response','restrict','revision','rigorous','romantic','sampling','scenario','schedule','security','sensible','sentence','separate','sequence','sergeant','shipping','shortage','shoulder','simplify','situated','slightly','software','solution','somebody','somewhat','southern','speaking','specific','spectrum','shipping','standard','standing','standout','sterling','straight','strategy','strength','striking','struggle','stunning','suburban','suitable','superior','supposed','surgical','surprise','survival','sweeping','swimming','symbolic','sympathy','syndrome','tactical','tailored','takeover','tangible','taxation','taxpayer','teaching','tendency','terminal','terrible','thinking','thirteen','thorough','thousand','together','tomorrow','touching','tracking','training','transfer','traveled','treasury','triangle','tropical','turnover','ultimate','umbrella','universe','unlikely','unsigned','untitled','upcoming','upgrading','validity','valuable','variable','vertical','victoria','violence','volatile','warranty','weakness','weighted','whatever','whenever','wherever','wildlife','wireless','withdraw','woodland','workshop','yourself'
    ],
  };

  // Words bucketed by length for fast enumeration (built once at init)
  const WORDS_BY_LEN = { 4: [], 5: [], 6: [], 7: [], 8: [] };
  const COMMON_BY_LEN = { 4: [], 5: [], 6: [], 7: [], 8: [] };

  // ---------- State ----------
  const state = {
    levelIndex: 0,
    score: 0,
    roundScore: 0,
    letters: [],          // { id, char, used }
    selected: [],         // ids in order
    foundWords: [],       // lowercase strings
    validWords: [],       // all formable valid words this round
    bonusWord: null,
    bonusFound: false,
    secondsLeft: ROUND_SECONDS,
    timerId: null,
    paused: false,
    running: false,
    foundListVisible: true,
    _lifetimeWords: 0,
    _lifetimeBonus: 0,
  };

  function buildWordIndex() {
    for (const w of WORD_DICTIONARY) {
      const len = w.length;
      if (WORDS_BY_LEN[len]) WORDS_BY_LEN[len].push(w);
    }
    // Build common lists: exact-length everyday words that the dictionary accepts
    for (const len of [4, 5, 6, 7, 8]) {
      const raw = COMMON_WORDS[len] || [];
      const seen = new Set();
      for (const w of raw) {
        const word = String(w).toLowerCase();
        if (word.length !== len) continue;
        if (seen.has(word)) continue;
        if (!WORD_DICTIONARY.has(word)) continue;
        seen.add(word);
        COMMON_BY_LEN[len].push(word);
      }
    }
  }

  // ---------- DOM ----------
  const $ = (sel) => document.querySelector(sel);
  const els = {
    menu: $('#screen-menu'),
    game: $('#screen-game'),
    final: $('#screen-final'),
    level: $('#hud-level'),
    score: $('#hud-score'),
    timer: $('#hud-timer'),
    prompt: $('#prompt-text'),
    wordTray: $('#word-tray'),
    letters: $('#letters'),
    foundList: $('#found-list'),
    foundCount: $('#found-count'),
    feedback: $('#feedback'),
    btnClear: $('#btn-clear'),
    btnSubmit: $('#btn-submit'),
    btnToggleFound: $('#btn-toggle-found'),
    genBanner: $('#gen-banner'),
    overlay: $('#overlay-summary'),
    summaryTitle: $('#summary-title'),
    summarySubtitle: $('#summary-subtitle'),
    summaryWords: $('#summary-words'),
    summaryRoundPts: $('#summary-round-pts'),
    summaryTotal: $('#summary-total'),
    summaryBonus: $('#summary-bonus'),
    summaryFoundList: $('#summary-found-list'),
    btnNext: $('#btn-next-level'),
    finalScore: $('#final-score'),
    finalWords: $('#final-words-total'),
    finalBonus: $('#final-bonus-count'),
  };

  // ---------- Dictionary helpers ----------
  function dictReady() {
    return typeof WORD_DICTIONARY !== 'undefined' && WORD_DICTIONARY.size > 0;
  }

  function isValidWord(word) {
    return WORD_DICTIONARY.has(word.toLowerCase());
  }

  // ---------- Letter generation ----------
  function weightedPick(weightMap) {
    const keys = Object.keys(weightMap).filter((k) => weightMap[k] > 0);
    let total = 0;
    for (const k of keys) total += weightMap[k];
    let r = Math.random() * total;
    for (const k of keys) {
      r -= weightMap[k];
      if (r <= 0) return k;
    }
    return keys[keys.length - 1];
  }

  function letterCounts(letters) {
    const c = {};
    for (const ch of letters) {
      const up = String(ch).toUpperCase();
      c[up] = (c[up] || 0) + 1;
    }
    return c;
  }

  function canFormFrom(word, counts) {
    const need = {};
    for (const ch of word.toUpperCase()) {
      need[ch] = (need[ch] || 0) + 1;
      if ((counts[ch] || 0) < need[ch]) return false;
    }
    return true;
  }

  function countsToLetters(counts) {
    const letters = [];
    for (const [ch, n] of Object.entries(counts)) {
      for (let i = 0; i < n; i++) letters.push(ch);
    }
    return letters;
  }

  /**
   * Multiset MAX merge — every seed word remains formable from the result.
   */
  function multisetMaxMerge(words) {
    const counts = {};
    for (const w of words) {
      const local = {};
      for (const ch of String(w).toUpperCase()) {
        if (ch < 'A' || ch > 'Z') continue;
        local[ch] = (local[ch] || 0) + 1;
        counts[ch] = Math.max(counts[ch] || 0, local[ch]);
      }
    }
    // Cap identical consonants at 3
    for (const ch of Object.keys(counts)) {
      if (!VOWELS.includes(ch) && counts[ch] > 3) counts[ch] = 3;
    }
    return counts;
  }

  function totalLetters(counts) {
    let n = 0;
    for (const v of Object.values(counts)) n += v;
    return n;
  }

  function enumerateFromPool(lettersArr, pool) {
    const counts = letterCounts(lettersArr);
    const results = [];
    for (let i = 0; i < pool.length; i++) {
      if (canFormFrom(pool[i], counts)) results.push(pool[i]);
    }
    return results;
  }

  /** All dictionary words of required length (for validation / bonus fallback). */
  function enumerateValidWords(lettersArr, wordLength) {
    return enumerateFromPool(lettersArr, WORDS_BY_LEN[wordLength] || []);
  }

  /** Everyday words only — used to judge if a rack is actually fun to play. */
  function enumerateCommonWords(lettersArr, wordLength) {
    return enumerateFromPool(lettersArr, COMMON_BY_LEN[wordLength] || []);
  }

  function shuffleInPlace(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function ensureVowels(counts, size) {
    const minVowels = Math.ceil(size * 0.35);
    let vowelN = 0;
    for (const ch of VOWELS) vowelN += counts[ch] || 0;
    let guard = 0;
    while (vowelN < minVowels && guard < 30) {
      guard++;
      // Prefer converting a low-value consonant if over size would result from add
      const cons = Object.keys(counts).filter(
        (c) => !VOWELS.includes(c) && counts[c] > 0
      );
      if (cons.length && totalLetters(counts) >= size) {
        // swap one consonant instance for a vowel
        const victim = cons[Math.floor(Math.random() * cons.length)];
        counts[victim]--;
        if (counts[victim] <= 0) delete counts[victim];
        const v = weightedPick(VOWEL_WEIGHTS);
        counts[v] = (counts[v] || 0) + 1;
        vowelN++;
      } else {
        const v = weightedPick(VOWEL_WEIGHTS);
        counts[v] = (counts[v] || 0) + 1;
        vowelN++;
      }
    }
    return counts;
  }

  function padCountsToSize(counts, size) {
    counts = { ...counts };
    let guard = 0;
    while (totalLetters(counts) < size && guard < 80) {
      guard++;
      const ch = PAD_LETTERS[Math.floor(Math.random() * PAD_LETTERS.length)];
      if (!VOWELS.includes(ch) && (counts[ch] || 0) >= 3) continue;
      // Avoid more than 2 of same vowel usually, allow 3 for E
      if (VOWELS.includes(ch) && (counts[ch] || 0) >= (ch === 'E' ? 3 : 2)) {
        if (Math.random() < 0.7) continue;
      }
      counts[ch] = (counts[ch] || 0) + 1;
    }
    // If still short, force E/A/R/S/T
    const force = 'EARST';
    let fi = 0;
    while (totalLetters(counts) < size && fi < 40) {
      const ch = force[fi % force.length];
      if (!VOWELS.includes(ch) && (counts[ch] || 0) >= 3) {
        fi++;
        continue;
      }
      counts[ch] = (counts[ch] || 0) + 1;
      fi++;
    }
    return ensureVowels(counts, size);
  }

  /**
   * If multiset is larger than size, drop letters that are not required
   * to keep as many seed words as possible formable.
   */
  function shrinkCounts(counts, size, seedWords) {
    counts = { ...counts };
    // Priority: never drop a letter if it would break ALL seeds — try optional pads first
    while (totalLetters(counts) > size) {
      // Find a letter we can reduce while keeping max number of seeds
      let bestCh = null;
      let bestKept = -1;
      const candidates = Object.keys(counts).filter((c) => counts[c] > 0);
      for (const ch of candidates) {
        // Don't strip below 0
        counts[ch]--;
        let kept = 0;
        for (const w of seedWords) {
          if (canFormFrom(w, counts)) kept++;
        }
        counts[ch]++; // restore
        if (kept > bestKept) {
          bestKept = kept;
          bestCh = ch;
        } else if (kept === bestKept && bestCh) {
          // Prefer dropping rarer / less useful letters
          const rare = 'QJXZKVW';
          if (rare.includes(ch) && !rare.includes(bestCh)) bestCh = ch;
        }
      }
      if (!bestCh) break;
      counts[bestCh]--;
      if (counts[bestCh] <= 0) delete counts[bestCh];
    }
    return counts;
  }

  function pickRandomUnique(pool, n) {
    if (!pool.length) return [];
    const copy = pool.slice();
    shuffleInPlace(copy);
    return copy.slice(0, Math.min(n, copy.length));
  }

  function finalizeRack(counts, size, wordLength, minCommon) {
    // Normalize size
    let c = { ...counts };
    if (totalLetters(c) > size) {
      // shrink without seed preference for pad-only shrink
      while (totalLetters(c) > size) {
        const keys = Object.keys(c);
        // drop rare first
        keys.sort((a, b) => {
          const rare = 'QJXZKVWYF';
          return (rare.includes(b) ? 1 : 0) - (rare.includes(a) ? 1 : 0);
        });
        const ch = keys[0];
        c[ch]--;
        if (c[ch] <= 0) delete c[ch];
      }
    }
    c = padCountsToSize(c, size);
    // Hard cap consonants at 3
    for (const ch of Object.keys(c)) {
      if (!VOWELS.includes(ch) && c[ch] > 3) c[ch] = 3;
    }
    // Fix size after cap
    c = padCountsToSize(c, size);
    while (totalLetters(c) > size) {
      const keys = Object.keys(c).filter((k) => !VOWELS.includes(k) || (c[k] > 1));
      const ch = keys[Math.floor(Math.random() * keys.length)] || Object.keys(c)[0];
      c[ch]--;
      if (c[ch] <= 0) delete c[ch];
    }

    const letters = shuffleInPlace(countsToLetters(c));
    if (letters.length !== size) {
      // Exact size fix
      while (letters.length < size) letters.push('E');
      while (letters.length > size) letters.pop();
    }

    const common = enumerateCommonWords(letters, wordLength);
    const allValid = enumerateValidWords(letters, wordLength);
    return {
      letters,
      commonWords: common,
      validWords: allValid,
      commonCount: common.length,
      ok: common.length >= minCommon,
    };
  }

  /**
   * Generate a playable letter set that always contains plenty of everyday words.
   * Seeds from COMMON words via multiset-max merge so those words stay formable.
   */
  function generateLetterSet(cfg) {
    const size =
      cfg.letterMin +
      Math.floor(Math.random() * (cfg.letterMax - cfg.letterMin + 1));
    const commonPool = COMMON_BY_LEN[cfg.wordLength] || [];
    const minCommon = cfg.minValid; // require everyday words, not obscure ones
    let best = null;

    // --- Primary: merge 3–5 common words (guarantees formable everyday words) ---
    for (let attempt = 0; attempt < 100; attempt++) {
      const nSeeds = attempt < 40 ? 4 : attempt < 70 ? 5 : 3;
      const seeds = pickRandomUnique(commonPool, nSeeds);
      if (seeds.length < 2) break;

      let counts = multisetMaxMerge(seeds);
      if (totalLetters(counts) > size) {
        counts = shrinkCounts(counts, size, seeds);
      }
      const rack = finalizeRack(counts, size, cfg.wordLength, minCommon);
      if (!best || rack.commonCount > best.commonCount) best = rack;
      if (rack.ok) {
        return {
          letters: rack.letters,
          validWords: rack.validWords,
          commonWords: rack.commonWords,
        };
      }
    }

    // --- Secondary: one strong common seed + heavy ETAOIN pad ---
    for (let attempt = 0; attempt < 60; attempt++) {
      const seeds = pickRandomUnique(commonPool, 2);
      if (!seeds.length) break;
      let counts = multisetMaxMerge(seeds);
      // Inject extra high-frequency letters early
      for (const ch of 'EARSTNL') {
        if (totalLetters(counts) >= size) break;
        if (!VOWELS.includes(ch) && (counts[ch] || 0) >= 2) continue;
        counts[ch] = (counts[ch] || 0) + 1;
      }
      if (totalLetters(counts) > size) counts = shrinkCounts(counts, size, seeds);
      const rack = finalizeRack(counts, size, cfg.wordLength, minCommon);
      if (!best || rack.commonCount > best.commonCount) best = rack;
      if (rack.ok) {
        return {
          letters: rack.letters,
          validWords: rack.validWords,
          commonWords: rack.commonWords,
        };
      }
    }

    // --- Tertiary: known fertile racks (Countdown classics) ---
    const fertile = FERTILE_RACKS[cfg.wordLength] || FERTILE_RACKS.default;
    for (const base of fertile) {
      let counts = letterCounts(base.split(''));
      if (totalLetters(counts) > size) counts = shrinkCounts(counts, size, []);
      const rack = finalizeRack(counts, size, cfg.wordLength, Math.min(minCommon, 5));
      if (!best || rack.commonCount > best.commonCount) best = rack;
      if (rack.commonCount >= Math.min(minCommon, 5)) {
        return {
          letters: rack.letters,
          validWords: rack.validWords,
          commonWords: rack.commonWords,
        };
      }
    }

    // Absolute best-effort — never return a dead rack if we found any commons
    if (best && best.commonCount > 0) {
      return {
        letters: best.letters,
        validWords: best.validWords,
        commonWords: best.commonWords,
      };
    }

    // Last resort hardcoded
    const emergency = finalizeRack(
      letterCounts('REACTION'.split('')),
      size,
      cfg.wordLength,
      1
    );
    return {
      letters: emergency.letters,
      validWords: emergency.validWords,
      commonWords: emergency.commonWords,
    };
  }

  // Pre-tested high-yield letter mixes (extended with pads in finalizeRack)
  const FERTILE_RACKS = {
    4: ['AERSTNOLID', 'EARSTONILC', 'AEIRSTPONL', 'SALIENTOR', 'NOTESRAID'],
    5: ['AERSTNOLID', 'EARSTONILC', 'TRAINEDOLS', 'SPORTELANI', 'CARETSNOLI'],
    6: ['AERSTNOLID', 'REACTIONSL', 'TRAINEDOLS', 'PERSONALIT', 'CREATIONSL'],
    7: ['REACTION', 'RELATION', 'CREATION', 'NOTARIES', 'PERSONAL', 'TRIANGLE'],
    8: ['REACTION', 'CREATION', 'RELATION', 'NOTARIES', 'SECTIONA', 'PERSONAL'],
    default: ['REACTION', 'AERSTNOLID', 'TRAINED'],
  };

  // ---------- Timer (pause-aware) ----------
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  }

  function updateTimerDisplay() {
    els.timer.textContent = formatTime(state.secondsLeft);
    els.timer.classList.remove('warning', 'critical');
    if (state.secondsLeft <= 10) els.timer.classList.add('critical');
    else if (state.secondsLeft <= 30) els.timer.classList.add('warning');
  }

  function startTimer() {
    stopTimer();
    state.secondsLeft = ROUND_SECONDS;
    state.paused = false;
    updateTimerDisplay();
    state.timerId = setInterval(() => {
      if (state.paused || !state.running) return;
      state.secondsLeft -= 1;
      updateTimerDisplay();
      if (state.secondsLeft <= 0) {
        endRound();
      }
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function handleVisibility() {
    if (document.hidden) {
      state.paused = true;
    } else if (state.running) {
      state.paused = false;
    }
  }

  // ---------- UI rendering ----------
  function showScreen(name) {
    els.menu.classList.toggle('active', name === 'menu');
    els.game.classList.toggle('active', name === 'game');
    els.final.classList.toggle('active', name === 'final');
  }

  function renderLetters() {
    els.letters.innerHTML = '';
    state.letters.forEach((L) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'letter-card' + (L.used ? ' used' : '');
      btn.textContent = L.char;
      btn.dataset.id = L.id;
      btn.disabled = L.used;
      btn.setAttribute('aria-label', `Letter ${L.char}`);
      btn.addEventListener('click', () => selectLetter(L.id));
      els.letters.appendChild(btn);
    });
  }

  function renderTray() {
    els.wordTray.innerHTML = '';
    if (state.selected.length === 0) {
      els.wordTray.classList.remove('has-letters');
      const ph = document.createElement('span');
      ph.className = 'tray-placeholder';
      ph.textContent = 'Tap letters to form a word';
      els.wordTray.appendChild(ph);
    } else {
      els.wordTray.classList.add('has-letters');
      state.selected.forEach((id) => {
        const L = state.letters.find((x) => x.id === id);
        if (!L) return;
        const span = document.createElement('span');
        span.className = 'tray-letter';
        span.textContent = L.char;
        span.addEventListener('click', () => deselectFromTray(id));
        els.wordTray.appendChild(span);
      });
    }
    const cfg = LEVELS[state.levelIndex];
    const ready = state.selected.length === cfg.wordLength;
    els.btnSubmit.disabled = !ready || !state.running;
    els.btnClear.disabled = state.selected.length === 0 || !state.running;
  }

  function renderFound() {
    els.foundCount.textContent = String(state.foundWords.length);
    els.foundList.innerHTML = '';
    if (state.foundWords.length === 0) {
      const empty = document.createElement('span');
      empty.className = 'found-empty';
      empty.textContent = 'No words found yet…';
      els.foundList.appendChild(empty);
      return;
    }
    state.foundWords.forEach((w) => {
      const tag = document.createElement('span');
      tag.className = 'found-word' + (w === state.bonusWord ? ' bonus' : '');
      tag.textContent = w;
      els.foundList.appendChild(tag);
    });
  }

  function renderHud() {
    const cfg = LEVELS[state.levelIndex];
    els.level.textContent = `Level ${cfg.level} / 5`;
    els.score.textContent = String(state.score);
    els.prompt.innerHTML = `Form words of <span class="len-badge">${cfg.wordLength} letters</span>`;
  }

  function setFeedback(msg, kind) {
    els.feedback.textContent = msg || '';
    els.feedback.className = 'feedback' + (kind ? ` ${kind}` : '');
  }

  function flashTray(kind) {
    els.wordTray.classList.remove('flash-ok', 'flash-bad', 'flash-bonus');
    // force reflow
    void els.wordTray.offsetWidth;
    els.wordTray.classList.add(`flash-${kind}`);
    setTimeout(() => els.wordTray.classList.remove(`flash-${kind}`), 500);
  }

  // ---------- Selection ----------
  function selectLetter(id) {
    if (!state.running) return;
    const L = state.letters.find((x) => x.id === id);
    if (!L || L.used) return;
    const cfg = LEVELS[state.levelIndex];
    if (state.selected.length >= cfg.wordLength) return;
    L.used = true;
    state.selected.push(id);
    renderLetters();
    renderTray();
    setFeedback('');
    // Auto-check when the required number of letters is filled
    if (state.selected.length === cfg.wordLength) {
      // Brief delay so the last tile paints before validation feedback
      setTimeout(() => {
        if (state.running && state.selected.length === cfg.wordLength) {
          submitWord();
        }
      }, 80);
    }
  }

  function deselectFromTray(id) {
    if (!state.running) return;
    const idx = state.selected.indexOf(id);
    if (idx === -1) return;
    state.selected.splice(idx, 1);
    const L = state.letters.find((x) => x.id === id);
    if (L) L.used = false;
    renderLetters();
    renderTray();
  }

  function clearSelection() {
    state.selected.forEach((id) => {
      const L = state.letters.find((x) => x.id === id);
      if (L) L.used = false;
    });
    state.selected = [];
    renderLetters();
    renderTray();
  }

  // ---------- Submit ----------
  function submitWord() {
    if (!state.running) return;
    const cfg = LEVELS[state.levelIndex];
    const word = state.selected
      .map((id) => state.letters.find((x) => x.id === id).char)
      .join('')
      .toLowerCase();

    // Exact length
    if (word.length !== cfg.wordLength) {
      rejectSubmission(`Need exactly ${cfg.wordLength} letters`);
      return;
    }

    // Already found
    if (state.foundWords.includes(word)) {
      rejectSubmission('Already found that word');
      return;
    }

    // Dictionary
    if (!isValidWord(word)) {
      rejectSubmission('Not in the dictionary');
      return;
    }

    // Formable (multiplicity) — should always pass if cards used correctly
    const counts = letterCounts(state.letters.map((l) => l.char));
    if (!canFormFrom(word, counts)) {
      rejectSubmission('Cannot form from these letters');
      return;
    }

    // Accept
    const isBonus = word === state.bonusWord;
    const pts = isBonus ? 5 : 1;
    state.foundWords.push(word);
    state.roundScore += pts;
    state.score += pts;
    if (isBonus) state.bonusFound = true;

    // Mark used cards permanently for this submission path — clear selection
    // (letters return to pool for other words)
    clearSelection();
    renderHud();
    renderFound();

    if (isBonus) {
      setFeedback(`★ BONUS WORD! +${pts} points`, 'bonus');
      flashTray('bonus');
    } else {
      setFeedback(`Nice! +${pts} point`, 'ok');
      flashTray('ok');
    }
  }

  function rejectSubmission(msg) {
    setFeedback(msg, 'bad');
    flashTray('bad');
    // Return cards to pool
    clearSelection();
  }

  // ---------- Round flow ----------
  function beginLevel() {
    const cfg = LEVELS[state.levelIndex];
    state.roundScore = 0;
    state.foundWords = [];
    state.selected = [];
    state.bonusFound = false;
    state.bonusWord = null;
    state.validWords = [];
    state.running = false;
    setFeedback('');
    renderHud();
    renderFound();
    renderTray();
    els.letters.innerHTML = '';
    els.genBanner.classList.add('active');
    showScreen('game');

    // Generate off main paint so UI can show banner
    setTimeout(() => {
      const result = generateLetterSet(cfg);
      state.letters = result.letters.map((ch, i) => ({
        id: i,
        char: ch,
        used: false,
      }));
      state.validWords = result.validWords;
      state.commonWords = result.commonWords || [];

      // Bonus word: prefer an everyday formable word so players can actually find it
      const bonusPool =
        state.commonWords.length > 0
          ? state.commonWords
          : state.validWords;
      if (bonusPool.length > 0) {
        state.bonusWord =
          bonusPool[Math.floor(Math.random() * bonusPool.length)];
      }

      els.genBanner.classList.remove('active');
      renderLetters();
      renderTray();
      state.running = true;
      startTimer();
      // Dev/debug: window.__wordNerdDebug in the browser console
      window.__wordNerdDebug = {
        bonus: state.bonusWord,
        validCount: state.validWords.length,
        commonCount: state.commonWords.length,
        commonSample: state.commonWords.slice(0, 12),
        letters: result.letters.join(''),
      };
    }, 50);
  }

  function endRound() {
    if (!state.running && state.secondsLeft > 0) return;
    state.running = false;
    stopTimer();
    clearSelection();

    const cfg = LEVELS[state.levelIndex];
    const isLast = state.levelIndex >= LEVELS.length - 1;

    els.summaryTitle.textContent = isLast
      ? 'Level 5 Complete!'
      : `Level ${cfg.level} Complete!`;
    els.summarySubtitle.textContent = isLast
      ? 'You finished all five levels.'
      : 'Get ready for the next challenge.';
    els.summaryWords.textContent = String(state.foundWords.length);
    els.summaryRoundPts.textContent = String(state.roundScore);
    els.summaryTotal.textContent = String(state.score);

    if (state.bonusFound) {
      els.summaryBonus.textContent = 'Yes! +5';
      els.summaryBonus.className = 'stat-value bonus-yes';
    } else {
      els.summaryBonus.textContent = state.bonusWord
        ? `No (${state.bonusWord.toUpperCase()})`
        : 'No';
      els.summaryBonus.className = 'stat-value bonus-no';
    }

    els.summaryFoundList.innerHTML = '';
    if (state.foundWords.length === 0) {
      els.summaryFoundList.innerHTML =
        '<span class="found-empty">No words found this round</span>';
    } else {
      state.foundWords.forEach((w) => {
        const tag = document.createElement('span');
        tag.className = 'found-word' + (w === state.bonusWord ? ' bonus' : '');
        tag.textContent = w;
        els.summaryFoundList.appendChild(tag);
      });
    }

    els.btnNext.textContent = isLast ? 'See Final Score' : 'Next Level';
    els.overlay.classList.add('active');
  }

  function continueAfterSummaryTracked() {
    state._lifetimeWords += state.foundWords.length;
    if (state.bonusFound) state._lifetimeBonus += 1;

    els.overlay.classList.remove('active');
    if (state.levelIndex >= LEVELS.length - 1) {
      els.finalScore.textContent = String(state.score);
      els.finalWords.textContent = String(state._lifetimeWords);
      els.finalBonus.textContent = String(state._lifetimeBonus);
      showScreen('final');
    } else {
      state.levelIndex += 1;
      beginLevel();
    }
  }

  function startNewGame() {
    stopTimer();
    state.levelIndex = 0;
    state.score = 0;
    state.roundScore = 0;
    state._lifetimeWords = 0;
    state._lifetimeBonus = 0;
    state.foundWords = [];
    els.overlay.classList.remove('active');
    beginLevel();
  }

  function quitToMenu() {
    stopTimer();
    state.running = false;
    els.overlay.classList.remove('active');
    showScreen('menu');
  }

  // ---------- Keyboard support ----------
  function onKeyDown(e) {
    if (!state.running || !els.game.classList.contains('active')) return;
    if (els.overlay.classList.contains('active')) return;

    if (e.key === 'Enter') {
      e.preventDefault();
      if (!els.btnSubmit.disabled) submitWord();
      return;
    }
    if (e.key === 'Backspace' || e.key === 'Escape') {
      e.preventDefault();
      if (e.key === 'Escape') clearSelection();
      else if (state.selected.length) {
        deselectFromTray(state.selected[state.selected.length - 1]);
      }
      return;
    }

    const ch = e.key.toUpperCase();
    if (ch.length === 1 && ch >= 'A' && ch <= 'Z') {
      const card = state.letters.find((L) => !L.used && L.char === ch);
      if (card) selectLetter(card.id);
    }
  }

  // ---------- Init ----------
  function init() {
    $('#btn-play').addEventListener('click', startNewGame);
    $('#btn-play-again').addEventListener('click', startNewGame);
    $('#btn-quit').addEventListener('click', quitToMenu);
    $('#btn-quit-final').addEventListener('click', quitToMenu);
    els.btnClear.addEventListener('click', clearSelection);
    els.btnSubmit.addEventListener('click', submitWord);
    els.btnNext.addEventListener('click', continueAfterSummaryTracked);
    els.btnToggleFound.addEventListener('click', () => {
      state.foundListVisible = !state.foundListVisible;
      els.foundList.classList.toggle('collapsed', !state.foundListVisible);
      els.btnToggleFound.textContent = state.foundListVisible ? 'Hide' : 'Show';
    });

    document.addEventListener('visibilitychange', handleVisibility);
    document.addEventListener('keydown', onKeyDown);

    if (!dictReady()) {
      const loading = $('#dict-loading');
      if (loading) {
        loading.innerHTML =
          '<p style="color:#ff5c6c">Dictionary failed to load. Check that words.js is present.</p>';
      }
      $('#btn-play').disabled = true;
    } else {
      buildWordIndex();
      const loading = $('#dict-loading');
      if (loading) loading.remove();
      $('#btn-play').disabled = false;
      const countEl = $('#dict-count');
      if (countEl) {
        countEl.textContent = `${WORD_DICTIONARY.size.toLocaleString()} words loaded`;
      }
    }

    showScreen('menu');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
