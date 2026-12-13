import Image from "next/image";
import swing from "@/assets/img/swing.jpg";
import pill from "@/assets/img/pill.jpg";
import { steps } from "@/lib/content";
import { Icon } from "./Icons";
import { FadeUp, Item, Parallax, Stagger, Words } from "./motion";

const headline = "Your journey to better golf begins here with expert guidance, seamless booking and personalized experiences across Jamaica.";

export default function HowItWorks() {
  return (
    <section className="how" id="how">
      <Parallax className="swing" distance={70}>
        <Image src={swing} alt="Golfer mid-swing in a green polo" sizes="(max-width: 860px) 78vw, 42vw" />
      </Parallax>
      <div className="wrap">
        <div className="body">
          <FadeUp><p className="lbl">How it works</p></FadeUp>
          <Words text={headline} gap={0.035} insertAt={7} insert={<Image src={pill} alt="" width={156} height={50} />} />
          <FadeUp delay={0.2}><p className="lead">From beginners to advanced players, our certified golf instructors provide personalized lessons tailored to your skill level and goals.</p></FadeUp>
          <Stagger className="feat" gap={0.12}>
            {steps.map((s) => (
              <Item key={s.title}><Icon name="tee" className="" /><h3>{s.title}</h3><p>{s.text}</p></Item>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
