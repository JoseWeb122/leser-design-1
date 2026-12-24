// Central content file. Edit copy, links, and placeholders here.
// Sources: content mirrored from the reference site laserswithdan.com (events, research, applications).
// Items marked PLACEHOLDER are editable sample content and must be replaced before launch.

export const SITE = {
  name: "Lasers with Scotty",
  domain: "www.laserswithscotty.com",
  email: "hello@laserswithscotty.com", // PLACEHOLDER
  phone: "(000) 000-0000", // PLACEHOLDER
  region: "New York, New Jersey & Connecticut", // from reference site metadata
  disclaimer:
    "All views and opinions expressed on this website are those of Lasers with Scotty and do not necessarily represent those of Fotona. Content is provided for educational purposes for dental professionals and is not medical advice.",
};

export const NAV_LINKS = [
  { id: "applications", label: "Applications" },
  { id: "events", label: "Events" },
  { id: "roi", label: "ROI Calculator" },
  { id: "brochures", label: "Brochure" },
  { id: "research", label: "Research" },
  { id: "about", label: "About" },
] as const;

export type CategoryId =
  | "restorative"
  | "endodontics"
  | "periodontics"
  | "implants"
  | "oral-surgery"
  | "pain-tmj"
  | "sleep"
  | "pediatric"
  | "aesthetics";

export interface VideoItem {
  id: string;
  title: string;
  duration: string; // PLACEHOLDER duration label until the real file is linked
  category: CategoryId;
  summary: string;
}

export interface Category {
  id: CategoryId;
  name: string;
  short: string;
  description: string;
}

export const CATEGORIES: Category[] = [
  { id: "restorative", name: "Restorative", short: "Restorative", description: "Laser-assisted caries removal, cavity preparation, crown and veneer work, and sensitivity management." },
  { id: "endodontics", name: "Endodontics", short: "Endo", description: "Laser-activated irrigation with SWEEPS and PIPS modes, plus root canal application demonstrations." },
  { id: "periodontics", name: "Periodontics", short: "Perio", description: "TwinLight Perio and periodontal treatment cases, with before-and-after clinical examples." },
  { id: "implants", name: "Implants", short: "Implants", description: "Peri-implantitis protocols, implant decontamination, debridement, and soft-tissue uncovering." },
  { id: "oral-surgery", name: "Oral Surgery", short: "Surgery", description: "Crown lengthening, extractions, frenectomy, lesion excision, and hemostasis techniques." },
  { id: "pain-tmj", name: "Pain Relief & TMJ", short: "Pain & TMJ", description: "Photobiomodulation and TMJ biomodulation applications and clinical application overviews." },
  { id: "sleep", name: "Sleep", short: "Sleep", description: "NightLase snoring treatment, snoring protocols, and sleep-related application overviews." },
  { id: "pediatric", name: "Pediatric Dentistry", short: "Pediatric", description: "BabyLase and pediatric laser dentistry, with clinical demonstrations for young patients." },
  { id: "aesthetics", name: "Aesthetics", short: "Aesthetics", description: "SmoothLase, LipLase, Fotona4D, TouchWhite, HairLase, and facial aesthetic applications." },
];

