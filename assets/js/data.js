/* Content for Mise Studio. */
window.MISE_DATA = {
  /* Banner background images. Put your files in assets/images/banners/ and set the paths here.
     'default' is used on every page that has no entry in 'pages'. Leave a path empty ('') for no image.
     Page keys: home2, about, classes, class-detail, workshops, pricing, contact, blog, availability, booking, confirmation, chef-details, 404, coming-soon */
  banners: {
    default: 'assets/images/banners/default.jpg',
    pages: {
      home2: 'assets/images/banners/home2.jpg',
      about: 'assets/images/banners/about.jpg',
      classes: 'assets/images/banners/classes.jpg',
      'class-details': 'assets/images/banners/class-detail.jpg',
      workshops: 'assets/images/banners/workshops.jpg',
      pricing: 'assets/images/banners/pricing.jpg',
      contact: 'assets/images/banners/contact.jpg',
      blog: 'assets/images/banners/blog.jpg',
      'blog-details': 'assets/images/banners/blog.jpg',
      availability: 'assets/images/banners/availability.jpg',
      booking: 'assets/images/banners/booking.jpg',
      confirmation: 'assets/images/banners/confirmation.jpg',
      'chef-details': 'assets/images/banners/chef-details.jpg',
      '404': 'assets/images/banners/404.jpg',
      'coming-soon': 'assets/images/banners/coming-soon.jpg'
    }
  },

  classes: [
    {id:1,title:'The Pasta Table',cuisine:'Italian',level:'Beginner',chef:'Emily Carter',duration:150,date:'2026-12-05',time:'10:30 AM',price:3200,seats:5,description:'Mix, knead, roll and shape fresh pasta before sitting down to enjoy the table you made.',image:'assets/images/classes/pasta-table.jpg'},
    {id:2,title:'A North Indian Thali',cuisine:'Indian',level:'Intermediate',chef:'Sophia Bennett',duration:180,date:'2026-12-06',time:'2:00 PM',price:3600,seats:3,description:'Build a balanced thali with layered spices, seasonal sides and confident tempering.',image:'assets/images/classes/north-indian-thali.jpg'},
    {id:3,title:'The Art of Sourdough',cuisine:'Baking',level:'Beginner',chef:'Jack Thompson',duration:210,date:'2026-12-12',time:'9:30 AM',price:3900,seats:7,description:'Understand starters, fermentation and shaping in a generous, flour-dusted session.',image:'assets/images/classes/art-of-sourdough.jpg'},
    {id:4,title:'Sushi, Simply',cuisine:'Japanese',level:'Intermediate',chef:'Ryan Mitchell',duration:165,date:'2026-12-13',time:'11:00 AM',price:4200,seats:4,description:'Learn seasoned rice, knife work and the calm rhythm of rolling maki by hand.',image:'assets/images/classes/sushi-simply.jpg'},
    {id:5,title:'Thai Market Kitchen',cuisine:'Thai',level:'All Levels',chef:'Chef Nira',duration:150,date:'2026-12-19',time:'4:00 PM',price:3400,seats:6,description:'Taste, balance and build a fragrant menu inspired by the energy of a Thai market.',image:'assets/images/classes/thai-market-kitchen.jpg'},
    {id:6,title:'French Bistro at Home',cuisine:'French',level:'Advanced',chef:'Jack Thompson',duration:240,date:'2026-12-20',time:'10:00 AM',price:4800,seats:2,description:'A slower masterclass in sauces, crisp textures and a beautifully timed bistro plate.',image:'assets/images/classes/french-bistro-at-home.jpg'},
    {id:7,title:'Little Mexican Feast',cuisine:'Mexican',level:'Beginner',chef:'Emily Carter',duration:135,date:'2026-12-26',time:'11:30 AM',price:3000,seats:8,description:'Make tortillas from scratch and layer bright salsas, char and fresh herbs.',image:'assets/images/classes/little-mexican-feast.jpg'},
    {id:8,title:'Plant-Forward Plates',cuisine:'Vegetarian',level:'All Levels',chef:'Sophia Bennett',duration:150,date:'2026-12-27',time:'3:00 PM',price:3300,seats:5,description:'A practical, flavour-first class for making vegetables the centre of the plate.',image:'assets/images/classes/plant-forward-plates.jpg'}
  ],
  chefs: [
    {name:'Emily Carter',role:'Head of Culinary Learning',specialty:'Italian & seasonal cooking',years:'12 years in the kitchen',image:'assets/images/chefs/amara-iyer.jpg',bio:'Emily teaches with curiosity, calm and a belief that good technique should make cooking feel more joyful.'},
    {name:'Sophia Bennett',role:'Chef Educator',specialty:'Indian regional cooking',years:'10 years of teaching',image:'assets/images/chefs/devika-rao.jpg',bio:'Sophia brings regional food stories to the table, making spice, texture and timing feel approachable.'},
    {name:'Jack Thompson',role:'Bread & Pastry Lead',specialty:'French baking',years:'15 years of craft',image:'assets/images/chefs/louis-martin.jpg',bio:'Jack loves the small rituals of baking and helps students understand the why behind every step.'},
    {name:'Ryan Mitchell',role:'Guest Instructor',specialty:'Japanese home cooking',years:'9 years of practice',image:'assets/images/chefs/kenji-sato.jpg',bio:'Ryan teaches precision without pressure, inviting students to slow down and notice the details.'}
  ],
  recipes: [
    {title:'Sunday tomato sugo',category:'Italian',level:'Beginner',time:'45 min',image:'assets/images/recipes/sunday-tomato-sugo.jpg'},
    {title:'Golden turmeric dal',category:'Indian',level:'Beginner',time:'35 min',image:'assets/images/recipes/golden-turmeric-dal.jpg'},
    {title:'Sesame miso greens',category:'Japanese',level:'Intermediate',time:'20 min',image:'assets/images/recipes/sesame-miso-greens.jpg'},
    {title:'Olive oil focaccia',category:'Baking',level:'Intermediate',time:'3 hrs',image:'assets/images/recipes/olive-oil-focaccia.jpg'}
  ],
  blogs: [
    {title:'The quiet confidence of a good knife',category:'Technique',date:'Nov 18, 2026',time:'5 min read',image:'assets/images/blog/quiet-confidence-good-knife.jpg'},
    {title:'What your dough is trying to tell you',category:'Baking',date:'Nov 10, 2026',time:'7 min read',image:'assets/images/blog/what-your-dough-is-telling-you.jpg'},
    {title:'A better way to build a weeknight bowl',category:'Everyday cooking',date:'Oct 29, 2026',time:'4 min read',image:'assets/images/blog/weeknight-bowl.jpg'}
  ]
};