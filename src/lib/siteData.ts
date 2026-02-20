export const siteData = {
  businessName: "Cassidy's Paw Services",
  tagline: "Loving, Reliable Pet Care in Tyler, Texas",
  phone: "(903) 805-2967",
  phoneHref: "tel:+19038052967",
  location: "Tyler, Texas",
  serviceArea: "Tyler, TX and nearby areas",
  availability: "Available 24 Hours",
  email: "",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const trustBadges = [
  {
    icon: "shield",
    label: "CPR & First Aid Certified",
  },
  {
    icon: "clinic",
    label: "Vet Clinic Experience",
  },
  {
    icon: "heart",
    label: "Woman Owned",
  },
  {
    icon: "clock",
    label: "Available 24 Hours",
  },
];

export const safetyReasons = [
  {
    icon: "shield",
    title: "CPR & First Aid Certified",
    description: "Trained and prepared for emergencies, so your pet is always in safe hands.",
  },
  {
    icon: "clinic",
    title: "5 Years Hands-On Vet Clinic Experience",
    description: "Real medical-setting experience caring for animals of all sizes and temperaments.",
  },
  {
    icon: "calendar",
    title: "4 Years Dedicated Pet Sitting",
    description: "Hundreds of visits with dogs and cats — building trust one pet at a time.",
  },
  {
    icon: "camera",
    title: "Photo Updates During Visits",
    description: "You'll get photos and notes so you always know your pet is happy.",
  },
  {
    icon: "heart",
    title: "Gentle, One-on-One Attention",
    description: "No assembly lines. Every pet gets calm, focused, personal care.",
  },
];

export interface ServiceData {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  included: string[];
  goodFit: string[];
  whatToExpect: string;
  imagePlaceholder: string;
  imageSrc: string;
  imageFolder: string;
}

export const services: ServiceData[] = [
  {
    slug: "pet-sitting",
    title: "Pet Sitting",
    shortDescription:
      "Calm, loving in-home visits so your pets stay relaxed in the place they feel safest — home.",
    description:
      "Whether you're at work, traveling, or just need an extra hand, your pets will receive attentive, caring visits right in their own home. Familiar surroundings mean less stress and more tail wags.",
    included: [
      "Feeding and fresh water",
      "Playtime and companionship",
      "Medication administration if needed",
      "Potty breaks and clean-up",
      "Photo and text updates",
    ],
    goodFit: [
      "Pet owners who travel or work long hours",
      "Dogs or cats who prefer their own environment",
      "Senior pets who need gentle, consistent care",
      "Multi-pet households",
    ],
    whatToExpect:
      "After a quick meet-and-greet to learn about your pet's routine, each visit includes dedicated one-on-one time. You'll receive updates so you always know your pet is happy and safe.",
    imagePlaceholder: "Pet sitting: Cassidy caring for dog at home",
    imageSrc: "/images/dogs/dog6.jpg",
    imageFolder: "dogs",
  },
  {
    slug: "dog-walking",
    title: "Dog Walking",
    shortDescription:
      "Consistent walks tailored to your dog's pace and personality — rain or shine.",
    description:
      "A good walk does wonders for your dog's health and mood. Consistent, caring walks tailored to your dog's pace and personality — rain or shine.",
    included: [
      "Leashed neighborhood walks",
      "Paced to your dog's needs",
      "Potty breaks included",
      "Fresh water provided",
      "Post-walk photo update",
    ],
    goodFit: [
      "Busy professionals who want their dog exercised during the day",
      "Dogs with energy to burn",
      "Puppies building leash skills",
      "Senior dogs who benefit from gentle, regular movement",
    ],
    whatToExpect:
      "Walks are scheduled at a time that works for you. Each session includes leash-up, a comfortable walk, a potty break, and a quick check-in photo so you can see that happy face.",
    imagePlaceholder: "Dog walking: Dog on leash in neighborhood",
    imageSrc: "/images/dogs/dog5.jpg",
    imageFolder: "dogs",
  },
  {
    slug: "paw-spa",
    title: "Paw Spa",
    shortDescription:
      "Gentle baths, nail trims, and ear cleaning — done patiently and at your pet's pace.",
    description:
      "A relaxing grooming experience focused on comfort and cleanliness. No rushed assembly lines — just patient, hands-on care for your pet.",
    included: [
      "Bath with gentle, pet-safe shampoo",
      "Nail trimming",
      "Anal gland expression",
      "Ear cleaning",
    ],
    goodFit: [
      "Dogs due for a freshening up",
      "Pets who get anxious at busy grooming salons",
      "Owners who want a gentler, more personal experience",
      "Dogs with sensitive skin or ears",
    ],
    whatToExpect:
      "Each paw spa session is done at your pet's pace with patience and gentle handling. Ask about what's best for your pet — every animal is different, and services can be tailored to their comfort.",
    imagePlaceholder: "Paw spa: Dog being bathed",
    imageSrc: "/images/dogs/dog4.jpg",
    imageFolder: "spa",
  },
  {
    slug: "pet-waste-removal",
    title: "Pet Waste Removal",
    shortDescription:
      "A clean yard without the hassle — regular pickups that keep your outdoor space fresh.",
    description:
      "Nobody loves scooping the yard, and that's okay. Regular pet waste removal keeps your outdoor space clean, hygienic, and enjoyable for everyone — pets and people alike.",
    included: [
      "Thorough yard scooping",
      "Waste bagged and disposed of properly",
      "Yard deodorizing available as add-on",
      "Weekly, bi-weekly, or one-time scheduling",
    ],
    goodFit: [
      "Busy pet owners who want a clean yard without the hassle",
      "Multi-dog households",
      "Anyone preparing their yard for guests or events",
      "Rental property owners or landlords",
    ],
    whatToExpect:
      "We'll do a thorough sweep of your yard on a schedule that works for you. You can also add yard deodorizing for an extra-fresh outdoor space.",
    imagePlaceholder: "Clean yard: Fresh green lawn",
    imageSrc: "/images/dogs/dog8.jpg",
    imageFolder: "dogs",
  },
];

export const pawSpaPricing = [
  { label: "Small Dog", price: "$25" },
  { label: "Medium Dog", price: "$35" },
  { label: "Large Dog", price: "$45" },
  { label: "Cat (Any Size)", price: "$35" },
  { label: "Deshed Bath Add-On", price: "+$10" },
];

export const aboutContent = {
  intro:
    "Hi, I'm Cassidy — and taking care of pets isn't just what I do, it's what I love.",
  story:
    "With 5 years of hands-on experience working with pets at a veterinarian clinic and 4 years of dedicated pet sitting, I've built my services around one simple idea: your pet deserves the same love and attention you'd give them yourself. I started Cassidy's Paw Services because I wanted to offer something personal — care that's gentle, reliable, and built on real experience.",
  credentials: [
    "CPR & First Aid certified",
    "5 years of hands-on experience with pets at a veterinarian clinic",
    "4 years of pet sitting experience",
    "Woman owned and operated",
  ],
  closing:
    "Whether it's a daily walk, a cozy pet-sitting visit, or a gentle paw spa session, I treat every pet like family. I'd love to meet yours.",
};

export const howItWorks = [
  {
    step: 1,
    title: "Schedule",
    description:
      "Call or request a meet & greet — I'll answer questions and we'll pick a time.",
  },
  {
    step: 2,
    title: "Tell Me About Your Pet",
    description:
      "Share routines, preferences, and anything that helps your pet feel comfortable.",
  },
  {
    step: 3,
    title: "Relax — I've Got It",
    description:
      "I'll care for your pet like my own and keep you updated with photos and notes.",
  },
];
