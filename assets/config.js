/* Edit wa (WhatsApp number with country code, digits only, e.g. 919XXXXXXXXX) and ig (Instagram handle). */
window.PEACHE={
 "url": "https://tazklgtlufelqdnnbjoj.supabase.co",
 "key": "sb_publishable_hKUbEbaejkWw6J4Dk2pafw_RVPpNhkP",
 "wa": "919994410224",
 "ig": "peache.in",
 "monoPrice": 1500,
 "products": [
  {
   "id": "merlot",
   "name": "Merlot",
   "edit": "The Beaded Edit",
   "price": 4999,
   "img": "images/merlot-front.webp",
   "blurb": "Deep colour, soft texture, a golden circle.",
   "tag": "New"
  },
  {
   "id": "onyx",
   "name": "Onyx",
   "edit": "The Pearl Edit",
   "price": 4499,
   "img": "images/onyx-front.jpg",
   "blurb": "Deep chocolate pearls, finished in gold.",
   "tag": "New"
  },
  {
   "id": "ivy",
   "name": "Ivy",
   "edit": "The Crystal Edit",
   "price": 4999,
   "img": "images/ivy-angle-right.jpg",
   "blurb": "Scarlet crystals, caught in an arch.",
   "tag": "New"
  },
  {
   "id": "selene",
   "name": "Selene",
   "edit": "The Crystal Edit",
   "price": 4599,
   "img": "images/selene-enhanced.jpg",
   "blurb": "Ruby light beneath a golden arch.",
   "tag": "New"
  },
  {
   "id": "viola",
   "name": "Viola",
   "edit": "The Crystal Edit",
   "price": 4299,
   "img": "images/viola-front-satin.jpg",
   "blurb": "Amethyst crystals, finished in silver.",
   "tag": "New"
  },
  {
   "id": "solitaire",
   "name": "Solitaire",
   "edit": "The Crystal Edit",
   "price": 7999,
   "img": "images/solitaire-front.jpg",
   "blurb": "Black crystals, cut like a jewel.",
   "tag": "New"
  },
  {
   "id": "crystal-cube",
   "name": "The Crystal Cube",
   "edit": "The Wedding Favour Edit",
   "price": 1499,
   "lining": 300,
   "img": "images/crystal-cube-amber-fabric.jpg",
   "blurb": "A little cube of colour for the celebration.",
   "keywords": "amber pink yellow crystal cube wedding favour return gift satin pouch",
   "tag": "New"
  },
  {
   "id": "pearl-curve",
   "name": "The Pearl Curve",
   "edit": "The Wedding Favour Edit",
   "price": 1699,
   "lining": 300,
   "img": "images/pearl-curve-fabric.jpg",
   "blurb": "A soft curve of pearls for the big day.",
   "keywords": "ivory pearl bucket curve wedding favour return gift pouch",
   "tag": "New"
  }
 ]
};
document.addEventListener("DOMContentLoaded",function(){document.querySelectorAll("a[href^='https://wa.me/']").forEach(function(a){a.href=a.href.replace(/wa\.me\/(?=\?|$)/,"wa.me/"+PEACHE.wa)});});
