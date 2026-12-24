# Biokemija – skripta za 1. delni izpit

## 1. Sestava žive snovi in kemijske vezi
- **Glavni elementi** žive snovi: C, H, O, N, P, S – okoli 92 % suhe snovi. Elementi v sledovih (Fe, Zn, Cu, Mn, Se …) delujejo predvsem kot kofaktorji.
- **Hierarhija**: atomi → gradniki (aminokisline, sladkorji, nukleotidi, maščobne kisline) → makromolekule → supramolekularni kompleksi → organeli → celica.
- **Elektronegativnost**: O 3,5; N 3,0; C 2,5; H 2,1. Večja razlika pomeni bolj polarno vez.

| Vez / interakcija | Med čim nastane | Opomba |
|---|---|---|
| Kovalentna | skupni elektronski pari | najmočnejša (O–H 460 kJ/mol) |
| Ionska | nasprotno nabiti ioni | voda jo močno oslabi |
| Vodikova | H, vezan na O ali N, + prosti par na O ali N | okoli 20 kJ/mol |
| Van der Waalsova | orientacijske, indukcijske, disperzijske sile | šibka, a številna |
| Hidrofobni učinek | nepolarne skupine v vodi | poganja ga povečanje entropije vode |

> **Zakaj so šibke vezi pomembne?** Posamezne so šibke in reverzibilne, skupaj pa stabilizirajo proteine, DNA in membrane ter omogočajo prepoznavanje molekul.

## 2. Voda in raztopine
- Molekula je **polarna**: δ− na kisiku, δ+ na vodikih. V ledu tvori 4 vodikove vezi, v tekoči vodi povprečno okoli 3.
- **Velika specifična toplota** (4185 J/kg K) blaži temperaturna nihanja; **velika izparilna toplota** (okoli 2430 kJ/kg) omogoča hlajenje s potenjem.
- Hidrofilne snovi se topijo, hidrofobne ne, **amfipatične** (mila, fosfolipidi) tvorijo micele in dvosloje.

### Koligativne lastnosti
Odvisne so od **števila** delcev topljenca, ne od njihove vrste:
- znižanje parnega tlaka – **Raoultov zakon**: P₁ = X₁ · P₁⁰
- zvišanje vrelišča in znižanje zmrzišča: ΔT = K · m
- **osmozni tlak**: π = c · R · T

| Raztopina | Osmolarnost glede na celico | Eritrocit |
|---|---|---|
| hipotonična | nižja | nabrekne, hemoliza |
| izotonična (0,9 % NaCl) | enaka | nespremenjen |
| hipertonična | višja | se skrči |

- **Reverzna osmoza**: s tlakom, večjim od osmoznega, potisnemo vodo skozi membrano v smeri čistega topila.

## 3. Ionizacija vode, pH, kisline in baze
- K_{w} = [H⁺][OH⁻] = 1 · 10⁻¹⁴ (25 °C); **pH = −log[H⁺]**; pH + pOH = 14.
- **Arrhenius**: kislina v vodi daje H⁺, baza OH⁻. **Brønsted–Lowry**: kislina je donor, baza akceptor protona.
- Močne kisline in baze disociirajo popolnoma, šibke delno. Manjši pK_{a} = močnejša kislina.
- **Stopnja disociacije** α = disociirane molekule / vse molekule.

### Rešeni primeri
1. **0,05 M HCl**: pH = −log 0,05 = **1,3**.
2. **0,005 M Mg(OH)₂**: [OH⁻] = 2 · 0,005 = 0,01 M → pOH 2 → **pH 12**.
3. **0,1 M NH₄NO₃** (sol šibke baze): [H⁺] = √(K_{w}/K_{b} · c) = √(5,6 · 10⁻¹⁰ · 0,1) → **pH ≈ 5,1**.
4. **Ocetna kislina, 0,03 M**: 4,3 · 10¹⁷ disociiranih molekul v 1 mL → α = 4,3 · 10¹⁷ / (0,03 · 0,001 · 6,02 · 10²³) = **2,4 %**.

### Titracija
- V **ekvivalentni točki** je množina dodane baze enaka množini kisline.
- V **točki polovične nevtralizacije** je [HA] = [A⁻], zato je **pH = pK_{a}** in pufer najboljši.
- Titracija šibke kisline z močno bazo ima ekvivalentno točko nad pH 7 → fenolftalein (8,5–9).

{{svg:titracija}}

> **Pozor – napaka v gradivu:** na prosojnici 2-3 (str. 27) piše, da je pH = pK_{a} v ekvivalentni točki. Pravilno je v točki **polovične** nevtralizacije.