export const VIDEOS: VideoItem[] = [
  // Restorative
  { id: "r1", title: "Cavity Preparation", duration: "03:12", category: "restorative", summary: "Laser-based cavity preparation overview from the Restorative application library." },
  { id: "r2", title: "Crown Preparation", duration: "02:48", category: "restorative", summary: "Crown preparation demonstration within the Restorative category." },
  { id: "r3", title: "Crown Removal", duration: "02:05", category: "restorative", summary: "Laser crown removal demonstration." },
  { id: "r4", title: "Veneer Removal", duration: "01:54", category: "restorative", summary: "Veneer removal demonstration." },
  { id: "r5", title: "Tooth Sensitivity Treatment", duration: "02:30", category: "restorative", summary: "Laser treatment for dentin hypersensitivity." },
  // Endodontics
  { id: "e1", title: "SWEEPS Animation", duration: "01:40", category: "endodontics", summary: "Animated explanation of SWEEPS laser-activated irrigation." },
  { id: "e2", title: "SWEEPS Simulated Tooth", duration: "03:05", category: "endodontics", summary: "SWEEPS demonstration on a simulated tooth." },
  { id: "e3", title: "SWEEPS Curved Canal", duration: "02:36", category: "endodontics", summary: "SWEEPS in a curved canal model." },
  { id: "e4", title: "SWEEPS Lateral Canal", duration: "02:12", category: "endodontics", summary: "SWEEPS applied to lateral canal anatomy." },
  { id: "e5", title: "Photoacoustic Irrigation", duration: "02:44", category: "endodontics", summary: "Photoacoustic irrigation (PIPS) demonstration." },
  { id: "e6", title: "Root Canal Applications", duration: "04:02", category: "endodontics", summary: "Overview of laser root canal applications." },
  // Periodontics
  { id: "p1", title: "TwinLight Perio", duration: "02:58", category: "periodontics", summary: "TwinLight periodontal application overview." },
  { id: "p2", title: "Periodontal Treatment Cases", duration: "03:20", category: "periodontics", summary: "Periodontal treatment case presentations." },
  { id: "p3", title: "Before & After Clinical Examples", duration: "02:10", category: "periodontics", summary: "Before-and-after clinical examples. Outcomes vary by patient." },
  // Implants
  { id: "i1", title: "Peri-Implantitis", duration: "03:34", category: "implants", summary: "Peri-implantitis laser protocol overview." },
  { id: "i2", title: "Implant Decontamination", duration: "02:22", category: "implants", summary: "Implant surface decontamination demonstration." },
  { id: "i3", title: "Implant Debridement", duration: "02:41", category: "implants", summary: "Laser implant debridement demonstration." },
  { id: "i4", title: "Implant Uncovering", duration: "01:58", category: "implants", summary: "Implant uncovering demonstration." },
  // Oral surgery
  { id: "s1", title: "Crown Lengthening", duration: "02:50", category: "oral-surgery", summary: "Laser crown lengthening demonstration." },
  { id: "s2", title: "Extractions", duration: "02:14", category: "oral-surgery", summary: "Laser-assisted extraction overview." },
  { id: "s3", title: "Frenectomy", duration: "02:02", category: "oral-surgery", summary: "Laser frenectomy demonstration." },
  { id: "s4", title: "Lesion Excision", duration: "02:27", category: "oral-surgery", summary: "Soft-tissue lesion excision demonstration." },
  { id: "s5", title: "Hemostasis", duration: "01:46", category: "oral-surgery", summary: "Laser hemostasis overview." },
  // Pain & TMJ
  { id: "t1", title: "Photobiomodulation", duration: "02:33", category: "pain-tmj", summary: "Photobiomodulation application overview." },
  { id: "t2", title: "TMJ Biomodulation", duration: "03:09", category: "pain-tmj", summary: "TMJ biomodulation demonstration." },
  { id: "t3", title: "Clinical Applications", duration: "02:16", category: "pain-tmj", summary: "Pain relief clinical application overview." },
  // Sleep
  { id: "sl1", title: "NightLase", duration: "02:44", category: "sleep", summary: "NightLase snoring treatment overview." },
  { id: "sl2", title: "Snoring Treatment", duration: "03:01", category: "sleep", summary: "Snoring treatment demonstration." },
  { id: "sl3", title: "Sleep-Related Applications", duration: "02:20", category: "sleep", summary: "Sleep-related application overview." },
  // Pediatric
  { id: "k1", title: "BabyLase", duration: "02:08", category: "pediatric", summary: "BabyLase pediatric application overview." },
  { id: "k2", title: "Pediatric Laser Dentistry", duration: "03:15", category: "pediatric", summary: "Pediatric laser dentistry overview." },
  { id: "k3", title: "Clinical Demonstrations", duration: "02:39", category: "pediatric", summary: "Pediatric clinical demonstrations." },
  // Aesthetics
  { id: "a1", title: "SmoothLase", duration: "02:26", category: "aesthetics", summary: "SmoothLase intraoral aesthetic application overview." },
  { id: "a2", title: "LipLase", duration: "01:52", category: "aesthetics", summary: "LipLase aesthetic application overview." },
  { id: "a3", title: "Fotona4D", duration: "03:42", category: "aesthetics", summary: "Fotona4D aesthetic platform overview." },
  { id: "a4", title: "TouchWhite", duration: "02:04", category: "aesthetics", summary: "TouchWhite application overview." },
  { id: "a5", title: "HairLase", duration: "02:18", category: "aesthetics", summary: "HairLase application overview." },
  { id: "a6", title: "Facial Aesthetics", duration: "02:55", category: "aesthetics", summary: "Facial aesthetic applications overview." },
];

