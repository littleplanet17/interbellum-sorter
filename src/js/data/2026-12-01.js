dataSetVersion = "2026-12-01";
dataSet[dataSetVersion] = {};

dataSet[dataSetVersion].options = [
  {
    name: "Filter by Verses",
    key: "verses",
    tooltip: "Check this to restrict to certain verses.",
    checked: true,
    sub: [
      { name: "Interbellum", key: "IB" },
      { name: "Potterverse", key: "WW" },
      { name: "Wonderverse", key: "WV" },
      { name: "Gnosverse", key: "GV" },
      { name: "Modern AU", key: "MV" },
      { name: "Kingsman AU", key: "KV" },
    ]
  },
  {
    name: "Filter by Creators",
    key: "artists",
    tooltip: "Check this to restrict to characters that created by certain artists.",
    checked: false,
    sub: [ { name: "hk017", key: "kai" }, { name: "octothorpie", key: "pie" }
    ]
  },
  {
    name: "Male Characters Only",
    key: "notfemale",
    tooltip: "Check this to remove all non-female characters.",
	checked: false
  },
  {
    name: "Female Characters Only",
    key: "notmale",
    tooltip: "Check this to remove all non-male characters.",
	checked: false
  }
];

dataSet[dataSetVersion].characterData = [
  {
    name: "Asha",
    img: "01asha.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "Asha Kahananui",
    img: "07asha.png",
    opts: {
      verses: ["IB"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "Asha Babatunde",
    img: "cibiashakolor.png",
    opts: {
      verses: ["WW"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "The Blue Caterpillar",
    img: "wonderasha.png",
    opts: {
      verses: ["WV"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "Kay",
    img: "b02.png",
    opts: {
      verses: ["KV"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "Mish",
    img: "02mish.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "Mishka Arshavin",
    img: "21mish.png",
    opts: {
      verses: ["IB"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "Mishka Yankov",
    img: "cibimiskolor.png",
    opts: {
      verses: ["WW"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "The Knave of Hearts",
    img: "wondermis.png",
    opts: {
      verses: ["WV"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "Arthur",
    img: "b01.png",
    opts: {
      verses: ["KV"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "Arci",
    img: "03arci.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "Archibald Lewis",
    img: "19arci.png",
    opts: {
      verses: ["IB"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "Archibald Lewis",
    img: "cibiarcikolor.png",
    opts: {
      verses: ["WW"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "Tilla",
    img: "04tilla.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "Attila Kahananui",
    img: "06tilla.png",
    opts: {
      verses: ["IB"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "Attila Rafal Shafi",
    img: "cibitilakolor.png",
    opts: {
      verses: ["WW"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "Adel",
    img: "05adel.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["pie"],
      notmale: true 
    }
  },
  {
    name: "Adelaide Gilberto",
    img: "08adel.png",
    opts: {
      verses: ["IB"],
      artists: ["pie"],
      notmale: true 
    }
  },
  {
    name: "Adelaide Gilberto",
    img: "cibiadelkolor.png",
    opts: {
      verses: ["WW"],
      artists: ["pie"],
      notmale: true 
    }
  },
  {
    name: "Boya",
    img: "06boya.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "Carolus Sparrowgrove",
    img: "16boya.png",
    opts: {
      verses: ["IB"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "Séarlas O'Brien",
    img: "cibiboykolor.png",
    opts: {
      verses: ["WW"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "Mari",
    img: "07mari.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["kai"],
      notmale: true 
    }
  },
  {
    name: "Marian Georgina",
    img: "09mari.png",
    opts: {
      verses: ["IB"],
      artists: ["kai"],
      notmale: true 
    }
  },
  {
    name: "Erraine George",
    img: "cibirenikolor.png",
    opts: {
      verses: ["WW"],
      artists: ["kai"],
      notmale: true 
    }
  },
  {
    name: "Feli",
    img: "08feli.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["kai"],
      notmale: true 
    }
  },
  {
    name: "Ghyslaine Morra",
    img: "24gisel.png",
    opts: {
      verses: ["IB"],
      artists: ["kai"],
      notmale: true 
    }
  },
  {
    name: "Felicia Morra",
    img: "cibifelikolor.png",
    opts: {
      verses: ["WW"],
      artists: ["kai"],
      notmale: true 
    }
  },
  {
    name: "Zhyr",
    img: "09zhyr.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["pie"],
      notmale: true 
    }
  },
  {
    name: "Lanmei Xun",
    img: "05lanmei.png",
    opts: {
      verses: ["IB"],
      artists: ["pie"],
      notmale: true 
    }
  },
  {
    name: "Zhyrgal Sulaymanova",
    img: "cibizhyrkolor.png",
    opts: {
      verses: ["WW"],
      artists: ["pie"],
      notmale: true 
    }
  },
  {
    name: "Tedi",
    img: "10tedi.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "Thaddeus Xanthos",
    img: "13tedi.png",
    opts: {
      verses: ["IB"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "Thaddeus Xanthos",
    img: "cibitedikolor.png",
    opts: {
      verses: ["WW"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "The March Hare",
    img: "wonderted.png",
    opts: {
      verses: ["WV"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "Gawain",
    img: "b04.png",
    opts: {
      verses: ["KV"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "Char",
    img: "11char.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["pie"],
      notmale: true 
    }
  },
  {
    name: "Charlotte Chevalier",
    img: "22char.png",
    opts: {
      verses: ["IB"],
      artists: ["pie"],
      notmale: true 
    }
  },
  {
    name: "Charlotte Møller",
    img: "cibicharkolor.png",
    opts: {
      verses: ["WW"],
      artists: ["pie"],
      notmale: true 
    }
  },
  {
    name: "The Queen of Hearts",
    img: "wonderchar.png",
    opts: {
      verses: ["WV"],
      artists: ["pie"],
      notmale: true 
    }
  },
  {
    name: "Bedivere",
    img: "b03.png",
    opts: {
      verses: ["KV"],
      artists: ["pie"],
      notmale: true 
    }
  },
  {
    name: "Mur",
    img: "12mur.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "Yuwen Xun",
    img: "04yuwen.png",
    opts: {
      verses: ["IB"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "Yağmur Sulaymanov",
    img: "cibimurkolor.png",
    opts: {
      verses: ["WW"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "The Chesire Cat",
    img: "wondermur.png",
    opts: {
      verses: ["WV"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "Merlin",
    img: "b05.png",
    opts: {
      verses: ["KV"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "Kay",
    img: "13kay.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["kai"],
      notmale: true 
    }
  },
  {
    name: "Kaylina Arshavina",
    img: "20kay.png",
    opts: {
      verses: ["IB"], 
      artists: ["kai"]
    }
  },
  {
    name: "Kaylina Yankova",
    img: "cibikaykolor.png",
    opts: {
      verses: ["WW"],
      artists: ["kai"],
      notmale: true 
    }
  },
  {
    name: "Bay",
    img: "14bay.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "Bayuwira",
    img: "11bayu.png",
    opts: {
      verses: ["IB"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "Bayuwira Natanegara",
    img: "cibibaykolor.png",
    opts: {
      verses: ["WW"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "The White Rabbit",
    img: "wonderbay.png",
    opts: {
      verses: ["WV"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "Percival",
    img: "b08.png",
    opts: {
      verses: ["KV"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "Neng",
    img: "15neng.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["kai"],
      notmale: true 
    }
  },
  {
    name: "Alessia Meagher",
    img: "18lessie.png",
    opts: {
      verses: ["IB"],
      artists: ["kai"],
      notmale: true 
    }
  },
  {
    name: "Zreyn Meagher",
    img: "cibinengkolor.png",
    opts: {
      verses: ["WW"],
      artists: ["kai"],
      notmale: true 
    }
  },
  {
    name: "Yos",
    img: "16yos.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "Yoshiro Kaion",
    img: "17yos.png",
    opts: {
      verses: ["IB"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "Yoshiro Tohma",
    img: "cibiyoskolor.png",
    opts: {
      verses: ["WW"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "Franc",
    img: "17franc.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "François Chevalier",
    img: "23franc.png",
    opts: {
      verses: ["IB"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "François Chevalier",
    img: "cibifranckolor.png",
    opts: {
      verses: ["WW"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "Sen",
    img: "18sen.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "Senryuu Kaion",
    img: "02sen.png",
    opts: {
      verses: ["IB"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "Senryuu Kaion",
    img: "cibisenkolor.png",
    opts: {
      verses: ["WW"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "The Mad Hatter",
    img: "wondersen.png",
    opts: {
      verses: ["WV"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "Galahad",
    img: "b07.png",
    opts: {
      verses: ["KV"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "Darus",
    img: "19darus.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "Darius George",
    img: "10darus.png",
    opts: {
      verses: ["IB"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "Darayavaus Shiraz",
    img: "cibidaruskolor.png",
    opts: {
      verses: ["WW"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "The King of Hearts",
    img: "wonderdar.png",
    opts: {
      verses: ["WV"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "Lancelot",
    img: "b10.png",
    opts: {
      verses: ["KV"],
      artists: ["kai"],
      notfemale: true 
    }
  },
  {
    name: "Yom",
    img: "20yom.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["pie"],
      notmale: true 
    }
  },
  {
    name: "Yomu Kaion",
    img: "01yom.png",
    opts: {
      verses: ["IB"],
      artists: ["pie"],
      notmale: true 
    }
  },
  {
    name: "Yomu Kaion",
    img: "cibiyomkolor.png",
    opts: {
      verses: ["WW"],
      artists: ["pie"],
      notmale: true 
    }
  },
  {
    name: "Eva",
    img: "21eva.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["pie"],
      notmale: true 
    }
  },
  {
    name: "Evangeline Sparrowgrove",
    img: "15eva.png",
    opts: {
      verses: ["IB"],
      artists: ["pie"],
      notmale: true 
    }
  },
  {
    name: "Evangeliya Mikhailova",
    img: "cibievakolor.png",
    opts: {
      verses: ["WW"],
      artists: ["pie"],
      notmale: true 
    }
  },
  {
    name: "Pili",
    img: "22pili.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["kai"],
      notmale: true 
    }
  },
  {
    name: "Phillia Xanthos",
    img: "12pili.png",
    opts: {
      verses: ["IB"],
      artists: ["kai"],
      notmale: true 
    }
  },
  {
    name: "Phillia Pinho",
    img: "cibipilikolor.png",
    opts: {
      verses: ["WW"],
      artists: ["kai"],
      notmale: true 
    }
  },
  {
    name: "Naya",
    img: "23naya.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["kai"],
      notmale: true 
    }
  },
  {
    name: "Naya Kaion",
    img: "03naya.png",
    opts: {
      verses: ["IB"],
      artists: ["kai"],
      notmale: true 
    }
  },
  {
    name: "Imogen Langley",
    img: "cibimankolor.png",
    opts: {
      verses: ["WW"],
      artists: ["kai"],
      notmale: true 
    }
  },
  {
    name: "The Alice",
    img: "wonderman.png",
    opts: {
      verses: ["WV"],
      artists: ["kai"],
      notmale: true 
    }
  },
  {
    name: "Nimue",
    img: "b06.png",
    opts: {
      verses: ["KV"],
      artists: ["kai"],
      notmale: true 
    }
  },
  {
    name: "Klo",
    img: "24klo.png",
    opts: {
      verses: ["GV", "MV"],
      artists: ["pie"],
      notmale: true 
    }
  },
  {
    name: "Chloe Xanthos",
    img: "14klo.png",
    opts: {
      verses: ["IB"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "Chloe",
    img: "cibiklokolor.png",
    opts: {
      verses: ["WW"],
      artists: ["pie"],
      notmale: true 
    }
  },
  {
    name: "The Dormouse",
    img: "wonderklo.png",
    opts: {
      verses: ["WV"],
      artists: ["pie"],
      notfemale: true 
    }
  },
  {
    name: "Mordred",
    img: "b09.png",
    opts: {
      verses: ["KV"],
      artists: ["pie"],
      notfemale: true 
    }
  }
];
