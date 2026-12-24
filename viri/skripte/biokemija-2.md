# Biokemija – skripta za 2. delni izpit

## 1. Encimi – osnove
- Biološki katalizatorji, večinoma proteini (**ribocimi** so RNA). **Znižajo aktivacijsko energijo**, ne spremenijo ΔG in ne lege ravnotežja.
- **Holoencim** = apoencim (protein) + kofaktor. Trdno vezan kofaktor je **prostetična skupina**.
- **Fischer 1890**: ključ in ključavnica. **Koshland 1958**: inducirana prilagoditev.
- Encim najmočneje veže **prehodno stanje**, zato so njegovi analogi odlični inhibitorji.

{{svg:energija}}

| Razred | Reakcija | Primer |
|---|---|---|
| 1 Oksidoreduktaze | prenos elektronov | laktat dehidrogenaza |
| 2 Transferaze | prenos skupine | heksokinaza, transaminaze |
| 3 Hidrolaze | cepitev z vodo | tripsin, lipaza |
| 4 Liaze | odcep/adicija brez hidrolize | aldolaza, dekarboksilaze |
| 5 Izomeraze | preureditev v molekuli | trioza-fosfat izomeraza |
| 6 Ligaze | tvorba vezi ob porabi ATP | DNA ligaza, piruvat karboksilaza |

| Vitamin | Koencim | Prenaša |
|---|---|---|
| B1 tiamin | TPP | aldehidne skupine |
| B2 riboflavin | FAD, FMN | elektrone |
| B3 niacin | NAD⁺, NADP⁺ | hidridni ion |
| B5 pantotenska kislina | koencim A | acilne skupine |
| B6 piridoksin | PLP | amino skupine |
| B7 biotin | biocitin | CO₂ |
| B9 folna kislina | THF | enoogljične skupine |
| B12 kobalamin | metilkobalamin | metilne skupine, preureditve |

- **Mehanizmi**: kislinsko-bazna kataliza, kovalentna kataliza, kataliza s kovinskim ionom, bližina in orientacija.

> **Pozor – napaka v gradivu:** vezava encima in substrata je na eni od prosojnic opisana kot ireverzibilna. Kompleks ES je praviloma **reverzibilen**.

## 2. Encimska kinetika
- **Michaelis–Mentenova enačba**: **v = V_{max}[S] / (K_{M} + [S])**
- **K_{M}** = [S], pri kateri je v = ½ V_{max}. Majhen K_{M} pogosto pomeni večjo afiniteto.
- **k_{cat}** = število pretvorb na aktivno mesto na sekundo; **k_{cat}/K_{M}** = katalitična učinkovitost.
- **Lineweaver–Burk** (1/v proti 1/[S]): presek z osjo y = 1/V_{max}, presek z osjo x = −1/K_{M}, naklon K_{M}/V_{max}.

{{svg:mm}}

| Inhibicija | Kam se veže | K_{M} | V_{max} |
|---|---|---|---|
| kompetitivna | na aktivno mesto prostega E | ↑ | enaka |
| nekompetitivna (čista) | drugo mesto na E in ES | enaka | ↓ |
| akompetitivna | samo na ES | ↓ | ↓ |

{{svg:lb}}

- Kompetitivno inhibicijo premagamo z **večjo [S]**. Primer: malonat zavira sukcinat dehidrogenazo.
- **Ireverzibilna**: DIPF kovalentno veže Ser v acetilholinesterazi (antidot **PAM**), aspirin acetilira Ser v ciklooksigenazi, penicilin je samomorilski inhibitor transpeptidaze.
- Aktivnost je odvisna od **T** (nad optimumom denaturacija) in **pH** (pepsin ~2, tripsin ~8).

