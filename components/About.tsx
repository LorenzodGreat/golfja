import Image from "next/image";
import { about } from "@/lib/content";
import CountUp from "./CountUp";
import { Item, Stagger, Words } from "./motion";

const { stats, images } = about;

// Positions are percentages of a 973 × 640 composition (cqw = 1% of its width).
export default function About() {
  return (
    <section className="about" id="about">
      <div className="wrap">
        <p className="lbl2">About GolfJA</p>
        <Stagger className="stage" gap={0.12}>
          <Words text={about.title} />
          <Item kind="circle" className="cc dark1" style={{ left: 0, top: "37.5%", width: "16.6cqw", height: "16.6cqw" }}>Coaching<br />Experience</Item>
          <Item kind="pop" className="badge" style={{ left: 0, top: "35.5%" }}>01</Item>
          <Item className="stat" style={{ left: "19.4cqw", top: "41%" }}><b><CountUp to={stats.coaching.value} /><small>{stats.coaching.suffix}</small></b><p>{stats.coaching.text}</p></Item>
          <Item kind="circle" className="cc" style={{ left: "20.9cqw", top: "66%", width: "21cqw", height: "21cqw" }}>
            <Image src={images.instructors} alt="Golfer standing over the ball" fill sizes="(max-width: 820px) 45vw, 21vw" />
            <span style={{ left: "4.8cqw", top: "10.8cqw" }}>Certified<br />Instructors</span>
          </Item>
          <Item kind="pop" className="badge" style={{ left: "18.5cqw", top: "76%" }}>02</Item>
          <Item className="stat" style={{ left: "2.2cqw", top: "75%" }}><b><CountUp to={stats.courses.value} />{stats.courses.suffix}</b><p className="nw">{stats.courses.text}</p></Item>
          <Item kind="circle" className="cc" style={{ left: "40.8cqw", top: "18.4%", width: "25.3cqw", height: "25.3cqw" }}>
            <Image src={images.group} alt="Three golfers lying on the green around a hole" fill sizes="(max-width: 820px) 45vw, 25vw" />
          </Item>
          <Item kind="pop" className="badge" style={{ left: "58.2cqw", top: "18.2%" }}>03</Item>
          <Item className="stat" style={{ left: "70.1cqw", top: "19%" }}><b><CountUp to={stats.bookings.value} />{stats.bookings.suffix}</b><p>{stats.bookings.text}</p></Item>
          <Item className="stat" style={{ left: "51.1cqw", top: "79%" }}><b><CountUp to={stats.pros.value} />{stats.pros.suffix}</b><p>{stats.pros.text}</p></Item>
          <Item kind="circle" className="cc" style={{ left: "64.9cqw", top: "43%", width: "35cqw", height: "35cqw" }}>
            <Image src={images.ball} alt="Hand placing a yellow golf ball on the grass" fill sizes="(max-width: 820px) 45vw, 35vw" />
            <span style={{ left: "8.7cqw", top: "5.2cqw", fontSize: "2.4cqw" }}>Rounds &amp;<br />Lessons Annually</span>
          </Item>
          <Item kind="pop" className="badge" style={{ left: "69.3cqw", top: "87%" }}>04</Item>
        </Stagger>
      </div>
    </section>
  );
}