export interface EventItem {
  id: string;
  title: string;
  dateLabel: string;
  month: string;
  day: string;
  location: string;
  instructor: string;
  credits: string;
  description: string;
  type: "Hands-On Workshop" | "Seminar" | "Study Club" | "Conference" | "Trade Show";
  price?: string;
}

export const EVENTS: EventItem[] = [
  { id: "gnydm-booth", title: "Greater New York Dental Meeting: Fotona Booth 4009", dateLabel: "Sun, Nov 29 – Tue, Dec 1", month: "Nov", day: "29", location: "Javits Center, NYC", instructor: "Fotona booth", credits: "Trade show · Stop by the Fotona booth", description: "Visit the Fotona booth at the Greater New York Dental Meeting to see LightWalker demonstrations.", type: "Trade Show" },
  { id: "snoring-course", title: "Treating Snoring / Sleep-Disordered Breathing and Intraoral Facial Aesthetics with Lasers", dateLabel: "Sun, Nov 29 · 9 AM–12 PM", month: "Nov", day: "29", location: "Javits Center, NYC", instructor: "Dr. Larry Lieberman", credits: "GNYDM course #3180 · $295", description: "A seminar covering laser approaches to snoring, sleep-disordered breathing, and intraoral facial aesthetics.", type: "Seminar", price: "$295" },
  { id: "which-laser", title: "Which Laser Is Right for My Practice", dateLabel: "Sun, Nov 29 · 2–5 PM", month: "Nov", day: "29", location: "Javits Center, NYC", instructor: "Dr. Larry Lieberman", credits: "GNYDM course #3580 · $295", description: "A practical seminar for practitioners evaluating dental laser options for their practice.", type: "Seminar", price: "$295" },
  { id: "study-club", title: "Laser Study Club at Morton's Steakhouse", dateLabel: "Mon, Nov 30 · 6–9:30 PM", month: "Nov", day: "30", location: "Morton's Steakhouse, 551 5th Ave", instructor: "Dr. Larry Lieberman", credits: "CE credits · Dinner included", description: "An evening study club for dental professionals with CE credits and dinner included.", type: "Study Club" },
  { id: "hands-on", title: "Hands-On Dental, Aesthetic, Airway, BioStim & Med Spa Laser Workshop", dateLabel: "Fri, Dec 18 · 8 AM–4 PM", month: "Dec", day: "18", location: "NYC Seminar & Conference Center, 114 W 26th St", instructor: "Dr. Joshua Vang", credits: "7 CE · Breakfast & lunch", description: "A full-day hands-on workshop spanning dental, aesthetic, airway, and med spa laser applications.", type: "Hands-On Workshop" },
  { id: "holistic-2027", title: "All Things Holistic 2027", dateLabel: "Fri–Sat, Feb 5–6, 2027 · 9 AM–5 PM", month: "Feb", day: "05", location: "NYC Seminar & Conference Center, 114 W 26th St", instructor: "Dr. Judson Wall", credits: "15 CE · Breakfast & lunch · Sponsored by Fotona", description: "A two-day conference with laser education sponsored by Fotona.", type: "Conference" },
];