## 3. Regulacija encimov in hemoglobin
- **Alosterični encimi**: več podenot, **sigmoidna** krivulja. Aktivator jo premakne v levo, inhibitor v desno.
- **MWC (1965)** – usklajeni model: vse podenote hkrati T ↔ R. **Koshland (1966)** – zaporedni model.
- **Povratna zveza**: končni produkt zavre prvi encim poti.
- **Kovalentna modifikacija**: **glikogen fosforilaza a** je fosforilirana in aktivna.
- **Cimogeni**: aktivirajo se s cepitvijo (tripsinogen → tripsin, pepsinogen → pepsin).
- **Izoencimi**: LDH H₄ (srce) in M₄ (mišica).

### Hemoglobin
- α₂β₂, 4 hemi s Fe²⁺. **T** = nizka, **R** = visoka afiniteta. Ob oksigenaciji se dimera zasukata za okoli 15°.
- **V desno (oddaja O₂)**: ↑ H⁺, ↑ CO₂ (**Bohrov učinek**), ↑ 2,3-BPG, ↑ T.
- **2,3-BPG** stabilizira T. Mioglobin ima eno verigo in **hiperbolično** krivuljo.

## 4. Nukleotidi in DNA
- **Nukleozid** = baza + pentoza; **nukleotid** = nukleozid + fosfat. Purina A, G; pirimidini C, T, U.
- **Chargaff**: A = T, G = C. A–T 2, **G–C 3** vodikove vezi.
- Verigi sta antiparalelni; **3′,5′-fosfodiestrske** vezi.

| Oblika | Vijačnica | bp na obrat |
|---|---|---|
| B | desnosučna | 10–10,5 |
| A | desnosučna | 11 |
| Z | **levosučna** | 12 |

- **Denaturacija**: absorpcija pri 260 nm naraste (**hiperkromni učinek**). Več GC → višja **T_{m}**.
- **Topoizomeraze** spreminjajo superzvitost: tip I prereže eno, tip II (giraza, ATP) obe verigi.
- **Nukleosom**: ~146 bp DNA okoli oktamera histonov (H2A, H2B, H3, H4)₂; H1 na povezovalni DNA.
- **Restrikcijske endonukleaze** prepoznajo palindrome: EcoRI G↓AATTC (lepljivi konci).
- **RNA**: rRNA ~80 %, tRNA ~15 %, mRNA ~5 %. Hidrolizira v bazičnem (2′-OH).

> **Pozor – napaka v gradivu:** premer B-DNA je **2 nm** in obrat **3,4 nm** (ne 200 nm in 340 nm).

## 5. Replikacija DNA
- **Semikonzervativna** (Meselson–Stahl, ¹⁵N/¹⁴N). Sinteza vedno **5′→3′**, potrebna sta matrica in začetni oligonukleotid.

| Protein | Naloga |
|---|---|
| helikaza | razvija vijačnico |
| SSB | varuje enoverižno DNA |
| topoizomeraza (giraza) | sprošča napetost |
| primaza | RNA-začetnik |
| DNA-polimeraza III | glavna sinteza |
| DNA-polimeraza I | odstrani RNA-začetnik (5′→3′ eksonukleaza) in zapolni vrzel |
| ligaza | poveže Okazakijeve fragmente |

- **Vodilna** veriga nastaja neprekinjeno, **zaostajajoča** v Okazakijevih fragmentih.
- **Kontrolno branje**: 3′→5′ eksonukleaza. **Telomeraza**: reverzna transkriptaza z lastno RNA-matrico.
- **Mutageni**: 5-bromouracil (analog T), HNO₂ (deaminacija C → U), etidijev bromid (interkalacija), UV (timinski dimeri).
- **Popravljanje z izrezom baze (BER)**: DNA-glikozilaza odstrani bazo → AP-endonukleaza → polimeraza → ligaza.

