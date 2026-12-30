import Countdown from "./Countdown";
import { siteContent } from "@/data/content";

export default function WishPage() {
  return (
    <section className="page-card hero-card">
      <div className="flowers" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <p className="eyebrow">Naya Saal Mubarak</p>
      <h1>
        {siteContent.wishTitle} <span>{siteContent.year}</span>
      </h1>
      <p className="lead">{siteContent.wishText}</p>
      <Countdown />
      <p className="small-text">2027 anay mein baqi waqt</p>
    </section>
  );
}
