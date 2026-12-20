// The site is static. After editing the data here, run node build.js.
// "year" groups talks by event. "published" supplies the citation date.
// Each slug is a permanent URL. Use a DOI or an official paper PDF.
const papers = [
  {
    slug: "dual-mode-insoles",
    title: "Joint Geometry and Readout Design for Additively Manufactured Dual-Sensing-Mode Smart Insoles",
    authors: [
      "Marco Torge Gabrecht",
      "Ruben Schlonsak",
      "Franziska Seidensticker",
      "Pascal Stagge",
      "Xiangyu Luo",
      "Denys J.C. Matthies"
    ],
    year: 2026,
    event: "ACM SCF",
    type: "Conference",
    topic: "Fabrication",
    summary: "How does the shape of an electrode change what a smart insole can measure? We study the printed sensor geometry and the electronics that read it out together, using the same insole for two sensing modes.",
    image: "pics/thumbs/dual-mode-insoles.webp",
    alt: "Printed dual-mode sensor insole: bottom and top electrode layout next to the assembled prototype",
    venue: "Proceedings of the 11th ACM Symposium on Computational Fabrication",
    publisher: "ACM",
    published: [
      2026,
      12,
      5
    ],
    pages: "1-17",
    doi: "10.1145/3828611.3845657"
  },
  {
    slug: "where-to-sense",
    title: "Where to Sense Before What to Classify: A Full-Body Tracking Pilot Study on Real-Time HAR",
    authors: [
      "Ruben Schlonsak",
      "Marco Gabrecht",
      "Jierui Li",
      "Denys J. C. Matthies"
    ],
    year: 2026,
    event: "iWOAR",
    type: "Workshop",
    topic: "HAR",
    summary: "Where should you place a sensor if a wearable has to recognize movement in real time? In a pilot with three participants and 17 inertial sensors, we compared twelve body locations across six activities. Signals from the feet were among the strongest inputs. The convolutional model ran 3.6 times as fast as the recurrent model, which was more accurate on average.",
    image: "pics/thumbs/where-to-sense.webp",
    alt: "Participant in a full-body motion capture suit next to the tracked avatar",
    venue: "11th International Workshop on Sensor-Based Activity Recognition and Artificial Intelligence (iWOAR 2026), Wiesbaden, Germany",
    published: [
      2026
    ],
    pdf: "https://iwoar.org/2026/downloads/iWOAR_2026_paper_4351.pdf",
    feature: {
      art: "motion",
      name: "Where to sense",
      topic: "Human activity recognition",
      description: "A comparison of 12 sensor locations across six everyday activities.",
      alt: "Concept illustration of a runner with motion tracking markers"
    }
  },
  {
    slug: "decade-of-iwoar",
    title: "The Evolution in Human Activity Recognition and Artificial Intelligence – A Decade of iWOAR",
    authors: [
      "Ruben Schlonsak",
      "Marco Gabrecht",
      "Denys J. C. Matthies"
    ],
    year: 2026,
    event: "iWOAR",
    type: "Workshop",
    topic: "Review",
    summary: "We traced ten years of papers from the iWOAR workshop to see how activity recognition has changed. The review follows the shift from hand-crafted features to deep learning and examines how the research community grew around these methods.",
    image: "pics/thumbs/decade-of-iwoar.webp",
    alt: "Bar chart of iWOAR publications per year from 2014 to 2026",
    venue: "11th International Workshop on Sensor-Based Activity Recognition and Artificial Intelligence (iWOAR 2026), Wiesbaden, Germany",
    published: [
      2026
    ],
    pdf: "https://iwoar.org/2026/downloads/iWOAR_2026_paper_0610.pdf"
  },
  {
    slug: "future-smart-shoe",
    title: "The Future Smart Shoe: Demonstrating Sensing-to-Actuation Prototypes",
    authors: [
      "Marco Torge Gabrecht",
      "Ruben Schlonsak",
      "Troy Nachtigall",
      "Don Samitha Elvitigala",
      "Denys J.C. Matthies"
    ],
    year: 2026,
    event: "ACM CHI",
    type: "Demo",
    topic: "HAR",
    summary: "What can a shoe do with the signals it collects? Our hands-on CHI demonstration brought together working footwear prototypes that sense movement and the ground underfoot, and explored ways for the shoe to respond to its wearer.",
    image: "pics/thumbs/future-smart-shoe.webp",
    alt: "Future Smart Shoe",
    venue: "Proceedings of the Extended Abstracts of the 2026 CHI Conference on Human Factors in Computing Systems",
    publisher: "ACM",
    published: [
      2026,
      4,
      13
    ],
    pages: "1-6",
    doi: "10.1145/3772363.3799256"
  },
  {
    slug: "cost-of-convenience",
    title: "The Cost of Convenience: How Delegation and Decision Horizons Erode Human Agency when overusing LLM Systems",
    authors: [
      "Ruben Schlonsak",
      "Hans-Christian Jetter",
      "Denys J.C. Matthies"
    ],
    year: 2026,
    event: "ACM CHI",
    type: "Ext. Abstract",
    topic: "HCI",
    summary: "When does handing a task to a language model also mean giving up a decision? We examine how the consequences of delegation depend on how far into the future a decision reaches, and what this means for human agency.",
    image: "pics/thumbs/cost-of-convenience.webp",
    alt: "Cost of Convenience",
    venue: "Proceedings of the Extended Abstracts of the 2026 CHI Conference on Human Factors in Computing Systems",
    publisher: "ACM",
    published: [
      2026,
      4,
      13
    ],
    pages: "1-6",
    doi: "10.1145/3772363.3798760"
  },
  {
    slug: "aligning-with-the-dead",
    title: "Aligning With the Dead: Posthumous Persistence as a Limit Case for Bidirectional Human-AI Alignment",
    authors: [
      "Ruben Schlonsak",
      "Denys J. C. Matthies"
    ],
    year: 2026,
    event: "CHI Workshop",
    type: "Workshop",
    topic: "HCI",
    award: "Best Paper",
    summary: "How should an AI system respond to someone whose preferences can no longer change? We use the case of a digital representation that outlives a person to examine the limits of mutual adaptation between people and AI.",
    image: "pics/thumbs/aligning-with-the-dead.webp",
    alt: "Bidirectional Alignment",
    venue: "CHI'26 Workshop on Human-AI Interaction Alignment",
    published: [
      2026
    ],
    doi: "10.13140/RG.2.2.19456.70400"
  },
  {
    slug: "how-ai-shaping-society",
    title: "How AI Is Shaping Society and Why We Must Keep It at Bay!",
    authors: [
      "Denys Matthies",
      "Ruben Schlonsak",
      "Marco Gabrecht"
    ],
    year: 2025,
    event: "iWOAR",
    type: "Workshop",
    topic: "AI Ethics",
    summary: "As AI systems take on more decisions, who gets to set the boundaries? This position paper examines the influence of AI on society and argues for keeping human judgment involved in how these systems are used.",
    image: "pics/thumbs/how-ai-shaping-society.webp",
    alt: "How AI Is Shaping Society",
    venue: "Sensor-Based Activity Recognition and Artificial Intelligence",
    publisher: "Springer Nature Switzerland",
    published: [
      2026,
      1,
      2
    ],
    pages: "38-55",
    doi: "10.1007/978-3-032-13312-0_3"
  },
  {
    slug: "rokoko-smart-gloves",
    title: "Hacking Rokoko Smart Gloves for Tool Detection using Recurrent Neural Networks",
    authors: [
      "Zhouyao Yu",
      "Ruben Schlonsak",
      "Denys J. C. Matthies"
    ],
    year: 2025,
    event: "iWOAR",
    type: "Workshop",
    topic: "HAR",
    summary: "Can the way someone holds and moves a tool tell us which tool it is? We repurposed motion capture gloves to record hand movements and used recurrent neural networks to learn patterns over time.",
    image: "pics/thumbs/rokoko-smart-gloves.webp",
    alt: "Rokoko Smart Gloves",
    venue: "Sensor-Based Activity Recognition and Artificial Intelligence",
    publisher: "Springer Nature Switzerland",
    published: [
      2026,
      1,
      2
    ],
    pages: "440-449",
    doi: "10.1007/978-3-032-13312-0_30"
  },
  {
    slug: "arrhythmia-aal",
    title: "Toward Low-Complexity Arrhythmia Classification for Ambient Assisted Living",
    authors: [
      "Hangze Wu",
      "Ruben Schlonsak",
      "Denys J. C. Matthies"
    ],
    year: 2025,
    event: "iWOAR",
    type: "Workshop",
    topic: "Healthcare",
    summary: "We studied how to reduce the computational work needed to classify irregular heart rhythms. The design question is which parts of an arrhythmia classifier are essential when processing resources are limited.",
    image: "pics/thumbs/arrhythmia-aal.webp",
    alt: "Arrhythmia Classification",
    venue: "Sensor-Based Activity Recognition and Artificial Intelligence",
    publisher: "Springer Nature Switzerland",
    published: [
      2026,
      1,
      2
    ],
    pages: "430-439",
    doi: "10.1007/978-3-032-13312-0_29"
  },
  {
    slug: "no-cloud-insole",
    title: "No Cloud, No Problem: A Real-Time HAR Insole with On-Device Inference",
    authors: [
      "Ruben Schlonsak",
      "Jiabao Yu",
      "Hans-Christian Jetter",
      "Denys J. C. Matthies"
    ],
    year: 2025,
    event: "iWOAR",
    type: "Workshop",
    topic: "HAR",
    summary: "Our insole combines six pressure channels with an inertial sensor. A microcontroller at the ankle classifies seven everyday activities in 54 ms per inference. With eight participants, the model reached 92.8% accuracy when we held out one person at a time for testing.",
    image: "pics/thumbs/no-cloud-insole.webp",
    alt: "No Cloud No Problem HAR Insole",
    venue: "Sensor-Based Activity Recognition and Artificial Intelligence",
    publisher: "Springer Nature Switzerland",
    published: [
      2026,
      1,
      2
    ],
    pages: "324-342",
    doi: "10.1007/978-3-032-13312-0_19",
    feature: {
      art: "insole",
      name: "No cloud, no problem",
      topic: "Smart footwear",
      description: "A smart insole that recognizes seven activities without needing a phone or the cloud.",
      alt: "Concept illustration of a sensor layer inside a smart insole"
    }
  },
  {
    slug: "shoetect2",
    title: "ShoeTect2.0: Real-Time Activity Recognition Using MobileNet CNN with Multisensory Smart Footwear",
    authors: [
      "Ruben Schlonsak",
      "Tengyunhao Yang",
      "Marco Gabrecht",
      "Denys J. C. Matthies"
    ],
    year: 2024,
    event: "iWOAR",
    type: "Workshop",
    topic: "HAR",
    summary: "We combined pressure, acceleration and rotation measurements in a shoe to distinguish sitting, standing, walking, running and jumping. Of the three models we tested, MobileNet performed best, with 83.33% accuracy.",
    image: "pics/thumbs/shoetect2.webp",
    alt: "ShoeTect 2.0",
    venue: "Sensor-Based Activity Recognition and Artificial Intelligence",
    publisher: "Springer Nature Switzerland",
    published: [
      2025,
      2,
      9
    ],
    pages: "260-268",
    doi: "10.1007/978-3-031-80856-2_17"
  },
  {
    slug: "surfsole",
    title: "SurfSole: Demonstrating Real-Time Surface Identification via Capacitive Sensing with Neural Networks",
    authors: [
      "Patrick Willnow",
      "Max Sternitzke",
      "Ruben Schlonsak",
      "Marco Gabrecht",
      "Denys J. C. Matthies"
    ],
    year: 2024,
    event: "iWOAR",
    type: "Workshop",
    topic: "HAR",
    summary: "Can a shoe tell what kind of ground it touches? SurfSole uses six capacitive electrodes in a sole and sends readings to a mobile app. Our neural network identifies the surface from three seconds of measurements.",
    image: "pics/thumbs/surfsole.webp",
    alt: "SurfSole",
    venue: "Sensor-Based Activity Recognition and Artificial Intelligence",
    publisher: "Springer Nature Switzerland",
    published: [
      2025,
      2,
      9
    ],
    pages: "251-259",
    doi: "10.1007/978-3-031-80856-2_16",
    feature: {
      art: "terrain",
      name: "Reading the ground",
      topic: "Capacitive sensing",
      description: "Six capacitive electrodes help a shoe tell one surface from another.",
      alt: "Concept illustration of a shoe sensing the terrain below it"
    }
  },
  {
    slug: "flyai",
    title: "FlyAI: The Next Level of Artificial Intelligence is Unpredictable! Injecting Responses of a Living Fly into Decision Making",
    authors: [
      "Denys J. C. Matthies",
      "Ruben Schlonsak",
      "Hanzhi Zhuang",
      "Rui Song"
    ],
    year: 2024,
    event: "iWOAR",
    type: "Workshop",
    topic: "Bio-AI",
    summary: "What happens when a living organism contributes to a machine decision? FlyAI introduces responses from a live fly into a computational decision process to explore how biological inputs affect predictability.",
    image: "pics/thumbs/flyai.webp",
    alt: "FlyAI",
    venue: "Sensor-Based Activity Recognition and Artificial Intelligence",
    publisher: "Springer Nature Switzerland",
    published: [
      2025,
      2,
      9
    ],
    pages: "199-219",
    doi: "10.1007/978-3-031-80856-2_13"
  },
  {
    slug: "bridge-detection",
    title: "Bridge Detection in Autonomous Shipping: A YOLOv8 Approach with Autodistill and GroundedSAM",
    authors: [
      "Ruben Schlonsak",
      "Jan-Philipp Schreiter",
      "Horst Hellbrück"
    ],
    year: 2024,
    event: "J. Phys. Conf. Ser.",
    type: "Conference",
    topic: "Autonomy",
    summary: "For a vessel navigating inland waterways, a bridge is an obstacle that has to be recognized in time. We studied a computer vision pipeline that uses GroundedSAM and Autodistill to label training images for a YOLOv8 bridge detector.",
    image: "pics/thumbs/bridge-detection.webp",
    alt: "Bridge Detection",
    venue: "Journal of Physics: Conference Series",
    publisher: "IOP Publishing",
    published: [
      2024,
      10,
      1
    ],
    pages: "012019",
    volume: "2867",
    issue: "1",
    doi: "10.1088/1742-6596/2867/1/012019"
  },
  {
    slug: "5g-campus",
    title: "Installation of Multicellular 5G Campus Network for Remote Driving and Flying",
    authors: [
      "Abdullah Yaqot",
      "Ayman Soukieh",
      "Ruben Schlonsak",
      "Andreas Hanemann",
      "Horst Hellbrueck"
    ],
    year: 2024,
    event: "IEEE ICCCNT",
    type: "Conference",
    topic: "5G",
    summary: "Remote operation needs a connection that follows the vehicle as it moves. We describe the installation of a multi-cell 5G campus network for experiments with remotely driven and flown vehicles.",
    image: "pics/thumbs/5g-campus.webp",
    alt: "5G Campus Network",
    venue: "2024 15th International Conference on Computing Communication and Networking Technologies (ICCCNT)",
    publisher: "IEEE",
    published: [
      2024,
      6,
      24
    ],
    pages: "1-6",
    doi: "10.1109/icccnt61001.2024.10725248"
  }
];

