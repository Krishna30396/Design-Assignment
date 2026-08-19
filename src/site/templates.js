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
    {
      id: "hero",
      kind: "hero",
      label: "Hero / New collection",
      eyebrow: "AUTUMN 2026",
      title: "Cut for how you actually move.",
      body: "The new collection — considered tailoring in fabrics built to last.",
      cta: "Shop the collection",
      bgImage: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop",
    },
    { id: "category-nav", kind: "nav-strip", label: "Category navigation", items: ["Outerwear", "Knitwear", "Tailoring", "Accessories", "Sale"] },
    {
      id: "featured",
      kind: "featured",
      label: "Featured products",
      title: "This week's edit",
      items: [
        { name: "Wool Overcoat", price: "$420", image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=600&auto=format&fit=crop" },
        { name: "Merino Crewneck", price: "$140", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=600&auto=format&fit=crop" },
        { name: "Pleated Trouser", price: "$210", image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=600&auto=format&fit=crop" },
      ],
    },
    {
      id: "grid",
      kind: "grid",
      label: "Product grid",
      title: "Full collection",
      items: [
        { name: "Classic Trench Coat", price: "$380", image: "https://images.unsplash.com/photo-1548624149-f1b96a60cd42?q=80&w=600&auto=format&fit=crop" },
        { name: "Cashmere Sweater", price: "$290", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=600&auto=format&fit=crop" },
        { name: "Tailored Blazer", price: "$340", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=600&auto=format&fit=crop" },
        { name: "Silk Scarf", price: "$95", image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?q=80&w=600&auto=format&fit=crop" },
        { name: "Leather Boot", price: "$260", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop" },
        { name: "Linen Shirt", price: "$120", image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=600&auto=format&fit=crop" },
        { name: "Minimal Watch", price: "$210", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600&auto=format&fit=crop" },
        { name: "Wool Beanie", price: "$65", image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=600&auto=format&fit=crop" },
      ],
    },
    {
      id: "story",
      kind: "story",
      label: "Brand story",
      eyebrow: "CRAFTSMANSHIP",
      title: "Made to be worn for a decade, not a season.",
      body: "Every piece is cut in small batches and finished by hand in our Lisbon atelier.",
      image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=800&auto=format&fit=crop",
    },
    { id: "proof", kind: "proof", label: "Social proof", title: "Trusted by 40,000+ considered wardrobes", quote: "“The fit is unlike anything at this price.”", author: "Elle, Kinfolk" },
    {
      id: "reviews",
      kind: "reviews",
      label: "Customer reviews",
      title: "What customers say",
      items: [
        { author: "Jordan K.", role: "Verified buyer", quote: "The overcoat fits exactly like the size guide promised. Wearing it three times a week.", rating: 5 },
        { author: "Sam R.", role: "Verified buyer", quote: "Fabric feels genuinely heavier and better than brands twice the price.", rating: 5 },
        { author: "Priya D.", role: "Verified buyer", quote: "Ordered the crewneck, ended up buying two more colors within a month.", rating: 4 },
      ],
    },
    {
      id: "editorial",
      kind: "editorial",
      label: "Editorial / Journal",
      title: "From the Journal",
      items: [
        { title: "The case for fewer, better things", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=500&auto=format&fit=crop" },
        { title: "How we source our organic wool", image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=500&auto=format&fit=crop" },
        { title: "A studio visit in Lisbon", image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=500&auto=format&fit=crop" },
      ],
    },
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
    {
      id: "hero",
      kind: "hero-narrative",
      label: "Hero / Project statement",
      eyebrow: "INTERIOR DESIGN STUDIO",
      title: "Spaces that feel like they were always meant to be this way.",
      body: "Full-service interior design for people who want their home to hold up under scrutiny.",
      cta: "Book a consultation",
      bgImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop",
    },
    { id: "services", kind: "services", label: "Services", title: "What we do", items: [{ name: "Full renovation", desc: "Structural + interior, start to finish." }, { name: "Room refresh", desc: "Targeted rooms, faster turnaround." }, { name: "Design consulting", desc: "Plans you execute yourself." }] },
    {
      id: "projects",
      kind: "projects",
      label: "Selected projects",
      title: "Selected work",
      items: [
        { name: "The Elm Street House", desc: "Modern Residential", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop" },
        { name: "Carrick Loft", desc: "Industrial Conversion", image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=600&auto=format&fit=crop" },
        { name: "Bellwood Residence", desc: "Boutique Living", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=600&auto=format&fit=crop" },
      ],
    },
    { id: "process", kind: "process", label: "Process", title: "How it works", steps: ["Consultation", "Concept & moodboard", "Sourcing & build", "Install & reveal"] },
    { id: "why", kind: "why", label: "Why choose us", title: "Why clients come back", points: ["One point of contact, start to finish", "Vetted trades we've worked with for years", "Transparent, fixed-fee pricing"] },
    { id: "testimonials", kind: "testimonials", label: "Testimonials", quote: "“They understood the brief better than we could articulate it.”", author: "R. Alden, Elm Street House" },
    {
      id: "about",
      kind: "about",
      label: "About studio",
      eyebrow: "THE STUDIO",
      title: "Founded by Mara Voss in 2014.",
      body: "Marrow & Co. is a six-person studio working across residential and boutique hospitality.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop",
    },
    { id: "consult", kind: "consult", label: "Consultation CTA", title: "Start with a conversation", body: "Most projects begin with a 30-minute consultation — no obligation.", cta: "Book a consultation" },
    { id: "contact", kind: "contact", label: "Contact", title: "Get in touch" },
  ],
};

export const templateC = {
  id: "templateC",
  name: "Atelier Journal — Editorial Publication",
  brand: {
    bg: "#111827",
    surface: "#1f2937",
    ink: "#f9fafb",
    muted: "#9ca3af",
    accent: "#f06a4a",
    accentSoft: "#374151",
    font: "'Instrument Serif', Georgia, serif",
    fontUi: "'Inter', sans-serif",
  },
  sections: [
    {
      id: "hero",
      kind: "hero-narrative",
      label: "Editorial Cover Story",
      eyebrow: "ISSUE NO. 08 — AUTUMN 2026",
      title: "The Art of Slow Craftsmanship & Considered Living.",
      body: "An exploration into traditional ateliers, sustainable design philosophies, and architectural restoration across Europe.",
      cta: "Read Cover Story",
      bgImage: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=1200&auto=format&fit=crop",
    },
    { id: "sections-nav", kind: "nav-strip", label: "Section navigation", items: ["Design", "Architecture", "Craft", "Interviews", "Travel"] },
    {
      id: "featured-articles",
      kind: "editorial",
      label: "Featured Stories",
      title: "Curated Journal Features",
      items: [
        { title: "Architecture Today: Restoring 18th Century Lofts", image: "https://images.unsplash.com/photo-1486718448742-163732cd1544?q=80&w=500&auto=format&fit=crop" },
        { title: "Sustainable Sourcing & Raw Organic Fabrics", image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=500&auto=format&fit=crop" },
        { title: "Inside Lisbon's Hand-Carved Ceramic Studios", image: "https://images.unsplash.com/photo-1565193566173-7a0af771d71a?q=80&w=500&auto=format&fit=crop" },
      ],
    },
    {
      id: "story",
      kind: "story",
      label: "Manifesto",
      eyebrow: "OUR PHILOSOPHY",
      title: "Substance over trend. Quality that outlasts time.",
      body: "We document the stories of artisans and creators who prioritize longevity, integrity, and quiet elegance.",
      image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: "most-read",
      kind: "editorial",
      label: "Most Read",
      title: "Most Read This Month",
      items: [
        { title: "The Return of Analog Publishing", image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=500&auto=format&fit=crop" },
        { title: "Inside a Master Bookbinder's Workshop", image: "https://images.unsplash.com/photo-1524578271613-d550eacf6090?q=80&w=500&auto=format&fit=crop" },
        { title: "Why Slow Design Still Matters", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=500&auto=format&fit=crop" },
      ],
    },
    {
      id: "reviews",
      kind: "reviews",
      label: "Reader Reviews",
      title: "What readers say",
      items: [
        { author: "Priya N.", role: "Subscriber since 2019", quote: "Every issue rewards a second read. Best-looking trade journal on my coffee table.", rating: 5 },
        { author: "Marcus T.", role: "Architect, Studio Twelve", quote: "The restoration pieces are researched like nothing else in print right now.", rating: 5 },
        { author: "Elena R.", role: "Ceramicist", quote: "Finally a publication that treats craft with the seriousness it deserves.", rating: 5 },
      ],
    },
    {
      id: "proof",
      kind: "proof",
      label: "Critical Acclaim",
      quote: "“The definitive journal for contemporary design and architectural thought.”",
      author: "Architectural Digest & Monocle",
    },
    {
      id: "newsletter",
      kind: "newsletter",
      label: "Subscription",
      title: "Subscribe to the Print & Digital Journal",
      body: "Receive weekly essays, studio visits, and exclusive print monograph releases.",
      cta: "Join 60,000+ Subscribers",
    },
    { id: "footer", kind: "footer", label: "Footer", columns: ["Journal", "Archive", "Stockists", "About", "Privacy"] },
  ],
};

export const templates = { templateA, templateB, templateC };
