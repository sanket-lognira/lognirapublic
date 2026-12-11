import type { ImageKey } from "@/assets/images";
import type { VisionSolution } from "@/lib/types";

export type VisionCard = {
  title: string;
  summary: string;
  image: ImageKey;
  imageAlt: string;
  href: string;
};

export const visionSolutions: VisionSolution[] = [
  {
    slug: "anpr",
    title: "ANPR & Vehicle Recognition",
    summary: "Read number plates and recognize vehicles so access, tolling and traffic teams work from a record instead of a guess.",
    description:
      "Automatic number plate recognition gives operations a structured read of vehicles passing a camera. Teams use it for access control, tolling support and traffic investigations, with a person confirming the cases that matter.",
    image: "visionAnpr",
    imageAlt: "Front view of a car on a road, suitable for vehicle recognition",
    capabilities: [
      { title: "Plate capture", description: "Plates are read from the camera view and stored with the time and location of the pass." },
      { title: "Vehicle context", description: "The read sits with the vehicle event so operators are not matching a plate to a story later." },
      { title: "Access and tolling support", description: "Passage records are prepared for the access or tolling process you already run." },
      { title: "Review queue", description: "Low-confidence reads are held for a person instead of being treated as certain." },
    ],
    benefits: [
      "Fewer manually transcribed plates.",
      "A passage record that operations and investigations can share.",
      "Uncertain reads are visible rather than silently accepted.",
    ],
    relatedHref: "/solutions/intelligent-traffic-management",
    relatedLabel: "Intelligent Traffic Management",
    seo: {
      title: "ANPR & Vehicle Recognition",
      description: "Automatic number plate recognition and vehicle reads for access, tolling and traffic operations, with uncertain results held for review.",
    },
  },
  {
    slug: "fire-and-smoke",
    title: "Fire & Smoke Detection",
    summary: "Bring visible fire and smoke to the attention of the people who can respond, using cameras that are already in place.",
    description:
      "Fire and smoke detection watches camera views for visible signs of fire or smoke and raises them for confirmation. It is an early awareness aid for industrial and site teams, alongside — not instead of — alarms, inspections and emergency procedures.",
    image: "visionFire",
    imageAlt: "Firefighters working at a large fire",
    capabilities: [
      { title: "Visible fire cues", description: "Flames in a camera view are raised for a person to confirm." },
      { title: "Smoke cues", description: "Smoke that the camera can see is included in the same alert path." },
      { title: "Location context", description: "The alert names the camera and the time so response starts in the right place." },
      { title: "Event history", description: "Confirmed and reviewed events remain available after the moment has passed." },
    ],
    benefits: [
      "Another pair of eyes on views people cannot watch continuously.",
      "Alerts carry a place and a time.",
      "The safety procedure stays in human hands.",
    ],
    relatedHref: "/solutions/ppe-detection",
    relatedLabel: "PPE Detection & Workplace Safety",
    seo: {
      title: "Fire & Smoke Detection",
      description: "Camera-based awareness of visible fire and smoke for industrial and site teams, with alerts a person confirms.",
    },
  },
  {
    slug: "intrusion",
    title: "Intrusion Detection",
    summary: "Notice when a person or vehicle enters an area that should be empty, and give security a specific view to check.",
    description:
      "Intrusion detection is for perimeters, closed zones and after-hours areas. When something enters a view that should be clear, security receives the camera, the time and a snapshot rather than a vague alarm.",
    image: "visionIntrusion",
    imageAlt: "Two security cameras mounted on an exterior wall",
    capabilities: [
      { title: "Zone awareness", description: "Areas you define as restricted are the ones that raise an alert." },
      { title: "Person and vehicle presence", description: "The alert distinguishes that something is there, for a guard to identify." },
      { title: "After-hours coverage", description: "The same rule can apply when the site is closed and staffing is lighter." },
      { title: "Snapshot review", description: "Security sees the moment, not only a siren." },
    ],
    benefits: [
      "Guards spend attention on a real view.",
      "After-hours coverage is more consistent.",
      "Events are easier to review the next day.",
    ],
    relatedHref: "/solutions/ppe-detection",
    relatedLabel: "PPE Detection & Workplace Safety",
    seo: {
      title: "Intrusion Detection",
      description: "Camera alerts when a person or vehicle enters a restricted or after-hours area, with a snapshot for security review.",
    },
  },
  {
    slug: "human-fall",
    title: "Human Fall Detection",
    summary: "Raise a person-down event in a monitored area so the nearest responsible team can look immediately.",
    description:
      "A fall on a site or in a facility is time-critical. Human fall detection is designed to notice a person down in a camera view and alert the team responsible for that area. It supports response. It does not replace supervision or emergency care.",
    image: "visionFall",
    imageAlt: "Construction workers in helmets and harnesses working at height on reinforcing steel",
    capabilities: [
      { title: "Person-down alerts", description: "A posture consistent with a fall is raised for immediate review." },
      { title: "Camera and time", description: "Responders know where to look and when the view changed." },
      { title: "Industrial and site views", description: "The check is aimed at workplaces, not a consumer gadget." },
      { title: "Review record", description: "The event can be revisited in a safety briefing." },
    ],
    benefits: [
      "A faster look when someone may be hurt.",
      "Less dependence on a colleague happening to see the event.",
      "A record for the safety review that follows.",
    ],
    relatedHref: "/solutions/ppe-detection",
    relatedLabel: "PPE Detection & Workplace Safety",
    seo: {
      title: "Human Fall Detection",
      description: "Workplace camera alerts when a person appears to have fallen, with location and time for the responding team.",
    },
  },
  {
    slug: "crowd-counting",
    title: "Crowd & People Counting",
    summary: "Understand how many people are in a view so operations can manage capacity, staffing and safety.",
    description:
      "People counting turns a camera into a measure of occupancy. Venue, retail and site teams use it to see when an area is busier than planned and to review patterns after the event, without treating the count as a perfect census.",
    image: "visionCrowd",
    imageAlt: "A large audience gathered at a live event",
    capabilities: [
      { title: "Occupancy awareness", description: "A running sense of how many people are in the defined view." },
      { title: "Busy-period visibility", description: "Peaks are visible to the team managing the space." },
      { title: "Historical patterns", description: "Counts over time support staffing and layout decisions." },
      { title: "Operational thresholds", description: "A level you set can prompt a person to look, not an automatic penalty." },
    ],
    benefits: [
      "Capacity conversations use an observation, not only a feeling.",
      "Staffing can follow the actual busy periods.",
      "Safety teams see when a space is building up.",
    ],
    relatedHref: "/solutions/intelligent-traffic-management",
    relatedLabel: "Intelligent Traffic Management",
    seo: {
      title: "Crowd & People Counting",
      description: "Camera-based people counts for occupancy, busy periods and operational thresholds in venues, retail and sites.",
    },
  },
  {
    slug: "pedestrian-safety",
    title: "Vehicle & Pedestrian Safety",
    summary: "Notice when vehicles and people are in conflict in the same space, so site and road teams can intervene.",
    description:
      "Shared spaces — site gates, depots, urban crossings — are where vehicles and people meet. This capability highlights those moments for the operator responsible for the area, using the cameras already pointed at them.",
    image: "visionPedestrian",
    imageAlt: "A city street with vehicles and people sharing the road space",
    capabilities: [
      { title: "Shared-space awareness", description: "People and vehicles in the same operational view are considered together." },
      { title: "Conflict cues", description: "Close or unexpected mixing is raised for a person to judge." },
      { title: "Gate and yard use", description: "Depots and site entrances are as relevant as public roads." },
      { title: "Reviewable events", description: "The moment can be revisited in a safety or traffic briefing." },
    ],
    benefits: [
      "Operators see risky mixing sooner.",
      "Yard and gate rules are easier to supervise.",
      "Briefings can use a specific event.",
    ],
    relatedHref: "/solutions/intelligent-traffic-management",
    relatedLabel: "Intelligent Traffic Management",
    seo: {
      title: "Vehicle & Pedestrian Safety Detection",
      description: "Camera awareness when vehicles and people share a yard, gate or road space, for operators who need to intervene.",
    },
  },
  {
    slug: "driver-drowsiness",
    title: "Driver Drowsiness Detection",
    summary: "Support fleet safety by noticing signs of drowsiness and giving a supervisor a reason to check in.",
    description:
      "Driver drowsiness detection watches for visible signs that a driver may be losing alertness and notifies the fleet operation. It is a prompt for a human check, not a judgment about a person and not a guarantee that every risk will be seen.",
    image: "visionDrowsiness",
    imageAlt: "Driver's view from inside a car on the road at dusk",
    capabilities: [
      { title: "Alertness cues", description: "Visible signs associated with drowsiness are raised for review." },
      { title: "Fleet context", description: "The notice reaches the operation responsible for that vehicle." },
      { title: "Privacy-minded use", description: "The purpose is safety follow-up, and access should match that purpose." },
      { title: "Event record", description: "Supervisors can see when the cue occurred." },
    ],
    benefits: [
      "A prompt to check on a driver before a journey continues unchanged.",
      "Fleet safety conversations have a specific event.",
      "The decision to intervene stays with a person.",
    ],
    relatedHref: "/industries/logistics",
    relatedLabel: "Logistics & Supply Chain",
    seo: {
      title: "Driver Drowsiness Detection",
      description: "In-vehicle cues of driver drowsiness raised to fleet supervisors as a prompt for a human check.",
    },
  },
  {
    slug: "industrial-defect",
    title: "Industrial Defect Detection",
    summary: "Flag visible product and component defects on a line so quality reviewers look at the items that need a decision.",
    description:
      "Industrial defect detection applies computer vision where a person would otherwise inspect every unit by eye. Likely defects are queued for quality review. Accepted product keeps moving. The quality standard remains the one your process defines.",
    image: "visionDefect",
    imageAlt: "Close view of hands working on an electronic assembly",
    capabilities: [
      { title: "Visual inspection support", description: "Units with a visible issue are separated for a reviewer." },
      { title: "Line-speed awareness", description: "The check is meant to keep up with production, not to stop it for every item." },
      { title: "Review queue", description: "Quality sees the item and the reason it was flagged." },
      { title: "Process feedback", description: "Repeated flags can be discussed with production, not only discarded one by one." },
    ],
    benefits: [
      "Reviewers spend time on likely defects.",
      "Fewer issues leave the line unnoticed.",
      "Quality and production share a concrete example.",
    ],
    relatedHref: "/industries/manufacturing",
    relatedLabel: "Manufacturing & Industrial Automation",
    seo: {
      title: "Industrial Defect Detection",
      description: "Computer vision that flags visible manufacturing defects for quality review without replacing the quality standard.",
    },
  },
  {
    slug: "traffic-incidents",
    title: "Traffic Incident Detection",
    summary: "Surface wrong-way movement, stalled vehicles and other visible incidents for the control room while they can still act.",
    description:
      "Traffic incident detection watches road cameras for events that change how the network should be managed. Operators receive the camera, the type of event and the time, and they decide the response.",
    image: "visionIncident",
    imageAlt: "Aerial view of a busy highway interchange",
    capabilities: [
      { title: "Incident cues", description: "Wrong-way travel, stopped vehicles and unusual flow are candidates for an alert." },
      { title: "Operator review", description: "A person confirms the event before it becomes an operational action." },
      { title: "Camera context", description: "The alert is tied to a view the control room can open." },
      { title: "After-action record", description: "Events remain available for the operations review." },
    ],
    benefits: [
      "The control room hears about visible incidents sooner.",
      "Response starts from a camera, not only a public call.",
      "Reviews use a record of what was seen.",
    ],
    relatedHref: "/solutions/intelligent-traffic-management",
    relatedLabel: "Intelligent Traffic Management",
    seo: {
      title: "Traffic Incident Detection",
      description: "Wrong-way, stalled-vehicle and flow incident cues from road cameras, confirmed by traffic operators.",
    },
  },
];

export const visionCards: VisionCard[] = [
  {
    title: "PPE Detection",
    summary: "Monitor helmets, vests and other protective equipment across industrial and construction cameras.",
    image: "solutionPpe",
    imageAlt: "Industrial worker in a helmet and high-visibility vest",
    href: "/solutions/ppe-detection",
  },
  ...visionSolutions.map((item) => ({
    title: item.title,
    summary: item.summary,
    image: item.image,
    imageAlt: item.imageAlt,
    href: `/solutions/vision/${item.slug}`,
  })),
];

export function getVisionSolution(slug: string | undefined): VisionSolution | undefined {
  return visionSolutions.find((item) => item.slug === slug);
}
