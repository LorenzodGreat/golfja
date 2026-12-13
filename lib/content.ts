import type { StaticImageData } from "next/image";

import about2 from "@/assets/img/about2.jpg";
import about3 from "@/assets/img/about3.jpg";
import about4 from "@/assets/img/about4.jpg";
import bag from "@/assets/img/bag.jpg";
import balls from "@/assets/img/balls.jpg";
import cart from "@/assets/img/cart.jpg";
import golfer from "@/assets/img/golfer.jpg";
import lesson1 from "@/assets/img/lesson1.jpg";
import lesson2 from "@/assets/img/lesson2.jpg";
import lesson3 from "@/assets/img/lesson3.jpg";
import putt from "@/assets/img/putt.jpg";
import session1 from "@/assets/img/session1.jpg";
import session2 from "@/assets/img/session2.jpg";
import session3 from "@/assets/img/session3.jpg";
import session4 from "@/assets/img/session4.jpg";
import session5 from "@/assets/img/session5.jpg";
import swinger from "@/assets/img/swinger.jpg";
import wedge from "@/assets/img/wedge.jpg";

/**
 * Everything the page says lives here, so copy changes never touch components.
 * TODO before launch: replace the contact details, stats and testimonials
 * marked PLACEHOLDER with real ones.
 */

export const site = {
  name: "GolfJA",
  description:
    "Book tee times and golf lessons at Jamaica's best courses, from Montego Bay to Kingston.",
  // PLACEHOLDER contact details
  address: ["Kingston,", "Jamaica"],
  email: "hello@golfja.com",
  phone: "+1 (876) 555-0100",
};

export const nav = [
  { label: "Home", href: "#top" },
  { label: "Courses", href: "#courses" },
  { label: "Lessons", href: "#lessons" },
  { label: "How it Works", href: "#how" },
  { label: "About", href: "#about" },
];

export const hero = {
  title: ["Play Better Golf", "Book Smarter"],
  text: "Book Jamaica's best golf courses and lessons in a few clicks, from Montego Bay tee times to Kingston coaching.",
  holes: ["Hole 1", "Hole 2", "Hole 3", "Hole 4"],
  // PLACEHOLDER sample player shown on the dashboard cards
  player: { name: "Alex Carter", meta: "25 yo (handicap 14)", rating: "9.6/10", change: "Up 7%", skill: "+18%" },
  card: { tag: "Experience & Lifestyle", title: "Island Golf Made Effortless", text: "Stress-free tee times from Hanover to St. Catherine, tailored to your schedule." },
  satisfaction: 89,
};

export const steps = [
  { title: "Find Nearby Courses", text: "Find top-rated courses and driving ranges near you, from Montego Bay to Kingston." },
  { title: "Choose Your Experience", text: "Select tee times, private lessons, or group coaching sessions with certified golf instructors." },
  { title: "Book Instantly", text: "Confirm your booking in seconds with real-time availability and secure checkout." },
  { title: "Play & Improve", text: "Show up, play your round, and track your progress with personalized tips and performance insights." },
];

export type Course = { name: string; parish: string; text: string; image: StaticImageData };

// Photos are stand-ins from the design mockup: swap in each course's own photography.
export const courses: Course[] = [
  { name: "The Tryall Club", parish: "Hanover", text: "An 18-hole championship course between the Caribbean Sea and the hills of Hanover.", image: session5 },
  { name: "Half Moon", parish: "Rose Hall, St. James", text: "Opened in 1962, one of the Caribbean's first true championship courses.", image: lesson1 },
  { name: "Cinnamon Hill", parish: "Rose Hall, St. James", text: "Seaside and mountain holes on the Rose Hall estate, with a waterfall beside the 14th.", image: lesson2 },
  { name: "White Witch", parish: "Rose Hall, St. James", text: "High above Rose Hall, with ocean views from 16 of its 18 holes. Browse tee times, lessons and caddie options for your next round.", image: lesson3 },
  { name: "Caymanas Golf & Country Club", parish: "St. Catherine", text: "Rolling parkland just outside Kingston.", image: session2 },
  { name: "Constant Spring Golf Club", parish: "Kingston", text: "A city course with a driving range, putting green and clubhouse.", image: putt },
];

export const coursesIntro = {
  title: "Book the Perfect Course for Your Next Round",
  text: "From the north-coast resort courses around Montego Bay to the city clubs of Kingston, find a tee time that fits your trip.",
  ghost: "Courses",
};

// PLACEHOLDER stats from the design template: replace with your own numbers.
export const about = {
  title: "Our technology makes booking and learning golf in Jamaica effortless",
  stats: {
    coaching: { value: 12, suffix: "%", text: "Our experience spans years of professional golf coaching and real on-course instruction." },
    courses: { value: 12, suffix: "", text: "Golf courses across the island, from Negril to Kingston." },
    bookings: { value: 3500, suffix: "+", text: "Each year, we help golfers book lessons and tee times with ease." },
    pros: { value: 10, suffix: "+", text: "Our team is made up of PGA and nationally certified golf professionals you can trust." },
  },
  images: { instructors: about2, group: about3, ball: about4 },
};

