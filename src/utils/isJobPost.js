// Signs of a job post in English, Bangla and Bangla written in English letters.
// Each one counts once, however often it appears
const SIGNS = [
  // Says outright that someone is being hired
  [3, /\b(we('| a)?re|is|are|now|currently|urgent(ly)?) (now |currently |urgently |actively )?(hiring|recruiting)\b|\bhiring (for|an?|now|alert)\b|#hiring|\burgent hiring\b/],
  [3, /\b(job|career) (opening|opportunity|vacanc(y|ies)|circular|description|title|summary|responsibilities|requirements|location|type|nature|context)\b|\bvacanc(y|ies)\b|\bopen (position|role)s?\b|\bopenings? for\b|\b(invites?|inviting) applications?\b|\bwalk[- ]in interview\b/],
  [3, /\b(send|submit|drop|share|email|forward|mail)\b.{0,30}\b(cv|resume|résumé)s?\b|\b(cv|resume)s? (to|at)\b|\bapply (now|here|by|via|before|through|at|online|link)\b|\bhow to apply\b|\bapplication deadline\b/],
  [3, /\b(looking|searching) for (an? |some )?([\w+#./-]+ ){0,5}(to join|who|with)\b|\bjoin (our|the) ([\w-]+ ){0,3}team\b|\babout the (job|role)\b/],
  [3, /নিয়োগ|চাকরির (সুযোগ|বিজ্ঞপ্তি)|(নেওয়া|নেয়া) হবে|নিচ্ছি|জনবল|পদের নাম|(সিভি|জীবনবৃত্তান্ত|রিজিউমে).{0,30}(পাঠা|জমা|মেইল|ইমেইল|দিন)|আবেদন (করুন|করতে|পাঠা|এর শেষ|লিংক)|আবেদনের/],
  [3, /\b(niyog|niog|lok (nibo|neya|lagbe)|cv (pathan|pathao|din|den|send)|abedon)\b/],

  // Common in job posts, but in other posts too, so other signs can outweigh them
  [1, /\b(needs?|needed|wanted|required|require|vacant|available position|we want an?)\b|প্রয়োজন|আবশ্যক|দরকার|লাগবে|চাই|\b(lagbe|dorkar)\b/],

  [1, /\b(salary|stipend|remuneration|compensation|ctc|lpa|negotiable|(good|competitive) pay|paid|(per|a) (day|month|hour|year)|\/month|bdt|tk|taka)\b|বেতন|\bbeton\b/],
  [1, /\b(responsibilities|duties|requirements?|qualifications?|must[- ]have|nice to have|what you('ll| will) do|key skills|skills required|required skills)\b|দায়িত্ব|যোগ্যতা|দক্ষতা/],
  [1, /\b\d+\s*(\+|-|–|to)?\s*\d*\s*(years?|yrs?)\b|\byears? of experience\b|\bexperience (in|with|required|needed)\b|\b(freshers?|graduates?|cgpa|portfolio|references)\b|অভিজ্ঞতা|ovigg?ota/],
  [1, /\b(full|part)[- ]?time\b|\b(remote|on-?site|hybrid|contract(ual)?|freelance|permanent|intern(ship)?|work from home|wfh|(night|day|morning|rotating|weekend) shifts?|flexible hours)\b|ফুল ?টাইম|পার্ট ?টাইম|ইন্টার্ন/],
  [1, /\b(deadline|apply|applicants?|candidates?|cv|resume|interview)\b|শেষ তারিখ|আবেদন|প্রার্থী|সিভি/],
  [1, /\b(developer|dev|engineer|designer|manager|officer|executive|accountant|analyst|teacher|lecturer|assistant|specialist|technician|driver|nurse|sales(man|person)?|marketer|editor|writer|receptionist|cashier|chef|cook|waiter|supervisor|coordinator|consultant|representative|programmer|operator|guard|maid|cleaner|electrician|plumber|intern|tutor|trainee|nanny|pharmacist|doctor|lawyer|architect|strategist|photographer|recruiter|artist|scientist|administrator|director|barista|tailor|rider|helper|staff|stylist|surveyor|welder|mechanic|qa|sqa|seo|hr)s?\b|কর্মকর্তা|কর্মী|টিউটর|ওয়েটার|সেলসম্যান|ডাক্তার|নার্স|কর্মচারী|সহকারী|শিক্ষক|ম্যানেজার|ডেভেলপার|ইঞ্জিনিয়ার|ডিজাইনার|এক্সিকিউটিভ|অফিসার|ড্রাইভার/],
  [1, /\b(hiring|recruit(ing|ment)?|position|job|role|chakri)\b|চাকরি/],
  [1, /\S+@\S+\.\S+/],
  [1, /\b(festival bonus|provident fund|health insurance|paid leave|annual leave|benefits|working hours|office hours?)\b|বোনাস|সুযোগ-সুবিধা/],

  // Other kinds of posts that share words with job posts
  [-2, /\b(rent|to-?let|sqft|recipe|birthday|blood|lost|weather|match|tickets|webinar|congratulations|congrats|grateful|otp|anyone|recommend(ation)?s?|suggestions?|pray|news)\b|\b(how|what|why|where|when) (do|does|is|are|can|should)\b|রক্ত|জন্মদিন|মোবারক|বাসা ভাড়া|দোয়া/],

  // Someone looking for work or sharing news of a new job, or something for sale
  [-4, /\bopen to work\b|#opentowork|\bi('m| am) (currently |actively )?(looking|searching) for (an? )?([\w-]+ ){0,4}(job|role|position|opportunit(y|ies)|work)\b|\b(hire me|any leads)\b|\b(started|starting) (a |my )?new (job|position|role)\b|চাকরি (খুঁজছি|দরকার আমার)/],
  [-3, /\b(for sale|buy now|order now|discount|free delivery|cash on delivery|% off|enroll|admission|register now|limited seats)\b|বিক্রি|ডিসকাউন্ট|অর্ডার করুন|ভর্তি চলছে|ডেলিভারি/],
];

// Low on purpose: stopping a real job post is worse than sending Gemini one that is not
const ENOUGH = 1;

/** A free check that text looks like a job post, so that Gemini is only used on those. */
export default (post) => {
  const text = post
    .normalize('NFC')
    .toLowerCase()
    .replace(/’/g, "'")
    // A link says nothing about the post itself
    .replace(/(https?:\/\/|www\.)\S+/g, ' ')
    .replace(/\s+/g, ' ');
  const score = SIGNS.reduce((sum, [points, sign]) => (sign.test(text) ? sum + points : sum), 0);
  return score >= ENOUGH;
};