## 4. Pufri in kislinsko-bazno ravnotežje
- **Pufer** = šibka kislina in njena konjugirana baza. Upira se spremembi pH ob dodatku kisline ali baze.
- **Henderson–Hasselbalch**: **pH = pK_{a} + log([A⁻]/[HA])**
- Uporabno območje: **pK_{a} ± 1** (acetatni pufer: 3,76–5,76).
- Kapaciteta je tem večja, čim večja je koncentracija in čim bliže je pH vrednosti pK_{a}.

| Pufer | pK_{a} | Kje |
|---|---|---|
| Bikarbonatni H₂CO₃/HCO₃⁻ | 6,1 | krvna plazma – odprt sistem s pljuči in ledvicami |
| Fosfatni H₂PO₄⁻/HPO₄²⁻ | 6,8–7,2 | citoplazma, urin |
| Proteini, hemoglobin (36 His) | oksiHb 6,7; deoksiHb 7,9 | eritrociti |
| Amoniak NH₄⁺/NH₃ | 9,25 | urin |

- **pH krvi 7,35–7,45**; pCO₂ okoli 40 mmHg; razmerje [HCO₃⁻] : [H₂CO₃] je 20 : 1.
- **Hlapna kislina**: CO₂ (15–20 mol/dan), izločajo jo pljuča. **Nehlapne (fiksne)**: 50–100 mmol/dan, izločajo jih ledvice.
- Centralni kemoreceptorji zaznavajo predvsem CO₂/pH likvorja, periferni tudi pO₂.

| Motnja | Prvotna sprememba | Vzrok | Kompenzacija |
|---|---|---|---|
| Respiratorna acidoza | ↑ pCO₂ | hipoventilacija | ledvice zadržijo HCO₃⁻ |
| Respiratorna alkaloza | ↓ pCO₂ | hiperventilacija | ledvice izločijo HCO₃⁻ |
| Metabolna acidoza | ↓ HCO₃⁻ | ketoza, laktat, **driska** | hiperventilacija |
| Metabolna alkaloza | ↑ HCO₃⁻ | **bruhanje** | hipoventilacija |

**Primer – dodatek kisline acetatnemu pufru** (pK_{a} 4,745): na začetku n(A⁻) = 0,0003 mol, n(HA) = 0,0006 mol → pH = 4,745 + log 0,5 = **4,44**. Dodamo 0,0002 mol H⁺: A⁻ pade na 0,0001, HA zraste na 0,0008 → pH = 4,745 + log(0,125) = **3,84**.

> **Pozor – napaka v gradivu:** prosojnici 17 in 18 pri pufrih imata zamenjani prostornini oziroma napačno decimalko (0,06 namesto 0,006 L). Uporabite zgornji račun.
> Na eni od prosojnic je driska navedena pri metabolni alkalozi. Z drisko izgubljamo bikarbonat, zato povzroči **acidozo**.

**Elektroliti**: v celici prevladujejo K⁺, Mg²⁺, HPO₄²⁻ in proteini; zunaj Na⁺, Cl⁻ in HCO₃⁻.

## 5. Termodinamika
- **1. zakon**: energija se ohranja; ΔE = Q + A. **Entalpija** H = E + PV.
- **Hessov zakon**: ΔH je odvisna le od začetnega in končnega stanja, ne od poti.
- **2. zakon**: pri spontanem procesu entropija vesolja narašča. **3. zakon**: S popolnega kristala pri 0 K je 0. S = k · ln W.
- **Gibbsova prosta energija**: **ΔG = ΔH − TΔS**. ΔG < 0 eksergona (spontana), ΔG > 0 endergona, ΔG = 0 ravnotežje.

| ΔH | ΔS | Spontano? |
|---|---|---|
| − | + | vedno |
| − | − | pri nizki T |
| + | + | pri visoki T |
| + | − | nikoli |

- **ΔG°′ = −RT ln K**. Pri 25 °C: K = 10² → −11,4 kJ/mol; K = 10⁴ → −22,8 kJ/mol.
- ΔG pove **smer**, ne **hitrosti** reakcije. Encim ΔG ne spremeni.
- **Sklopitev**: glukoza + P_{i} → G6P (+14 kJ/mol) + hidroliza ATP (−30,5) = −16,5 (≈ −17) kJ/mol.
- **Taljenje ledu**: ΔH 6009 J/mol, ΔS 22 J/mol K. Pri 0 °C je ΔG ≈ 0, pri 25 °C okoli **−550 J/mol**.
- **Plinski zakoni**: Boyle (P · V konst.), Charles (V/T), Gay-Lussac (P/T), Avogadro (22,4 L/mol pri standardnih pogojih).
- **Oddajanje toplote živali**: kondukcija, konvekcija, radiacija, evaporacija.

