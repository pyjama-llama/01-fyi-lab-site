// Central project data model — single source of truth.
// ProjectCard and ProjectDetailView both read from this list.

export interface Project {
    id: string;
    title: string;
    type: string;
    tags: string[];
    tagline: string;           // One-liner for cards
    description: string;       // Longer paragraph for detail page
    imageSrc: string;          // Card thumbnail
    fallbackImageSrc?: string; // Fallback image for video thumbnails (.mp4/.webm)
    heroSrc?: string;          // Full-width hero (falls back to imageSrc)
    darkImageSrc?: string;     // Dark-mode card thumbnail
    darkHeroSrc?: string;      // Dark-mode hero
    imageFit?: 'cover' | 'contain'; // 'contain' for logos/wordmarks so edges are never cropped
    teaser?: boolean;          // Unreleased lab product: short page, copy from locales `lab_teasers.<id_with_underscores>`
    challenge: string;
    solution: string;
    result: string;
    tools: string[];
    externalUrl?: string;      // Link to live project, if applicable
    downloads?: { label: string, url: string }[]; // Optional downloadable files like PDFs
    charts?: { title: string, caption: string, imageSrc: string }[]; // Custom charts for detail view
    makeovers?: {
        beforeImage: string,
        afterImage: string,
        beforeLabel: string,
        afterLabel: string,
        result: string
    }[]; // Interactive before/after sliders
    deconstruction?: {
        feature: string,
        problem: string,
        solution: string
    }[]; // Table for "Lab" projects deconstructing bad charts
}

