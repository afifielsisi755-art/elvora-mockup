/* ELVORA — the shop's own seven products: names, prices, photos */
/* ELVORA mockup — data + interactions
   Motion note: provisional. The floral reference's feel is pointer-reactive display type,
   a curved-line page wipe, smooth reveals and scroll-reactive motion; those are reproduced here.
   The showcase travel timing is a placeholder until Afifi confirms which reference he means. */

const PRODUCTS = [
  { handle:"elvora-ficus-royal", name:"Elvora Ficus Royal", short:"Ficus Royal", price:1199, compare:1799,
    available:false, cat:"trees", field:"#24301F", imgs:["assets/img/ficus-1.jpg","assets/img/ficus-2.jpg"],
    desc:"Deep bronze leaves on a slender trunk, standing in a matte black pot. The darkest thing in the room, and the tallest.",
    box:"One Ficus Royal, potted in a matte black planter",
    specs:[["Height","150 cm"],["Pot","Ø 24 cm"],["Material","Faux foliage, ceramic pot"],["Care","Dust with a dry cloth"]] },
  { handle:"elvora-monstera-luxe", name:"Elvora Monstera Luxe", short:"Monstera Luxe", price:1599, compare:2100,
    available:true, cat:"trees", field:"#26362A", imgs:["assets/img/monstera-1.jpg","assets/img/monstera-2.jpg"],
    desc:"Broad split leaves fanning out of one stem, in a stone grey ceramic pot. The shape fills a corner without taking the floor.",
    box:"One Monstera Luxe, potted in a stone grey planter",
    specs:[["Height","120 cm"],["Pot","Ø 20 cm"],["Material","Faux foliage, ceramic pot"],["Care","Dust with a dry cloth"]] },
  { handle:"triple-crown-topiary-50cm", name:"Triple Crown Topiary 50cm", short:"Triple Crown", price:1200, compare:1500,
    available:true, cat:"trees", field:"#2C3A26", imgs:["assets/img/topiary-1.jpg","assets/img/topiary-2.jpg"],
    desc:"Three clipped crowns on a braided trunk, in a ribbed white pot. Neat enough for a hallway, tall enough to be noticed.",
    box:"One triple crown topiary, potted",
    specs:[["Height","50 cm"],["Pot","Ø 18 cm"],["Material","Faux foliage, ceramic pot"],["Care","Dust with a dry cloth"]] },
  { handle:"elvora-split-leaf-monstera", name:"Elvora Split-Leaf Monstera", short:"Split-Leaf", price:1599, compare:2200,
    available:true, cat:"trees", field:"#22403A", imgs:["assets/img/split-1.jpg","assets/img/split-2.jpg"],
    desc:"Upright blades of deep green in a white pebble-topped pot. The quiet one that still reads as a plant from across the room.",
    box:"One Split-Leaf Monstera, potted in a white planter",
    specs:[["Height","95 cm"],["Pot","Ø 17 cm"],["Material","Faux foliage, ceramic pot"],["Care","Dust with a dry cloth"]] },
  { handle:"elvora-rose-lilly-bloom", name:"Elvora Rose Lilly Bloom", short:"Rose Lilly", price:1199, compare:1599,
    available:true, cat:"flowering", field:"#43272E", imgs:["assets/img/rose-1.jpg","assets/img/rose-2.jpg"],
    desc:"Pink lily blooms with green foliage and a minimal white pot. An elegant arrangement for a table that gets no light.",
    box:"One Rose Lily Bloom, potted in a white planter",
    specs:[["Height","85 cm"],["Pot","Ø 16 cm"],["Material","Faux blooms, ceramic pot"],["Care","Dust with a dry cloth"]] },
  { handle:"elvora-white-lilly-bloom", name:"Elvora White Lilly Bloom", short:"White Lilly", price:1199, compare:1599,
    available:false, cat:"flowering", field:"#38392C", imgs:["assets/img/white-1.jpg","assets/img/white-2.jpg"],
    desc:"White lilies with yellow centres, set in a white ceramic pot with a pebble top. Bright without being loud.",
    box:"One White Lily Bloom, potted in a white planter",
    specs:[["Height","85 cm"],["Pot","Ø 16 cm"],["Material","Faux blooms, ceramic pot"],["Care","Dust with a dry cloth"]] },
  { handle:"elvora-acrylic-pot", name:"Elvora Acrylic Pot", short:"Acrylic Pot", price:999, compare:null,
    available:false, cat:"pots", field:"#463725", imgs:["assets/img/pot-1.jpg","assets/img/pot-2.jpg","assets/img/pot-3.jpg"],
    desc:"A ribbed acrylic pot in warm sand. Sold on its own, for the plant you already keep forgetting to water.",
    box:"One acrylic pot, no plant included",
    specs:[["Height","32 cm"],["Pot","Ø 34 cm"],["Material","Acrylic"],["Care","Wipe with a damp cloth"]] }
];

const money = n => "LE " + n.toLocaleString("en-US");
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)");
