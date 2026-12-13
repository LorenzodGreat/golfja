import Icons from "@/components/Icons";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import CourseCarousel from "@/components/CourseCarousel";
import About from "@/components/About";
import Sessions from "@/components/Sessions";
import BookCourses from "@/components/BookCourses";
import Shop from "@/components/Shop";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Icons />
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <CourseCarousel />
        <About />
        <Sessions />
        <BookCourses />
        <Shop />
        <Reviews />
      </main>
      <Footer />
    </>
  );
}
