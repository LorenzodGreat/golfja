import Image from "next/image";
import { shop } from "@/lib/content";
import { FadeUp, Item, Stagger, Words } from "./motion";

export default function Shop() {
  return (
    <section className="shop" id="shop">
      <div className="wrap">
        <Words text={shop.title} />
        <FadeUp delay={0.2}><p className="lead">{shop.text}</p></FadeUp>
        <Stagger className="bento" gap={0.15}>
          {shop.images.map((im) => (
            <Item as="figure" kind="wipe" key={im.alt} className={im.wide ? "w" : undefined}>
              <Image src={im.src} alt={im.alt} fill sizes={im.wide ? "(max-width: 640px) 100vw, 64vw" : "(max-width: 640px) 50vw, 36vw"} />
            </Item>
          ))}
        </Stagger>
        <FadeUp y={20}><a className="btn by" href="#cta">Shop Now</a></FadeUp>
      </div>
    </section>
  );
}