export interface ResearchItem {
  id: string;
  category: "Periodontics & Implants" | "Restorative" | "Endodontics" | "Sleep & Other" | "Surgery & TMJ" | "Aesthetics" | "Pediatrics";
  studyType: string;
  title: string;
  summary: string;
  source: string;
  url: string;
}

const pm = (id: string) => `https://pubmed.ncbi.nlm.nih.gov/${id}/`;
const pmc = (id: string) => `https://pmc.ncbi.nlm.nih.gov/articles/${id}/`;
const doi = (d: string) => `https://doi.org/${d}`;
const search = (q: string) => `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(q)}`;

export const RESEARCH: ResearchItem[] = [
  { id: "rs1", category: "Periodontics & Implants", studyType: "Randomized controlled trial", title: "Combined Nd:YAG/Er:YAG laser therapy for periodontal disease", summary: "Significantly better probing depth and clinical attachment level at 2 months when combined laser therapy was added to conventional non-surgical treatment.", source: "PubMed · PMID 33813638", url: pm("33813638") },
  { id: "rs2", category: "Periodontics & Implants", studyType: "Lab study", title: "Er:YAG laser antibacterial effects on oral biofilms", summary: "Laboratory testing on a LightWalker system found substantial reduction in microbial viability, with strong effects against Candida albicans.", source: "PMC11943470", url: pmc("PMC11943470") },
  { id: "rs3", category: "Periodontics & Implants", studyType: "In vitro study", title: "Er:YAG decontamination of failed implant surfaces", summary: "Testing on implants removed from peri-implantitis cases found Er:YAG irradiation could clean carbon contamination from the implant surface.", source: "PMC6313799", url: pmc("PMC6313799") },
  { id: "rs4", category: "Periodontics & Implants", studyType: "Controlled trial", title: "Combined Nd:YAG/Er:YAG surgical peri-implantitis treatment", summary: "Compared combined laser treatment with conventional surgical debridement, evaluating clinical outcomes and bone-loss biomarkers at six months.", source: "PMC10046921", url: pmc("PMC10046921") },
  { id: "rs5", category: "Periodontics & Implants", studyType: "Meta-analysis", title: "Er:YAG laser vs. mechanical debridement for peri-implantitis", summary: "A 2021 review of 10 studies (294 patients, 461 implants) found greater probing-depth reduction at 6 and 12 months. Bleeding on probing was not significantly different; the authors call for larger long-term trials.", source: "Ann Palliat Med 2021 · DOI 10.21037/apm-21-1853", url: doi("10.21037/apm-21-1853") },
  { id: "rs6", category: "Restorative", studyType: "Clinical trial", title: "Er:YAG laser for caries removal and cavity preparation", summary: "Early clinical trials found Er:YAG cavity preparation caused minimal discomfort, with most treated teeth requiring no local anesthesia.", source: "PubMed · PMID 9041505", url: pm("9041505") },
  { id: "rs7", category: "Restorative", studyType: "2-year clinical study", title: "Er:YAG cavity preparations at two years", summary: "Class I cavities in 30 patients were prepared with Er:YAG and restored with composite. At two years, no secondary caries were found; the authors describe Er:YAG as a useful alternative.", source: "J Dent Sci 2008 · Ercan et al.", url: search("Ercan Er:YAG class I composite two years") },
  { id: "rs8", category: "Restorative", studyType: "In vitro study", title: "Er:YAG laser removal of lithium disilicate crowns", summary: "Laser removal of lithium disilicate crowns was effective with no ceramic cracks in extracted-tooth testing. Safe settings depended on crown thickness. Small pilot study.", source: "Int J Med Sci 2023 · DOI 10.7150/ijms.85722", url: doi("10.7150/ijms.85722") },
  { id: "rs9", category: "Restorative", studyType: "Randomized controlled trial", title: "Nd:YAG laser for dentin hypersensitivity", summary: "In 20 patients with cervical sensitivity, Nd:YAG gave a significant drop in discomfort immediately and at one week, with shorter treatment time.", source: "J Endod 2009 · DOI 10.1016/j.joen.2009.04.004", url: doi("10.1016/j.joen.2009.04.004") },
  { id: "rs10", category: "Endodontics", studyType: "Systematic review", title: "Er:YAG SWEEPS and PIPS for root canal disinfection", summary: "A review of 15 studies (2015–2025) found Er:YAG-activated irrigation outperformed conventional irrigation for smear layer removal and biofilm disruption.", source: "PMC11941447", url: pmc("PMC11941447") },
  { id: "rs11", category: "Endodontics", studyType: "Randomized controlled trial", title: "SWEEPS and postoperative pain after root canal treatment", summary: "In 200 patients with irreversible pulpitis, the laser-activated irrigation groups had the lowest postoperative pain of five irrigation techniques tested.", source: "Odontology 2022 · DOI 10.1007/s10266-022-00700-0", url: doi("10.1007/s10266-022-00700-0") },
  { id: "rs12", category: "Sleep & Other", studyType: "Registered trial", title: "LightWalker laser therapy for oral mucositis", summary: "A registered randomized trial is evaluating whether Nd:YAG laser therapy can reduce oral mucositis in stem cell transplant patients.", source: "ClinicalTrials.gov · NCT05175222", url: "https://clinicaltrials.gov/study/NCT05175222" },
  { id: "rs13", category: "Sleep & Other", studyType: "Randomized controlled trial", title: "NightLase Er:YAG snoring treatment vs. sham", summary: "A sham-controlled trial of 40 patients found significant improvement in patient- and bed-partner-reported snoring scores after three sessions.", source: "PMC9813098", url: pmc("PMC9813098") },
  { id: "rs14", category: "Sleep & Other", studyType: "Meta-analysis", title: "Er:YAG laser for snoring: systematic review and meta-analysis", summary: "A 2025 review of 12 studies (738 participants) found snoring intensity dropped by about 3.8 points on a 10-point scale. Long-term evidence is still limited.", source: "J Clin Med 2025 · DOI 10.3390/jcm14124371", url: doi("10.3390/jcm14124371") },
  { id: "rs15", category: "Surgery & TMJ", studyType: "Randomized controlled trial", title: "Er:YAG laser vs. scalpel for upper lip frenectomy", summary: "In 40 patients, laser frenectomy was faster and caused less bleeding than the scalpel, with equal healing at five days.", source: "Clin Exp Dent Res 2021 · DOI 10.1002/cre2.374", url: doi("10.1002/cre2.374") },
  { id: "rs16", category: "Surgery & TMJ", studyType: "Case report", title: "Nd:YAG photobiomodulation for TMJ disk displacement pain", summary: "A single patient had four photobiomodulation sessions; pain dropped from 75 to 10 on a 100-point scale. The authors call for larger controlled studies.", source: "PubMed · PMID 37089525", url: pm("37089525") },
  { id: "rs17", category: "Aesthetics", studyType: "Clinical study", title: "Intraoral Er:YAG (smooth mode) for nasolabial folds", summary: "Twenty patients received six intraoral treatments; blinded dermatologists scored a significant reduction in nasolabial fold wrinkles at six months. No control group.", source: "PubMed · PMID 29482388", url: pm("29482388") },
  { id: "rs18", category: "Pediatrics", studyType: "Background review", title: "Up to 15% of children have sleep-disordered breathing", summary: "Research reports up to 15% of children have some form of sleep-disordered breathing, and about 90% are never diagnosed.", source: "American Osteopathic Association · 2019", url: search("sleep-disordered breathing children prevalence 2019 osteopathic") },
  { id: "rs19", category: "Pediatrics", studyType: "Editorial", title: "Respiratory sleep disorders in children and the pediatric dentist's role", summary: "Reported prevalence is about 27% for snoring and 5.7% for obstructive sleep apnea in children. The author argues pediatric dentists can spot risk factors.", source: "Eur J Paediatr Dent 2019 · PMID 30919636", url: pm("30919636") },
  { id: "rs20", category: "Pediatrics", studyType: "Randomized trial", title: "Er:YAG laser vs. dental drill in children", summary: "Comparing Er:YAG to a traditional drill, the trial found reduced anesthesia use, less pain, and lower anxiety with the laser, with no meaningful difference in treatment success after a year.", source: "Journal of Clinical Pediatric Dentistry", url: search("Er:YAG laser dental drill children randomized") },
  { id: "rs21", category: "Pediatrics", studyType: "Case report", title: "Photobiomodulation for enlarged tonsils in a child", summary: "In a 12-year-old, photobiomodulation reduced tonsil size from grade 3 to grade 1, holding at one year. A single case without a sleep study.", source: "Pediatric Medicine 2021 · Ng, Lagravère, David", url: search("photobiomodulation enlarged tonsils child Ng Lagravere David") },
];