## 6. Ogljikovi hidrati
- **Aldoze** (glukoza, galaktoza, manoza, riboza) in **ketoze** (fruktoza). D/L določa kiralni C, ki je **najdlje od karbonilne skupine**.
- **Enantiomera** sta zrcalni sliki; **epimera** se razlikujeta na enem kiralnem C (Glc/Man na C2, Glc/Gal na C4); **anomera** α/β na C1 oziroma C2 pri ketozah.
- Ciklizacija: aldehid + OH → **hemiacetal**, keton + OH → **hemiketal**. **Mutarotacija** = prehajanje med α in β.
- **Reducirajoči** sladkorji imajo prosto anomerno skupino (Tollensov, Benedictov test).
- Derivati: aldonske (oksidiran C1), uronske (oksidiran zadnji C), aldarske (oba), alditoli (sorbitol).

| Disaharid | Gradnika | Vez | Reducirajoč |
|---|---|---|---|
| maltoza | Glc + Glc | α(1→4) | da |
| laktoza | Gal + Glc | β(1→4) | da |
| saharoza | Glc + Fru | α1→β2 | **ne** |

| Polisaharid | Zgradba | Vloga |
|---|---|---|
| amiloza | α(1→4), nerazvejana | škrob (razmerje amiloza : amilopektin ≈ 1 : 3) |
| amilopektin | α(1→4) + α(1→6) na 24–30 enot | škrob |
| glikogen | α(1→4) + α(1→6) na 8–12 enot | jetra do 10 %, mišice 1–2 % |
| celuloza | β(1→4) glukoza | celična stena rastlin |
| hitin | β(1→4) N-acetilglukozamin | zunanji skelet žuželk, glive |

- **Glikozaminoglikani**: hialuronska kislina (sklepi, brez sulfata), hondroitinsulfat (hrustanec), heparin (proti strjevanju).
- **Proteoglikani**: večinoma sladkor. **Glikoproteini**: večinoma protein; **O-vezava** na Ser/Thr, **N-vezava** na Asn.
- **Krvne skupine**: A = GalNAc, B = Gal, 0 = brez dodatnega sladkorja, AB = oba.
- **Bakterijska stena**: peptidoglikan iz NAG in NAM; Gram+ ima debelo plast. **Lizocim** cepi vez med NAM in NAG.

> **Pozor:** v gradivu je pri hitinu omenjen galaktozamin. Hitin gradi **N-acetilglukozamin**.

## 7. Lipidi
- **Maščobne kisline**: nasičene (palmitinska 16:0, stearinska 18:0) in nenasičene (oleinska 18:1 Δ⁹, linolna 18:2 Δ⁹,¹², linolenska 18:3 Δ⁹,¹²,¹⁵, arahidonska 20:4 Δ⁵,⁸,¹¹,¹⁴).
- Daljša veriga → višje tališče; več **cis** dvojnih vezi → nižje tališče.
- **Triacilgliceroli**: zaloga energije. Hidroliza z bazo = **umiljenje**. Hidrogeniranje strdi olja, pri tem nastajajo tudi *trans* maščobe.
- **Fosfolipidi**: glicerol + 2 MK + fosfat + alkohol (holin, etanolamin, serin, inozitol). **Sfingolipidi**: na osnovi sfingozina (sfingomielin, cerebrozidi, gangliozidi).
- **Steroidi**: 4 obroči; holesterol je predhodnik žolčnih kislin, steroidnih hormonov in vitamina D.
- **Eikozanoidi** iz arahidonske kisline: prostaglandini in tromboksani (ciklooksigenaza), levkotrieni (lipoksigenaza). Aspirin zavre ciklooksigenazo.

| Vitamin | Vloga | Pomanjkanje |
|---|---|---|
| A | vid, epitelij | nočna slepota |
| D | absorpcija Ca | rahitis, osteomalacija |
| E | antioksidant | okvare membran |
| K | karboksilacija faktorjev strjevanja | krvavitve |

## 8. Aminokisline in peptidi
- α-ogljik nosi –NH₂, –COOH, –H in stransko skupino **R**. V proteinih so **L**-aminokisline. Glicin ni kiralen.
- Pri fiziološkem pH je aminokislina **ion dvojček**. **pI** = pH, pri katerem je neto naboj 0; pod pI je naboj pozitiven, nad pI negativen.

