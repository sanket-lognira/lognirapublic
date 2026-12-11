import type { Article } from "@/lib/types";

export const articles: Article[] = [
  {
    slug: "ai-agents-enterprise-operations",
    title: "How AI Agents Are Transforming Enterprise Operations",
    summary: "What changes when software can pursue a business task across steps — and where a person still has to own the outcome.",
    date: "14 January 2026",
    readingTime: "5 min read",
    author: "Lognira IT Editorial",
    image: "insightAgents",
    imageAlt: "AI illustration of autonomous AI agents coordinating work",
    sections: [
      {
        paragraphs: [
          "An AI agent is not a longer chat box. It is software asked to pursue a goal across more than one step: read a request, gather the missing pieces, draft the next action and stop when a person should decide. Enterprise teams are adopting that pattern because so much operational work is coordination rather than judgment.",
          "The useful question is not whether an agent can sound capable. It is whether the task has a clear start, a known set of inputs and a point where authority ends.",
        ],
      },
      {
        heading: "Where agents earn their place",
        paragraphs: [
          "Intake is the most common starting point. A request arrives by email with attachments, and someone has to classify it, notice what is missing and route it. An agent can prepare that pack. Service follow-up is another: chasing a document, summarizing a thread, or reminding an owner that a case has stalled.",
          "Procurement checks, tender first-reads and internal status updates follow the same shape. The agent does the assembly. The specialist keeps the decision. If there is no decision worth protecting, the task may not need an agent at all — a simpler rule will do.",
        ],
      },
      {
        heading: "What has to be designed, not hoped for",
        paragraphs: [
          "Agents fail in predictable ways. They act on stale instructions. They treat a confident sentence as a source. They continue when the case is the exception the process was built to catch. A workable design names the sources, the actions that are allowed, and the cases that must stop.",
          "Access matters as much as accuracy. An agent that can see every folder will eventually answer from a folder the user should not have opened. Role-based retrieval is part of the product, not a later control.",
        ],
      },
      {
        heading: "A practical way to begin",
        paragraphs: [
          "Pick one process with a patient owner and a definition of done. Measure the current cycle time and the kinds of exceptions that already occur. Let the agent prepare the first pass for a limited period, with a person approving anything that changes a record or a customer commitment.",
          "Expand only after the exception path is boringly clear. That is the transformation: not a workforce of unattended bots, but operational work that moves without waiting for someone to remember the next email.",
        ],
      },
    ],
    related: [
      { label: "AI Agents & Business Automation", to: "/services/ai-agents" },
      { label: "Enterprise AI Copilot", to: "/solutions/enterprise-ai-copilot" },
    ],
    seo: {
      title: "How AI Agents Are Transforming Enterprise Operations",
      description: "Where enterprise AI agents help with intake and follow-up, and why authority, sources and exception paths still belong to people.",
    },
  },
  {
    slug: "what-is-retrieval-augmented-generation",
    title: "What Is Retrieval-Augmented Generation?",
    summary: "Why answering from your own documents is a different problem from asking a general model to improvise.",
    date: "4 February 2026",
    readingTime: "5 min read",
    author: "Lognira IT Editorial",
    image: "insightRag",
    imageAlt: "AI illustration of retrieval augmented generation knowledge graphs",
    sections: [
      {
        paragraphs: [
          "Retrieval-augmented generation, usually shortened to RAG, is a way of answering questions by first finding relevant passages in a defined collection and then drafting a response from those passages. The model is not asked to remember your contracts. It is asked to use the pages you retrieved.",
          "That distinction matters. A general model can write a fluent policy that your company does not have. A retrieval step ties the draft to material you chose.",
        ],
      },
      {
        heading: "What business users should expect",
        paragraphs: [
          "A serious RAG application shows its sources. If the assistant says a payment term is thirty days, the reviewer should be able to open the clause. If nothing relevant was found, the honest answer is that the collection does not contain it, not a plausible invention.",
          "Freshness is part of the product. A policy updated last week is useless if the index still holds last quarter’s file. Someone has to own what is in the collection and when it is refreshed.",
        ],
      },
      {
        heading: "Why this is not the same as fine-tuning",
        paragraphs: [
          "Fine-tuning changes how a model behaves by training it on examples. It can be the right tool for a stable style or a narrow classification. It is a poor place to store facts that change, because updating a fact means training again, and you still may not be able to point at the page.",
          "RAG keeps the facts in documents you can replace. That is why it suits policies, manuals, tenders and product information. It does not remove the need to check an answer. It makes the check possible.",
        ],
      },
      {
        heading: "The questions worth asking a vendor",
        paragraphs: [
          "Ask what happens when the user is not allowed to see a document that would otherwise match. Ask how contradictory sources are handled. Ask how an empty retrieval is shown. Ask who can add or remove material.",
          "If those answers are vague, the demo is a chat window, not a business system. Retrieval is only useful when the collection, the permissions and the refusal to guess are designed together.",
        ],
      },
    ],
    related: [
      { label: "Generative AI & Enterprise Copilots", to: "/services/generative-ai" },
      { label: "Enterprise AI Copilot", to: "/solutions/enterprise-ai-copilot" },
    ],
    seo: {
      title: "What Is Retrieval-Augmented Generation?",
      description: "A plain-language explanation of RAG: answering from retrieved business documents, with sources, permissions and an honest empty result.",
    },
  },
  {
    slug: "automating-invoice-processing",
    title: "Automating Invoice Processing Using AI",
    summary: "What changes for accounts payable when an invoice is read, checked and held for a person only when it fails.",
    date: "25 February 2026",
    readingTime: "5 min read",
    author: "Lognira IT Editorial",
    image: "insightInvoice",
    imageAlt: "AI illustration of invoice automation technology",
    sections: [
      {
        paragraphs: [
          "Invoice processing looks simple until you count the layouts. Every supplier places the tax identifier, the date and the lines somewhere else. Staff retype those values, then discover a total that does not match. The delay is not the posting. It is the reading.",
          "AI extraction does not remove accounts payable. It changes the starting point from a blank form to a prepared record that has already been checked against a few rules.",
        ],
      },
      {
        heading: "What should be captured",
        paragraphs: [
          "A useful invoice record includes the vendor, tax identifiers such as a GSTIN where they apply, the invoice number and date, the line items, and the tax treatment. A single grand total is not enough, because mismatches hide inside the lines.",
          "The output should be structured. Finance systems do not want a paragraph. They want fields that can be matched to a purchase order and a vendor master. If a field is uncertain, it should travel as uncertain, not as a confident guess.",
        ],
      },
      {
        heading: "Where people remain essential",
        paragraphs: [
          "New supplier layouts, handwritten notes, and bills that fail a tax check are not failures of the process. They are the work the process exists to catch. A good design stops those records and shows the reviewer why.",
          "Integration is a business question as much as a technical one. Who is allowed to post? What happens to a duplicate invoice number? Which exceptions return to the supplier? Those rules should be decided before anyone celebrates a demo on a clean sample.",
        ],
      },
      {
        heading: "How to judge a solution",
        paragraphs: [
          "Test it on your documents, including the awkward ones. Ask to see a failed check, not only a perfect extraction. Confirm that a reviewer can trace a value back to the page. Confirm that the record your ERP needs is the record being produced.",
          "Automation here is successful when the queue of ordinary invoices moves, and the queue of exceptions is shorter and clearer. It is not successful when every bill still waits for the same full manual read.",
        ],
      },
    ],
    related: [
      { label: "AI Invoice Processing", to: "/solutions/ai-invoice-processing" },
      { label: "Document Intelligence", to: "/services/document-intelligence" },
    ],
    seo: {
      title: "Automating Invoice Processing Using AI",
      description: "How AI invoice capture, tax checks and structured records change accounts payable without removing human review of exceptions.",
    },
  },
  {
    slug: "computer-vision-industrial-safety",
    title: "Computer Vision Applications in Industrial Safety",
    summary: "Helmets, restricted areas, smoke and falls: what cameras can contribute to safety, and what they must not be asked to replace.",
    date: "11 March 2026",
    readingTime: "6 min read",
    author: "Lognira IT Editorial",
    image: "ppeHelmet",
    imageAlt: "AI illustration of workplace safety technology",
    sections: [
      {
        paragraphs: [
          "Industrial sites already record a great deal of video. Most of it is watched after an incident, if it is watched at all. Computer vision changes the timing. A camera can notice a missing helmet, a person in a closed zone, visible smoke, or someone down, and ask a supervisor to look while the shift is still running.",
          "That is a meaningful change. It is not a safety management system by itself. Inspections, permits, training and the authority to stop work remain human responsibilities.",
        ],
      },
      {
        heading: "The applications that fit",
        paragraphs: [
          "PPE checks are the clearest fit: helmets, high-visibility vests, eye protection, gloves and footwear, where the camera can actually see them. Restricted areas are next, because the rule is spatial and the camera already points at the gate or the bay. Fire and smoke, and falls, matter because the cost of a late look is high.",
          "Each of these produces an alert with a snapshot. The snapshot is the point. A supervisor needs to see the scene, not a percentage on a slide.",
        ],
      },
      {
        heading: "Limits that should be said out loud",
        paragraphs: [
          "Cameras miss what they cannot see. Occlusion, glare, distance and a badly aimed view all create uncertain detections. An uncertain result should be labelled uncertain. Treating it as compliant, or as a violation, teaches the team to ignore the system.",
          "Privacy and labour relations belong in the design. People should know that safety cameras are used for safety observations, who can open a clip, and how long it is kept. A tool that feels like covert surveillance will not be trusted with a safety conversation.",
        ],
      },
      {
        heading: "Demonstration is not deployment",
        paragraphs: [
          "A dashboard with sample counts is a way to show the idea. It is not evidence that a model is running on your yard. Any serious discussion should move quickly to your camera positions, your lighting, your definition of a violation and who responds at two in the morning.",
          "Used that way, vision is a disciplined extra observer. Used as a promise that incidents will no longer happen, it is a brochure.",
        ],
      },
    ],
    related: [
      { label: "PPE Detection & Workplace Safety", to: "/solutions/ppe-detection" },
      { label: "Computer Vision", to: "/services/computer-vision" },
    ],
    seo: {
      title: "Computer Vision Applications in Industrial Safety",
      description: "How cameras support PPE checks, restricted areas, smoke and fall awareness, and why uncertain detections and human response still matter.",
    },
  },
  {
    slug: "predictive-maintenance-reliability",
    title: "How Predictive Maintenance Improves Equipment Reliability",
    summary: "Moving from a calendar, or a breakdown, to a plan that uses the history the asset has already given you.",
    date: "26 March 2026",
    readingTime: "5 min read",
    author: "Lognira IT Editorial",
    image: "insightMaintenance",
    imageAlt: "AI illustration of predictive maintenance insights",
    sections: [
      {
        paragraphs: [
          "Most maintenance is either scheduled or reactive. Scheduled work is fair to the calendar and sometimes unfair to the machine: healthy equipment is opened, and a failing asset waits its turn. Reactive work is honest about failure and expensive about everything around it.",
          "Predictive maintenance sits between them. It uses history — failures, work orders, readings — to suggest where attention is more likely to matter soon. The suggestion is an input to planning, not a command.",
        ],
      },
      {
        heading: "What the data has to be",
        paragraphs: [
          "A model cannot invent a history you did not keep. If failures were never recorded against an asset, the first project is the record, not the forecast. Sensor streams help when they exist and are trusted. They are not a requirement for every useful first step.",
          "Rare failures are a particular trap. An asset that breaks once a decade will not yield a neat curve. In that case the honest product is better visibility and a clearer work history, not a precise day of failure.",
        ],
      },
      {
        heading: "What improves when it works",
        paragraphs: [
          "Planners group work instead of chasing the latest breakdown. Parts are discussed before the line is down. Operations can see why a machine is being taken out, because the recommendation is written in operational language rather than only as a score.",
          "Reliability improves when those conversations become normal. The software does not tighten a bolt. It changes which bolt is discussed this week.",
        ],
      },
      {
        heading: "How to start without a grand programme",
        paragraphs: [
          "Choose one asset class that hurts when it stops and that already has some history. Agree what a useful recommendation looks like: inspect, plan a window, or keep watching. Review the suggestions with the people who will reject the bad ones.",
          "Keep the rejection. A maintenance system that cannot record “we looked and it was fine” will slowly train everyone to ignore it.",
        ],
      },
    ],
    related: [
      { label: "Predictive Maintenance", to: "/solutions/predictive-maintenance" },
      { label: "Manufacturing", to: "/industries/manufacturing" },
    ],
    seo: {
      title: "How Predictive Maintenance Improves Equipment Reliability",
      description: "Why equipment history, anomaly review and planner-approved recommendations matter more than a promised failure date.",
    },
  },
  {
    slug: "ai-intelligent-transportation",
    title: "AI in Intelligent Transportation Systems",
    summary: "Plate reads, vehicle classes and incident cues — and the operator who still decides what the road should do.",
    date: "15 April 2026",
    readingTime: "5 min read",
    author: "Lognira IT Editorial",
    image: "insightTransport",
    imageAlt: "AI illustration of smart transport insights",
    sections: [
      {
        paragraphs: [
          "Intelligent transportation is a broad phrase. In day-to-day operations it usually means a more timely picture of vehicles and incidents: who passed, what kind of vehicle it was, whether something is stopped, and whether a camera is even working.",
          "Artificial intelligence helps where the raw material is video and the needed output is a structured event. It does not drive the road. It helps the control room see.",
        ],
      },
      {
        heading: "The events that matter",
        paragraphs: [
          "Automatic number plate recognition supports access, tolling and investigations when a plate can be tied to a time and a place, and when uncertain reads are reviewed. Classification and counting support planning when they run continuously rather than as an occasional survey.",
          "Wrong-way movement and stalled vehicles matter because the response is time-sensitive. An alert that arrives after the queue has already formed is a report, not an operation.",
        ],
      },
      {
        heading: "Integration without the mythology",
        paragraphs: [
          "Tolling and traffic systems already exist. A vision layer is valuable when it can hand them a record they recognize: a passage, a class, an incident, a camera identifier. It is not valuable when it creates a second universe of data nobody posts into the process of record.",
          "Public-space cameras also raise a plain obligation. People should be able to understand why a plate or a scene is retained and who can open it. That is an operating policy, and it should be settled with the technology, not after a complaint.",
        ],
      },
      {
        heading: "What a buyer should ask",
        paragraphs: [
          "Ask to see a wrong-way alert and a low-confidence plate, not only a sunny demo of a clean sign. Ask what the operator is expected to do in the first minute. Ask how camera failure is shown, because a dark feed is itself an incident.",
          "The measure of success is a control room that acts sooner and argues less about what the camera showed. It is not a claim that congestion has been solved.",
        ],
      },
    ],
    related: [
      { label: "Computer Vision services", to: "/services/computer-vision" },
      { label: "Transportation", to: "/industries/transportation" },
    ],
    seo: {
      title: "AI in Intelligent Transportation Systems",
      description: "How ANPR, vehicle classification and incident detection support traffic operators, and what still has to be a human decision.",
    },
  },
  {
    slug: "enterprise-apps-dotnet-react",
    title: "Enterprise Application Development with .NET and React",
    summary: "Why this pairing shows up so often when the real requirement is a dependable business system, not a one-off site.",
    date: "6 May 2026",
    readingTime: "5 min read",
    author: "Lognira IT Editorial",
    image: "insightSoftware",
    imageAlt: "AI illustration of modern software delivery",
    sections: [
      {
        paragraphs: [
          "Enterprise applications fail less often from a lack of features than from a poor fit. The approval is in the wrong order. The integration retypes a record the finance system already holds. The screen assumes a desktop and the work happens on a yard.",
          "ASP.NET Core and React are a common answer to that class of problem because they separate a dependable server-side process from an interface people can actually use. The business case is not the brand names. It is the shape of the system.",
        ],
      },
      {
        heading: "What leaders should care about",
        paragraphs: [
          "Reliability: can the workflow be repeated tomorrow by someone who was not in the design meeting? Access: can you say which role may approve, export or see a record? Integration: does the system exchange the record, or does it create a second copy?",
          "Maintainability sits beside those. A system that only the original author can change is a risk, whatever framework it uses. Clear boundaries — a service that owns orders, another that owns documents — make later change cheaper.",
        ],
      },
      {
        heading: "When custom software is justified",
        paragraphs: [
          "Buy a package when the process is ordinary and the vendor’s workflow is acceptable. Build when the control, the exception path or the integration is the business. Many organizations do both: a package for a standard function, and a custom application where the work is specific.",
          "APIs are the hinge. A React screen and a .NET service are only as useful as the contract between them and the systems around them. That contract should be something a business owner can describe: what is submitted, what comes back, and who is allowed to call it.",
        ],
      },
      {
        heading: "A delivery habit that matters",
        paragraphs: [
          "Show a thin slice of the real workflow early, including one ugly exception. A happy-path prototype hides the approval that will dominate the project. Include the people who will reject a bad screen, not only the sponsor.",
          "The result you want is uneventful: staff complete the job, the record lands once, and a later change does not require a freeze of the whole estate.",
        ],
      },
    ],
    related: [
      { label: "Custom Software Development", to: "/services/custom-software" },
      { label: "API & Microservices", to: "/services/api-microservices" },
    ],
    seo: {
      title: "Enterprise Application Development with .NET and React",
      description: "What business leaders should expect from ASP.NET Core and React systems: fit, access, integration and a workflow that survives its authors.",
    },
  },
  {
    slug: "ai-powered-network-monitoring",
    title: "AI-Powered Network Monitoring",
    summary: "Availability is not a green icon. It is knowing what failed, what else failed with it, and what you owe the business.",
    date: "20 May 2026",
    readingTime: "5 min read",
    author: "Lognira IT Editorial",
    image: "insightNetwork",
    imageAlt: "AI illustration of network reliability insights",
    sections: [
      {
        paragraphs: [
          "Network monitoring has always been able to say that a device stopped answering. The operational pain is everything around that fact: dozens of alerts for one incident, a slow device that has not failed yet, and a monthly report that is assembled by hand from several tools.",
          "AI-assisted monitoring is useful when it reduces that noise and shortens the time to a coherent picture. It is not useful when it hides the underlying status behind a paragraph.",
        ],
      },
      {
        heading: "What operators actually need",
        paragraphs: [
          "They need discovery, so the estate being watched is the estate that exists. They need online and offline state, interface state, and a view of CPU and memory before a device falls over. They need notifications that have been grouped into an incident a person can own.",
          "They also need the service story. A leadership team asks whether the commitment was met. If that number is rebuilt in a spreadsheet, the monitoring system has stopped at the console and missed the business.",
        ],
      },
      {
        heading: "Where assistance helps, and where it should stop",
        paragraphs: [
          "Grouping related alerts, summarizing the first minute of an incident, and pointing at an unusual change are reasonable jobs for assistance. Declaring a root cause as fact is not. The summary should read as a hypothesis an engineer can confirm.",
          "A model that smooths away a red status to sound calm is worse than no model. The device is either reachable or it is not. Assistance sits beside that fact.",
        ],
      },
      {
        heading: "Questions for a selection",
        paragraphs: [
          "Will it see the devices you already own, including the awkward ones? Can an operator tell a grouped incident from a new one? Can you explain an SLA figure without exporting three files? Who is allowed to silence an alert, and is that action recorded?",
          "Answer those, and monitoring becomes part of how the organization keeps its promises. Leave them open, and it remains a screen that someone is asked to watch.",
        ],
      },
    ],
    related: [
      { label: "AI Network Monitoring", to: "/solutions/ai-network-monitoring" },
      { label: "IT & Telecom", to: "/industries/it-telecom" },
    ],
    seo: {
      title: "AI-Powered Network Monitoring",
      description: "How assisted monitoring should group alerts and explain incidents without hiding whether a device is actually up.",
    },
  },
];

export function getArticle(slug: string | undefined): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