export const sessions = {
  title: ["Book Golf Sessions with Ease", "Play with Confidence."],
  text: "From flexible booking options to real-time availability and instant confirmation, we make finding and reserving the right golf experience simple and stress-free.",
  label: "GolfJA Academy",
  items: [
    { title: "Premium & public courses", text: "Play resort courses on the north coast and members' clubs in Kingston, all bookable from one place.", image: session1 },
    { title: "Flexible booking options", text: "Book a single round, a lesson package or a full golf trip, and change plans without the back-and-forth.", image: session2 },
    { title: "Real-time tee time availability", text: "See open tee times the moment they're released and grab the slot that suits you.", image: session3 },
    { title: "Instant confirmation", text: "Your booking is confirmed in seconds, with reminders sent before you tee off.", image: session4 },
    { title: "Trusted Golf Venues", text: "From Rose Hall and Hanover to Ocho Rios, Mandeville and Kingston, every venue is checked before it's listed.", image: session5 },
  ],
};

export const booking = {
  title: "Book Golf Courses with Confidence. Play Without Hassle.",
  text: "From premium and public courses to real-time tee availability and instant confirmation, we make booking your next round in Jamaica simple, fast, and reliable.",
  items: [
    { title: "Premium & public courses", text: "Compare resort courses in Rose Hall and Hanover with members' clubs in Kingston and Mandeville, with course details up front.", image: session1 },
    { title: "Real-time tee time availability", text: "Live tee sheets update the second a slot opens, so what you see is what you can book.", image: session3 },
    { title: "Flexible booking options", text: "Book rounds and lessons together, pick your caddie and cart, and move your tee time if your plans change.", image: swinger },
    { title: "Instant confirmation", text: "Get confirmation in seconds and keep every booking, receipt and reminder in one place.", image: session4 },
  ],
};

export const shop = {
  title: "A smarter, simpler way to shop, book, and enjoy golf.",
  text: "Curated equipment, trusted Jamaican courses, and effortless booking built for modern golfers.",
  images: [
    { src: balls, alt: "Pile of white golf balls", wide: false },
    { src: wedge, alt: "Wedge resting on turf against a blue backdrop", wide: true },
    { src: cart, alt: "Two golfers beside a golf cart", wide: true },
    { src: bag, alt: "Golf bag full of clubs on a fairway", wide: false },
  ],
};

// PLACEHOLDER reviews from the design template: replace with real customer reviews.
export const reviews = {
  title: "Real golfers share honest experiences about booking courses, lessons, and improving their game together.",
  featuredImage: golfer,
  items: [
    { title: "Booking my tee time was incredibly easy", text: "Booking a tee time took seconds, and the lesson feedback helped fix my swing instantly. The entire experience felt simple, professional, and motivating from start to finish.", name: "Aiko Matsuda", role: "Amateur Golfer" },
    { title: "Booking my tee time was incredibly easy", text: "Booking my tee time was incredibly easy, and the lesson I took helped lower my score immediately, boosting my confidence and overall enjoyment of the game. The smooth experience, expert guidance, and intuitive platform made every step feel effortless and rewarding.", name: "Aiko Matsuda", role: "Amateur Golfer" },
    { title: "Lessons that actually improved my score", text: "I booked a lesson and saw real improvement within days. The platform made scheduling effortless, and the coaching insights were clear, practical, and easy to apply on the course.", name: "Aiko Matsuda", role: "Amateur Golfer" },
    { title: "A stress-free way to plan my golf days", text: "From finding nearby courses to confirming my slot, everything worked seamlessly. The smooth flow and helpful guidance made every round more enjoyable and well-planned.", name: "Aiko Matsuda", role: "Amateur Golfer" },
    { title: "Perfect balance of booking and learning", text: "I loved how easy it was to book both courses and lessons in one place. The expert tips boosted my confidence and helped me enjoy the game more consistently.", name: "Aiko Matsuda", role: "Amateur Golfer" },
  ],
};

export const cta = {
  title: "Ready to elevate your golf game with expert guidance today",
  text: "Take your golf journey to the next level with easy course bookings, expert-led lessons, and personalized practice tools.",
};

export const footerLinks = [
  [{ label: "Play Better.", href: "#top" }, { label: "Book", href: "#courses" }, { label: "Smarter.", href: "#how" }],
  [{ label: "Privacy Policy", href: "#" }, { label: "Terms", href: "#" }, { label: "Membership", href: "#" }],
  [{ label: "About", href: "#about" }, { label: "Contact", href: "#cta" }, { label: "Blog", href: "#" }],
];
