// Recipe data - ADD YOUR RECIPES HERE
const recipes = [
    {
        "id": 1,
        "title": "Chack",
        "description": "Een Hippo classic met blauwe kaas. Gehakt en groenten in een uitgehold stokbrood met romige blauwe kaassaus.",
        "categories": [
            "Hoofdgerecht",
            "Gehakt"
        ],
        "prepTime": "20 min",
        "cookTime": "30 min",
        "servings": 4,
        "image": "images/Chack.png",
        "ingredients": [
            "2 stokbroden",
            "600 gram gehakt",
            "2 courgettes",
            "2 stronken broccoli",
            "400 gram champignons",
            "4 uien",
            "4 tenen knoflook",
            "200 gram blauwe kaas",
            "125 gram crème fraîche",
            "Peper, zout en chilipoedr naar smaak"
        ],
        "instructions": [
            "Snij alle groenten, ui en knoflook fijn.",
            "Zet een koekenpan op het vuur en giet er wat olie in.",
            "Fruit de ui en knoflook goed voordat je het gehakt gaar bakt.",
            "Als het gehakt klaar is, gooi je alle groenten erbij.",
            "Als de groenten zacht gebakken zijn, voeg je de blauwe kaas en de crème fraîche toe.",
            "Breng het gerecht op smaak met peper, zout en eventueel andere kruiden.",
            "Bij het serveren: hol een half stokbrood uit, stop de vulling erin en smullen maar!"
        ]
    },
    {
        "id": 2,
        "title": "Shoarma wok",
        "description": "Een heel snel en makkelijk Aziatisch gerecht met shoarma, noedels en verse groenten.",
        "categories": [
            "Aziatisch",
            "Snel",
            "Makkelijk",
            "Hoofdgerecht"
        ],
        "prepTime": "0 min",
        "cookTime": "25 min",
        "servings": 4,
        "image": "images/Shoarma_wok.png",
        "ingredients": [
            "800 gram voorgesneden Chinese groenten",
            "600 gram shoarma reepjes",
            "400 gram noedels",
            "1 chilipeper",
            "Ketjap en sojasaus naar smaak"
        ],
        "instructions": [
            "Verhit een wok met wat olie en zet een pan met water op voor de noedels.",
            "Gooi de shoarma in de wok en bak goed aan.",
            "Wacht totdat de shoarma gaar is en gooi de voorgesneden groenten en de chilipeper erbij.",
            "Als het water kookt, kunnen de noedels in de pan.",
            "Breng de shoarma en groenten op smaak met ketjap en sojasaus.",
            "Wacht totdat de noedels en groenten goed gaar zijn en doe alles bij elkaar. Smullen!"
        ]
    },
    {
        "id": 3,
        "title": "Venkel pasta",
        "description": "Een romige venkel pasta met Italiaans gekruide braadworst, champignons en crème fraîche.",
        "categories": [
            "Hoofdgerecht",
            "Pasta",
            "Italiaans"
        ],
        "prepTime": "20 min",
        "cookTime": "35 min",
        "servings": 8,
        "image": "images/Venkel_pasta.png",
        "ingredients": [
            "1 kg Italiaans gekruide braadworst",
            "1.2 kg venkel",
            "600 gram champignons",
            "4 middelgrote uien",
            "6 tenen knoflook",
            "200 gram crème fraîche",
            "1 kg fusilli"
        ],
        "instructions": [
            "Snij de venkel, champignons, ui en knoflook in middelgrote stukken.",
            "Haal het velletje van de braadworst, zodat je gehakt overhoudt.",
            "Verwarm een grote pan op het vuur met een beetje olie.",
            "Vul een tweede pan met water voor de pasta en zet ook op het vuur.",
            "Voeg zout toe aan het pastawater. Als het water kookt, kan de pasta erin.",
            "Fruit de ui en knoflook gaar voordat je het worstgehakt in de pan doet.",
            "Breek de worst in kleinere stukken met een spatel.",
            "Als de worst klaar is, voeg je de venkel en champignons toe.",
            "Bak totdat de venkel wat zachter is geworden.",
            "Voeg de crème fraîche en een schep pastawater toe en roer goed door.",
            "Giet de pasta af en meng door het gerecht.",
            "Breng op smaak met zout en peper, en smullen maar!"
        ]
    },
    {
        "title": "Oosterse stoofschotel",
        "description": "Een rijke en smaakvolle Oosterse stoofschotel met mals rundvlees, kokosmelk, rode curry en diverse groenten, perfect voor een voedzame maaltijd.",
        "categories": [
            "Hoofdgerecht",
            "Stoofschotel",
            "Oosters",
            "Rundvlees"
        ],
        "prepTime": "25 min",
        "cookTime": "2 uur",
        "servings": 4,
        "ingredients": [
            "Ongeveer 200 à 250 gram stoofvlees per persoon (rund- of sukadelappen) in stukjes",
            "2 uien, grof gesneden",
            "4 teentjes knoflook, fijngehakt",
            "1 duim verse gember, geraspt",
            "6 eieren",
            "2 boemboe rode curry of rendang (te koop van AH)",
            "1 grote zak Chinese groenten (eventueel aan te vullen met winterpeen of boontjes)",
            "2 el zonnebloem- of rijstolie",
            "1 rode peper",
            "2 blikken kokosmelk (400 gram)",
            "Twee rundvlees-bouillonblokjes",
            "Eventueel extra knoflookpoeder, zout en peper",
            "Voor afwerking eventueel verse koriander of bosui",
            "(Thaise) rijst (voor serveren)"
        ],
        "instructions": [
            "Hak de knoflook, peper en gember fijn (kan met blender)",
            "Bak het mengsel in een koekenpan, samen met de ui",
            "Verhit daarnaast olie in een stoofpan en bak het vlees rondom bruin (hoog vuur)",
            "Is het vlees voldoende aangebakken, doe het mengsel uit de koekenpan bij het vlees",
            "Laat even gezamenlijk doorbakken (matig vuur)",
            "Voeg de boemboe toe en bak dit gedurende 5 minuten mee",
            "Doe de bouillonblokjes erbij en voeg vervolgens de kokosmelk toe",
            "Het vlees mag (net) niet boven het vocht uitkomen; doe er zo nodig wat water bij",
            "Kookt het, zet het vuur laag, doe het deksel op de pan en laat het (minimaal) 2 uur stoven",
            "Kook 6 eieren (hard), schil deze en gooi deze ook in de stoofschotel",
            "Voeg na een uur de groeten erbij",
            "Proef tijdens het stoven of er nog smaak bij moet (kruiden, peper, zout of extra boemboe)",
            "Serveren met (Thaise) rijst"
        ],
        "image": "images/Oosterse stoofschotel.png",
        "id": 4
    },
    {
        "title": "Parel couscous met courgette",
        "description": "Een fris en kleurrijk gerecht met parelcouscous, courgette, peultjes, zongedroogde tomaten, olijven en witte kaasblokjes, op smaak gebracht met munt en rodewijnazijn.",
        "categories": [
            "Hoofdgerecht",
            "Vegetarisch",
            "Couscous",
            "Mediterraan"
        ],
        "prepTime": "15 min",
        "cookTime": "12 min",
        "servings": 4,
        "ingredients": [
            "2 l kraanwater",
            "200 g parel couscous",
            "70 g tomatenpuree",
            "200 g verse peultjes",
            "2 courgette",
            "295 g zongedroogde tomaten in pot",
            "15 g verse munt",
            "2 el rodewijnazijn",
            "165 g groene olijven met knoflook",
            "2 el (olijf)olie",
            "200 g witte kaasblokjes met zongedroogde tomaat"
        ],
        "instructions": [
            "Breng het water aan de kook. Voeg de couscous, tomatenpuree en eventueel zout toe en kook in 12 min. gaar. Giet af en laat uitlekken. Doe in een ruime kom. Kook ondertussen de peultjes 4 min. en giet af. Rasp ondertussen de courgettes grof in de keukenmachine of met een rasp. Laat de tomaten uitlekken en halveer. Snijd de muntblaadjes fijn.",
            "Roer de couscous los met een vork en voeg de courgette, munt en azijn toe. Meng de peultjes, olijven en de olie door de couscous. Laat de kaasblokjes uitlekken en schep er voorzichtig door. Breng op smaak met peper."
        ],
        "image": "images/Parel couscous met courgette.png",
        "id": 5
    },
    {
        "id": 6,
        "title": "Bastillakip",
        "description": "Een Marokkaans taartje van filodeeg gevuld met gestoofd kippenvlees, rozijnen, ingelegde citroen en een laag zoete amandelvulling. Zoet en hartig in één gerecht.",
        "categories": [
            "Hoofdgerecht",
            "Marokkaans",
            "Kip"
        ],
        "prepTime": "30 min",
        "cookTime": "1 uur 30 min",
        "servings": 8,
        "image": "images/bastillakip.jpg",
        "ingredients": [
            "Voor de vulling:",
            "½ bos koriander (15g) – fijngehakt",
            "½ bos bladpeterselie (15g) – fijngehakt",
            "1 kg kippendijen, zonder bot",
            "750 g uienringen",
            "1 el zonnebloemolie",
            "3 el gemberpoeder",
            "1 el kaneelpoeder",
            "zout, peper",
            "5 dl kippenbouillon",
            "1 ingelegde citroen",
            "100 g rozijnen",
            "6 eieren",
            "Voor de notenvulling:",
            "100 g gebakken amandelen",
            "70 g suiker",
            "1 el oranjebloesemwater",
            "Verder nodig:",
            "50 g roomboter",
            "50 ml zonnebloemolie",
            "1 pak filodeeg, ontdooid",
            "poedersuiker en kaneel naar smaak"
        ],
        "instructions": [
            "Oven voorverwarmen op 200°C.",
            "Verhit de zonnebloemolie in je grootste pan. Bak de uienringen op laag vuur goudbruin. Als die grotendeels geslonken zijn gaat de kip erbij; bak die goudbruin mee aan (reken op een minuut of tien). Bestrooi met gemberpoeder, kaneel, zout en peper en bak een minuutje mee. Kippenbouillon erbij, als ook de koriander en peterselie. Deksel op de pan en een uurtje op zacht vuur laten stoven.",
            "Haal de kippendijen uit de bouillon, zet apart en verhoog het vuur. Laat de bouillon tot de helft inkoken (circa 10-15 minuten). Snijd de schil van de ingelegde citroen in flinterdunne reepjes en voeg, samen met de rozijnen, toe aan de bouillon. Bind de saus door één voor één de eieren erbij te doen en goed te roeren. Laat de saus nog een minuut of 3 doorkoken en daarna helemaal afkoelen. Snijd de kippendijen in dunne reepjes en doe ze bij de saus. (Dit deel kun je ook de dag van tevoren voorbereiden!)",
            "Notenvulling: gebruik je hele amandelen, rooster die even en maal ze fijn met de suiker. Of meng gemalen amandelen met de suiker en het oranjebloesemwater. Zet apart.",
            "Smelt de boter en meng met de olie. Smeer een vel filodeeg in met het mengsel en leg er een vel filodeeg bovenop. Smeer ook dat in en schep in het midden de notenvulling, maar laat de randen vrij. Op de notenvulling gaat weer een ingesmeerde laag filodeeg, en daar bovenop het afgekoelde kippenmengsel.",
            "Vouw de zijkanten van het deeg naar binnen en smeer ze in met het boter/oliemengsel. Draai de bastilla om en leg hem met de gevouwen kant naar beneden op een met bakpapier beklede bakplaat. Bak goudbruin in de oven op 200°C. Bestrooi na het bakken naar smaak met poedersuiker en kaneel."
        ]
    },
    {
        "id": 7,
        "title": "Pici with Anchovy & Breadcrumb",
        "description": "Een Nederlands restaurantgerecht: handgerolde pici pasta met knapperige ansjovis, knoflook, chili en zuurdesem broodkruimels, afgemaakt met pecorino. Lactosevrij. Bereiding ±15 min (exclusief het maken van de pici).",
        "categories": [
            "Hoofdgerecht",
            "Pasta",
            "Italiaans"
        ],
        "prepTime": "15 min",
        "cookTime": "15 min",
        "servings": 2,
        "image": "images/pici-with-anchovy-breadcrumb.jpg",
        "ingredients": [
            "2 porties gekookte pici pasta (zie apart pici recept)",
            "125 ml extra vergine olijfolie",
            "2 teentjes knoflook, geperst",
            "8 ansjovisfilets, uitgelekt (verdubbeld per handgeschreven notitie op kaart)",
            "1 tl chilivlokken",
            "50 g verse zuurdesem broodkruimels",
            "30 g pecorino, fijn geraspt, naar smaak"
        ],
        "instructions": [
            "Maak de pici volgens het aparte pici recept.",
            "Verhit 125 ml extra vergine olijfolie in een grote, diepe koekenpan op middelhoog vuur. Bak de geperste knoflook en ansjovisfilets 4–5 minuten totdat de knoflook lichtgoud en zacht is en de ansjovis is opgelost in de olie.",
            "Voeg de chilivlokken en verse zuurdesem broodkruimels toe aan de pan. Roerbak circa 5 minuten tot knapperig en diep goudbruin.",
            "Breng ondertussen een grote pan gezouten water aan de kook (1 tl zout per liter water). Kook de pici 3–4 minuten (afhankelijk van dikte) tot al dente. De pici mag iets stevig zijn, maar mag niet naar meel smaken.",
            "Giet de pasta af, laat kort uitlekken en schep door het ansjovis-knoflookmengsel. Bestrooi met pecorino en serveer direct."
        ]
    },
    {
        "id": 8,
        "title": "Vegan linzenstoof met aubergine",
        "description": "Een romige vegan stoofschotel met gebakken aubergine, rode ui, zongedroogde tomaten, linzen, cannellini bonen en olijven. Vol van smaak en zonder vlees op tafel binnen 50 minuten.",
        "categories": [
            "Hoofdgerecht",
            "Vegetarisch",
            "Vegan",
            "Stoofschotel"
        ],
        "prepTime": "15 min",
        "cookTime": "35 min",
        "servings": 4,
        "image": "images/vegan-linzenstoof-met-aubergine.svg",
        "ingredients": [
            "3 aubergines",
            "2 takjes rozemarijn",
            "3 rode uien",
            "10 zongedroogde tomaten",
            "4 el olijfolie",
            "2 el gedroogde oregano",
            "3 el balsamicoazijn",
            "2 blikken pomodorini tomaatjes (tomaatjes uit blik van 400 g per stuk)",
            "200 g linzen, uit blik",
            "175 g cannellini bonen, uit blik",
            "30 g groene olijven zonder pit",
            "Peper en zout"
        ],
        "instructions": [
            "Snijd de aubergines in de lengte in dikke plakken van ca. 1 centimeter dik en daarna in repen van ca. 1 centimeter dik. Ris de naaldjes van de rozemarijntakjes en hak ze fijn. Haal de schil van de uien en snijd in parten. Hak de zongedroogde tomaatjes in stukjes.",
            "Verhit een scheutje olijfolie (2 eetlepels) in een stoofpan. Bak de auberginerepen in ongeveer 3 minuten op hoog vuur rondom bruin, bestrooi ze met oregano en bak ze nog 1 minuut. Haal ze uit de pan en leg ze op een bord. (Misschien moet je dit in 2-3 fasen doen omdat je pan te klein is om alles in 1x te doen)",
            "Verhit opnieuw 2 eetlepels olijfolie in de stoofpan, zet het vuur lager en bak de ui samen met de rozemarijn 2-3 minuten rondom bruin. Doe de aubergines terug in de pan en schep de balsamicoazijn erdoorheen. Roer de tomaten uit blik en stukjes zongedroogde erdoorheen, breng op smaak met peper en zout en laat 20 minuten met het deksel op de pan op middelhoog vuur stoven. Roer af en toe door. Haal de laatste 5 minuten het deksel van de pan zodat de stoof iets inkookt.",
            "Giet en spoel de linzen en cannellini bonen af in een vergiet. Laat ze goed uitlekken. Roer ze samen met de olijven door de stoof en warm ze 3-4 minuten mee. Verdeel de linzenstoof over de borden en serveer meteen.",
            "Tip: lekker met knapperig gebakken brood, zoals ciabatta, of met rijst. Gebruik de olie van de zongedroogde tomaten om de aubergines en ui in te bakken voor extra smaak."
        ]
    },
    {
        "id": 9,
        "title": "Zuurkool stamppot",
        "description": "Stevige Hollandse zuurkoolstamppot met kruimige aardappelen, gekruid gehakt, chilipeper en rookworst. Recept van Ties.",
        "categories": [
            "Hoofdgerecht",
            "Hollands",
            "Stamppot"
        ],
        "prepTime": "15 min",
        "cookTime": "25 min",
        "servings": 5,
        "image": "images/zuurkool-stamppot.svg",
        "ingredients": [
            "2 kilo aardappelen, kruimelig",
            "1 kilo zuurkool",
            "500 gr gehakt",
            "2 chilipepers",
            "2 uien",
            "Knoflook",
            "2 rookworsten"
        ],
        "instructions": [
            "Schil de aardappelen.",
            "Kook de aardappelen en stoom de zuurkool.",
            "Als die opstaan, gooi de helft van de ui in een pan.",
            "Als die gefruit is, gooi de knoflook en het gehakt erbij en kruid het gehakt naar smaak.",
            "Snijd de chilipeper.",
            "Wacht totdat de aardappelen gaar zijn. Test dit door een aardappel eruit te halen: als hij goed zacht van binnen is, zijn ze gaar.",
            "Gooi vervolgens alles in een pan en ga stampen."
        ]
    },
    {
        "id": 10,
        "title": "Falafel wraps met tzatziki",
        "description": "Libanese wraps gevuld met geroosterde courgette, aubergine en puntpaprika, krokante kikkererwten uit de airfryer, zelfgemaakte tzatziki en een scheutje crispy chili oil. Recept van Ties.",
        "categories": [
            "Hoofdgerecht",
            "Vegetarisch",
            "Wraps"
        ],
        "prepTime": "15 min",
        "cookTime": "30 min",
        "servings": 4,
        "image": "images/falafel-wraps-met-tzatziki.svg",
        "ingredients": [
            "2 courgettes",
            "2 aubergines",
            "1 komkommer",
            "1 grote zak puntpaprika's",
            "400 ml Griekse yoghurt",
            "1 blik kikkererwten (ca. 400 g)",
            "2 teentjes knoflook",
            "Olijfolie, zout en peper",
            "Paprikapoeder",
            "Crispy chili oil",
            "2-3 Libanese wraps per persoon"
        ],
        "instructions": [
            "Laat de kikkererwten uitlekken en dep ze droog. Meng ze met een beetje olie en paprikapoeder en bak ze in de airfryer in 15-20 minuten krokant op 200 °C. Schud ze af en toe om.",
            "Verwarm de oven voor op 180 °C. Snijd de courgettes, paprika's en aubergines in lange, dunne repen en leg ze op een bakplaat. Besprenkel ze met olie, breng op smaak met zout en peper en rooster ze 20-30 minuten in de oven. Schep ze af en toe om.",
            "Maak intussen de tzatziki: rasp de komkommer, knijp het vocht eruit en meng met de Griekse yoghurt en de geperste knoflook. Breng op smaak met zout en peper.",
            "Doe de geroosterde groenten in een schaal en meng ze met een scheutje crispy chili oil.",
            "Verwarm de wraps kort en vul ze met de groenten, de kikkererwten en de tzatziki. Eetsmakelijk!"
        ]
    },
    {
        "id": 11,
        "title": "Roti à la Ties",
        "description": "Surinaamse roti met kip, aardappel en boontjes uit één pan, met een hardgekookt ei erbovenop en rotivellen ernaast. Recept van Ties.",
        "categories": [
            "Hoofdgerecht",
            "Surinaams",
            "Kip"
        ],
        "prepTime": "45 min",
        "cookTime": "40 min",
        "servings": 4,
        "image": "images/roti-a-la-ties.svg",
        "ingredients": [
            "800 gram aardappelen",
            "800 gram boontjes (kousenband)",
            "700 gram kipdijfilet",
            "4 eieren (1 per persoon)",
            "2 uien",
            "5 teentjes knoflook",
            "500 gram tomaten",
            "50 gram tomatenpuree",
            "2 bouillonblokjes",
            "Ruim roti kruiden (masala)",
            "Zout, peper en chili naar smaak",
            "3–4 rotivellen per persoon (of wraps als je dat te duur vindt)"
        ],
        "instructions": [
            "Snijd de kip in stukjes en meng met 1 eetlepel roti kruiden, 1 geperst teentje knoflook, zout en peper. Laat minimaal 30 minuten marineren.",
            "Schil de aardappelen en snijd ze in blokjes van ca. 3 cm, zodat ze in de pan gaar kunnen stoven.",
            "Snipper de uien, hak de rest van de knoflook fijn en snijd de tomaten in blokjes. Snijd de boontjes in stukken van ca. 4 cm.",
            "Verhit een scheut olie in een grote pan en fruit de ui in 5 minuten glazig. Voeg de knoflook en 2–3 eetlepels roti kruiden toe en bak 1 minuut mee.",
            "Voeg de kip toe en bak deze rondom bruin.",
            "Voeg de aardappelen, tomaten, tomatenpuree, verkruimelde bouillonblokjes en ca. 600 ml water toe. Roer goed door en laat 20 minuten zachtjes stoven met de deksel op de pan.",
            "Kook ondertussen in een aparte pan de eieren in 8–10 minuten hard. Laat ze schrikken onder koud water en pel ze.",
            "Voeg de boontjes toe en laat nog 10–15 minuten meestoven tot de boontjes gaar maar nog wat stevig zijn en de aardappelen zacht. Voeg eventueel een scheutje water toe als de saus te dik wordt.",
            "Breng op smaak met zout, peper en chili.",
            "Verwarm de rotivellen kort in de magnetron onder een vochtige theedoek (ca. 1 minuut), zo heb je geen extra pan nodig.",
            "Serveer direct uit de pan met ruim saus, een gehalveerd ei per persoon erbovenop en de rotivellen ernaast.",
            "Tip: lekker met zuurgoed of sambal erbij."
        ]
    },
    {
        "id": 12,
        "title": "Tofu taco's",
        "description": "Maistortilla's gevuld met geroosterde, gerookte tofu in zelfgemaakte barbecuesaus, frisse avocado-maissalsa en gepekelde rode ui. Recept van Ties.",
        "categories": [
            "Hoofdgerecht",
            "Vegetarisch",
            "Vegan",
            "Mexicaans"
        ],
        "prepTime": "15 min",
        "cookTime": "30 min",
        "servings": 4,
        "image": "images/tofu-tacos.svg",
        "ingredients": [
            "400 gram gerookte tofu",
            "8 kleine maistortilla's",
            "1 limoen (sap en rasp)",
            "1 rode ui, in dunne ringen (om te pekelen)",
            "1 avocado",
            "300 gram maiskorrels",
            "1 el appelazijn (voor de ui)",
            "3 el olijfolie",
            "½ tl zout",
            "¼ tl peper",
            "4 el ketchup",
            "1 el appelazijn (voor de saus)",
            "1 tl komijn",
            "1 tl paprikapoeder",
            "1 rode ui, in dunne ringen (voor de saus)",
            "1 teentje knoflook"
        ],
        "instructions": [
            "Verwarm de oven voor op 180 °C.",
            "Rasp de gerookte tofu grof, verdeel over een bakplaat met bakpapier, besprenkel met een scheutje van de olijfolie en rooster 20 minuten. Schep halverwege om.",
            "Fruit de knoflook en de rode ui voor de saus in een scheutje olijfolie met een snufje zout op middelhoog vuur tot ze zacht en licht gekleurd zijn.",
            "Voeg de ketchup, peper, 1 el appelazijn, komijn en paprikapoeder toe. Laat 7–10 minuten op laag vuur sudderen tot de saus iets is ingedikt.",
            "Meng de andere rode ui met 1 el appelazijn en een snufje zout. Masseer met je handen zodat de ui de azijn opneemt en zet apart.",
            "Snijd de avocado in blokjes en meng met het sap en de rasp van de limoen en de maiskorrels tot een salsa.",
            "Voeg de geroosterde tofu toe aan de barbecuesaus en verwarm nog 5 minuten op middelhoog vuur.",
            "Warm de tortilla's kort op in een droge pan of in de magnetron.",
            "Vul de tortilla's met de tofu, dan de salsa, en werk af met de gepekelde ui. Vouw dubbel en serveer meteen."
        ]
    },
    {
        "id": 13,
        "title": "Turks brood met gehakt",
        "description": "Knapperig Turks brood gevuld met gekruid gehakt, gemarineerde rode kool, frisse tomatensalade en zelfgemaakte tzatziki. Recept van Ties.",
        "categories": [
            "Hoofdgerecht",
            "Gehakt",
            "Turks"
        ],
        "prepTime": "25 min",
        "cookTime": "20 min",
        "servings": 4,
        "image": "images/turks-brood-met-gehakt.svg",
        "ingredients": [
            "1 Turks brood (groot)",
            "500 gram rundergehakt (of half lams-, half rundergehakt)",
            "1 ui, fijngesnipperd",
            "2 knoflookteentjes, fijngehakt (voor het gehakt)",
            "1 el tomatenpuree",
            "1 tl gemalen komijn",
            "1 tl zoete paprikapoeder",
            "1 tl pul biber of chilivlokken",
            "¼ tl kaneel",
            "1 tl zout (voor het gehakt)",
            "1 el olijfolie (voor het bakken)",
            "300 gram rode kool, heel fijn gesneden",
            "1 el rode wijnazijn",
            "½ tl zout (voor de kool)",
            "400 gram Griekse yoghurt (10% vet)",
            "½ komkommer",
            "1 knoflookteentje, geraspt (voor de tzatziki)",
            "1 el citroensap (voor de tzatziki)",
            "1 el verse munt of dille, fijngehakt",
            "4 stevige tomaten",
            "1 rode ui, in dunne halve ringen",
            "30 gram verse platte peterselie, fijngehakt",
            "1 tl sumak (optioneel)",
            "1 el citroensap (voor de salade)",
            "3 el olijfolie (voor salade en tzatziki)"
        ],
        "instructions": [
            "Meng de rode kool met de rode wijnazijn en ½ tl zout. Kneed de kool 1 minuut met je handen tot hij iets slap wordt en laat hem staan (ca. 20 minuten) terwijl je de rest maakt.",
            "Rasp de komkommer grof, meng met een snufje zout en laat 10 minuten in een zeef staan. Knijp daarna al het vocht er goed uit (dit voorkomt waterige tzatziki).",
            "Meng de Griekse yoghurt met de uitgeknepen komkommer, het geraspte knoflookteentje, 1 el citroensap, de munt of dille, 1 el van de olijfolie en zout naar smaak. Zet koud weg.",
            "Snijd de tomaten in kleine blokjes (zaadlijsten eventueel eruit voor minder vocht). Meng met de rode ui, peterselie, sumak (optioneel), 1 el citroensap, 2 el olijfolie en zout. Pas vlak voor serveren zouten.",
            "Verhit 1 el olijfolie in een ruime pan op hoog vuur. Bak de gesnipperde ui 3 minuten zacht, voeg het gehakt toe en bak rul en goed bruin, ca. 8 minuten (niet te veel roeren, dan krijg je meer smaak).",
            "Voeg de fijngehakte knoflook, tomatenpuree, komijn, paprikapoeder, pul biber of chilivlokken, kaneel en 1 tl zout toe. Bak nog 2 minuten mee en proef op zout.",
            "Verwarm het Turks brood 5–6 minuten in een voorverwarmde oven op 200 °C tot het knapperig is. Snijd in stukken en open ze als een zakje.",
            "Smeer tzatziki in het brood, vul met gehakt, rode kool en salade, en eindig met nog een lepel tzatziki."
        ]
    },
    {
        "id": 14,
        "title": "Aziatische lasagne",
        "description": "Lasagne met een Aziatische twist: gehakt met wokgroenten, taugé en ketjap, in laagjes met lasagnebladen en gegratineerd met belegen kaas.",
        "categories": [
            "Hoofdgerecht",
            "Gehakt",
            "Aziatisch",
            "Ovenschotel"
        ],
        "prepTime": "15 min",
        "cookTime": "45 min",
        "servings": 4,
        "image": "images/aziatische-lasagne.svg",
        "ingredients": [
            "Lasagnebladen",
            "800 gram gehakt",
            "Ruime hoeveelheid gesneden Aziatische groenten (Chinees of Thais)",
            "1 bakje taugé",
            "Eventueel extra ui en knoflook",
            "1 rode peper (niet nodig bij Thaise groenten, daar zit het al in)",
            "Ketjap manis naar smaak",
            "Peper, zout, Aziatische kruiden en knoflook naar smaak",
            "Eventueel sambal voor extra pit",
            "Geraspte belegen kaas"
        ],
        "instructions": [
            "Fruit de ui, knoflook en rode peper in een pan met wat olie en bak daarna het gehakt rul.",
            "Voeg de kruiden toe.",
            "Doe de Aziatische groenten en de taugé erbij en bak ze kort mee.",
            "Voeg ketjap manis toe en eventueel sambal of extra kruiden. Proef even wat er nog nodig is.",
            "Maak in een ovenschaal laagjes: een dunne laag gehakt, lasagnebladen, gehakt, lasagnebladen en eindig met gehakt.",
            "Strooi ruim geraspte kaas over het geheel.",
            "Bak de lasagne in de oven volgens de tijd en temperatuur op de verpakking van de lasagnebladen. Eet smakelijk!"
        ]
    }
];