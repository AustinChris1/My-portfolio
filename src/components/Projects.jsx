import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Play,
  Pause,
  ArrowUpRight,
  X,
  Maximize2,
  Youtube,
  Trophy,
} from "lucide-react";
import ReactPaginate from "react-paginate";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import crest from "../assets/crest.png";
import exchange from "../assets/Exchange.png";
import resistor_color_code from "../assets/resistor_color_code.png";
import student_wall from "../assets/student_wall.png";
import attendance from "../assets/attendance.png";
import firstdigit from "../assets/firstdigit.png";
import emergency from "../assets/emergency.png";
import firebase from "../assets/firebase.png";
import firstSmartMart1 from "../assets/firstSmartMart1.png";
import firstSmartMart2 from "../assets/firstSmartMart2.png";
import schoolFinder1 from "../assets/schoolfinder1.png";
import schoolFinder2 from "../assets/schoolfinder2.png";
import schoolFinder3 from "../assets/schoolfinder3.png";
import schoolFinder4 from "../assets/schoolfinder4.png";
import schoolFinder5 from "../assets/schoolfinder5.png";
import schoolFinder6 from "../assets/schoolfinder6.png";
import solSweep1 from "../assets/SolSweep1.png";
import solSweep2 from "../assets/SolSweep2.png";
import mysite from "../assets/mysite.png";
import Agrosense1 from "../assets/Agrosense1.jpeg";
import Agrosense2 from "../assets/Agrosense2.jpeg";
import Agrosense3 from "../assets/Agrosense3.png";
import Agrosense4 from "../assets/Agrosense4.png";
import Agrosense5 from "../assets/Agrosense5.png";
import FamilyAnchor1 from "../assets/familyanchor1.png";
import FamilyAnchor2 from "../assets/familyanchor2.png";
import FamilyAnchor3 from "../assets/familyanchor3.png";
import Lms1 from "../assets/Lms1.png";
import Lms2 from "../assets/Lms2.png";
import Lms3 from "../assets/Lms3.png";
import Lms4 from "../assets/Lms4.png";
import Lms5 from "../assets/Lms5.png";
import Lms6 from "../assets/Lms6.png";
import Lms7 from "../assets/Lms7.png";
import siwz1 from "../assets/siwz1.png";
import siwz2 from "../assets/siwz2.png";
import siwz3 from "../assets/siwz3.png";
import siwz4 from "../assets/siwz4.png";
import siwz5 from "../assets/siwz5.png";
import siwz6 from "../assets/siwz6.png";
import SyncTradeBot1 from "../assets/SyncTradeBot1.png";
import SyncTradeBot2 from "../assets/SyncTradeBot2.png";
import SyncTradeBot3 from "../assets/SyncTradeBot3.png";
import SyncTradeBot4 from "../assets/SyncTradeBot4.png";
import SyncTradeBot5 from "../assets/SyncTradeBot5.png";
import SyncTradeBot6 from "../assets/SyncTradeBot6.png";
import sohadan1 from "../assets/sohadan1.png";
import sohadan2 from "../assets/sohadan2.png";
import sohadan3 from "../assets/sohadan3.png";
import sohadan4 from "../assets/sohadan4.png";
import sohadan5 from "../assets/sohadan5.png";
import DoorAccessControl from "../assets/DoorAccessControl.png";
import OGReceipts1 from "../assets/OGReceipts1.png";
import OGReceipts2 from "../assets/OGReceipts2.png";
import OGReceipts3 from "../assets/OGReceipts3.png";
import OGReceipts4 from "../assets/OGReceipts4.png";
import BodyMeasure1 from "../assets/BodyMeasure1.png";
import BodyMeasure2 from "../assets/BodyMeasure2.png";
import BodyMeasure3 from "../assets/BodyMeasure3.png";
import BodyMeasure4 from "../assets/BodyMeasure4.png";
import BodyMeasure5 from "../assets/BodyMeasure5.png";
import BodyMeasure6 from "../assets/BodyMeasure6.png";
import DegenBot from "../assets/DegenBot.jpg";
import DegenBot1 from "../assets/DegenBot1.jpg";
import DegenBot2 from "../assets/DegenBot2.jpg";
import DegenBot3 from "../assets/DegenBot3.jpg";
import DegenBot4 from "../assets/DegenBot4.jpg";
import DegenBot5 from "../assets/DegenBot5.jpg";
import DegenBot6 from "../assets/DegenBot6.jpg";


