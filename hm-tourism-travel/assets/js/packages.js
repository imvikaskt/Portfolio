/* Companies shown in the cab section. Add only companies you really work with:
   const CLIENTS = ["HCL", "Wipro", "Next company"]; */
const CLIENTS = ["HCL", "Wipro"];

/* All packages live here. Edit, add or remove an entry and the home page updates itself.
   img = file name in assets/img without .webp, plan = one line for each day.
   Add price:"₹6,999" to an entry to show a price on its card. */
const PACKAGES = [
  {region:"Himachal", title:"Kasol and Kheerganga", nights:2, days:3, img:"kasol", route:"Kasol, Manikaran, Kheerganga",
   plan:["Overnight drive from Delhi, reach Kasol, riverside walk and cafés","Trek to Kheerganga, hot spring and mountain views","Trek down, visit Manikaran Sahib, drive back to Delhi"]},
  {region:"Uttarakhand", title:"Kedarnath Yatra", nights:4, days:5, img:"kedarnath", route:"Haridwar, Guptkashi, Gaurikund, Kedarnath",
   plan:["Delhi to Guptkashi by road","Drive to Gaurikund and trek to Kedarnath","Morning darshan, trek down to Gaurikund","Drive to Rishikesh, Ganga aarti","Rishikesh to Delhi"]},
  {region:"Nepal", title:"Kathmandu and Pokhara", nights:5, days:6, img:"kathmandu", route:"Kathmandu, Pokhara, Sarangkot",
   plan:["Arrive in Kathmandu, evening in Thamel","Pashupatinath, Boudhanath and Swayambhunath","Drive to Pokhara along the Trishuli river","Sarangkot sunrise, Phewa Lake boating, Davis Falls","Drive back to Kathmandu, free evening","Departure from Kathmandu"]},
  {region:"Himachal", title:"Shimla and Manali", nights:5, days:6, img:"shimla", route:"Shimla, Kufri, Kullu, Manali, Solang",
   plan:["Delhi to Shimla by road","Kufri, Mall Road and The Ridge","Shimla to Manali through Kullu valley","Solang Valley and Atal Tunnel, subject to weather","Hadimba Temple, Vashisht and Old Manali","Manali to Delhi"]},
  {region:"Uttarakhand", title:"Nainital weekend", nights:2, days:3, img:"nainital", route:"Nainital, Bhimtal, Sattal",
   plan:["Delhi to Nainital, evening on Mall Road","Naini Lake boating, Bhimtal, Sattal and Naukuchiatal","Naina Devi Temple, drive back to Delhi"]},
  {region:"Himachal", title:"Spiti Valley circuit", nights:6, days:7, img:"spiti", route:"Shimla, Kalpa, Tabo, Kaza, Chandratal",
   plan:["Delhi to Shimla or Narkanda","Drive to Kalpa in Kinnaur","Kalpa to Tabo through Nako","Dhankar Monastery and on to Kaza","Key Monastery, Kibber, Langza and Hikkim","Kaza to Chandratal and Manali, when the pass is open","Manali to Delhi"]},
  {region:"Delhi", title:"Delhi city stay", nights:1, days:2, img:"redfort", route:"Red Fort, Jama Masjid, Humayun's Tomb, Qutub Minar",
   plan:["Red Fort, Jama Masjid, Chandni Chowk and India Gate","Humayun's Tomb, Lotus Temple and Qutub Minar, then drop"]},
  {region:"Uttarakhand", title:"Rishikesh and Mussoorie", nights:2, days:3, img:"rishikesh", route:"Haridwar, Rishikesh, Mussoorie",
   plan:["Delhi to Rishikesh, evening Ganga aarti","River rafting in season, then drive to Mussoorie","Kempty Falls and Mall Road, drive back to Delhi"]},
  {region:"Nepal", title:"Pokhara and Annapurna foothills", nights:4, days:5, img:"annapurna", route:"Pokhara, Dhampus, Australian Camp",
   plan:["Arrive in Pokhara, lakeside evening","Drive and short hike to Dhampus","Australian Camp sunrise, return to Pokhara","Sarangkot, World Peace Pagoda and Phewa Lake","Departure from Pokhara"]},
  {region:"Himachal", title:"McLeodganj and Triund", nights:2, days:3, img:"triund", route:"Dharamshala, McLeodganj, Triund",
   plan:["Overnight drive from Delhi, explore McLeodganj","Triund trek with Dhauladhar views","Bhagsu waterfall and Dalai Lama Temple, drive back"]},
  {region:"Uttarakhand", title:"Char Dham Yatra", nights:9, days:10, img:"badrinath", route:"Yamunotri, Gangotri, Kedarnath, Badrinath",
   plan:["Delhi to Haridwar","Haridwar to Barkot","Yamunotri darshan","Barkot to Uttarkashi","Gangotri darshan","Uttarkashi to Guptkashi","Trek to Kedarnath","Return from Kedarnath to Guptkashi","Badrinath darshan and Mana village","Drive back to Haridwar and Delhi"]},
  {region:"Himachal", title:"Jibhi and Tirthan Valley", nights:2, days:3, img:"tirthan", route:"Jibhi, Jalori Pass, Tirthan",
   plan:["Overnight drive from Delhi, Jibhi waterfall","Jalori Pass and Serolsar Lake walk","Tirthan riverside morning, drive back to Delhi"]},
  {region:"Uttarakhand", title:"Chopta and Tungnath", nights:3, days:4, img:"chopta", route:"Rishikesh, Devprayag, Chopta, Tungnath",
   plan:["Delhi to Chopta through Devprayag","Tungnath and Chandrashila trek","Deoria Tal, then drive to Rishikesh","Rishikesh to Delhi"]},
  {region:"Uttarakhand", title:"Valley of Flowers", nights:5, days:6, img:"flowers", route:"Joshimath, Ghangaria, Hemkund Sahib",
   plan:["Delhi to Joshimath","Drive to Govindghat, trek to Ghangaria","Valley of Flowers day trek","Hemkund Sahib day trek","Trek down and drive to Rudraprayag","Drive back to Delhi"]},
  {region:"Delhi", title:"Delhi in one day", nights:0, days:1, img:"humayun", route:"India Gate, Humayun's Tomb, Lotus Temple, Qutub Minar",
   plan:["Full-day sightseeing by cab with pick-up and drop in Delhi NCR"]}
];