export const PROJECTS: Project[] = [
    {
        // Lab product: overview copy and CTA come from locales `lab_teasers.manifold_one`, plus live screenshots below
        id: 'manifold-one',
        title: 'Manifold One',
        type: 'In the Lab',
        tags: ['Hyperbolic Geometry', 'Machine Learning', 'TDA'],
        tagline: '',
        description: '',
        imageSrc: '/images/projects/manifold-one/logo_light.svg',
        darkImageSrc: '/images/projects/manifold-one/logo_dark.svg',
        imageFit: 'contain',
        teaser: true,
        challenge: '',
        solution: '',
        result: '',
        tools: [
            'Hyperbolic Geometry (Poincaré, Klein, Upper Half-Plane)',
            'Möbius Transformations',
            'Probability-Weighted Attack Paths',
            'Isolation Forest (IsoForest)',
            'PaCMAP',
            'HDBSCAN',
            'Topological Data Analysis (TDA)',
        ],
        charts: [
            {
                title: 'Game of Active Directory (GOAD v2): Probability-Weighted Attack Paths',
                caption: 'Real BloodHound data from the public GOAD v2 lab (3 domains, 317 nodes, 565 attack-relevant edges). Manifold One maps Tier 0 domain control at the center and computes compromise probability and exact choke points: here Stannis.Baratheon carries a 41.8% chance of reaching Tier 0 and acts as a choke point for 7 accounts.',
                imageSrc: '/images/projects/manifold-one/05_goad_v21.png',
            },
            {
                title: 'GOAD v2: Identity Blast Radius ("If This Sign-In Is Stolen, How Far Can It Go?")',
                caption: 'Scoping the blast radius of a single compromised sign-in across users, service accounts, and admin-flagged accounts in GOAD v2, showing which single access change cuts off the largest branch of exposure.',
                imageSrc: '/images/projects/manifold-one/06_goad_identity_blast_radius.png',
            },
            {
                title: 'Hyperbolic Poincaré Disk: 4,800 Agents Without Hairball Overlap',
                caption: 'Flat network graphs tangle past a few hundred nodes. Curved hyperbolic geometry with Möbius transformations gives exponential room near the boundary so 4,800 agents across 6 departments stay legible, showing an 80-agent cross-department swarm touching one shared resource.',
                imageSrc: '/images/projects/manifold-one/03_poincare_disk_swarm.png',
            },
            {
                title: 'Real-World Benchmark: Los Alamos 30-Day Login Telemetry',
                caption: 'On 30 days of published Los Alamos National Laboratory authentication logs, hired attackers with working passwords ranked 72nd of 3,744 computers by failed logins, but 1st by new computers reached (207).',
                imageSrc: '/images/projects/manifold-one/01_los_alamos_spiral.png',
            },
            {
                title: 'Multi-View Intrusion Replay & Geometric Distance Scoring',
                caption: 'Step-by-step replay of a multi-hop cloud and cluster intrusion across Tree, Radial, Network, and Poincaré disk views. Cross-branch lateral movement triggers a geometric distance anomaly (7.6 against a normal baseline of 4.4).',
                imageSrc: '/images/projects/manifold-one/02_intrusion_replay.png',
            },
            {
                title: 'Topological Data Analysis (TDA): 7,046-Loop Persistence Contour Remake',
                caption: 'From our TDA research story: redrawing a dense 7,046-dot persistence diagram as layered density contours that separate short-lived loops from all-day backbone routes. <a href="/stories/the-second-way-home/">Read the full interactive story -></a>',
                imageSrc: '/images/projects/manifold-one/04_tda_persistence_remake.png',
            },
            {
                title: 'Topological Data Analysis (TDA): Overnight Structural Gaps (7 Upright Towers)',
                caption: 'Re-expressing each persistent loop from (birth, death) to (birth, duration) stands the week up as seven vertical towers, showing the 211 overnight loops (3%) against 6,835 daytime loops.',
                imageSrc: '/images/projects/manifold-one/07_tda_night_towers.png',
            },
            {
                title: 'Topological Data Analysis (TDA): Hourly Betti Curves',
                caption: 'Counting active loops hour by hour across all seven days against the weekday median silhouette, so weekend and overnight gaps stand out cleanly.',
                imageSrc: '/images/projects/manifold-one/08_tda_betti_curves.png',
            },
        ],
    },
    {
        // Lab product: card text, page text and button come from locales `lab_teasers.alsja_4d`
        id: 'alsja-4d',
        title: 'Alsjá 4D',
        type: 'In the Lab',
        tags: ['CesiumJS', '3D Terrain', '4D Operations'],
        tagline: '',
        description: '',
        imageSrc: '/images/projects/alsja-4d/grindavik_cesium.jpg',
        heroSrc: '/images/projects/alsja-4d/grindavik_cesium.jpg',
        teaser: true,
        challenge: '',
        solution: '',
        result: '',
        tools: ['CesiumJS', '3D Terrain & Buildings', '4D Time Replay', 'Critical Infrastructure Layers'],
        charts: [
            {
                title: 'Grindavík 3D Operational View (CesiumJS)',
                caption: 'Real terrain, 3D buildings, defensive barrier L1 (6.5m), cold-water pipeline, police units, and advancing lava front in one time-synchronized 3D view.',
                imageSrc: '/images/projects/alsja-4d/grindavik_cesium.jpg',
            },
            {
                title: 'Volcanic Plume & Coastal Terrain View',
                caption: 'Icelandic coastal terrain and eruption plume visualization for civil protection and municipal briefing.',
                imageSrc: '/images/projects/alsja-4d/hero_eruption.jpg',
            },
        ],
    },
    {
        id: 'european-wages-2026',
        title: 'European Wage Slopes: Nominal vs. PPP',
        type: 'Data Journalism',
        tags: ['R', 'ggplot2', 'Data Journalism'],
        tagline: 'Visualizing the disparity between nominal wages and actual purchasing power across Europe.',
        description: 'A data journalism exploration comparing the gross average wages in Europe to their equivalent in Purchasing Power Parity (PPP). This project includes both a one-page data visualization intended for broad audiences and a more detailed academic article exploring the methodology and economic implications like "cold shrinkage".',
        imageSrc: '/images/projects/european-wages/01_overview.png',
        challenge: 'Reporting on wages often focuses purely on nominal numbers, missing the critical context of how much those wages can actually buy when adjusting for national price levels (inflation, taxation).',
        solution: 'I designed a "New York Times" style slope chart connecting nominal wage ranks directly to PPP wage ranks, making the steep shifts in purchasing power instantly visible without overwhelming the reader.',
        result: 'An accessible, high-fidelity visualization alongside an academic deep-dive, bringing clarity to how the cost of living impacts true economic standing.',
        tools: ['R', 'ggplot2', 'Quarto'],
        downloads: [
            { label: 'Download Data Journalism Chart (PDF)', url: '/downloads/european-wages/slope_chart_20260520.pdf' },
            { label: 'Download Academic Article (PDF)', url: '/downloads/european-wages/european_wages_2026_05_20.pdf' }
        ],
        charts: [
            {
                title: 'Nominal vs. Purchasing Power',
                caption: 'Slope chart displaying rank changes when adjusting wages for local cost of living.',
                imageSrc: '/images/projects/european-wages/01_overview.png'
            }
        ]
    },
    {
        id: 'sveitakosningar-2026',
        title: 'Borgarstjórnarkosningar 2026',
        type: 'Interactive',
        tags: ['D3.js', 'Vanilla JS', 'Scrollytelling'],
        tagline: 'Hvaðan kemur fylgið? A visual breakdown of voter flow.',
        description: 'An interactive scrollytelling chord diagram tracking voter intent from the 2022 Reykjavík city elections. It visualizes the flow of voters between different political parties over a 4-year period.',
        imageSrc: '/images/projects/3-borgarstjornkosningar-2026/02_welcome_page.png',
        challenge: 'Tracking complex voter shifts between 9 political parties over 4 years without overwhelming the reader.',
        solution: 'A scrollytelling chord diagram that guides the user step-by-step through the major political shifts before showing the final complex voter flow.',
        result: 'A highly engaging editorial piece that makes a complex matrix of voter transitions immediately legible.',
        tools: ['D3.js', 'Vanilla JS', 'Scrollama'],
        externalUrl: 'https://borgarstjornarkosningar-2026.fyi-lab.is',
        charts: [
            {
                title: 'Hvaðan kemur fylgið?',
                caption: 'The final interactive chord diagram showing all voter transitions between 2022 and 2026.',
                imageSrc: '/images/projects/3-borgarstjornkosningar-2026/01_chord_hverjir_halda.png'
            }
        ]
    },
    {
        id: 'the-voting-booth',
        title: 'The Voting Booth (Kjörklefinn)',
        type: 'Interactive',
        tags: ['React', 'D3.js', 'R'],
        tagline: 'Making election polling data accessible to everyone.',
        description:
            'A volunteer project for the people of Iceland, including blind and visually impaired readers. Existing polling visualizations suffered from high cognitive load and poor hierarchy, so I rebuilt them into a clear, interactive suite designed for effortless comprehension.',
        imageSrc: '/images/projects/project-1/01_overview.png',
        challenge:
            'Existing polling visualizations suffered from cluttered layouts and high cognitive load, making basic trends hard to read quickly.',
        solution:
            'I built an entire menu of visual delicacies that should satisfy everyone’s appetite. I\'ve animated the charts to make them more engaging and easier to understand. I\'ve also added a lot of interactivity. I\'ve strived to make the charts ARIA web content accessible, even adding a button for audio frequencies reflecting the data.',
        result:
            'An accessible, highly interactive suite of visualizations bridging the gap between raw polling data and public understanding.',
        tools: ['React', 'D3.js', 'R'],
        externalUrl: 'https://kjorklefinn.is',
        charts: [
            {
                title: 'Overview',
                caption: 'Animated election polling data overview.',
                imageSrc: '/images/projects/project-1/01_overview.png'
            },
            {
                title: 'Coalition % following over time',
                caption: 'On the interactive website, users can select different coalitions and see how they are polling over time.',
                imageSrc: '/images/projects/project-1/02_coalition_viability.png'
            },
            {
                title: 'Visualizing Coalition Viability',
                caption: 'An award winning plot for visualizing sets, different coalitions, and their intersections. UpSet, a popular data visualization technique for displaying intersecting sets, was awarded the IEEE InfoVis 10-year Test of Time Award in 2024.',
                imageSrc: '/images/projects/project-1/03_upset_plot_coaltion.png'
            },
            {
                title: 'Animated Loess smoothing of different election polls',
                caption: 'Loess is a way to show you the direction a bunch of data is trending. (It\'s a non-parametric method for smoothing data).',
                imageSrc: '/images/projects/project-1/04_loess_animated.png'
            },
            {
                title: 'Polling data bias analysis (aka the "House Effect")',
                caption: 'The Independence party consistently polls higher with Gallup than with other pollsters, whereas they have Liberal Reform lower than other pollsters.',
                imageSrc: '/images/projects/project-1/05_house_effect_box_plot.png'
            },
            {
                title: 'House Effect Small Multiples',
                caption: 'Each pollster gets its own mini-chart — making structural polling biases instantly visible without statistical training.',
                imageSrc: '/images/projects/project-1/06_house_effects_small_multiples.png'
            },
            {
                title: 'Animated & Interactive Chord Diagram',
                caption: 'Shows party retention rates and how they would vote today vs last election. This is a fun chart.',
                imageSrc: '/images/projects/project-1/07_chord.png'
            },
            {
                title: 'Variance heatmap by party and demographic',
                caption: 'We look at the party\'s average vote and compare it to the % vote in that demographic, to show over vs under indexed. This table of table heatmap is great for quickly seeing where you are performing well or poorly.',
                imageSrc: '/images/projects/project-1/09_heatmap_frávik.png'
            }
        ],
        makeovers: [
            {
                beforeImage: '/images/projects/project-1/11_before_demographics_maskina.png',
                afterImage: '/images/projects/project-1/14_demographics_two_party.png',
                beforeLabel: 'Before: Difficult to understand what the chart is saying',
                afterLabel: 'After: Easy to have a conversation with the chart',
                result: '95% reduction in cognitive load. Readers can now scan key shifts in seconds without the chart competing for attention all at once.'
            },
            {
                beforeImage: '/images/projects/project-1/13_gallup_fylgi_flokka.png',
                afterImage: '/images/projects/project-1/15_fylgi_flokka.png',
                beforeLabel: 'Before: Rotated date labels and legend far away from the data',
                afterLabel: 'After: Legend close to the data and proper date labels',
                result: '99% reduction in cognitive load. Performed test using before and after chart, asking users to "find the latest poll for each party, arrange it in descending order of support".'
            }
        ]
    },
    {
        id: 'epstein-forensic',
        title: 'Epstein Network — Forensic Financial Analysis',
        type: 'Interactive',
        tags: ['D3.js', 'Vite', 'Network Graph'],
        tagline: 'An interactive forensic financial network graph mapping $557M in documented wire transfers.',
        description: 'An interactive forensic financial network graph mapping $557,952,981 in documented wire transfers across 141 entities and 382 transactions (2009–2019) connected to the Jeffrey Epstein financial network. The forensic financial data and analysis were produced by R.S. Taylor.',
        imageSrc: '/images/projects/epstein-forensic/01_overview.png',
        challenge: 'Visualizing a highly complex and sensitive financial network comprising hundreds of transactions and entities over a decade to allow for forensic analysis.',
        solution: 'Built an interactive network visualization with interactive zooming, filtering, and entity search capabilities to explore the money flow transparently.',
        result: 'A performant and accessible investigative tool that makes half a billion dollars of complex wire transfers explorable.',
        tools: ['D3.js', 'Fuse.js', 'Vite', 'React'],
        externalUrl: 'https://pyjama-llama.github.io/epstein-network-financial-forensic-dashboard/index.html',
        charts: [
            {
                title: 'Forensic Network Overview',
                caption: 'An interactive mapping of $557,952,981 in documented wire transfers across 141 entities and 382 transactions between 2009 and 2019.',
                imageSrc: '/images/projects/epstein-forensic/01_overview.png'
            },
            {
                title: 'Transaction Entity Analysis',
                caption: 'Tracking the flow and volume of transactions across the network\'s most heavily utilized financial nodes over time.',
                imageSrc: '/images/projects/epstein-forensic/02_small_multiples.png'
            }
        ]
    },
    {
        id: 'landsbanki-forecast-remake',
        title: 'Landsbanki Forecast Remake',
        type: 'Laboratory Experiment',
        tags: ['R', 'ggplot2', 'Financial Dataviz', 'Lab'],
        tagline: 'Laboratory Work: Snapshot deconstruction of corporate financial reporting.',
        description: 'A laboratory case study remaking a "Forecast vs. Actuals" snapshot from a standard banking report. This experiment focuses on "After vs. Before" deconstruction—prioritizing legibility, horizontal label orientation, and high-contrast accessibility over traditional corporate aesthetics.',
        imageSrc: '/images/projects/4-Landsbanki-data-remixes/actuals_vs_forecast_2026-05-08_12-47.png',
        challenge: 'The original chart suffered from "Confused Puppy" syndrome due to diagonal category labels, making it physically taxing to read. Additionally, low-contrast colors (dark blue and yellow) made it difficult to quickly distinguish between forecast cycles.',
        solution: 'I rebuilt the chart in R using a dumbbell/dot plot style. I flipped the orientation to horizontal for instant readability, used a high-contrast palette, and applied editorialized headlines to communicate insights rather than just describing the data.',
        result: 'A significantly more accessible and editorialized visualization that communicates the "So what?" immediately, without requiring the reader to tilt their head or struggle with color differentiation.',
        tools: ['R', 'ggplot2', 'Quarto', 'Patchwork'],
        makeovers: [
            {
                afterImage: '/images/projects/4-Landsbanki-data-remixes/actuals_vs_forecast_2026-05-08_12-47.png',
                beforeImage: '/images/projects/4-Landsbanki-data-remixes/landsbanki_actual_vs_forecast_mars2026.png',
                afterLabel: 'After: FYI Lab Editorial Remake',
                beforeLabel: 'Before: Standard Corporate Snapshot',
                result: 'Switching to horizontal labels and a dumbbell plot style eliminated the cognitive load of the original. The high-contrast palette and editorialized title ensure the chart tells a clear story at a glance.'
            }
        ],
        deconstruction: [
            {
                feature: 'Label Orientation',
                problem: 'Diagonal labels cause "Confused Puppy" syndrome (neck tilt required).',
                solution: 'Horizontal alignment for instant, natural readability.'
            },
            {
                feature: 'Color Contrast',
                problem: 'Dark blue and yellow markers are hard to differentiate at a glance.',
                solution: 'High-contrast, accessible palette clearly separating forecast vs. actuals.'
            },
            {
                feature: 'Titling',
                problem: 'Purely descriptive titles (e.g., "Framlag undirliða") lack context.',
                solution: 'Editorialized headlines that communicate the "So what?" immediately.'
            },
            {
                feature: 'Data Encoding',
                problem: 'The original layout made it hard to see the exact "delta" between values.',
                solution: 'Dumbbell / Dot plot style to focus on the precision of the gap.'
            }
        ]
    }
];
