import { siteContent } from "@/data/content";

export default function FamilyDuaPage() {
  return (
    <section className="page-card family-card">
      <div className="family-icon" aria-hidden="true">
        ♥
      </div>
      <p className="eyebrow">Sab Ke Liye</p>
      <h2>{siteContent.familyDuaTitle}</h2>
      <p className="family-dua">{siteContent.familyDua}</p>
    </section>
  );
}