import Hack_Theia from "../assets/Hack_Theia.jpg";
import Hack_Heirloom from "../assets/Hack_Heirloom.jpg";
import Hack_Prion from "../assets/Hack_Prion.jpg";
import Hack_Aval from "../assets/Hack_Aval.jpg";
import Hack_Clawback from "../assets/Hack_Clawback.jpg";
import earmark1 from "../assets/earmark1.png";
import earmark2 from "../assets/earmark2.png";
import earmark3 from "../assets/earmark3.png";
import earmark4 from "../assets/earmark4.png";
import equilux1 from "../assets/equilux1.png";
import equilux2 from "../assets/equilux2.png";
import equilux3 from "../assets/equilux3.png";
import equilux4 from "../assets/equilux4.png";
import shigo1 from "../assets/shigo1.png";
import shigo2 from "../assets/shigo2.png";
import shigo3 from "../assets/shigo3.png";
import shigoSite1 from "../assets/shigo-site1.png";
import shigoSite2 from "../assets/shigo-site2.png";
import shigoSite3 from "../assets/shigo-site3.png";

gsap.registerPlugin(ScrollTrigger);

const hasGithub = (project) =>
  Boolean(project.github && project.github !== "#");

const projectsData = [
  {
    images: [Agrosense1, Agrosense2, Agrosense3, Agrosense4, Agrosense5],
    title: "AgroSense360",
    description:
      "AI + IoT multilingual rover for crop health monitoring and farmer advisory. Built the full stack: ESP32/Arduino sensing, vision pipeline, and a React dashboard that delivers advice in local languages.",
    tech: ["React", "TailwindCSS", "Firebase", "ESP32", "Arduino", "Python"],
    link: "https://schoolfinderabj.web.app/",
    github: "#",
    category: "IoT & Hardware",
  },
  {
    images: [BodyMeasure1, BodyMeasure2, BodyMeasure3, BodyMeasure4, BodyMeasure5, BodyMeasure6],
    title: "Atelier Fit",
    description:
      "Virtual body-measurement app for tailors. Two photos plus height → full sewing measurements (male/female), RTW size suggestion, saved profiles, and exportable measurement cards via MediaPipe.",
    tech: ["React", "TailwindCSS", "Google MediaPipe"],
    link: "https://body-measurement-green.vercel.app",
    github: "#",
    category: "Web Development",
  },
  {
    images: [SyncTradeBot1, SyncTradeBot2, SyncTradeBot3, SyncTradeBot4, SyncTradeBot5, SyncTradeBot6],
    title: "Theia Trading Bot",
    description:
      "Multi-factor event-driven trading system. Fuses exchange + insider wallet flows, liquidations, unlocks, macro events, and multi-timeframe TA into one confluence score, then optionally executes on your exchange account.",
    tech: ["Node.js", "Blockchain"],
    link: "https://theiatrading.vercel.app/",
    github: "#",
    category: "Blockchain",
  },
  {
    images: [DegenBot, DegenBot1, DegenBot2, DegenBot3, DegenBot4, DegenBot5, DegenBot6],
    title: "Degenerate Bot",
    description:
      "A Telegram limit-order bot for Solana tokens where every target is set in market cap, not price. Paste a contract, pick market or limit, set entry and take-profit / stop-loss market caps, and orders fill automatically server-side, even while you're offline. Trades in SOL, USDC or USDT, scans imported wallets for existing bags, and re-quotes every order at fill time so it never dumps into a book that isn't there. Keys are AES-256-GCM encrypted with per-wallet salts; 95 tests cover the parts where being wrong costs money.",
    tech: ["Node.js", "Solana", "Jupiter API", "SQLite", "Telegram Bot", "grammY"],
    link: "https://t.me/DegenerateDDBot",
    github: "#",
    category: "Blockchain",
  },
  {
    images: [DoorAccessControl],
    title: "Door Access Control Simulator",
    description:
      "Proteus simulation of an ESP32-based door access control system: credential flow, lock actuation, and edge logic before hardware bring-up.",
    tech: ["Proteus", "ESP32"],
    link: "#",
    github: "#",
    category: "IoT & Hardware",
  },
  {
    images: [sohadan1, sohadan2, sohadan3, sohadan4, sohadan5],
    title: "SOHADAN Website",
    description:
      "Production marketing site for the Smart Office and Home Automation Dealers Association of Nigeria. Covers services, membership, and brand presence with React, Laravel, and GSAP motion.",
    tech: ["React", "TailwindCSS", "Laravel", "MySQL", "GSAP"],
    link: "https://sohadan.ng",
    github: "#",
    category: "Web Development",
  },
  {
    images: [Lms1, Lms2, Lms3, Lms4, Lms5, Lms6, Lms7],
    title: "FirstDigit Academy (LMS)",
    description:
      "Full learning management system for FirstDigit Academy: courses, enrollment, progress tracking, and interactive learning. End-to-end React front end on a Laravel + MySQL API.",
    tech: ["React", "TailwindCSS", "Laravel", "MySQL"],
    link: "https://acad.firstdigit.com.ng",
    github: "#",
    category: "Web Development",
  },
  {
    images: [FamilyAnchor1, FamilyAnchor2, FamilyAnchor3],
    title: "Family Anchor",
    description:
      "Community platform connecting families to local resources, support services, and events. Clear information architecture and a calm, accessible React UI.",
    tech: ["React", "TailwindCSS"],
    link: "https://familyanchor.org/",
    github: "#",
    category: "Web Development",
  },
  {
    images: [firstSmartMart1, firstSmartMart2],
    title: "FirstSmart Mart",
    description:
      "Production e-commerce for First Digit: cart, checkout, inventory, and admin on a performant React storefront with a Laravel + MySQL backend.",
    tech: ["React", "TailwindCSS", "Laravel", "MySQL"],
    link: "https://spx.firstdigit.com.ng",
    github: "#",
    category: "E-commerce",
  },
  {
    images: [
      schoolFinder1,
      schoolFinder2,
      schoolFinder3,
      schoolFinder4,
      schoolFinder5,
      schoolFinder6,
    ],
    title: "School Finder",
    description:
      "Nigeria-wide school directory (nursery through tertiary) so parents can filter, compare, and discover schools with verified profiles. Built with React and Laravel.",
    tech: ["React", "TailwindCSS", "Laravel", "MySQL"],
    link: "https://schoolfinderabuja.com/",
    github: "https://github.com/AustinChris1/SchoolFinder",
    category: "Education",
  },
  {
    images: [solSweep1, solSweep2],
    title: "Solana Token Sweeper",
    description:
      "Wallet utility that auto-detects non-SOL tokens and swaps them to SOL on Solana. Speed-first UI for cleaning up dust and consolidating balances.",
    tech: ["React", "TailwindCSS", "Javascript", "Vercel"],
    link: "https://solanasweep.vercel.app/",
    github: "https://github.com/AustinChris1/SolSweep",
    category: "Blockchain",
  },
  {
    images: [attendance],
    title: "Attendance System",
    description:
      "RFID + ESP32-CAM attendance system with a React/Firebase dashboard. Real-time presence, analytics, and automated reporting for schools or workplaces.",
    tech: ["React", "Firebase", "ESP32CAM"],
    link: "https://face-access-1.web.app/",
    github: "https://github.com/AustinChris1/AttendanceSystem",
    category: "IoT & Hardware",
  },
  {
    images: [firstdigit],
    title: "First Digit Website",
    description:
      "Corporate platform site for First Digit: brand, services, and digital presence on React with a PHP/MySQL backend.",
    tech: ["React", "PHP", "MySQL", "TailwindCSS"],
    link: "https://www.firstdigit.com.ng/",
    github: "#",
    category: "Web Development",
  },
  {
    images: [emergency],
    title: "Emergency Dashboard",
    description:
      "Real-time emergency response dashboard with live status, data visualization, and alert workflows for coordinating critical situations.",
    tech: ["React", "TailwindCSS", "PHP", "MySQL"],
    link: "#",
    github: "https://github.com/AustinChris1/EmergencySystem",
    category: "Data Analytics",
  },
  {
    images: [firebase],
    title: "ESP32 Firebase Integration",
    description:
      "ESP32 listens to Firebase Realtime Database to drive lights and room temperature monitoring, with hardware control and live graphs on the web.",
    tech: ["ESP32", "Firebase", "Arduino", "IoT"],
    link: "https://esp-test-43661.web.app/#",
    github: "#",
    category: "IoT & Hardware",
  },
  {
    images: [student_wall],
    title: "Motoko Student Wall",
    description:
      "Decentralized student forum on the Internet Computer with Motoko canisters, on-chain interactions, and a JS front end for the IC ecosystem.",
    tech: ["Motoko", "Internet Computer", "JS"],
    link: "https://7vjgk-cqaaa-aaaal-ackqq-cai.icp0.io/",
    github: "#",
    category: "Blockchain",
  },
  {
    images: [crest],
    title: "Crest E-commerce",
    description:
      "Fashion e-commerce with full catalog, cart, and cryptocurrency payment integration. Classic PHP/MySQL stack with crypto checkout.",
    tech: ["HTML", "Bootstrap", "JS", "PHP", "MySQL", "Crypto"],
    link: "#",
    github: "https://github.com/AustinChris1/Crest-E-commerce-Website",
    category: "E-commerce",
  },
  {
    images: [exchange],
    title: "Markov Exchange",
    description:
      "P2P-style exchange flow for selling USDT and receiving NGN. Order handling, chain verification via BSCscan, and a PHP/MySQL backend.",
    tech: ["HTML", "CSS", "JS", "PHP", "MySQL", "BSCscan", "Crypto"],
    link: "#",
    github: "https://github.com/AustinChris1/Send-Crypto-Receive-NGN",
    category: "Blockchain",
  },
  {
    images: [resistor_color_code],
    title: "Resistor Color Code Checker",
    description:
      "C++ utility that maps resistor color bands to resistance values. A foundational electronics tooling project from EEE training.",
    tech: ["C++"],
    link: "#",
    github: "https://github.com/AustinChris1/Resistor-color-code-checker",
    category: "IoT & Hardware",
  },
  {
    images: [mysite],
    title: "First Full-Stack Platform",
    description:
      "Early full-stack build while learning PHP/MySQL: referral system, blog, affiliate mining loop, chat, and admin dashboard. The foundation for later production work.",
    tech: ["PHP", "MySQL", "Bootstrap"],
    link: "#",
    github: "https://github.com/AustinChris1/portfolio",
    category: "Web Development",
  },
];

