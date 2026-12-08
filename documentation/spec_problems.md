Dobrý den,

projektová komise schválila zaslaný dokument jako záměr projektu.
Důvodem je místy nižší úroveň detailu, ze které není jasné, co bude projekt obsahovat a jak bude uživatelsky použitelný.

Konkrétní výhrady:

1) Specifikace by měla obsahovat mock-up Vaší aplikace, nikoliv aplikace třetí strany.

2) V sekci 2 se mluví o projektech, ty ale nejsou plně popsané v 2.1.
  Je tam pouze zmínka o jejich uložení, nikoliv zobrazení a management.

3) Popis se sekce 2 by mohl být zachycen formou jedné nebo více user-story.
  Ty je pak možné provázat na požadavky.

4) V textu je zmíněno "files in pdf format and the size of these files would be most probably regulated".
  Ve specifikaci by mělo být určeno, jak velké soubory budou podporovány.

5) "Nice feature that would be nice to implement would be availability of drawing lines that are not only straight."
  Z hlediska specifikace by opět mělo být jasné co a za jakých podmínek bude dodáno.

6) "User must be eligible to give us rights to work with the segmented files in a way that we would need. This will
be solved through ..."
  Opět není zachyceno v požadavcích, dále není jasné, jaké údaje se budou o uživateli schraňovat, jde o osobní údaje?

7)  Požadavky by měli zachycovat interakci mezi softwarem a jeho uživateli.
  Jednotlivé požadavky by měli být dostatečně detailní, aby bylo možné zhodnotit jejich splnění.

8) Nefunkční požadavky musí být jasně definované a kontrolovatelné.
  Tedy třeba požadavky na "Extensibility" a "Scalability" nemají samy o sobě smysl.

9) Pro architekturu doporučujeme použít C4 model.
  Aktuální FIgure 5 je spíše nekompletním náčrtem než skutečným zobrazením architektury.

10) Popis Figure 5 je místy poněkud matoucí. Například není jasné proč by se měl "StorageModule" start o "project management".
  Dle názvu to působí, že "Storage module" by měl věci ukládat.
  Daný modul má také použít "initially chosen browser API" bylo by lepší rovnou uvést jako API to je.

  Podobné platí pro další komponenty.

11) Každý použitá technologie by měla být odkázána.
  Ať už jde o "browser API", "Flask extensions" nebo "OmniOMR services".
  Externí API by pak bylo dobré alespoň přehledově popsat.

12) Specifikace, ale i záměr, by měl definovat uživatele a stakeholdery vytvářeného softwaru.
  Ti jsou totiž zdrojem požadavků, které můžete popsat a dále analyzovat.

13) Z hlediska uvedeného rizika OmniOMR prosí, přesně specifikujte rozsah funkcionality, který může být vynechána.
  Toto je zásadní pro posouzení rozsahu projektu.

15) V sekci 7 píšete "We anticipate holding weekly to monthly meetings with the project supervisor."
 V sekci 7.1 pak "Call twice a month to check the general direction of development with the project supervisor.".
 Není jasné jesli se jedná o různé druhy setkání, nebo se tím myslí to samé.

14) V sekci 7.2 se mluví o komunikaci s "other team members" nicméně složení týmu není nikde popsáno.
  Slovo "team" je v dokumentu 3x a to pouze v sekci 7.2.

Tento seznam není úplný, ale měl by Vás navést na oblasti které je třeba do specifikace rozpracovat

U specifikace se předpokládá, že ji odevzdáte po detailní analýze
(typicky do cca dvou měsíců) jakožto její výstup a programátorské zadání.
To váš dokument zatím nesplňuje.

S pozdravem,
Škoda Petr
