import Image from "next/image";
import faces from "@/assets/img/faces.jpg";
import { reviews } from "@/lib/content";
import { Icon } from "./Icons";
import { FadeUp, Item, Stagger, Words } from "./motion";

export default function Reviews() {
  const [first, featured, ...rest] = reviews.items;
  const card = (r: typeof first, n: number) => (
    <Item as="article" className="tc" key={n}>
      <span className="no">{String(n).padStart(2, "0")}</span>
      <h3>{r.title}</h3><p>{r.text}</p><b>{r.name}</b><small>{r.role}</small>
      <Icon name="qt" className="q" />
    </Item>
  );
  return (
    <section className="rev" id="reviews">
      <div className="wrap">
        <div className="rhead">
          <FadeUp><span className="tag">Reviews</span></FadeUp>
          <div>
            <FadeUp><div className="faces"><Image src={faces} alt="" height={50} style={{ width: "auto" }} /><span>12+</span></div>
            <p style={{ fontSize: 15 }}>Trusted by Industry Partner</p></FadeUp>
            <Stagger className="stars" gap={0.08}>
              {[0, 1, 2, 3, 4].map((i) => <Item as="span" kind="pop" key={i}><Icon name="st" className="" /></Item>)}
            </Stagger>
            <Words text={reviews.title} gap={0.03} />
          </div>
        </div>
        <Stagger className="tgrid" gap={0.12}>
          {card(first, 1)}
          <Item as="article" className="tc ft">
            <div>
              <span className="no">02</span>
              <h3>{featured.title}</h3><p>{featured.text}</p><b>{featured.name}</b><small>{featured.role}</small>
              <Icon name="qt" className="q" />
            </div>
            <div className="im"><Image src={reviews.featuredImage} alt="Golfer with a club over his shoulder at sunset" fill sizes="(max-width: 600px) 100vw, 33vw" /></div>
          </Item>
          {rest.map((r, i) => card(r, i + 3))}
        </Stagger>
      </div>
    </section>
  );
}