const hackathonsData = [
  {
    images: [shigoSite1, shigoSite2, shigoSite3, shigo1, shigo2, shigo3],
    title: "Shigo",
    event: "InnovateX, Blaze by Ecobank",
    description:
      "Shigo reduces transfer fraud by confirming a payment only when the person's own bank shows the money, so a screenshot cannot prove it. It does that by reading the bank alerts they already get. Those same alerts are the expense tracker: every naira in and out, sorted, with nothing typed in. The site works on any phone. On Android, an APK reads the bank-app alerts. It does not read SMS or WhatsApp, and it does not hold or move money. Anyone paid by transfer before they hand something over can use it, and anyone can use it only to track money.",
    tech: ["Next.js", "Android"],
    link: "https://useshigo.vercel.app",
    github: "#",
    category: "Web Development",
  },
  {
    images: [earmark1, earmark2, earmark3, earmark4],
    title: "Earmark",
    event: "Celo Agents at Work · Open Corridors",
    award: "Best Stablecoin Adoption · Open Corridors",
    description:
      "A group chat collects money for one bill, and the money can only go to the wallet the group locked in. Earmark is a Telegram agent on Celo: someone names the bill, the amount and the payee's wallet, which is locked at creation and can never be changed. Everyone pays their share from their own wallet, and each payment goes straight from the payer to the locked destination in a single transaction, so the contract never holds a balance and there is no treasurer to trust. The bot tracks who has paid and nudges the rest. Supports 25 Celo stablecoins, x402 payments from other agents, fee abstraction and ERC-8004 agent identity. Live on Celo mainnet.",
    tech: ["Solidity", "Celo", "Telegram Bot", "x402", "ERC-8004", "React"],
    demo: "https://youtu.be/Pfaub-RLAIY",
    link: "https://earmark-agent.onrender.com/",
    github: "https://github.com/AustinChris1/Earmark",
    category: "Blockchain",
  },
  {
    images: [equilux1, equilux2, equilux3, equilux4],
    title: "Equilux",
    event: "Midnight Buildathon",
    award: "Wave 1 & 2",
    description:
      "Pay-transparency reporting that employees can verify, built on Midnight. The EU Pay Transparency Directive makes gender pay gap reports mandatory from June 2027, but today they are self-declared. Equilux lets a company prove its published gap was computed from its complete payroll, co-signed by its own employees, without any individual salary being revealed to the public, colleagues, the regulator or Equilux. A Compact zero-knowledge circuit rejects omitted, invented or duplicate records and verifies the mean gap without in-circuit division, and each worker gets a private inclusion receipt. Proven end to end on a local Midnight network with real ZK proofs.",
    tech: ["Midnight", "Compact", "Zero-Knowledge", "TypeScript", "React"],
    demo: "https://youtu.be/a421rpRWTpI",
    link: "https://equilux-lac.vercel.app",
    submission: "https://app.akindo.io/communities/OVOdn4xqaC8a49qOa/products/4eJNLmraOCeq4LE7",
    github: "https://github.com/AustinChris1/Equilux",
    category: "Blockchain",
  },
  {
    images: [Hack_Heirloom],
    title: "Heirloom",
    event: "Flare Summer Signal",
    description:
      "A trustless dead-man's switch for XRP. Holders write a private, programmable will that is sealed inside a Flare Confidential Compute enclave, so nobody (not the guardians, not Flare, not Heirloom) ever sees it. Proof of life runs through the Flare Data Connector, and the switch itself is an FDC nonexistence attestation proving that no heartbeat reached the ledger across a range. Only after a grace window and an M-of-N guardian threshold does the enclave decrypt the will, price it against the FTSO XRP feed, and sign the XRPL payouts. The XRP never leaves the XRP Ledger.",
    tech: ["Flare", "Confidential Compute", "XRP Ledger", "FDC"],
    demo: "https://youtu.be/NOVKvugroH8",
    link: "https://heirloom.wtf",
    github: "https://github.com/AustinChris1/Heirloom",
    category: "Blockchain",
  },
  {
    images: [Hack_Prion],
    title: "Prion",
    event: "Hack Hydra",
    description:
      "Retractions do not stop at the paper. A notice reaches the paper it retracts, not the papers built on top of it. Prion walks the citation graph on HydraDB, classifies every edge by how load-bearing it is (reusing a paper's data scores 1.0, a passing mention 0.15, a citation made to dispute it 0.0), and decays contamination across hops. It splits citations by date into pre-retraction, post-retraction, and the largest hidden bucket, latent: cited before the retraction and never corrected since. Missing full text is excluded, never guessed. Track 1, Enterprise Context and Ontology.",
    tech: ["HydraDB", "Graph DB", "Next.js", "OpenAlex"],
    demo: "https://youtu.be/DuxMiFqGYrg",
    link: "https://useprion.vercel.app",
    github: "https://github.com/AustinChris1/prion",
    category: "AI & Data",
  },
  {
    images: [Hack_Aval],
    title: "Aval",
    event: "Botchain #2",
    description:
      "A letter of credit for AI agents on BOT Chain. Money is locked to a job, a rulebook and an examiner: the agent proposes payments but the mandate decides (named recipients, an exact method, per-call and total caps, an expiry), and the agent never holds the funds. The fee is drawable only after the examiner named at issuance scores the exact evidence hash above the credit's threshold, read from the ERC-8004 Validation Registry. The credit is itself an ERC-721, so the claim is assignable, exactly as documentary credits have worked for centuries. A payment outside the rules is refused by the chain and the revert is recorded forever.",
    tech: ["Solidity", "BOT Chain", "ERC-8004", "Next.js"],
    demo: "https://youtu.be/Z-APm6ob68E",
    link: "https://aval-botchain.vercel.app",
    github: "https://github.com/AustinChris1/Aval",
    category: "Blockchain",
  },
  {
    images: [Hack_Clawback],
    title: "Clawback",
    event: "PixelForge",
    description:
      "Your inbox contains money you forgot to collect. Clawback is an AI agent that reads your retail emails, works out what companies owe you, and drafts the claim email for you to send. It classifies and extracts each email with the Claude API under a strict JSON schema, links a later sale back to an earlier receipt, and checks it against a knowledge base of retailer policies (return windows, price-adjustment windows, delivery guarantees, warranties), then surfaces only what is still claimable and in time. Four claim types today: price drop, late delivery, return window, and warranty.",
    tech: ["Typescript", "Next.js", "AI Agent"],
    demo: "https://youtu.be/_fwN6KDlit0",
    link: "https://clawbackhq.vercel.app",
    github: "https://github.com/AustinChris1/Clawback",
    category: "AI & Data",
  },
  {
    images: [siwz1, siwz2, siwz3, siwz4, siwz5, siwz6],
    title: "ZBooks",
    event: "ZecHub",
    description:
      "Non-custodial accounting and structured batch payouts for Zcash teams and DAOs. It reads the treasury read-only through a Unified Full Viewing Key, categorises transactions, generates P&L and CSV exports, and turns payouts into an M-of-N approval flow that is HMAC-bound to the exact payable set, so editing any line invalidates prior approvals. The treasurer's own wallet signs every payment through a single ZIP 321 QR, and ZBooks never holds spending keys. Built on SIWZ, a Zcash-native sign-in primitive shipped in the same repo.",
    tech: ["Next.js", "TypeScript", "Zcash", "SIWZ", "AES-256-GCM"],
    demo: "https://youtu.be/An8s-ca0ZxQ",
    link: "https://zecbooks.vercel.app",
    github: "https://github.com/AustinChris1/ZBooks-SIWZ",
    category: "Blockchain",
  },
  {
    images: [OGReceipts1, OGReceipts2, OGReceipts3, OGReceipts4],
    title: "0G Receipts",
    event: "0G Zero Cup",
    description:
      "An AI track record that is mathematically impossible to fake. Forecasting agents predict real football matches, and every pick is generated by Sealed Inference on 0G Compute (TEE-signed, with attestation verified on every call) then written to 0G Storage with an on-chain transaction before kickoff. Each receipt ships with its signature, signer and exact input, so a bundled verifier lets anyone re-check it later. No editing, no deleting losses, no cherry-picked wins.",
    tech: ["Next.js", "0G Compute", "0G Storage", "TEE"],
    demo: "https://youtu.be/phgoX3vVJV0",
    link: "https://0greceipts.vercel.app/",
    github: "https://github.com/AustinChris1/0G-Zero-Cup-Vibeathon",
    category: "Blockchain",
  },
  {
    images: [Hack_Theia],
    title: "Theia (OKX AI)",
    event: "OKX AI",
    description:
      "Crypto intelligence for trading agents, sold as an Agent Service Provider on OKX.AI (agent #6004 on X Layer). A hackathon fork of my personal Theia, it answers what a chart cannot: is this volume wash, who holds the float, is supply moving into exchange custody, where are the liquidations. Every skill is a question I could not answer the day I got liquidated. Market data comes from OKX v5, it is priced per call and paid in USDT via x402 on X Layer, and it is exposed as MCP tools. An LLM may narrate the output but never decides a trade.",
    tech: ["Node.js", "OKX.AI", "x402", "MCP", "X Layer"],
    demo: "https://youtu.be/ULJ7cv963ZE",
    github: "https://github.com/AustinChris1/Theia-ASP-Agent",
    category: "Blockchain",
  },
];