## 6. Transkripcija in dozorevanje RNA
- RNA-polimeraza ne potrebuje začetnika; sinteza 5′→3′.
- **Prokarionti**: podenota **σ** prepozna promotor: **−10 TATAAT** in **−35 TTGACA**. Terminacija: lasnica + U-ji ali faktor **ρ**.
- **Evkarionti**: Pol I rRNA, **Pol II mRNA**, Pol III tRNA in 5S rRNA.
- **Inhibitorji**: rifampicin (bakterijska), aktinomicin D (matrica), **α-amanitin** (Pol II; strup zelene mušnice).
- **Zorenje mRNA**: kapa 7-metilgvanozin na 5′, izrez intronov, poli-A po signalu **AAUAAA**.
- **Spliceosom**: snRNP U1, U2, U4, U5, U6; intron se začne z **GU** in konča z **AG**, izreže se kot **lariat**.
- **Alternativni splicing**: več proteinov iz enega gena. Napaka v izrezu lahko povzroči β-talasemijo.
- **Reverzna transkriptaza** (HIV): RNA → DNA.

## 7. Translacija
- **Kod**: tripleten, degeneriran, brez prekrivanja, skoraj univerzalen. 61 kodonov za AK, 3 stop (**UAA, UAG, UGA**). Start **AUG** (Met; pri bakterijah fMet).
- **Aminoacil-tRNA sintetaza** veže pravo AK na tRNA; ATP → AMP + PP_{i} (2 energijsko bogati vezi).
- **Ribosomi**: prokarionti 70S (30S + 50S), evkarionti 80S (40S + 60S). Peptidil-transferaza je **rRNA**.
- Mesta: **A** (vstop aminoacil-tRNA), **P** (peptidil-tRNA), **E** (izstop).
- **Iniciacija**: Shine–Dalgarnovo zaporedje pri bakterijah, 5′-kapa pri evkariontih. **Elongacija**: 2 GTP na AK (EF-Tu, EF-G). **Terminacija**: RF.
- Poraba skupaj: okoli **4 energijsko bogate vezi na AK**.
- **Antibiotiki**: puromicin (posnema aminoacil-tRNA), linezolid (iniciacijski kompleks 50S), tetraciklin (mesto A), kloramfenikol (peptidil-transferaza).
- **Po translaciji**: glikozilacija, fosforilacija, cepitev, disulfidi. **SRP** vodi ribosom na ER. **Ubikvitin** (76 AK) označi proteine za **proteasom 26S**.

## 8. Uravnavanje izražanja genov
- **Operon lac**: *lacZ* (β-galaktozidaza), *lacY* (permeaza), *lacA* (transacetilaza). Represor kodira *lacI*, induktor je **alolaktoza**.

| Glukoza | Laktoza | Represor | CAP–cAMP | Izražanje |
|---|---|---|---|---|
| da | ne | vezan | ne | ni ga |
| da | da | sproščen | ne | nizko |
| ne | ne | vezan | vezan | ni ga |
| ne | da | sproščen | vezan | **visoko** |

- **DNA-vezavni motivi**: heliks–obrat–heliks, cinkov prst, levcinska zadrga (dimerizacija).
- Pri evkariontih še ojačevalci, transkripcijski faktorji, acetilacija histonov (odpre kromatin) in metilacija DNA (utiša).

## 9. Rekombinantna DNA
**Stopnje**: izolacija DNA → rez z restrikcijskim encimom → ligacija v vektor → vnos v gostitelja → selekcija → iskanje pravega klona → izražanje.

- **Vektor** potrebuje začetek replikacije, selekcijski označevalec in enkratna restrikcijska mesta. Vrste: plazmidi, fag λ, kozmidi, BAC, YAC.
- **pBR322** (Amp^{R}, Tet^{R}) – insercijska inaktivacija: vstavek v **PstI → izguba Amp^{R}**, vstavek v **BamHI → izguba Tet^{R}**.
- **Modro-bela selekcija**: vstavek prekine *lacZ* → **bele** kolonije so rekombinantne.
- **Transformacija** = vnos v bakterije, **transfekcija** = v živalske celice. **Ti-plazmid** (*Agrobacterium*) za rastline.
- **cDNA** izdelamo iz mRNA z reverzno transkriptazo; nima intronov. Genomi: *E. coli* okoli 4,7 Mb, fag λ 48 502 bp.