const teaching = [
  {
    term: "WS 26/27",
    semester: "Winter Semester 2026/2027",
    courses: [
      {
        name: "Computer Networks",
        kind: "Lab"
      }
    ]
  },
  {
    term: "SS 26",
    semester: "Summer Semester 2026",
    courses: [
      {
        name: "Programming Java / C",
        kind: "Lab"
      }
    ]
  },
  {
    term: "WS 25/26",
    semester: "Winter Semester 2025/2026",
    courses: [
      {
        name: "Computer Networks",
        kind: "Lab"
      }
    ]
  },
  {
    term: "SS 25",
    semester: "Summer Semester 2025",
    courses: [
      {
        name: "Computer Networks",
        kind: "Lab"
      },
      {
        name: "Programming Java / C",
        kind: "Lab"
      }
    ]
  },
  {
    term: "WS 24/25",
    semester: "Winter Semester 2024/2025",
    courses: [
      {
        name: "Computer Networks",
        kind: "Lab"
      },
      {
        name: "Mathematics 2",
        kind: "Exercises"
      }
    ]
  }
];

const service = [
  {
    term: "CHI 2027",
    role: "Subreviewer"
  },
  {
    term: "UIST 2026",
    role: "Subreviewer"
  },
  {
    term: "iWOAR 2026",
    role: "Proceedings Chair"
  },
  {
    term: "iWOAR 2025",
    role: "PC Member"
  },
  {
    term: "iWOAR 2025",
    role: "Subreviewer / External Reviewer"
  },
  {
    term: "AHs 2025",
    role: "Subreviewer / External Reviewer"
  },
  {
    term: "iWOAR 2024",
    role: "Subreviewer / External Reviewer"
  }
];

module.exports = { papers, teaching, service };
