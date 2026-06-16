// Home / page section content — ported from Laravel SectionSeeder.
// Image URLs localized to /images/*. Each export maps to a section component.

export const hero = {
  badge: 'Highly Rated Personal Injury Firm',
  line1: 'Injured?',
  line2: 'We Fight To',
  line3: 'Win Your Case.',
  paragraph:
    'Aggressive, relentless representation for personal injury victims. The insurance companies have armies of lawyers. Now, so do you. You pay nothing unless we win.',
  ctaText: 'Free Consultation',
  ctaUrl: '/contact-us',
  phone: '(281) 270-9529',
  phoneRaw: '12812709529',
};

export const trustSignals = {
  stats: [
    { type: 'stars', label: 'Client Rating', value: '5.0/5.0' },
    { type: 'badge', image: '/images/badge-texas-trial-lawyers.png', alt: 'Texas Trial Lawyers Association' },
    { type: 'badge', image: '/images/badge-state-bar-texas.png', alt: 'State Bar of Texas' },
    { type: 'badge', image: '/images/badge-texas-mediator.png', alt: 'Texas Mediator Credentialing Association' },
  ] as Array<{
    type: 'stars' | 'counter' | 'badge';
    label?: string;
    value?: string;
    counterSuffix?: string;
    counterTarget?: number;
    image?: string;
    alt?: string;
  }>,
};

export const firmOverview = {
  imageUrl: '/images/firm-attorney.jpg',
  imageAlt: "Aladdin's Law Firm Attorney",
  accentLabel: 'Millions',
  accentSublabel: 'Recovered',
  heading: 'Houston Personal Injury Attorney',
  subheading: "Aladdin's Law Firm",
  body:
    "<p>Aladdin&#039;s Law Firm proudly serves the Greater Houston area, standing up for those who have suffered life-altering injuries or the devastating loss of a loved one due to someone else&#039;s negligence. We focus exclusively on serious personal injury and wrongful death cases across Texas.</p><p></p><p>At Aladdin&#039;s Law Firm, you&#039;re not just hiring a lawyer — you&#039;re gaining a dedicated legal team that sees your case, your pain, and your future.</p>",
  ctaText: 'Start Your Case Today',
  ctaUrl: '/contact-us',
};

export const whyChooseUs = {
  imageUrl: '/images/texas-genie.png',
  imageAlt: "The Texas Genie — Aladdin's Law Firm",
  kicker: "Why Choose Aladdin's Law Firm",
  line1: 'Demand Justice.',
  line2: 'Demand The Best.',
  paragraph:
    "After a devastating accident, choosing the right law firm is the most important decision you will make. We don't just settle cases; we go to war for our clients to ensure maximum compensation.",
  features: [
    {
      icon: 'fa-check',
      title: 'No Win, No Fee Guarantee',
      desc: 'You pay absolutely nothing out of pocket. We only get paid if we secure a settlement or verdict for you.',
    },
    {
      icon: 'fa-clock',
      title: 'Available 24/7 For You',
      desc: "Accidents don't happen on a schedule. Our legal team is available around the clock to take your call and start working on your case instantly.",
    },
    {
      icon: 'fa-gavel',
      title: 'High-Quality Representation That Insurance Respects',
      desc: "We're not a volume firm—we're a results-driven firm. Insurance companies know we demand maximum compensation, and we back it up.",
    },
  ],
  ctaText: 'Meet Our Team',
  ctaUrl: '/our-team',
};

export const urgency = {
  kicker: 'HERE IS WHAT MOST PEOPLE GET WRONG',
  headingMain: 'The Moment You Get Hurt, The Clock Starts.',
  headingGold: 'For Both Sides.',
  paragraph:
    "The insurance company's job is to pay you as little as possible. They have adjusters, lawyers, and investigators working your case before you've even left the hospital. Most accident victims do not realize this — and that gap costs them thousands of dollars.",
  cards: [
    {
      icon: 'fa-stopwatch',
      title: 'Evidence Disappears Fast',
      desc: 'Skid marks fade. Surveillance footage gets overwritten. Witnesses forget details. Every day you wait without legal representation is a day evidence disappears that could have won your case.',
    },
    {
      icon: 'fa-clipboard-list',
      title: 'Adjusters Are Not Your Friend',
      desc: 'When the insurance adjuster calls to "check in," they are gathering information to use against your claim. A recorded statement made without an attorney can significantly reduce or eliminate what you recover.',
    },
    {
      icon: 'fa-money-bill-transfer',
      title: 'Quick Settlements Are Lowball Offers',
      desc: 'Insurance companies offer fast settlements for one reason: they know the full value of your claim is much higher. Once you accept, you cannot go back. Many victims realize too late they settled for a fraction of what they deserved.',
    },
    {
      icon: 'fa-scale-balanced',
      title: 'Not All Attorneys Are Equal',
      desc: 'Volume firms process hundreds of cases at once. Your case becomes a number. A Board-Certified trial attorney who personally works your case changes the outcome because insurance companies know who they are dealing with.',
    },
  ],
};

