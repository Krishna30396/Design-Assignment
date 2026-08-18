/**
 * The two structurally different generated websites (spec §18).
 * Each template develops its OWN brand palette — deliberately not
 * Warm Studio — so the builder UI never competes with the generated
 * site. Section `kind` selects a layout in WebsiteSections.jsx;
 * order/purpose differs meaningfully between the two templates, not
 * just color/imagery, per the spec's structural-difference requirement.
 */

export const templateA = {
  id: "templateA",
  name: "Aureline — Premium D2C Clothing",
  brand: {
    bg: "#faf6f2",
    surface: "#ffffff",
    ink: "#231f1c",
    muted: "#8a7f76",
    accent: "#9c6b3e",
    accentSoft: "#eee0d0",
    font: "'Instrument Serif', Georgia, serif",
    fontUi: "'Inter', sans-serif",
  },
  sections: [
    { id: "hero", kind: "hero", label: "Hero / New collection", eyebrow: "AUTUMN 2026", title: "Cut for how you actually move.", body: "The new collection — considered tailoring in fabrics built to last.", cta: "Shop the collection" },
    { id: "category-nav", kind: "nav-strip", label: "Category navigation", items: ["Outerwear", "Knitwear", "Tailoring", "Accessories", "Sale"] },
    { id: "featured", kind: "featured", label: "Featured products", title: "This week's edit", items: [{ name: "Wool Overcoat", price: "$420" }, { name: "Merino Crewneck", price: "$140" }, { name: "Pleated Trouser", price: "$210" }] },
    { id: "grid", kind: "grid", label: "Product grid", title: "Full collection", count: 8 },
    { id: "story", kind: "story", label: "Brand story", eyebrow: "CRAFTSMANSHIP", title: "Made to be worn for a decade, not a season.", body: "Every piece is cut in small batches and finished by hand in our Lisbon atelier." },
    { id: "proof", kind: "proof", label: "Social proof", title: "Trusted by 40,000+ considered wardrobes", quote: "“The fit is unlike anything at this price.”", author: "Elle, Kinfolk" },
    { id: "editorial", kind: "editorial", label: "Editorial / Journal", title: "From the Journal", items: ["The case for fewer, better things", "How we source our wool", "A studio visit"] },
    { id: "newsletter", kind: "newsletter", label: "Newsletter", title: "Join the list", body: "New arrivals and studio notes, twice a month." },
    { id: "footer", kind: "footer", label: "Footer", columns: ["Shop", "About", "Support", "Legal"] },
  ],
};

export const templateB = {
  id: "templateB",
  name: "Marrow & Co. — Interior Design Studio",
  brand: {
    bg: "#f5f3ee",
    surface: "#ffffff",
    ink: "#2c2a26",
    muted: "#8d867a",
    accent: "#4a5c4d",
    accentSoft: "#e2e8dd",
    font: "'Instrument Serif', Georgia, serif",
    fontUi: "'Inter', sans-serif",
  },
  sections: [
    { id: "hero", kind: "hero-narrative", label: "Hero / Project statement", eyebrow: "INTERIOR DESIGN STUDIO", title: "Spaces that feel like they were always meant to be this way.", body: "Full-service interior design for people who want their home to hold up under scrutiny.", cta: "Book a consultation" },
    { id: "services", kind: "services", label: "Services", title: "What we do", items: [{ name: "Full renovation", desc: "Structural + interior, start to finish." }, { name: "Room refresh", desc: "Targeted rooms, faster turnaround." }, { name: "Design consulting", desc: "Plans you execute yourself." }] },
    { id: "projects", kind: "projects", label: "Selected projects", title: "Selected work", items: ["The Elm Street House", "Carrick Loft", "Bellwood Residence"] },
    { id: "process", kind: "process", label: "Process", title: "How it works", steps: ["Consultation", "Concept & moodboard", "Sourcing & build", "Install & reveal"] },
    { id: "why", kind: "why", label: "Why choose us", title: "Why clients come back", points: ["One point of contact, start to finish", "Vetted trades we've worked with for years", "Transparent, fixed-fee pricing"] },
    { id: "testimonials", kind: "testimonials", label: "Testimonials", quote: "“They understood the brief better than we could articulate it.”", author: "R. Alden, Elm Street House" },
    { id: "about", kind: "about", label: "About studio", eyebrow: "THE STUDIO", title: "Founded by Mara Voss in 2014.", body: "Marrow & Co. is a six-person studio working across residential and boutique hospitality." },
    { id: "consult", kind: "consult", label: "Consultation CTA", title: "Start with a conversation", body: "Most projects begin with a 30-minute consultation — no obligation.", cta: "Book a consultation" },
    { id: "contact", kind: "contact", label: "Contact", title: "Get in touch" },
  ],
};

export const templates = { templateA, templateB };
