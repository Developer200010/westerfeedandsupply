/* =========================================================
   Western Feed & Pet Supply, catalog & store data
   Real: store addresses/hours/phones, history, Tuscan Natural line
   and prices (from westernfeedonline.com), December 2026 specials.
   SAMPLE (to be confirmed by client): non-Tuscan products, delivery
   zones / fees / slots, reviews, blog posts.
   In Shopify these become Products, Collections, Metafields & Settings.
   ========================================================= */
const IMG = 'assets/img/';
const P = IMG + 'products/';
const PET = IMG + 'pets/';

const WF_DATA = {
  phone: '(916) 485-1311',
  email: 'info@WesternFeedOnline.com',
  freeDeliveryMin: 49,
  subDiscount: 0.05,

  pets: [
    { id:'dog', name:'Dog', group:'Dogs & Cats', img:PET+'dog.jpg', blurb:'Food, treats & chews', subs:['Dry Food','Wet Food','Treats & Chews','Health & Wellness','Toys','Beds & Supplies'] },
    { id:'cat', name:'Cat', group:'Dogs & Cats', img:PET+'cat.jpg', blurb:'Food, litter & more', subs:['Dry Food','Wet Food','Treats','Litter','Health & Wellness','Toys'] },
    { id:'horse', name:'Horse & Equine', group:'Horse & Livestock', img:PET+'horse.jpg', blurb:'Feed, hay & care', subs:['Horse Feed','Hay & Forage','Supplements','Grooming','Tack & Supplies'] },
    { id:'chicken', name:'Chickens & Poultry', group:'Poultry & Birds', img:PET+'chicken.jpg', blurb:'Layer feed & scratch', subs:['Layer Feed','Scratch & Grains','Supplements','Feeders & Waterers'] },
    { id:'cattle', name:'Cattle', group:'Horse & Livestock', img:PET+'cattle.jpg', blurb:'Minerals, feed & hay', subs:['Cattle Feed','Minerals & Salt','Hay & Forage','Supplements'] },
    { id:'goat', name:'Goats', group:'Horse & Livestock', img:PET+'goat.jpg', blurb:'Feed, minerals & hay', subs:['Goat Feed','Minerals & Salt','Hay & Forage','Treats'] },
    { id:'sheep', name:'Sheep', group:'Horse & Livestock', img:PET+'sheep.jpg', blurb:'Feed, salt & forage', subs:['Sheep Feed','Minerals & Salt','Hay & Forage'] },
    { id:'pig', name:'Pigs', group:'Horse & Livestock', img:PET+'pig.jpg', blurb:'Feed & grains', subs:['Pig Feed','Grains','Supplements'] },
    { id:'rabbit', name:'Rabbits', group:'Small Animals', img:PET+'small.jpg', blurb:'Pellets, hay & bedding', subs:['Pellets & Food','Hay','Bedding','Treats & Chews'] },
    { id:'guinea-pig', name:'Guinea Pigs', group:'Small Animals', img:PET+'guinea-pig.jpg', blurb:'Pellets, hay & bedding', subs:['Pellets & Food','Hay','Bedding','Treats & Chews'] },
    { id:'hamster', name:'Hamsters', group:'Small Animals', img:PET+'hamster.jpg', blurb:'Food, wheels & bedding', subs:['Food','Bedding','Wheels & Toys','Treats & Chews'] },
    { id:'gerbil', name:'Gerbils', group:'Small Animals', img:PET+'gerbil.jpg', blurb:'Food, chews & bedding', subs:['Food','Bedding','Treats & Chews'] },
    { id:'ferret', name:'Ferrets', group:'Small Animals', img:PET+'ferret.jpg', blurb:'Food & hammocks', subs:['Food','Beds & Hammocks','Treats'] },
    { id:'wildlife', name:'Wild Birds', group:'Poultry & Birds', img:PET+'bird.jpg', blurb:'Seed, feeders & suet', subs:['Wild Bird Seed','Finch & Thistle','Suet & Cakes','Feeders'] }
  ],

  categories: [
    { name:'Dog Food', q:'pet=dog&type=Food', img:P+'dog-chicken.png', contain:true, note:'Dry & grain-free' },
    { name:'Cat Food', q:'pet=cat&type=Food', img:P+'cat-carne.jpg', contain:true, note:'Complete nutrition' },
    { name:'Treats & Chews', q:'type=Treats%20%26%20Chews', img:IMG+'dog-kibble.jpg', note:'Stocking stuffers' },
    { name:'New Arrivals', q:'sort=new', img:P+'dog-pork.png', contain:true, note:'Fresh on our shelves' },
    { name:'Horse Feed & Hay', q:'pet=horse', img:PET+'horse.jpg', note:'Pellets, hay, senior' },
    { name:'Wild Bird Seed', q:'pet=wildlife', img:PET+'wildlife.jpg', note:'Seed, thistle, suet' },
    { name:'Health & Wellness', q:'type=Health%20%26%20Wellness', img:IMG+'special-cbd.jpg', contain:true, note:'CBD, supplements' },
    { name:'Small Animal', q:'pet=rabbit', img:PET+'small.jpg', note:'Pellets, hay, bedding' }
  ],

  brands: [
    { id:'tuscan-natural', name:'Tuscan Natural', tag:'Old-world nutrition', logo:IMG+'brands/tuscan-natural.png', featured:true },
    { id:'barale', name:'Barale', tag:'Local feed mill', featured:true },
    { id:'standlee', name:'Standlee', tag:'Premium forage', logo:IMG+'brands/standlee.png', featured:true },
    { id:'purina', name:'Purina Animal Nutrition', tag:'Livestock & equine', logo:IMG+'brands/purina.svg', symbolOnly:true, featured:true },
    { id:'kaytee', name:'Kaytee', tag:'Wild & pet bird', logo:IMG+'brands/kaytee.png', invert:true, featured:true },
    { id:'oxbow', name:'Oxbow', tag:'Small animal care', logo:IMG+'brands/oxbow.svg', featured:true },
    { id:'western-feed', name:'Western Feed Selects', tag:'Our in-store picks', logo:IMG+'logo.png', featured:true }
  ],

  stores: [
    { id:'carmichael', name:'Carmichael', address:'5935 Don Way', city:'Carmichael, CA 95608', phone:'(916) 485-1311', img:IMG+'store-carmichael.jpg', map:IMG+'map-carm.jpg',
      hours:{ wk:['8:30am','6:00pm'], sat:['8:30am','5:00pm'], sun:['10:00am','5:00pm'] }, clinic:'Every Saturday 10:00am to 11:30am' },
    { id:'sacramento', name:'Sacramento', address:'1600 34th Street', city:'Sacramento, CA 95819', phone:'(916) 452-4741', img:IMG+'store-sacramento.jpg', map:IMG+'map-sac.jpg',
      hours:{ wk:['8:30am','7:00pm'], sat:['8:30am','5:00pm'], sun:['10:00am','5:00pm'] }, clinic:'Every Saturday 9:00am to 11:00am' },
    { id:'orangevale', name:'Orangevale', address:'8980 Greenback Lane', city:'Orangevale, CA 95662', phone:'(916) 988-1011', img:IMG+'store-orangevale.jpg', map:IMG+'map-orangev.jpg',
      hours:{ wk:['8:30am','6:00pm'], sat:['8:30am','5:00pm'], sun:['10:00am','5:00pm'] }, clinic:'Every Sunday 1:00pm to 2:30pm' }
  ],

  /* SAMPLE delivery zones (~3 mi radius per store), confirm with client */
  zones: [
    { store:'carmichael', zips:['95608','95609','95821','95841','95864'], days:[2,4,6], fee:5.99, min:25 },
    { store:'sacramento', zips:['95816','95817','95818','95819','95820','95826'], days:[1,3,5], fee:5.99, min:25 },
    { store:'orangevale', zips:['95662','95628','95610','95630'], days:[2,5], fee:6.99, min:30 }
  ],
  slots: ['9am to 12pm','12pm to 3pm','3pm to 6pm'],
  pickupSlots: ['9:00am','11:00am','1:00pm','3:00pm','5:00pm'],
  cutoffHour: 14, /* order by 2pm for next available day */
  blocked: ['2026-12-25','2027-01-01','2027-05-31','2027-07-04','2027-09-06','2027-11-25','2027-12-25'],

  synonyms: { kibble:'dry food', chow:'food', pup:'dog', puppy:'dog', kitty:'cat', kitten:'cat', equine:'horse', pony:'horse', bunny:'rabbit', hen:'chicken', hens:'chicken', poultry:'chickens', chick:'chicken', cow:'cattle', cows:'cattle', hog:'pig', hogs:'pigs', lamb:'sheep', cavy:'guinea pig', birdseed:'seed', thistle:'finch', chews:'treats', cbd:'cbd' },

  products: [
    /* ---- Tuscan Natural (real line & price ranges from client site) ---- */
    { id:'tn-dog-ocean', name:'Simply Pure Ocean Extreme Dog Food', brand:'tuscan-natural', pet:'dog', type:'Food', sub:'Dry Food', img:P+'dog-ocean.png',
      sizes:[['4 lb',22.99],['12 lb',49.99],['26 lb',84.99]], rating:4.8, reviews:126, best:1, subscribe:true, ship:true,
      desc:'A limited-ingredient recipe built around ocean whitefish and salmon. Gentle on sensitive stomachs and rich in omega fatty acids for a glossy coat.',
      ingredients:'Ocean whitefish meal, salmon meal, brown rice, oatmeal, pearled barley, chicken fat (preserved with mixed tocopherols), flaxseed, olive oil, dried kelp, vitamins & minerals.' },
    { id:'tn-dog-beef', name:'Simply Pure Beef Meal Dog Food', brand:'tuscan-natural', pet:'dog', type:'Food', sub:'Dry Food', img:P+'dog-beef.png',
      sizes:[['4 lb',25.99],['12 lb',46.49],['26 lb',76.49]], rating:4.7, reviews:88, best:4, subscribe:true, ship:true,
      desc:'Beef meal as the first ingredient with wholesome grains and olive oil, old-world nutrition for every life stage.',
      ingredients:'Beef meal, brown rice, oatmeal, pearled barley, chicken fat, dried beet pulp, olive oil, flaxseed, natural flavor, vitamins & minerals.' },
    { id:'tn-dog-carne', name:'Carne Grain-Free Dog Food', brand:'tuscan-natural', pet:'dog', type:'Food', sub:'Dry Food', img:P+'dog-carne.jpg',
      sizes:[['4 lb',26.99],['12 lb',54.99],['26 lb',91.99]], rating:4.9, reviews:142, best:2, subscribe:true, ship:true, isNew:true,
      desc:'A protein-rich grain-free recipe with beef, pork and lamb for active dogs who need sustained energy.',
      ingredients:'Beef meal, pork meal, lamb meal, peas, chickpeas, sweet potato, chicken fat, olive oil, dried kelp, vitamins & minerals.' },
    { id:'tn-dog-harvest', name:'Harvest Turkey & Chicken Dog Food', brand:'tuscan-natural', pet:'dog', type:'Food', sub:'Dry Food', img:P+'dog-harvest.jpg',
      sizes:[['4 lb',22.99],['12 lb',47.99],['26 lb',79.99]], rating:4.8, reviews:97, best:5, subscribe:true, ship:true,
      desc:'Turkey and chicken with wholesome harvest grains, a family-favorite everyday recipe.',
      ingredients:'Turkey meal, chicken meal, brown rice, oatmeal, barley, chicken fat, olive oil, flaxseed, dried kelp, vitamins & minerals.' },
    { id:'tn-dog-lamb', name:'Simply Pure Lamb Meal Dog Food', brand:'tuscan-natural', pet:'dog', type:'Food', sub:'Dry Food', img:P+'dog-lamb.png',
      sizes:[['4 lb',21.99],['12 lb',42.99],['26 lb',71.99]], rating:4.7, reviews:64, subscribe:true, ship:true,
      desc:'Single animal protein lamb recipe for dogs with food sensitivities.',
      ingredients:'Lamb meal, brown rice, oatmeal, pearled barley, chicken fat, olive oil, flaxseed, vitamins & minerals.' },
    { id:'tn-dog-chicken', name:'Simply Pure Chicken Meal Dog Food', brand:'tuscan-natural', pet:'dog', type:'Food', sub:'Dry Food', img:P+'dog-chicken.png',
      sizes:[['4 lb',21.99],['12 lb',42.99],['26 lb',71.99]], rating:4.8, reviews:110, best:3, subscribe:true, ship:true,
      desc:'Classic chicken meal recipe with gentle grains, dependable daily nutrition.',
      ingredients:'Chicken meal, brown rice, oatmeal, pearled barley, chicken fat, olive oil, flaxseed, dried kelp, vitamins & minerals.' },
    { id:'tn-dog-pork', name:'Simply Pure Pork Meal Dog Food', brand:'tuscan-natural', pet:'dog', type:'Food', sub:'Dry Food', img:P+'dog-pork.png',
      sizes:[['4 lb',24.99],['12 lb',45.99],['26 lb',76.49]], rating:4.6, reviews:41, subscribe:true, ship:true, isNew:true,
      desc:'A novel-protein pork recipe, a great rotation option for picky eaters.',
      ingredients:'Pork meal, brown rice, oatmeal, pearled barley, chicken fat, olive oil, flaxseed, vitamins & minerals.' },
    { id:'tn-cat-ocean', name:'Simply Pure Ocean Extreme Cat & Kitten Food', brand:'tuscan-natural', pet:'cat', type:'Food', sub:'Dry Food', img:P+'cat-ocean.jpg',
      sizes:[['3 lb',29.99],['6 lb',42.99],['13 lb',60.99]], rating:4.8, reviews:73, best:6, subscribe:true, ship:true,
      desc:'Grain-free whitefish and salmon recipe for cats and kittens of all ages.',
      ingredients:'Whitefish meal, salmon meal, peas, chickpeas, chicken fat, olive oil, taurine, dried kelp, vitamins & minerals.' },
    { id:'tn-cat-carne', name:'Carne Grain-Free Cat & Kitten Food', brand:'tuscan-natural', pet:'cat', type:'Food', sub:'Dry Food', img:P+'cat-carne.jpg',
      sizes:[['3 lb',29.99],['6 lb',42.99],['13 lb',60.99]], rating:4.7, reviews:52, subscribe:true, ship:true,
      desc:'High-protein grain-free recipe with beef, pork and lamb for obligate carnivores.',
      ingredients:'Beef meal, pork meal, lamb meal, peas, chicken fat, taurine, olive oil, vitamins & minerals.' },
    { id:'tn-cat-harvest', name:'Harvest Turkey & Chicken Cat & Kitten Food', brand:'tuscan-natural', pet:'cat', type:'Food', sub:'Dry Food', img:P+'cat-harvest.jpg',
      sizes:[['3 lb',28.99],['6 lb',39.99],['13 lb',55.99]], rating:4.6, reviews:39, subscribe:true, ship:true, isNew:true,
      desc:'Turkey and chicken grain-free recipe, complete & balanced for all life stages.',
      ingredients:'Turkey meal, chicken meal, peas, sweet potato, chicken fat, taurine, olive oil, vitamins & minerals.' },

    /* ---- December specials (real flyer items) ---- */
    { id:'sp-cbd-chews', name:'CBD Soft Chews for Dogs & Cats', brand:'western-feed', pet:'dog', pets:['dog','cat'], type:'Health & Wellness', sub:'Health & Wellness', img:IMG+'special-cbd.jpg', cover:true,
      sizes:[['30 ct',39.99],['60 ct',69.99]], sale:0.20, rating:4.7, reviews:58, best:7, subscribe:true, ship:true,
      desc:'Calming hemp CBD soft chews, oils and biscuits, 20% off through New Year.', ingredients:'Hemp extract, oat flour, sweet potato, coconut glycerin, natural flavor.' },
    { id:'wf-pb-biscuits', name:'Oven-Baked Peanut Butter Dog Biscuits', brand:'western-feed', pet:'dog', type:'Treats & Chews', sub:'Treats & Chews', img:P+'wf-pb-biscuits.jpg', cover:true,
      sizes:[['1 lb',7.99],['3 lb',18.99]], rating:4.8, reviews:46, best:8, subscribe:true, ship:true,
      desc:'Crunchy oven-baked biscuits made with peanut butter and oats, a December stocking stuffer favorite.', ingredients:'Whole wheat flour, oats, peanut butter, molasses, flaxseed.' },
    { id:'wf-dental-sticks', name:'Charcoal Dental Biscuits for Dogs', brand:'western-feed', pet:'dog', type:'Treats & Chews', sub:'Treats & Chews', img:P+'wf-charcoal-dental.jpg', cover:true,
      sizes:[['10 ct',3.99],['30 ct',10.99]], rating:4.6, reviews:31, subscribe:true, ship:true,
      desc:'Crunchy activated charcoal biscuits that help clean teeth and freshen breath, stocking stuffers from $3.99.', ingredients:'Rice flour, oat flour, activated charcoal, parsley, peppermint, coconut oil.' },
    { id:'wf-catnip-treats', name:'Catnip Crunchy Cat Treats', brand:'western-feed', pet:'cat', type:'Treats & Chews', sub:'Treats', img:P+'wf-catnip-treats.jpg', cover:true,
      sizes:[['3 oz',4.99],['6 oz',8.49]], rating:4.7, reviews:22, subscribe:false, ship:true, isNew:true,
      desc:'Crunchy bite-size treats with organic catnip, perfect for a holiday stocking.', ingredients:'Oat flour, pea protein, catnip, sunflower oil, taurine.' },

    /* ---- SAMPLE catalog: equine, wildlife, small animal ---- */
    { id:'standlee-timothy', name:'Premium Timothy Grass Hay Bale', brand:'standlee', pet:'horse', pets:['horse','rabbit','guinea-pig'], type:'Hay & Bedding', sub:'Hay & Forage', img:P+'standlee-timothy.jpg', cover:true,
      sizes:[['Half bale',19.99],['Full bale',34.99]], rating:4.8, reviews:46, best:10, subscribe:true, ship:false, deliveryOnly:true,
      desc:'Clean, leafy timothy hay, great for horses, rabbits and guinea pigs.', ingredients:'100% timothy grass hay.' },
    { id:'barale-horse', name:'All-Stock Horse Grain Mix (50 lb)', brand:'barale', pet:'horse', type:'Feed', sub:'Horse Feed', img:P+'barale-horse.jpg', cover:true,
      sizes:[['50 lb',22.99]], rating:4.6, reviews:21, subscribe:true, ship:false, deliveryOnly:true,
      desc:'Locally milled oat and carob mix for pleasure horses.', ingredients:'Rolled oats, carob, molasses, vitamins & minerals.' },
    { id:'purina-senior', name:'Equine Senior Horse Feed (50 lb)', brand:'purina', pet:'horse', type:'Feed', sub:'Horse Feed', img:P+'purina-senior.png',
      sizes:[['50 lb',32.99]], rating:4.9, reviews:63, subscribe:true, ship:false, deliveryOnly:true,
      desc:'Complete feed for aging horses, easy to chew and digest.', ingredients:'Beet pulp, wheat middlings, alfalfa meal, soybean hulls, vegetable oil, vitamins & minerals.' },
    { id:'kaytee-wild', name:'Birders’ Paradise Wild Bird Blend', brand:'kaytee', pet:'wildlife', type:'Seed', sub:'Wild Bird Seed', img:P+'kaytee-wild.jpg',
      sizes:[['10 lb',11.99],['20 lb',18.99],['40 lb',32.99]], rating:4.7, reviews:84, best:11, subscribe:true, ship:true,
      desc:'Millet, sunflower and milo mix that attracts a wide variety of backyard birds.', ingredients:'White millet, black oil sunflower, milo, cracked corn.' },
    { id:'kaytee-finch', name:'Nyjer Finch Seed Jug', brand:'kaytee', pet:'wildlife', type:'Seed', sub:'Finch & Thistle', img:P+'kaytee-finch.jpg',
      sizes:[['5 lb',9.49],['10 lb',16.49]], rating:4.8, reviews:31, subscribe:true, ship:true, isNew:true,
      desc:'Premium nyjer seed for goldfinches and other finches.', ingredients:'100% nyjer seed.' },
    { id:'oxbow-rabbit', name:'Essentials Adult Rabbit Food (10 lb)', brand:'oxbow', pet:'rabbit', type:'Food', sub:'Pellets & Food', img:P+'oxbow-rabbit.png',
      sizes:[['5 lb',14.99],['10 lb',24.99]], rating:4.9, reviews:57, best:12, subscribe:true, ship:true,
      desc:'Timothy-based uniform pellets for adult rabbits, vet recommended.', ingredients:'Timothy grass meal, soybean hulls, wheat middlings, soybean meal, vitamins & minerals.' },
    { id:'oxbow-hay', name:'Western Timothy Hay (90 oz)', brand:'oxbow', pet:'rabbit', pets:['rabbit','guinea-pig'], type:'Hay & Bedding', sub:'Hay', img:P+'oxbow-hay.png',
      sizes:[['40 oz',11.99],['90 oz',19.99]], rating:4.7, reviews:26, subscribe:true, ship:true,
      desc:'Hand-selected timothy hay for rabbits, guinea pigs and chinchillas.', ingredients:'100% western timothy hay.' },

    /* ---- SAMPLE catalog: poultry & livestock ---- */
    { id:'barale-layer', name:'Layena 16% Layer Pellets', brand:'purina', pet:'chicken', type:'Feed', sub:'Layer Feed', img:P+'p-layer-pellets.png',
      sizes:[['25 lb',16.99],['50 lb',27.99]], rating:4.8, reviews:74, best:13, subscribe:true, ship:false, deliveryOnly:true, isNew:true,
      desc:'Complete layer feed with calcium and Omega-3 for strong shells and steady laying.', ingredients:'Ground corn, soybean meal, wheat middlings, calcium carbonate, vitamins & minerals.' },
    { id:'barale-scratch', name:'Scratch Grains', brand:'purina', pet:'chicken', type:'Feed', sub:'Scratch & Grains', img:P+'p-scratch-grains.png',
      sizes:[['10 lb',8.99],['40 lb',21.99]], rating:4.7, reviews:52, subscribe:true, ship:false, deliveryOnly:true,
      desc:'A cracked corn, wheat and milo treat blend that keeps the flock busy scratching.', ingredients:'Cracked corn, wheat, milo, barley.' },
    { id:'purina-cattle-mineral', name:'Wind and Rain All Season Mineral Tub', brand:'purina', pet:'cattle', type:'Health & Wellness', sub:'Minerals & Salt', img:P+'p-cattle-mineral.png',
      sizes:[['125 lb',89.99],['225 lb',149.99]], rating:4.8, reviews:29, subscribe:true, ship:false, deliveryOnly:true,
      desc:'Weather-resistant free-choice mineral that supports herd health on pasture.', ingredients:'Calcium carbonate, salt, dicalcium phosphate, magnesium oxide, trace minerals, vitamins A, D & E.' },
    { id:'standlee-alfalfa', name:'Premium Alfalfa Hay Bale', brand:'standlee', pet:'cattle', pets:['cattle','goat','sheep','horse'], type:'Hay & Bedding', sub:'Hay & Forage', img:P+'p-alfalfa.jpg', cover:true,
      sizes:[['Half bale',21.99],['Full bale',38.99]], rating:4.9, reviews:61, best:14, subscribe:true, ship:false, deliveryOnly:true,
      desc:'Leafy, high-protein alfalfa for cattle, goats, sheep and horses.', ingredients:'100% alfalfa hay.' },
    { id:'purina-goat', name:'Goat Feed All Lifestages', brand:'purina', pet:'goat', type:'Feed', sub:'Goat Feed', img:P+'p-goat-feed.png',
      sizes:[['25 lb',19.99],['50 lb',29.99]], rating:4.8, reviews:44, subscribe:true, ship:false, deliveryOnly:true, isNew:true,
      desc:'Balanced pelleted feed for dairy and meat goats at every life stage.', ingredients:'Alfalfa meal, wheat middlings, soybean meal, cane molasses, ammonium chloride, vitamins & minerals.' },
    { id:'purina-goat-block', name:'Farm to Herd Goat Goodness Block', brand:'purina', pet:'goat', type:'Treats & Chews', sub:'Treats', img:P+'p-goat-treat.png',
      sizes:[['Each',34.99]], rating:4.6, reviews:18, subscribe:false, ship:true,
      desc:'A tasty lick block goats love, with vitamins and minerals for everyday health.', ingredients:'Cane molasses, grain products, plant protein products, salt, vitamins & minerals.' },
    { id:'purina-sheep', name:'Lamb Grower 14% Sheep Feed', brand:'purina', pet:'sheep', type:'Feed', sub:'Sheep Feed', img:P+'p-sheep-pellets.png',
      sizes:[['50 lb',26.99]], rating:4.7, reviews:23, subscribe:true, ship:false, deliveryOnly:true,
      desc:'Complete pelleted feed for ewes and lambs, formulated without added copper.', ingredients:'Wheat middlings, soybean hulls, alfalfa meal, corn, molasses, ammonium chloride, vitamins & minerals.' },
    { id:'wf-salt-block', name:'Himalayan Salt Lick Block', brand:'western-feed', pet:'sheep', pets:['sheep','goat','cattle','horse'], type:'Health & Wellness', sub:'Minerals & Salt', img:P+'p-salt-block.jpg', cover:true,
      sizes:[['4 lb',4.99],['50 lb',12.99]], rating:4.8, reviews:37, subscribe:true, ship:false, deliveryOnly:true,
      desc:'Natural pink rock salt lick with a rope hole, for sheep, goats, cattle and horses.', ingredients:'Natural Himalayan rock salt with trace minerals.' },
    { id:'purina-pig', name:'Nature’s Match Grower-Finisher Pig Feed', brand:'purina', pet:'pig', type:'Feed', sub:'Pig Feed', img:P+'p-pig-feed.png',
      sizes:[['50 lb',24.99]], rating:4.7, reviews:26, subscribe:true, ship:false, deliveryOnly:true,
      desc:'Complete feed for growing pigs from 50 lb to market weight.', ingredients:'Ground corn, soybean meal, wheat middlings, calcium carbonate, lysine, vitamins & minerals.' },
    { id:'barale-corn', name:'Whole Corn', brand:'barale', pet:'pig', pets:['pig','chicken','cattle'], type:'Feed', sub:'Grains', img:P+'p-whole-corn.jpg', cover:true,
      sizes:[['50 lb',19.99]], rating:4.6, reviews:19, subscribe:true, ship:false, deliveryOnly:true,
      desc:'Clean, locally sourced whole corn for pigs, poultry and cattle.', ingredients:'100% whole yellow corn.' },

    /* ---- SAMPLE catalog: small animals ---- */
    { id:'oxbow-guinea', name:'Essentials Adult Guinea Pig Food', brand:'oxbow', pet:'guinea-pig', type:'Food', sub:'Pellets & Food', img:P+'p-guinea-pig-food.png',
      sizes:[['5 lb',15.99],['10 lb',26.99]], rating:4.9, reviews:48, best:15, subscribe:true, ship:true,
      desc:'Timothy-based pellets with stabilised vitamin C for adult guinea pigs.', ingredients:'Timothy grass meal, soybean hulls, wheat middlings, stabilised vitamin C, vitamins & minerals.' },
    { id:'wf-paper-bedding', name:'Pure Comfort Small Animal Bedding', brand:'oxbow', pet:'guinea-pig', pets:['guinea-pig','rabbit','hamster','gerbil','ferret'], type:'Hay & Bedding', sub:'Bedding', img:P+'p-paper-bedding.png',
      sizes:[['30 L',12.99],['60 L',21.99]], rating:4.7, reviews:33, subscribe:true, ship:true,
      desc:'Dust-free, absorbent paper bedding that controls odour for small animals.', ingredients:'Reclaimed natural paper fibre.' },
    { id:'kaytee-hamster', name:'Fiesta Hamster & Gerbil Food', brand:'kaytee', pet:'hamster', type:'Food', sub:'Food', img:P+'p-hamster-food.jpg',
      sizes:[['2 lb',7.99],['5 lb',14.99]], rating:4.6, reviews:27, subscribe:true, ship:true, isNew:true,
      desc:'Seed, grain and pellet blend with added vitamins for hamsters.', ingredients:'Millet, oats, sunflower seed, pellets (alfalfa, wheat), dried fruit, vitamins & minerals.' },
    { id:'wf-hamster-wheel', name:'Enriched Life Quiet Runner Wheel', brand:'oxbow', pet:'hamster', pets:['hamster','gerbil'], type:'Supplies', sub:'Wheels & Toys', img:P+'p-hamster-wheel.png',
      sizes:[['Medium',16.99],['Large',21.99]], rating:4.7, reviews:22, subscribe:false, ship:true,
      desc:'Quiet, solid-surface running wheel for hamsters and gerbils.', ingredients:'BPA-free plastic, steel axle.' },
    { id:'oxbow-gerbil', name:'Essentials Hamster & Gerbil Food', brand:'oxbow', pet:'gerbil', pets:['gerbil','hamster'], type:'Food', sub:'Food', img:P+'p-gerbil-food.png',
      sizes:[['1 lb',8.99],['2.5 lb',15.99]], rating:4.8, reviews:21, subscribe:true, ship:true,
      desc:'Uniform kibble that prevents selective feeding for hamsters and gerbils.', ingredients:'Timothy grass meal, oats, soybean hulls, wheat, vitamins & minerals.' },
    { id:'wf-chew-sticks', name:'Enriched Life Apple Stick Bundle', brand:'oxbow', pet:'gerbil', pets:['gerbil','hamster','rabbit','guinea-pig'], type:'Treats & Chews', sub:'Treats & Chews', img:P+'p-chew-sticks.png',
      sizes:[['100 g',5.99],['250 g',11.99]], rating:4.8, reviews:35, subscribe:true, ship:true,
      desc:'Natural apple wood sticks that keep small animal teeth healthy.', ingredients:'100% untreated apple wood.' },
    { id:'wf-ferret-food', name:'High-Protein Ferret Food', brand:'western-feed', pet:'ferret', type:'Food', sub:'Food', img:P+'p-ferret-food.jpg',
      sizes:[['4 lb',19.99],['7 lb',31.99]], rating:4.6, reviews:16, subscribe:true, ship:true,
      desc:'Grain-light kibble with animal protein for active ferrets.', ingredients:'Chicken meal, pea protein, chicken fat, egg product, taurine, vitamins & minerals.' },
    { id:'wf-ferret-hammock', name:'Enriched Life Fleece Hammock', brand:'oxbow', pet:'ferret', type:'Supplies', sub:'Beds & Hammocks', img:P+'p-ferret-hammock.png',
      sizes:[['Each',14.99]], rating:4.7, reviews:12, subscribe:false, ship:true, isNew:true,
      desc:'Soft fleece hammock that clips to any cage for a cosy nap spot.', ingredients:'Polyester fleece, metal clips.' }
  ],

  reviews: [
    { name:'Michelle R.', pet:'Rocky the Lab', text:'Local delivery was right on time and the driver even carried the 50 lb bags to my garage. Best feed store in Sacramento!', stars:5 },
    { name:'Daniel P.', pet:'Bella the Beagle', text:'The staff helped me find a food that finally agrees with my picky beagle. Friendly, knowledgeable people.', stars:5 },
    { name:'Karen S.', pet:'Luna & Milo', text:'I switched both my cats to Tuscan Natural on their recommendation, shiny coats and no more tummy issues.', stars:5 },
    { name:'Jim T.', pet:'Two quarter horses', text:'Family-run feel, fair prices, and they always have the hay I need. Curbside pickup is a lifesaver.', stars:5 },
    { name:'Alicia M.', pet:'Bunny named Pepper', text:'Great small-animal selection and they set up an autoship for Pepper’s hay. Never running out again.', stars:5 }
  ],

  posts: [
    { id:'switch-cat-food', date:'December 22, 2026', cat:'Dog & Cat', title:'How to Switch Your Cat to a New Food', img:PET+'cat.jpg',
      excerpt:'Cats can be picky. A slow, steady transition keeps tummies happy and bowls empty.',
      body:['Cats are creatures of habit, so a sudden food change can cause upset stomachs or a hunger strike.','Over 7 to 10 days, mix a little more of the new food into the old each day, starting at about a quarter. Keep fresh water available and watch the litter box for changes.','Not sure which food is right? Bring your questions to any of our three stores and our team will help you choose.'] },
    { id:'holiday-safety', date:'December 18, 2026', cat:'Dog & Cat', title:'Holiday Safety Tips for Dogs & Cats', img:PET+'dog.jpg',
      excerpt:'Tinsel, chocolate and lilies, what to keep out of paws’ reach this season.',
      body:['The holidays bring new smells and tempting treats. Keep chocolate, xylitol sweets, grapes and fatty leftovers off the table edge.','Cats love tinsel and ribbon, which can cause intestinal blockages. Lilies are highly toxic to cats, choose pet-safe arrangements.','Give pets a quiet room during gatherings and keep tags and microchips up to date. Our shot clinics also offer microchipping every weekend.'] },
    { id:'senior-horse', date:'December 10, 2026', cat:'Equine', title:'Feeding the Senior Horse', img:PET+'horse.jpg',
      excerpt:'When teeth and digestion change, a complete senior feed can keep condition on.',
      body:['As horses age, dental wear and reduced digestive efficiency make it harder to hold weight on hay alone.','A complete senior feed provides fiber in an easy-to-chew form. Split meals into smaller feedings and monitor body condition monthly.','Ask our equine team about soaking pellets for horses with significant dental issues.'] },
    { id:'backyard-birds', date:'December 2, 2026', cat:'Wildlife', title:'Bringing Winter Birds to Your Backyard', img:PET+'wildlife.jpg',
      excerpt:'The right seed, a fresh water source and a little cover make all the difference.',
      body:['Black oil sunflower is the single best seed for attracting the widest variety of birds.','Add nyjer for finches, suet for woodpeckers, and keep feeders clean to prevent disease.','A heated bird bath is one of the most valuable things you can offer wildlife in winter.'] }
  ]
};