export const results = {
  headingMain: 'Record-Breaking',
  headingGold: 'Results',
  paragraph:
    'Numbers speak louder than words. We have a proven track record of securing life-changing settlements and verdicts for our clients.',
  results: [
    {
      amount: 1000000,
      label: 'Car Accident',
      desc: '"Recovered for a client whose claim was initially denied by the insurance company. Through aggressive advocacy and strategic pressure, we secured a full seven-figure recovery."',
      isLandmark: true,
    },
    {
      amount: 250000,
      label: 'Car Accident',
      desc: '"Recovered for a client injured in a collision after building a strong case and refusing to accept an undervalued offer."',
      isLandmark: false,
    },
    {
      amount: 100000,
      label: 'Car Accident',
      desc: 'Recovered for a client injured in an accident, ensuring full compensation under the available coverage.',
      isLandmark: false,
    },
  ],
};

export const soundFamiliar = {
  kicker: 'Sound Familiar?',
  headingMain: 'If You Are In This Situation Right Now,',
  headingGold: 'You Are Not Alone.',
  ctaText: 'Get A Free Case Review Now',
  ctaUrl: '/contact-us',
  painPoints: [
    {
      emoji: '😨',
      title: 'The Insurance Company Keeps Calling Me',
      desc: 'You do not know what to say and you are afraid saying the wrong thing will hurt your case.',
      footer: 'OUR TEAM HANDLES ALL OF IT FOR YOU.',
    },
    {
      emoji: '🏥',
      title: 'My Medical Bills Are Piling Up',
      desc: 'You are hurt, out of work, and watching bills stack up with no clear path to recovery.',
      footer: 'WE PURSUE EVERY DOLLAR YOU ARE OWED.',
    },
    {
      emoji: '😩',
      title: 'They Offered Me Way Less Than I Expected',
      desc: 'The first offer felt like an insult. You know your injuries are worth more but you do not know how to fight back.',
      footer: 'OUR TRIAL REPUTATION CHANGES THE NUMBER.',
    },
    {
      emoji: '🤷',
      title: 'I Do Not Know If I Even Have A Case',
      desc: 'You are not sure if what happened to you qualifies, or if hiring a lawyer is even worth it.',
      footer: 'FREE CASE REVIEW TELLS YOU IN 60 SECONDS.',
    },
  ],
};

export const ctaBanner = {
  heading: "Don't let insurance companies dictate your future.",
  paragraph:
    'Time is critical in personal injury cases. Evidence disappears and strict deadlines apply. Speak directly with a top rated attorney today.',
  phone: '(281) 270-9529',
  phoneRaw: '12812709529',
  ctaText: 'Get Free Case Review',
  ctaUrl: '/contact-us',
};

export const freeCaseEvaluation = {
  headingMain: 'Free Case',
  headingGold: 'Evaluation',
};

export const practiceAreas = {
  preHeading: 'What We Handle',
  headingMain: 'Our',
  headingGold: 'Practice Areas',
  paragraph:
    'We specialize exclusively in severe injury and wrongful death cases. We have the resources, experience, and tenacity to take on big insurance companies and win.',
  ctaText: 'Free Case Evaluation',
  ctaUrl: '/contact-us',
  areas: [
    { url: '/car-accident', icon: 'fa-car-burst', title: 'Car Accidents', excerpt: 'Aggressive representation to maximize your compensation after a severe auto collision.', featured: false },
    { url: '/truck-accidents', icon: 'fa-truck-fast', title: 'Truck Accidents', excerpt: 'Holding commercial trucking companies accountable for devastating injuries and negligence.', featured: true },
    { url: '/motorcycle-accidents', icon: 'fa-motorcycle', title: 'Motorcycle Accidents', excerpt: 'Protecting the rights of riders suffering from catastrophic injuries due to careless drivers.', featured: false },
    { url: '/wrongful-death', icon: 'fa-scale-balanced', title: 'Wrongful Death', excerpt: 'Compassionate yet fierce legal support for families who have lost a loved one unjustly.', featured: false },
    { url: '/uber-lyft-accidents', icon: 'fa-taxi', title: 'Uber & Lyft Accidents', excerpt: 'Navigating complex rideshare insurance policies to ensure you get full compensation.', featured: false },
    { url: '/burn-injuries', icon: 'fa-fire', title: 'Burn Injuries', excerpt: 'Securing lifelong care and damages for victims of severe thermal, chemical, or electrical burns.', featured: false },
    { url: '/premises-liability', icon: 'fa-building-shield', title: 'Premises Liability', excerpt: 'Holding property owners accountable for slip and falls, inadequate security, and hazards.', featured: false },
  ],
};

export const blogCards = {
  preHeading: 'Latest News',
  headingMain: 'Our',
  headingGold: 'Legal Blog',
  paragraph:
    'Stay informed about your rights and recent developments in personal injury law in Texas.',
  ctaText: 'View All Posts',
  ctaUrl: '/blog',
  postsPerPage: 3,
};

export const getInTouch = {
  heading: 'Get In Touch',
  paragraph:
    'We offer a 100% free, confidential case evaluation. If you or a loved one has been injured, reach out immediately.',
  contactInfo: [
    { icon: 'fa-location-dot', title: 'Houston Office', line1: '2500 West Loop South, Suite 518', line2: 'Houston, Texas 77027', url: null as string | null },
    { icon: 'fa-phone', title: 'Call Us 24/7', line1: '(281) 270-9529', line2: null, url: 'tel:2812709529' },
    { icon: 'fa-envelope', title: 'Email Us', line1: 'info@alauddinslawfirm.com', line2: null, url: 'mailto:info@alauddinslawfirm.com' },
  ],
  formHeading: 'Send Us A Message',
  formSubheading: 'Available 24/7. We respond within 15 minutes.',
  formButtonText: 'REQUEST FREE EVALUATION',
};