const Projects = () => {
  const [filter, setFilter] = useState("All");
  const [autoPlay, setAutoPlay] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [tab, setTab] = useState("work"); // "work" | "hackathons"
  const projectsPerPage = 6;
  const sectionRef = useRef(null);
  const headingRef = useRef(null);

  const categories = [
    "All",
    "Web Development",
    "IoT & Hardware",
    "Education",
    "Data Analytics",
    "Blockchain",
    "E-commerce",
  ];

  const isHack = tab === "hackathons";

  const filteredProjects = projectsData.filter(
    (project) => filter === "All" || project.category === filter
  );

  const pageCount = isHack
    ? 1
    : Math.ceil(filteredProjects.length / projectsPerPage);
  const offset = currentPage * projectsPerPage;
  const currentProjects = isHack
    ? hackathonsData
    : filteredProjects.slice(offset, offset + projectsPerPage);

  useEffect(() => {
    setCurrentPage(0);
  }, [filter, tab]);

  const handlePageClick = (event) => {
    setCurrentPage(event.selected);
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Heading entrance reveal
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const words = headingRef.current?.querySelectorAll(".pj-word");
      if (!words?.length) return;
      gsap.set(words, { yPercent: 110, opacity: 0 });
      gsap.to(words, {
        yPercent: 0,
        opacity: 1,
        stagger: 0.05,
        duration: 0.9,
        ease: "expo.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative bg-ink-950 text-white overflow-hidden"
    >
      {/* Soft glow accents */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(800px 500px at 90% 0%, rgba(200,255,62,0.06), transparent), radial-gradient(800px 500px at 0% 100%, rgba(125,211,252,0.05), transparent)",
        }}
      />

      <div className="relative z-10 container mx-auto px-6 md:px-12 py-28">
        {/* Section header */}
        <div className="flex items-end justify-between flex-wrap gap-6 mb-8">
          <div>
            <div className="overflow-hidden mb-2">
              <span className="inline-block text-xs uppercase tracking-widest2 text-accent-lime font-mono">
                /03 · Archive
              </span>
            </div>
            <h2
              ref={headingRef}
              className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9]"
            >
              <span className="mask-line block">
                {"Projects".split(" ").map((w, i) => (
                  <span
                    key={i}
                    className="pj-word inline-block"
                    style={{ marginRight: "0.25em" }}
                  >
                    {w}
                  </span>
                ))}
              </span>
              <span className="mask-line block text-white/40">
                {"I've shipped.".split(" ").map((w, i) => (
                  <span
                    key={`b-${i}`}
                    className="pj-word inline-block"
                    style={{ marginRight: "0.25em" }}
                  >
                    {w}
                  </span>
                ))}
              </span>
            </h2>
          </div>
          <p className="max-w-md text-white/50 text-base md:text-lg leading-relaxed">
            {isHack
              ? "Built under deadline at hackathons, each with a demo video and open-source code. Zcash, 0G, Flare, BOT Chain and more."
              : "Complete catalog: IoT, web, e-commerce, education, and blockchain. Filter by category or page through everything."}
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8 inline-flex items-center gap-1 p-1 rounded-full bg-white/[0.04] border border-white/10">
          {[
            { key: "work", label: "Selected Work" },
            { key: "hackathons", label: "Hackathons" },
          ].map((t) => (
            <motion.button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-widest2 transition-colors duration-300 ${tab === t.key
                  ? "bg-accent-lime text-ink-950 font-medium"
                  : "text-white/60 hover:text-white"
                }`}
              whileTap={{ scale: 0.97 }}
            >
              {t.label}
            </motion.button>
          ))}
        </div>

        {/* Filters + autoplay */}
        <div className="flex flex-wrap items-center justify-between gap-6 mb-12">
          <div className="flex flex-wrap gap-2">
            {!isHack &&
              categories.map((category) => (
                <motion.button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={`px-4 py-2 rounded-full text-xs uppercase tracking-widest2 border transition-all duration-300 ${filter === category
                      ? "bg-accent-lime text-ink-950 border-accent-lime"
                      : "bg-white/5 text-white/70 border-white/10 hover:border-white/30 hover:text-white"
                    }`}
                  whileTap={{ scale: 0.97 }}
                >
                  {category}
                </motion.button>
              ))}
          </div>

          <motion.button
            onClick={() => setAutoPlay(!autoPlay)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-widest2 text-white/60 border border-white/10 rounded-full hover:bg-white/5 transition"
            whileTap={{ scale: 0.97 }}
          >
            {autoPlay ? <Pause size={14} /> : <Play size={14} />}
            {autoPlay ? "Pause" : "Auto-play"}
          </motion.button>
        </div>

        {/* Projects Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          key={`${tab}-${filter}-${currentPage}`}
        >
          <AnimatePresence mode="wait">
            {currentProjects.map((project, index) => (
              <ProjectCard
                key={`${tab}-${project.title}-${currentPage}`}
                project={project}
                index={index}
                autoPlay={autoPlay}
                onOpen={() => setSelectedProject(project)}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Pagination */}
        {pageCount > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex justify-center mt-16"
          >
            <ReactPaginate
              previousLabel={
                <span className="flex items-center gap-1">
                  <ChevronLeft size={16} />
                  Prev
                </span>
              }
              nextLabel={
                <span className="flex items-center gap-1">
                  Next
                  <ChevronRight size={16} />
                </span>
              }
              breakLabel="…"
              pageCount={pageCount}
              marginPagesDisplayed={1}
              pageRangeDisplayed={3}
              onPageChange={handlePageClick}
              forcePage={currentPage}
              containerClassName="flex items-center gap-1 text-sm"
              pageClassName="w-10 h-10"
              pageLinkClassName="w-full h-full flex items-center justify-center rounded-full text-white/60 hover:text-white hover:bg-white/5 transition"
              previousClassName=""
              previousLinkClassName="flex items-center gap-1 px-4 h-10 rounded-full text-white/60 hover:text-white hover:bg-white/5 transition uppercase tracking-widest2 text-xs"
              nextClassName=""
              nextLinkClassName="flex items-center gap-1 px-4 h-10 rounded-full text-white/60 hover:text-white hover:bg-white/5 transition uppercase tracking-widest2 text-xs"
              breakClassName="w-10 h-10"
              breakLinkClassName="w-full h-full flex items-center justify-center text-white/40"
              activeClassName=""
              activeLinkClassName="!bg-accent-lime !text-ink-950 hover:!bg-accent-lime"
              disabledClassName="opacity-30 cursor-not-allowed"
            />
          </motion.div>
        )}
      </div>

      {/* Detail modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

const ProjectCard = ({ project, index, autoPlay, onOpen }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    clearInterval(intervalRef.current);
    if (autoPlay && !isHovered && project.images.length > 1) {
      intervalRef.current = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
      }, 3000);
    }
    return () => clearInterval(intervalRef.current);
  }, [autoPlay, isHovered, project.images.length]);

  const nextImage = (e) => {
    e.stopPropagation();
    clearInterval(intervalRef.current);
    setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
  };
  const prevImage = (e) => {
    e.stopPropagation();
    clearInterval(intervalRef.current);
    setCurrentImageIndex(
      (prev) => (prev - 1 + project.images.length) % project.images.length
    );
  };

  return (
    <motion.article
      className="group relative bg-white/[0.03] border border-white/10 rounded-3xl overflow-hidden hover:border-white/25 transition-colors duration-500 cursor-pointer"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: index * 0.06 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onOpen}
    >
      {/* Image area */}
      <div className="relative aspect-[16/10] overflow-hidden bg-ink-900">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentImageIndex}
            src={project.images[currentImageIndex]}
            alt={`${project.title} - ${currentImageIndex + 1}`}
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: isHovered ? 1.06 : 1 }}
            exit={{ opacity: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />

        {project.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-ink-950/60 backdrop-blur-md border border-white/10 text-white opacity-0 group-hover:opacity-100 transition z-10"
              aria-label="Previous image"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-ink-950/60 backdrop-blur-md border border-white/10 text-white opacity-0 group-hover:opacity-100 transition z-10"
              aria-label="Next image"
            >
              <ChevronRight size={16} />
            </button>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
              {project.images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImageIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${i === currentImageIndex
                      ? "bg-accent-lime w-6"
                      : "bg-white/30 w-1.5 hover:bg-white/60"
                    }`}
                  aria-label={`Go to image ${i + 1}`}
                />
              ))}
            </div>
          </>
        )}

        <span className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ink-950/70 backdrop-blur-md border border-white/10 text-[10px] uppercase tracking-widest2 text-white/80">
          <span className="w-1 h-1 rounded-full bg-accent-lime" />
          {project.event || project.category}
        </span>

        {/* View details hint */}
        <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ink-950/70 backdrop-blur-md border border-white/10 text-[10px] uppercase tracking-widest2 text-white/80 opacity-0 group-hover:opacity-100 transition z-10">
          <Maximize2 size={11} />
          View
        </span>
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col gap-4">
        {project.award && (
          <span className="self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-lime text-ink-950 text-[10px] font-semibold uppercase tracking-widest2">
            <Trophy size={12} />
            Winner · {project.award}
          </span>
        )}
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl font-bold text-white group-hover:text-accent-lime transition-colors duration-500">
            {project.title}
          </h3>
          {project.link && project.link !== "#" && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="shrink-0 mt-1 text-white/50 hover:text-accent-lime transition"
              aria-label={`Open ${project.title}`}
            >
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:rotate-45 duration-500" />
            </a>
          )}
        </div>

        <p className="text-sm text-white/60 leading-relaxed line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((tech, i) => (
            <span
              key={i}
              className="px-2.5 py-1 text-[10px] uppercase tracking-widest2 rounded-full bg-white/[0.04] border border-white/10 text-white/60"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 pt-2 flex-wrap">
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-ink-950 text-xs uppercase tracking-widest2 hover:bg-accent-lime transition-colors duration-500"
            >
              <Youtube size={14} />
              Demo
            </a>
          ) : project.link && project.link !== "#" ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-ink-950 text-xs uppercase tracking-widest2 hover:bg-accent-lime transition-colors duration-500"
            >
              <ExternalLink size={14} />
              Live
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 text-white/40 text-xs uppercase tracking-widest2 border border-white/10 cursor-not-allowed">
              Offline
            </span>
          )}
          {project.demo && project.link && project.link !== "#" && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 text-white/70 text-xs uppercase tracking-widest2 hover:text-white hover:bg-white/5 transition"
            >
              <ExternalLink size={14} />
              Live
            </a>
          )}
          {hasGithub(project) && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/10 text-white/70 hover:text-white hover:bg-white/5 transition"
              aria-label="GitHub repo"
            >
              <Github size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

const ProjectModal = ({ project, onClose }) => {
  const [imageIndex, setImageIndex] = useState(0);

  // Reset to first image whenever a new project is opened
  useEffect(() => {
    setImageIndex(0);
  }, [project]);

  // Escape to close + lock body scroll while open
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setImageIndex((p) => (p + 1) % project.images.length);
      if (e.key === "ArrowLeft")
        setImageIndex((p) => (p - 1 + project.images.length) % project.images.length);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  const hasMultiple = project?.images.length > 1;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-ink-950/80 backdrop-blur-md" />

          {/* Panel */}
          <motion.div
            className="relative z-10 w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-ink-900 border border-white/10 rounded-3xl shadow-2xl"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-ink-950/70 backdrop-blur-md border border-white/10 text-white/80 hover:text-white hover:bg-ink-950 transition"
              aria-label="Close"
            >
              <X size={18} />
            </button>

            {/* Image area - object-contain shows the full image, no cropping */}
            <div className="relative bg-ink-950 flex items-center justify-center min-h-[280px] md:min-h-[420px] max-h-[60vh]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={imageIndex}
                  src={project.images[imageIndex]}
                  alt={`${project.title} - ${imageIndex + 1}`}
                  className="max-w-full max-h-[60vh] w-auto h-auto object-contain"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </AnimatePresence>

              {hasMultiple && (
                <>
                  <button
                    onClick={() =>
                      setImageIndex(
                        (p) => (p - 1 + project.images.length) % project.images.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-ink-950/60 backdrop-blur-md border border-white/10 text-white hover:bg-ink-950 transition"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={() =>
                      setImageIndex((p) => (p + 1) % project.images.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-ink-950/60 backdrop-blur-md border border-white/10 text-white hover:bg-ink-950 transition"
                    aria-label="Next image"
                  >
                    <ChevronRight size={18} />
                  </button>

                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {project.images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setImageIndex(i)}
                        className={`h-1.5 rounded-full transition-all ${i === imageIndex
                            ? "bg-accent-lime w-6"
                            : "bg-white/30 w-1.5 hover:bg-white/60"
                          }`}
                        aria-label={`Go to image ${i + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Body - full text, no truncation */}
            <div className="p-6 md:p-8 flex flex-col gap-5">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest2 text-white/60">
                <span className="w-1 h-1 rounded-full bg-accent-lime" />
                {project.event ? `Hackathon · ${project.event}` : project.category}
              </div>

              {project.award && (
                <span className="self-start inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-lime text-ink-950 text-xs font-semibold uppercase tracking-widest2">
                  <Trophy size={14} />
                  Winner · {project.award}
                </span>
              )}

              <h3 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">
                {project.title}
              </h3>

              <p className="text-base text-white/70 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 text-[10px] uppercase tracking-widest2 rounded-full bg-white/[0.04] border border-white/10 text-white/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3 pt-1 flex-wrap">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-ink-950 text-xs uppercase tracking-widest2 hover:bg-accent-lime transition-colors duration-500"
                  >
                    <Youtube size={14} />
                    Watch Demo
                  </a>
                )}
                {project.link && project.link !== "#" ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs uppercase tracking-widest2 transition-colors duration-500 ${project.demo
                        ? "border border-white/10 text-white/70 hover:text-white hover:bg-white/5"
                        : "bg-white text-ink-950 hover:bg-accent-lime"
                      }`}
                  >
                    <ExternalLink size={14} />
                    Live
                  </a>
                ) : (
                  !project.demo && (
                    <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 text-white/40 text-xs uppercase tracking-widest2 border border-white/10 cursor-not-allowed">
                      Offline
                    </span>
                  )
                )}
                {hasGithub(project) && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 text-white/70 hover:text-white hover:bg-white/5 transition text-xs uppercase tracking-widest2"
                  >
                    <Github size={14} />
                    Code
                  </a>
                )}
                {project.submission && (
                  <a
                    href={project.submission}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 text-white/70 hover:text-white hover:bg-white/5 transition text-xs uppercase tracking-widest2"
                  >
                    <ArrowUpRight size={14} />
                    Submission
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Projects;
