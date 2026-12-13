/**
 * Real customer reviews, quoted verbatim (lightly trimmed with ellipses)
 * from the business's public Google reviews as displayed on their website.
 * No testimonials have been invented or altered in substance.
 */

export interface Review {
  name: string;
  source: string;
  text: string;
}

/** Longer list shown on the Reviews page. */
export const REVIEWS: Review[] = [
  {
    name: "Sandra Sibley",
    source: "Google",
    text: "Last night outside unit stopped working. Stayed up looking at reviews and decide to call CCS this morning. They were here within 2 hours. Brandon found the problem quickly and fixed the issue within 20 minutes and unit is up and running. So thankful. Will only use CCS from now on.",
  },
  {
    name: "Mark DeRose",
    source: "Google",
    text: "Great service. First time using them and Brandon was very helpful. Explained what the issue was and what was needed to fix it. No high pressure sales. Definitely use again.",
  },
  {
    name: "German Martinez",
    source: "Google",
    text: "Great experience, Brandon came out and started to troubleshoot and found the issue very fast. I like how he explained everything he found and his recommendations to fix the issue. I didn't feel pressured or like I was being lied to. I recommend them 100%.",
  },
  {
    name: "Liam McConnell",
    source: "Google",
    text: "I got this company's information from a friend that highly recommended I use them, and I see why. Pedro gives a fair and honest price. The job was completed promptly and exactly what I was looking for. It's a good company.",
  },
  {
    name: "Crystal Zeigler",
    source: "Google",
    text: "Had a really great experience with Cool Comfort Solutions! Brandon is a great tech. He explained the issue my unit had and it was promptly fixed! If you're looking for a company that's honest and puts their customers first, Cool Comfort is the place to call.",
  },
  {
    name: "Joshua Andreason",
    source: "Google",
    text: "Pedro Castro was recommended to me by a friend. He diagnosed my system fast and accurately… NEXT DAY, his crew and himself came out and upgraded my 2600 sq ft house to the much needed 5 ton variable speed unit along with all the components that needed to be upgraded. They were in and out before the day's end. Definitely recommend.",
  },
  {
    name: "Danielle Ponce",
    source: "Google",
    text: "I had the pleasure of meeting Brandon for my A/C tune-up. He was very polite and respectful. Showed up on time and got right to work. Gave me recommendations on things that need to be replaced. He was not pushy… I feel the change in the way my A/C is performing now and it's all thanks to Brandon and Cool Comfort Solutions.",
  },
  {
    name: "Ricardo Teixeira",
    source: "Google",
    text: "Huge thanks to Pedro for coming out on a Saturday to take care of our gym's air conditioning. He responded quickly, diagnosed the issue right away, and got everything fixed with great skill and professionalism. Outstanding work, super friendly, and deeply reliable.",
  },
  {
    name: "Blaine Wiles",
    source: "Google",
    text: "I am the 160th review and there's a reason all 159 reviews before me are all 5 stars. This team treats your home like it's their own, and you can't put a price tag on that. Knowledge, passion and all around just a good intentional group of people.",
  },
  {
    name: "Mary Prihoda",
    source: "Google",
    text: "I can't say enough great things! Woke up with no AC. A phone call later and Brandon was at my door! Tonight I have a new compressor and evaporator cooling my house nicely… Found my new dependable AC/Heat Company! I am a forever customer!",
  },
  {
    name: "Robert Slack",
    source: "Google",
    text: "They came out and found the problem pretty quick. Pedro was extremely knowledgeable and researched the warranty on the unit. He explained the financing and we felt comfortable with this Company. I would recommend this Company 100%.",
  },
  {
    name: "Luther Forest",
    source: "Google",
    text: "The service was great and I will recommend them to family and friends. They are very professional and friendly.",
  },
  {
    name: "Elizabeth Torres",
    source: "Google",
    text: "We are very satisfied with Cool Comfort Solutions and the work they have done for us. Trust worthy and very reliable.",
  },
];

/** Featured on the home page. */
export const FEATURED_REVIEWS: Review[] = [
  REVIEWS[0],
  REVIEWS[2],
  REVIEWS[5],
];