export interface Brochure {
  id: string;
  title: string;
  description: string;
  pages: string[];
}

export const BROCHURES: Brochure[] = [
  {
    id: "lightwalker-ii",
    title: "LightWalker II",
    description: "Dual-wavelength Er:YAG and Nd:YAG platform overview for dental professionals. Sample brochure content — replace with the official Fotona PDF.",
    pages: ["LightWalker II", "Dual-wavelength platform: Er:YAG 2940 nm and Nd:YAG 1064 nm.", "Applications: Restorative, Endodontics, Periodontics, Implants, Oral Surgery, Pain & TMJ, Sleep, Pediatrics, Aesthetics.", "Demonstration brochure by Lasers with Scotty. Not official Fotona product material."],
  },
  {
    id: "lightwalker-max",
    title: "LightWalker Max",
    description: "Product overview of the LightWalker Max system and its clinical application library. Sample brochure content — replace with the official Fotona PDF.",
    pages: ["LightWalker Max", "Dual-wavelength platform: Er:YAG 2940 nm and Nd:YAG 1064 nm.", "Clinical applications across the dental specialties covered on this website.", "Demonstration brochure by Lasers with Scotty. Not official Fotona product material."],
  },
];

export interface Testimonial {
  id: string;
  name: string;
  title: string;
  quote: string;
  initials: string;
  videoId?: string;
}

// PLACEHOLDER: No verified testimonials were provided. Replace each quote with
// a verified, permitted testimonial from the reference site or the practitioner.
export const TESTIMONIALS: Testimonial[] = [
  { id: "t1", name: "Verified practitioner", title: "Dentist · Location TBD", quote: "[Add verified testimonial quote here — do not publish unverified text.]", initials: "DP" },
  { id: "t2", name: "Verified practitioner", title: "Dentist · Location TBD", quote: "[Add verified testimonial quote here — do not publish unverified text.]", initials: "DP", videoId: "p2" },
  { id: "t3", name: "Verified practitioner", title: "Dental Hygienist · Location TBD", quote: "[Add verified testimonial quote here — do not publish unverified text.]", initials: "HP" },
];

export const SPECIALTY_OPTIONS = [
  "Restorative",
  "Endodontics",
  "Periodontics",
  "Implants",
  "Oral Surgery",
  "Pain Relief & TMJ",
  "Sleep",
  "Pediatric Dentistry",
  "Aesthetics",
  "General Dentistry",
  "Other",
];

export const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","DC",
];