| Skupina | Aminokisline |
|---|---|
| nepolarne | Gly, Ala, Val, Leu, Ile, Pro, Met, Phe, Trp |
| polarne nenabite | Ser, Thr, Cys, Asn, Gln, Tyr |
| kisle (−) | Asp, Glu |
| bazične (+) | Lys, Arg, His |

- **His** (pK_{R} ≈ 6,0) edini močno pufra blizu fiziološkega pH.
- Tyr in Trp absorbirata pri **280 nm**, Phe pri 260 nm. Dva Cys tvorita **disulfidni mostiček**.
- **Esencialne** (9): His, Ile, Leu, Lys, Met, Phe, Thr, Trp, Val.
- **Peptidna vez**: amidna, planarna, delno dvojna; nastane z odcepom vode.
- Primeri: glutation (Glu-Cys-Gly), oksitocin in vazopresin (9 AK), inzulin (51 AK, 2 verigi), aspartam (Asp-Phe metilester). **Fenilketonurija** = okvara fenilalanin hidroksilaze.

## 9. Zgradba proteinov
| Raven | Kaj | Kaj jo stabilizira |
|---|---|---|
| primarna | zaporedje AK | peptidne vezi |
| sekundarna | α-heliks, β-struktura | H-vezi med C=O in N–H ogrodja |
| terciarna | 3D-oblika verige | hidrofobni učinek, H-, ionske vezi, S–S |
| kvartarna | več podenot | nekovalentne vezi, S–S |

- **α-heliks**: desnosučen, 3,6 AK na zavoj, 0,54 nm na zavoj; H-vez med *n* in *n* + 4. **Prolin ga prekine**.
- **β-struktura**: paralelna ali antiparalelna (stabilnejša).
- **Določanje zaporedja**: Edmanova razgradnja (fenilizotiocianat, od N-konca). **Tripsin** cepi za Lys/Arg, **kimotripsin** za Phe/Trp/Tyr, **CNBr** za Met.
- **Denaturacija**: porušenje višjih struktur, primarna ostane.
- **Šaperoni** (Hsp70/40) in **šaperonini** (GroEL/GroES) pomagajo pri zvijanju.
- **SDS-PAGE** ločuje po molski masi (SDS da vsem enakomeren negativen naboj). Zgradbo določimo z rentgensko kristalografijo ali NMR.
- **Prioni**: PrP^{C} (večinoma α) → PrP^{Sc} (več β). **Srpasta anemija**: Glu6Val v verigi β.

## 10. Globularni in fibrilarni proteini
- **Protitelo**: 2 lahki + 2 težki verigi; **Fab** veže antigen, **Fc** ima efektorsko vlogo. **Papain** ga razcepi na 2 Fab + Fc. Razredi IgG, IgA, IgM, IgD, IgE (ptice IgY).

| Lipoprotein | Značilnost | Vloga |
|---|---|---|
| hilomikroni | ~85 % TAG, najmanjša gostota | TAG iz črevesa |
| VLDL | TAG iz jeter | v tkiva |
| LDL | ~45 % holesterola | holesterol v tkiva |
| HDL | ~55 % proteina, največja gostota | holesterol nazaj v jetra |

- **Kolagen**: trojna vijačnica, ponovitev **Gly-X-Y** (Gly ~35 %), hidroksiprolin. Prolil-hidroksilaza potrebuje **vitamin C** in Fe²⁺; pomanjkanje → skorbut. Tip I koža, kosti, kite; II hrustanec; III žile, zarodek.
- **α-keratin**: zvita vijačnica, heptadna ponovitev, S–S. **Fibroin** (svila): antiparalelna β. **Elastin**: prožen, prečne vezi **dezmozin** (lizil-oksidaza).

## 11. Membrane in transport
- **Fluidno-mozaični model**: lipidni dvosloj, integralni in periferni proteini. Holesterol uravnava fluidnost.
- **Enostavna difuzija** (O₂, CO₂) in **olajšana difuzija** (kanali, GLUT) tečeta po gradientu in brez energije; olajšana je nasitljiva.
- **Aktivni transport**: primarni (ATP) in sekundarni (gradient drugega iona). Uniport, simport, antiport.
- **Na⁺/K⁺-ATPaza**: na 1 ATP **3 Na⁺ ven, 2 K⁺ noter**; porabi 20–30 % ATP celice.
- Koncentracije znotraj/zunaj: Na⁺ 12/145 mM, K⁺ 140/4 mM.
- **Donnanovo ravnotežje**: neprehodni proteinski anioni povzročijo neenako porazdelitev prehodnih ionov.
