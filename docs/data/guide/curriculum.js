/* Practice quizzes for Residential Rough-In Guide. GitHub edition: quizzes run on this device. */

export const PASS_PCT = 80;

export const MODULES = [
  {
    id: "safety",
    number: 1,
    title: "Safety",
    recap: "Lockout, PPE, fiberglass ladders, test-before-you-touch, Florida heat, and staying out of the panel. If you are not sure, stop and ask.",
    topicId: "safety",
    quiz: [
      { id: "s1", q: "Who may remove a lockout lock?", choices: ["Any journeyman on the crew", "Only the person who put it on", "The homeowner", "Anyone with the key ring"], answer: 1, explain: "The person who placed the lock is the only one who may take it off." },
      { id: "s2", q: "What is the last step before you touch a circuit you think is off?", choices: ["Read the breaker label", "Ask a coworker if they shut it off", "Prove your tester, test the circuit, then prove the tester again", "Flip the switch a few times"], answer: 2, explain: "A dead tester looks like a dead circuit. Prove, test, prove." },
      { id: "s3", q: "Which ladder should you use around electrical work?", choices: ["Aluminum", "Wood only, never fiberglass", "Fiberglass", "Whatever is closest"], answer: 2, explain: "Use a fiberglass ladder, not aluminum, around electrical work." },
      { id: "s4", q: "A meter reads zero. What might that mean?", choices: ["The circuit is definitely off", "The circuit is off, or the tester is dead — prove the tester", "The circuit is 240V", "Zero always means a good ground"], answer: 1, explain: "Prove the tester on a known live source before you trust a zero." },
      { id: "s5", q: "You feel dizzy and nauseous in a hot attic. What do you do?", choices: ["Finish the run, then rest", "Drink energy drinks and keep going", "Stop and tell the foreman right away", "Open the panel for more air"], answer: 2, explain: "Heat illness is an emergency in the making. Stop and tell the foreman." },
      { id: "s6", q: "What PPE should stay on all day?", choices: ["A welding hood", "Safety glasses", "Rubber gloves only at lunch", "Nothing if the house is empty"], answer: 1, explain: "Safety glasses stay on all day." },
      { id: "s7", q: "A helper's job at an open panel is to:", choices: ["Remove the deadfront and land a breaker", "Stay back unless the foreman calls you over and it is safe", "Tighten any loose lug you notice", "Hold a drink for the foreman on the bus bar"], answer: 1, explain: "Helpers do not work in an energized panel or remove a deadfront." },
      { id: "s8", q: "For every 4 feet of ladder height, the base should sit about:", choices: ["4 feet out", "1 foot out", "8 feet out", "Flush against the wall"], answer: 1, explain: "That is the 4-to-1 rule: 1 foot out for every 4 feet of height." },
    ],
  },
  {
    id: "tools",
    number: 2,
    title: "Tools and meters",
    recap: "Lineman's, strippers, and testers. A tick tracer is a first check only. Black lead in COM. Never measure continuity on a live circuit.",
    topicId: "tools",
    quiz: [
      { id: "t1", q: "A non-contact 'tick tracer' is:", choices: ["The final word that a circuit is dead", "A first check only, not the final word", "A replacement for a lockout", "Used to measure amps"], answer: 1, explain: "Confirm with a meter and prove-test-prove." },
      { id: "t2", q: "When measuring voltage, the black lead goes in:", choices: ["The A jack", "COM", "The 10A jack", "Either jack is fine"], answer: 1, explain: "Black in COM, red in V." },
      { id: "t3", q: "You should measure continuity or resistance:", choices: ["On a live circuit, to be thorough", "Only on a circuit that is confirmed off", "Across the panel bus", "With both leads in V"], answer: 1, explain: "Never measure continuity or resistance on a live circuit." },
      { id: "t4", q: "The prove-test-prove sequence is:", choices: ["Test the circuit, then put the meter away", "Prove the tester on a known live source, test the circuit, prove the tester again", "Tap the meter on the boot twice", "Read the breaker, then touch the wire"], answer: 1, explain: "Prove, test, prove keeps a dead tester from fooling you." },
      { id: "t5", q: "If you do not know how to take a reading, you should:", choices: ["Guess and write a number down", "Ask the foreman", "Use the tick tracer and call it good", "Turn every breaker off"], answer: 1, explain: "Ask. Do not guess." },
      { id: "t6", q: "Lineman's pliers are mainly for:", choices: ["Measuring voltage", "Twisting, cutting, and pulling", "Stripping only 10 AWG", "Bending EMT exclusively"], answer: 1, explain: "Lineman's are the everyday twist, cut, and pull tool." },
    ],
  },
  {
    id: "wire",
    number: 3,
    title: "Wire and cable",
    recap: "14 AWG with 15A, 12 AWG with 20A. Read the jacket. White is neutral, bare or green is ground. Never put 14 AWG on a 20A breaker.",
    topicId: "wire",
    quiz: [
      { id: "w1", q: "12/2 w/ground means:", choices: ["Twelve wires, two grounds", "Two insulated 12 AWG conductors plus a ground", "14 AWG on a 20A breaker", "A 12-foot cable with 2 outlets"], answer: 1, explain: "Size 12, two insulated wires (usually black and white), plus a bare ground." },
      { id: "w2", q: "14 AWG is protected at:", choices: ["20 amps", "15 amps", "30 amps", "Any breaker that fits"], answer: 1, explain: "14 AWG goes with a 15A breaker (NEC 240.4(D))." },
      { id: "w3", q: "May you put 14 AWG on a 20A breaker?", choices: ["Yes, if the run is short", "Yes, in kitchens only", "No", "Yes, if you double the cable"], answer: 2, explain: "Never. 14 AWG cannot be protected at 20A." },
      { id: "w4", q: "A white insulated conductor is usually the:", choices: ["Hot", "Neutral", "Equipment ground", "Traveler only, always"], answer: 1, explain: "White or gray is the neutral unless the foreman has you re-identify it." },
      { id: "w5", q: "A bare or green conductor is the:", choices: ["Neutral", "Hot", "Equipment ground — never use it as a neutral", "Spare"], answer: 2, explain: "Ground is not a neutral." },
      { id: "w6", q: "Kitchen small-appliance circuits are typically:", choices: ["15A with 14 AWG", "20A with 12 AWG", "30A with 10 AWG", "Any leftover 14/2"], answer: 1, explain: "Those are 20A circuits, so they get 12 AWG." },
      { id: "w7", q: "14/3 or 12/3 is often used for:", choices: ["A bare ground only", "3-way switches (black, red, white, plus ground)", "Service entrance", "Speaker wire"], answer: 1, explain: "The extra insulated conductor (usually red) is why 3-wire cable is used on 3-ways." },
      { id: "w8", q: "On Sharma area circuits (lights, fans, general receptacles), the usual pairing is:", choices: ["12 AWG on 15A", "14 AWG on 15A", "14 AWG on 20A", "10 AWG on 15A"], answer: 1, explain: "Area circuits are 15A, so they use 14 AWG." },
    ],
  },
  {
    id: "boxes",
    number: 4,
    title: "Boxes and devices",
    recap: "Boxes stay accessible. Fans need a fan-rated box. Brass is hot, silver is neutral, green is ground. Don't force a packed box.",
    topicId: "roughin",
    quiz: [
      { id: "b1", q: "May you bury a junction in a wall or ceiling?", choices: ["Yes, if you tape it well", "Yes, in insulation only", "No — boxes and splices must stay accessible", "Yes, above a tub"], answer: 2, explain: "NEC 314.29: junctions stay accessible." },
      { id: "b2", q: "A ceiling fan must be mounted to:", choices: ["Any plastic ceiling box", "A box listed for ceiling-fan support", "A nail in the joist", "A mud ring alone"], answer: 1, explain: "A regular ceiling box is not enough." },
      { id: "b3", q: "On a receptacle, the brass screw is for the:", choices: ["Neutral", "Ground", "Hot", "Traveler only"], answer: 2, explain: "Brass = hot, silver = neutral, green = ground." },
      { id: "b4", q: "The silver screw is for the:", choices: ["Hot", "Neutral", "Ground", "Cable clamp"], answer: 1, explain: "Silver is the neutral." },
      { id: "b5", q: "If a box is packed tight, you should:", choices: ["Force the device in anyway", "Use a bigger box or ask the foreman", "Leave the ground out to make room", "Hide a splice behind the drywall"], answer: 1, explain: "Box fill matters (NEC 314.16). Don't force it." },
      { id: "b6", q: "On Sharma jobs, GFCI protection for receptacles comes from:", choices: ["A GFCI receptacle at the first outlet", "A dual-function breaker in the panel", "A GFCI plug on the tool cord", "The meter-main only"], answer: 1, explain: "Sharma standard is dual-function AFCI/GFCI breakers in the panel — not GFCI receptacles — unless the plan or foreman says otherwise." },
    ],
  },
  {
    id: "roughin-1",
    number: 5,
    title: "Rough-in 1 — Order of work & reading the plan",
    recap: "Rough-in turns a drawing into a wired house. Work it in order: walk and mark with the latest plan, set the cans, set boxes, drill, pull circuits and 240V runs, staple and protect, make up, label, ground, pipe the service — then walk the checklist and photograph it. The plan always wins.",
    topicId: "roughin-1",
    quiz: [
      { id: "o1", q: "Rough-in happens:", choices: ["After the paint dries", "After framing and before insulation and drywall", "Only at final inspection", "After the homeowner moves in"], answer: 1, explain: "Boxes and cable go in while the walls are open." },
      { id: "o2", q: "What is step 1 when you work a house?", choices: ["Pull the home runs", "Set the panel can", "Walk the house with the foreman and the latest plan — mark the panel, the meter, and every box", "Drill the top plates"], answer: 2, explain: "Walk and mark first. Everything else follows the marks." },
      { id: "o3", q: "This guide and the plan disagree. What wins?", choices: ["The guide", "The plan — follow it and ask your foreman", "Whichever is faster", "The last house you did"], answer: 1, explain: "The plan always wins. If the guide and the plan disagree, follow the plan and ask." },
      { id: "o4", q: "The legend and notes sheet (often E-0) is where you find:", choices: ["The breaker sizes for every circuit", "What every symbol on that job means — read it first", "The inspection dates", "The material list prices"], answer: 1, explain: "The legend defines every symbol used on that job. Read it before the floor plan." },
      { id: "o5", q: "The panel schedule (often E-2) tells you:", choices: ["Where each box goes on the wall", "The paint colors", "Each breaker: what it feeds, the wire size, and the breaker size", "Which truck to load"], answer: 2, explain: "Schedule, load calc, and circuit sheets complete the picture the floor plan starts." },
      { id: "o6", q: "A tag next to a device on the plan is:", choices: ["Its price code", "Its circuit number — it must match the panel schedule", "The order to install it", "The box size"], answer: 1, explain: "Tags are circuit numbers. If a tag and the schedule disagree, stop and ask." },
      { id: "o7", q: "Which of these may a new helper do?", choices: ["Work in or near the panel or meter", "Make up a 240V run alone", "Move a box off the plan to save wire", "Drill holes exactly where they are marked"], answer: 3, explain: "Stage material, set boxes to the marks, drill where marked, pull wire, staple, fit nail plates, label ends. Panel work, energized work, and plan changes wait." },
      { id: "o8", q: "The house and the drawing do not match. You should:", choices: ["Move the box and note it later", "Stop, tell your foreman, mark the spot, and move to another circuit", "Skip that box entirely", "Re-route the home run to another circuit to save wire"], answer: 1, explain: "Never improvise around a mismatch. Stop, tell, mark, move on." },
      { id: "o9", q: "The last step before calling for inspection is:", choices: ["Loading the truck", "Sweeping the driveway only", "Walking the checklist with your foreman and taking crew-app photos", "Removing the permit card"], answer: 2, explain: "Step 13 of the order: walk the checklist, photograph the work, then call it in." },
      { id: "o10", q: "You should work only from:", choices: ["The first set of plans you were handed", "A photo of a plan on someone's phone", "The latest revision of the plan", "Memory of the last house"], answer: 2, explain: "Old revisions build wrong houses. Confirm you have the latest set." },
      { id: "o11", q: "A builder has a question for you on site. You should:", choices: ["Answer it and change the work to match", "Route it through the office — builder questions never go from you to the builder", "Ignore the builder completely", "Give the builder the foreman's personal number"], answer: 1, explain: "Builder questions go through the office. Your job is the work in front of you." },
    ],
  },
  {
    id: "roughin-2",
    number: 6,
    title: "Rough-in 2 — Boxes & heights",
    recap: "The right box at the right height, set for the finished wall. Wall receptacles are 18 in to the bottom of the box (S-04), switches 48 in to center (S-05), and counters are per plan or foreman. Fan-rated boxes at fans, 1-gang nail-ons at smokes, and never force a packed box (NEC 314.16).",
    topicId: "roughin-2",
    quiz: [
      { id: "h1", q: "Heights are measured two ways on Sharma jobs:", choices: ["Everything to center", "Receptacles to the BOTTOM of the box, switches to the CENTER", "Receptacles to the top, switches to the bottom", "Everything from the ceiling down"], answer: 1, explain: "Bottom for receptacles, center for switches. Mixing them up is a classic miss." },
      { id: "h2", q: "When the plan is silent, wall receptacles go (S-04):", choices: ["12 inches to center", "18 inches to the bottom of the box", "24 inches to center", "Whatever looks right"], answer: 1, explain: "S-04: 18 in to the bottom of the box when the plan states no height. When the plan states one, the plan governs." },
      { id: "h3", q: "When the plan is silent, switches go (S-05):", choices: ["42 inches to center", "48 inches to the center of the box", "52 inches to center", "The same as the receptacles"], answer: 1, explain: "S-05: 48 in to center. If the plan shows a different height, the plan wins." },
      { id: "h4", q: "Counter receptacle height is:", choices: ["8 inches above the counter, always", "18 inches to the bottom of the box", "Per plan or foreman — there is no default number", "The same as a switch"], answer: 2, explain: "Counters have no standard number. Do not invent one." },
      { id: "h5", q: "Sharma's standard height for garage receptacles is:", choices: ["18 in to the bottom", "24 in above the floor", "48 in to center", "Any height under the ceiling"], answer: 2, explain: "Garage receptacles sit at 48 in to center on Sharma jobs (Code allows up to 5½ ft — 210.52(G)(1))." },
      { id: "h6", q: "Sharma's standard for outdoor receptacles is:", choices: ["48 in to center", "24 in above grade", "12 in above grade", "Flush with the slab"], answer: 1, explain: "24 in above grade (Code allows up to 6½ ft — 210.52(E)(1))." },
      { id: "h7", q: "On the interior face of a block wall, the box is:", choices: ["A nail-on box", "A cut-in box", "A bracket box — a 2-gang there is a 2-gang bracket", "A round fan box"], answer: 2, explain: "Cut-in boxes go on outside walls and in the garage on block houses; bracket boxes go on interior block faces; nail-ons go on wood framing." },
      { id: "h8", q: "A ceiling fan must be mounted to:", choices: ["Any plastic ceiling box", "A box listed for ceiling-fan support", "A mud ring alone", "A 1-gang nail-on box"], answer: 1, explain: "A regular ceiling box is not enough for a fan." },
      { id: "h9", q: "A smoke or CO alarm gets:", choices: ["A round fan-rated box", "A 4-inch square box", "A 1-gang nail-on box — not a round box", "No box until trim"], answer: 2, explain: "Smoke and CO take a 1-gang nail-on box." },
      { id: "h10", q: "Box fill (NEC 314.16) means:", choices: ["Fill the box as full as it will go", "Every conductor, device, and clamp takes space — if it looks stuffed, use a bigger box or ask", "Only the wires count, devices are free", "A packed box is fine if the cover closes"], answer: 1, explain: "A stuffed box is a fail and a hazard. Never force a device into a packed box." },
      { id: "h11", q: "At each box you leave:", choices: ["2 in of free wire and no sheath in the box", "At least 6 in of free conductor, 3 in past the box face, and the sheath at least ¼ in into the box", "A coil of spare cable in the wall", "Exactly the wire the device needs, nothing extra"], answer: 1, explain: "300.14 sets the 6 in / 3 in rule; 314.17 wants the sheath ¼ in into the box. And boxes always stay accessible (314.29) — never bury a junction." },
    ],
  },
  {
    id: "roughin-3",
    number: 7,
    title: "Rough-in 3 — Drilling, stapling & protection",
    recap: "Drill on your lead's layout and staple within 12 in of the box (8 in at a no-clamp single-gang) and every 4½ ft. Match the staple to the cable: small for one 14/2 to 12/3, large or wide for one 10/2 to 8/2, a listed stacker for bundles. Zip ties support bundles — Sharma stocks 2 bags per house — nail plates guard anything closer than 1¼ in, and foam seals the holes you make.",
    topicId: "roughin-3",
    quiz: [
      { id: "d1", q: "NM cable at most boxes must be secured within:", choices: ["3 feet", "12 inches of the box", "6 feet", "Only at mid-span"], answer: 1, explain: "NEC 334.30: within 12 in of the box, and supported at least every 4½ ft along the run." },
      { id: "d2", q: "At a single-gang plastic box with no cable clamp, secure the cable within:", choices: ["12 inches", "18 inches", "8 inches", "It does not need securing"], answer: 2, explain: "The 314.17(C) exception: 8 in when the box has no clamp." },
      { id: "d3", q: "Along the run, NM must be supported at least every:", choices: ["10 feet", "4½ feet", "8 feet", "Only at the ends"], answer: 1, explain: "334.30 again: staples within 12 in of boxes and at least every 4½ ft between." },
      { id: "d4", q: "A small single-cable staple is sized for:", choices: ["One 10/2, 10/3, or 8/2", "Two 12/2 cables stacked", "One 14/2, 12/2, 14/3, or 12/3", "Any cable if you drive it gently"], answer: 2, explain: "Small staple = one small cable. The listing printed on the staple box wins." },
      { id: "d5", q: "A large or wide staple is sized for:", choices: ["One 14/2", "One 10/2, 10/3, or 8/2", "Three 12/2 cables", "Low-voltage cable only"], answer: 1, explain: "Bigger cable, bigger staple — one cable per staple unless the staple is listed for more." },
      { id: "d6", q: "Several home runs run down one stud. The right way is:", choices: ["Double them up under one plain staple", "Use a listed cable stacker — never double up a plain staple", "Staple every other cable and let the rest hang", "Zip-tie them to the stud every foot"], answer: 1, explain: "Bundles on a stud get a listed stacker. A plain staple is listed for what its box says — usually one cable." },
      { id: "d7", q: "On Sharma rough-ins, zip ties are stocked:", choices: ["One bag per crew, shared all year", "2 bags per house", "Only when the inspector asks", "Never — ties are banned"], answer: 1, explain: "Company practice: 2 bags of zip ties per house on a rough-in. Screw-mount ties anchor bundles in the attic, at the panel, and on low voltage." },
      { id: "d8", q: "Zip tie colors:", choices: ["Red is indoor, blue is outdoor", "Black is outdoor / UV, white is indoor", "Color does not exist — all ties are clear", "Green ties are for grounding only"], answer: 1, explain: "Black ties are UV-rated for outside. White ties are indoor. Cinch snug, never crush the sheath, trim the tail flush." },
      { id: "d9", q: "A zip tie on a cable bundle is:", choices: ["A replacement for required stapling near boxes", "A support — it never replaces the stapling and support the Code requires", "Stronger than a staple, so use ties everywhere", "Only for holding labels"], answer: 1, explain: "A tie is a support, not a shortcut around stapling. The 12 in / 4½ ft rules still apply." },
      { id: "d10", q: "A steel nail plate is required when a hole or notch edge is closer than:", choices: ["3 inches to the face of the framing", "1¼ inch to the face of the framing", "6 inches to the sole plate", "Any time you drill a stud"], answer: 1, explain: "NEC 300.4(A): plates are 16-ga steel, at least 1/16 in thick. Center-bored studs need no plate." },
      { id: "d11", q: "A truss is in the way of your marked hole. You should:", choices: ["Notch it just enough for the cable", "Drill it at the peak where it is strongest", "Stop and tell the foreman — never cut, notch, or drill a truss on your own", "Move the box instead"], answer: 2, explain: "Never alter a truss, beam, or block past the marked spot. Stop and tell the foreman." },
      { id: "d12", q: "Foam and sealing on a rough-in means:", choices: ["Foam is only for the plumbers", "Seal the penetrations and top-plate holes you make where required — the pre-inspection walk checks that holes are foamed or fire-stopped", "Fill every stud bay with foam", "Foam replaces nail plates"], answer: 1, explain: "Seal exterior penetrations, sleeve and seal where cable leaves the house, and fire-stop where required. Foam/sealing is on the photo list for a reason." },
    ],
  },
  {
    id: "roughin-4",
    number: 8,
    title: "Rough-in 4 — Wire, CCA & home runs",
    recap: "Copper 14 AWG goes on 15A and 12 AWG on 20A. CCA — the jacket reads CU-CLAD AL — goes one size up (S-10): 12 AWG on 15A, 10 AWG on 20A, on screw terminals only. The lead decides which wire a job gets. Home runs run diagonal through the attic and are labelled at the panel before they enter the can.",
    topicId: "roughin-4",
    quiz: [
      { id: "c1", q: "Copper 14 AWG is protected at:", choices: ["20 amps", "15 amps", "30 amps", "Any breaker that fits"], answer: 1, explain: "14 AWG copper goes with a 15A breaker (NEC 240.4(D)). Never put it on a 20A." },
      { id: "c2", q: "Copper 12 AWG is protected at:", choices: ["15 amps", "20 amps", "30 amps", "40 amps"], answer: 1, explain: "12 AWG copper is the 20A wire: kitchen small-appliance, laundry, bath, garage, exterior." },
      { id: "c3", q: "On a 15A circuit wired in CCA, the wire is:", choices: ["14 AWG CCA", "12 AWG CCA — one size up from copper", "10 AWG CCA", "CCA cannot be used on 15A"], answer: 1, explain: "S-10: CCA sizes one AWG up — 12 AWG on 15A." },
      { id: "c4", q: "On a 20A circuit wired in CCA, the wire is:", choices: ["12 AWG CCA", "14 AWG CCA", "10 AWG CCA — one size up from copper", "8 AWG CCA"], answer: 2, explain: "S-10 again: 10 AWG CCA on 20A." },
      { id: "c5", q: "CCA sizes one AWG up because:", choices: ["The jacket is thicker", "Table 310.16 rates CCA in the aluminum column", "Inspectors prefer bigger wire", "CCA is cheaper in big sizes"], answer: 1, explain: "CCA ampacity comes from the aluminum column of Table 310.16, so the same breaker needs the next size up." },
      { id: "c6", q: "Terminating CCA:", choices: ["Use the push-in holes — they grip better", "Use the screw terminals, never the push-in holes; wire nuts and splices must be marked AL-CU", "Backstab it like copper", "Only CO/ALR devices may touch it at 15/20A"], answer: 1, explain: "CCA: screw terminals only, never backstab. Ordinary 15/20A device screw terminals are fine with CCA — CO/ALR is only for plain aluminum." },
      { id: "c7", q: "The jacket print \"12/2 w/ground\" means:", choices: ["Twelve wires, two grounds", "Two insulated 12 AWG conductors (black, white) plus a bare ground", "A 12-foot cable with 2 outlets", "12 AWG with a 2-hour rating"], answer: 1, explain: "Size, count of insulated conductors, plus the bare ground. Read the jacket before you pull." },
      { id: "c8", q: "In the attic, home runs and 240V runs should:", choices: ["Wander from truss to truss to use leftover cable", "Go diagonal — one clean line from the panel to the drop", "Be coiled neatly beside the scuttle", "Always run on the bottom chord in a tight coil"], answer: 1, explain: "Home runs go diagonal. Other attic runs follow the trusses, parallel or perpendicular." },
      { id: "c9", q: "Home runs are labelled:", choices: ["After the inspector leaves", "In a notebook only", "At the panel end — circuit number and room, marker on tape on the sheath — before the cable enters the can", "With the helper's initials only"], answer: 2, explain: "Labels match the panel schedule exactly, e.g. \"12 – Kitchen counter.\" Count them against the schedule before you call it done." },
      { id: "c10", q: "At the panel, connectors take:", choices: ["Two cables each if they are small", "One cable per connector — never jam two under one", "As many as fit", "Only home runs, never 240V runs"], answer: 1, explain: "One cable per connector. Two under one is a classic inspection miss." },
      { id: "c11", q: "The spool on the truck does not match the wire the lead called for. You should:", choices: ["Pull it anyway — wire is wire", "Swap copper and CCA freely, they are interchangeable", "Stop and ask — the lead decides which wire a job gets, and you never swap on your own", "Hide the jacket print so no one notices"], answer: 2, explain: "Never substitute wire. If the spool does not match the schedule or the lead's call, stop and ask." },
    ],
  },
  {
    id: "roughin-5",
    number: 9,
    title: "Rough-in 5 — Panel, service & grounding",
    recap: "Frame the panel wall with backing so the can lands solid, and keep the 30 in × 36 in × 6½ ft working space clear. New gear is Siemens — the TUG-set meter-main is the final permanent service gear. Grounding is two rods, a #4 GEC, and a bonding bridge — a Ufer only if the plan or footing has one — plus one SPD at the service.",
    topicId: "roughin-5",
    quiz: [
      { id: "v1", q: "Framing out a panel wall means:", choices: ["Hanging the panel on drywall anchors later", "Setting backing/blocking between the studs where the can and service conduit land, so screws bite wood and the can sits plumb and solid", "Leaving the wall open and hoping trim fixes it", "Putting the panel wherever the wall is emptiest"], answer: 1, explain: "The panel location comes from the plan. Backing goes in at framing, the meter-main and panel land back to back where the plan puts them, and the working-space zone stays out of the framing layout for other trades." },
      { id: "v2", q: "Panel working space (NEC 110.26(A)) is:", choices: ["24 in wide, 24 in deep, 6 ft high", "30 in wide (or the panel width), 36 in deep, 6½ ft high — kept clear", "Whatever is left after the water heater", "Only needed at final inspection"], answer: 1, explain: "30 × 36 × 6½, and it stays clear — nothing framed, piped, or stored in it." },
      { id: "v3", q: "Standard new service gear on a Sharma house is:", choices: ["Whatever brand is on sale", "A Siemens 200A meter-main (often an MM0202B1200) and a Siemens 200A panel, per the plan", "A fuse box if the house is small", "The old panel, reused"], answer: 1, explain: "S-02: all new gear is Siemens. Match the plan for the exact can and panel." },
      { id: "v4", q: "The TUG-set meter gear is:", choices: ["Temporary gear that gets swapped after inspection", "The final permanent service gear", "Only a construction convenience", "Removed when the panel goes in"], answer: 1, explain: "TUG-set meter gear IS the final permanent service gear — set it like it is staying, because it is." },
      { id: "v5", q: "In an existing Square D panel, breakers are (S-03):", choices: ["Siemens, like all new gear", "Square D breakers listed for that panel — match the existing panel", "Any brand that fits the slot", "Chosen by the helper"], answer: 1, explain: "S-03: match the existing panel. New gear is Siemens; existing panels keep their own listed breakers." },
      { id: "v6", q: "A panel may not be installed:", choices: ["On a garage wall", "In a bathroom, a clothes closet, or over steps", "In a laundry room", "On the first floor"], answer: 1, explain: "NEC 240.24(D), (E), and (F)." },
      { id: "v7", q: "Sharma's standard grounding at rough-in is:", choices: ["One rod and whatever wire is left", "Two 5/8 in × 8 ft ground rods with acorn clamps, a #4 bare copper GEC, and an intersystem bonding bridge", "A water pipe only", "The rebar in the slab, always"], answer: 1, explain: "Two rods, acorn clamps, #4 bare copper GEC, bonding bridge — per the plan. Bond every electrode present (250.50, 250.52)." },
      { id: "v8", q: "A Ufer (concrete-encased electrode) counts:", choices: ["On every house, automatically", "Only when the plans or the footing actually have one — it is decided before the pour and cannot be added after", "If you chip into the slab and find rebar", "Instead of ground rods on every job"], answer: 1, explain: "No Ufer in the footing, no Ufer. Never add one to the list on your own." },
      { id: "v9", q: "Surge protection at the service is:", choices: ["One SPD per panel, plus one per subpanel", "A Type 1 or Type 2 SPD at the service — one, at the service equipment or immediately adjacent (NEC 230.67)", "Optional on new houses", "Installed at the farthest receptacle"], answer: 1, explain: "One SPD at the service. Follow the plan for type and placement." },
      { id: "v10", q: "The outdoor emergency disconnect is labelled:", choices: ["\"PANEL\"", "\"EMERGENCY DISCONNECT, SERVICE DISCONNECT\" (NEC 230.85)", "With the homeowner's name", "It does not need a label"], answer: 1, explain: "230.85 requires the marking. Check it on the walk." },
      { id: "v11", q: "A helper's job at the panel is to:", choices: ["Remove the deadfront and land a breaker", "Label home runs, keep the working space clear, and photograph a closed panel if asked", "Tighten any loose lug noticed", "Store leftover wire inside the can"], answer: 1, explain: "Helpers do not work in an energized panel or remove a deadfront. Never touch bus bars, lugs, or service conductors, and never leave a panel open and walk away." },
    ],
  },
  {
    id: "roughin-6",
    number: 10,
    title: "Rough-in 6 — Rooms, smokes & inspection-ready",
    recap: "Two 20A small-appliance circuits for the kitchen, and 20A circuits for bath, laundry, and garage receptacles. Smokes go in every bedroom, outside the sleeping areas, and on each story, interconnected on 14/3; CO sits by the bedrooms when the house has fuel or an attached garage. Keep low voltage 2 in from power — then walk the whole house like an inspector and photograph it in the crew app.",
    topicId: "roughin-6",
    quiz: [
      { id: "k1", q: "How many 20A kitchen small-appliance circuits does a house need at least?", choices: ["One", "Two", "Four area circuits", "None if the fridge is gas"], answer: 1, explain: "At least two 20A small-appliance circuits (NEC 210.11(C)(1)), with 12 AWG copper." },
      { id: "k2", q: "On Sharma jobs, the kitchen refrigerator:", choices: ["Always gets its own dedicated circuit", "Rides on one of the 20A small-appliance circuits unless the plan says otherwise", "Is wired with 14 AWG on 15A", "Shares the outdoor outlet circuit"], answer: 1, explain: "The fridge shares a small-appliance circuit. An individual fridge circuit is allowed only if the plan says so (210.52(B)(1) Exception No. 2)." },
      { id: "k3", q: "A kitchen small-appliance circuit must never feed:", choices: ["The dining room", "Countertop receptacles", "Outdoor outlets (NEC 210.52(B)(2))", "The fridge"], answer: 2, explain: "Small-appliance circuits serve kitchen, pantry, breakfast, and dining receptacles — and no other outlets." },
      { id: "k4", q: "Bathroom receptacles get:", choices: ["A 15A area circuit", "A 20A circuit (210.11(C)(3)), with a receptacle within 3 ft of the outside edge of each basin (210.52(D))", "The laundry circuit", "Any leftover circuit"], answer: 1, explain: "20A, 12 AWG copper. No other outlets on it — except other equipment in the same bathroom when the circuit feeds a single bathroom." },
      { id: "k5", q: "A 15A home run should:", choices: ["Always land in the bathroom vanity box", "Land in the first box outside the bath, never in a bathroom box", "Be spliced onto the 20A bath circuit", "Skip the bath hall entirely"], answer: 1, explain: "Never land a 15A home run in a bathroom box." },
      { id: "k6", q: "The laundry circuit is:", choices: ["15A, shared with the hall", "20A, and it must not supply any other outlets (210.11(C)(2), 210.52(F))", "The same circuit as the bath", "Optional in Florida"], answer: 1, explain: "20A with 12 AWG copper, laundry receptacles only." },
      { id: "k7", q: "Garage receptacles need:", choices: ["A 15A lighting circuit", "A 20A circuit (210.11(C)(4)) with at least one receptacle per car bay", "The kitchen small-appliance circuit", "No receptacles if there is a door opener"], answer: 1, explain: "20A, one per bay minimum, no other outlets except readily accessible outdoor receptacles." },
      { id: "k8", q: "Smoke alarms are required:", choices: ["Only in the kitchen", "In each bedroom, outside each sleeping area, and on each story (FBC R314.3)", "Only on the first floor", "Wherever the buyer asks"], answer: 1, explain: "Every bedroom, outside sleeping areas, every story. Keep them at least 3 ft from a bath door or a supply register." },
      { id: "k9", q: "Sharma wires smoke alarms:", choices: ["Each on its own 20A circuit", "One power feed into a single detector on an unswitched 15A AFCI area circuit; the rest daisy-chain on 14/3 so if one sounds, they all sound", "Battery only, no interconnect", "On a switched lighting circuit"], answer: 1, explain: "One feed, 14/3 interconnect, unswitched AFCI area circuit. The box is a 1-gang nail-on." },
      { id: "k10", q: "A CO alarm is required, within 10 ft of the bedrooms, when:", choices: ["Every house, no exceptions", "The house has a fuel-burning appliance or an attached garage", "Only if the buyer pays extra", "Only in high-rise condos"], answer: 1, explain: "F.S. 553.885 and FBC R315: fuel-burning appliances or an attached garage." },
      { id: "k11", q: "Low-voltage cable should:", choices: ["Be dropped into the nearest power box to save time", "Stay out of power boxes and at least 2 in from power wiring, unless a listed barrier is used (725.136, 800.133)", "Replace NM for lighting", "Never get a nail plate"], answer: 1, explain: "Keep the separation, and nail plates still apply where LV cable passes within 1¼ in of a stud face." },
      { id: "k12", q: "Before anyone calls for inspection, you:", choices: ["Call it in as soon as the last cable is pulled", "Walk the checklist out loud with your foreman and take crew-app photos — if you cannot check a line, the house is not ready", "Hide problem spots and hope", "Remove the permit card so it stays clean"], answer: 1, explain: "Boxes, staples, plates, makeup, circuits, panel, grounding, foam — then photos: permit, meter/service, grounding, labelled panel, every 240V location, smoke/CO, and problem spots, all in the crew app." },
    ],
  },
  {
    id: "trim",
    number: 11,
    title: "Trim-out basics",
    recap: "Hook wires clockwise. Brass hot, silver neutral, green ground. Leave a service loop. Test polarity. Official photos go in the crew app.",
    topicId: "trim",
    quiz: [
      { id: "tr1", q: "A hook around a screw terminal should go:", choices: ["Counter-clockwise, so it springs off", "Clockwise, so tightening closes the hook", "Straight under the screw, no hook", "Around the ground screw only"], answer: 1, explain: "Tightening a clockwise hook pulls the wire in, not out." },
      { id: "tr2", q: "Brass, silver, and green screws are for:", choices: ["Neutral, hot, ground", "Hot, neutral, ground", "Ground, hot, neutral", "Travelers only"], answer: 1, explain: "Brass is hot, silver is neutral, green is ground." },
      { id: "tr3", q: "A service loop is:", choices: ["A loop of leftover cable in the attic", "Extra wire in the box so the device can come out later", "A lockout tag", "A GFCI test button"], answer: 1, explain: "Leave enough slack in the box for future service." },
      { id: "tr4", q: "Push-in 'stab' connections on a device are:", choices: ["Always preferred", "Fine on 20A circuits only", "Only OK if the device is listed for them — prefer screws or listed clamps", "Required by Code"], answer: 2, explain: "Don't stab unless the device is listed for it." },
      { id: "tr5", q: "After devices are in, you should:", choices: ["Leave without testing", "Test polarity and ground as the foreman directs", "Paint the plates", "Turn every breaker to trip"], answer: 1, explain: "Test the work. Leave the house clean." },
      { id: "tr6", q: "Trim-out is done:", choices: ["Before the drywall", "After drywall and paint", "Only in the panel", "At the permit office"], answer: 1, explain: "Devices and plates go in after the walls are finished." },
    ],
  },
  {
    id: "gfci",
    number: 12,
    title: "GFCI / AFCI concepts",
    recap: "GFCI is shock protection. AFCI is fire protection from arcs. Sharma's usual standard is dual-function breakers. Never bypass a trip.",
    topicId: "gfci",
    quiz: [
      { id: "g1", q: "A GFCI is meant to protect:", choices: ["The utility transformer", "People from shock", "Only 240V equipment", "The trusses"], answer: 1, explain: "GFCI watches for current that is not coming back on the neutral." },
      { id: "g2", q: "An AFCI is meant to protect against:", choices: ["Low water pressure", "Fire from dangerous arcing", "A dead battery in a smoke alarm", "Over-tightened plates"], answer: 1, explain: "AFCI looks for arcing that can start a fire." },
      { id: "g3", q: "If a GFCI or AFCI trips, you should:", choices: ["Bypass it so the crew can finish", "Reset it repeatedly until it holds", "Tell the foreman and not bypass it", "Tape the test button down"], answer: 2, explain: "A trip is a warning. Never bypass it." },
      { id: "g4", q: "A dual-function breaker provides:", choices: ["AFCI only", "GFCI only", "Both AFCI and GFCI", "Whole-house surge only"], answer: 2, explain: "Both protections in one breaker." },
      { id: "g5", q: "On Sharma new houses, the usual standard is:", choices: ["GFCI receptacles at every outlet", "Dual-function breakers, unless the plan or foreman says otherwise", "No GFCI in kitchens", "AFCI receptacles only"], answer: 1, explain: "Company practice is dual-function breakers, not a house full of GFCI receptacles, unless you are told otherwise." },
      { id: "g6", q: "GFCI protection is typically required in:", choices: ["Only the attic", "Kitchens, baths, garages, outdoors, and laundry, among other wet or damp areas", "Closets only", "The doorbell circuit only"], answer: 1, explain: "Follow NEC 210.8, the plan, and the foreman." },
      { id: "g7", q: "The Code article most often cited for GFCI in dwellings is:", choices: ["NEC 110.26", "NEC 210.8", "NEC 680 only", "NEC 500"], answer: 1, explain: "210.8 covers GFCI protection of receptacles. 210.12 covers AFCI." },
    ],
  },
  {
    id: "panel",
    number: 13,
    title: "Panel awareness",
    recap: "Helpers do not remove a deadfront or work in an energized panel. Never touch the bus. Don't leave a panel open and walk away.",
    topicId: "safety",
    quiz: [
      { id: "p1", q: "A helper should:", choices: ["Remove the deadfront to look around", "Land breakers alone if the main is on", "Not remove the deadfront or work in an energized panel", "Stand on the panel can for a better reach"], answer: 2, explain: "Stay out of the panel unless the foreman has a safe task for you." },
      { id: "p2", q: "Bus bars, lugs, and service conductors are:", choices: ["Safe to touch if you are barefoot", "Off limits — never touch them", "OK to lean tools on", "Painted, so they are insulated"], answer: 1, explain: "Those parts can be live and can kill." },
      { id: "p3", q: "If a panel is open, you should:", choices: ["Leave it open and go to lunch", "Set your drink on the can", "Not leave it open and walk away", "Store leftover wire inside it"], answer: 2, explain: "Don't leave a panel open. Don't set drinks or tools on it." },
      { id: "p4", q: "If you are not sure a panel task is for you:", choices: ["Try one lug and see", "Stop and ask the foreman", "Watch a video mid-job and then try", "Have another helper watch"], answer: 1, explain: "Stop and ask." },
      { id: "p5", q: "Which of these is a reasonable helper task?", choices: ["Photograph a closed panel if asked, or fetch tools", "Remove the deadfront", "Tighten the main lugs", "Touch the bus with a tick tracer held in both hands"], answer: 0, explain: "Closed-panel photos, carrying materials, and staying back are appropriate. Live panel work is not." },
    ],
  },
  {
    id: "jobsite",
    number: 14,
    title: "Jobsite and photos",
    recap: "Be respectful, clean up, and tell the foreman if something gets damaged. Every phase gets photos. Official shots go through the crew app so they are watermarked.",
    topicId: "trim",
    quiz: [
      { id: "j1", q: "Official job photos should be taken:", choices: ["On a personal chat app with no watermark", "In the crew app, so they get the company watermark", "Only at the end of the whole job", "Never, because of privacy"], answer: 1, explain: "The crew app watermarks photos with the company, licenses, date and time, and address." },
      { id: "j2", q: "How often should the crew photograph the work?", choices: ["Never, unless there is a complaint", "Only if the builder asks", "Every phase — rough-in, inspections, trim, and final", "Once a year"], answer: 2, explain: "Every phase gets photos." },
      { id: "j3", q: "The watermark on crew-app photos includes:", choices: ["Prices and the helper's Social Security number", "Company name, license numbers, date and time (Eastern), and the address", "The homeowner's phone number", "A stock photo of a house"], answer: 1, explain: "Company, licenses, time, and address — no prices." },
      { id: "j4", q: "If you damage a counter, floor, or someone else's work:", choices: ["Hide it and hope no one notices", "Tell the foreman immediately", "Blame the painter", "Post it in a group chat and move on"], answer: 1, explain: "Tell the foreman right away." },
      { id: "j5", q: "Cable scraps and screws should be:", choices: ["Left for the next trade", "Cleaned up — copper scraps go where the foreman directs", "Swept into a wall cavity", "Piled on the panel"], answer: 1, explain: "Leave the house clean. Save copper as the foreman directs." },
      { id: "j6", q: "Unwatermarked personal photos of the job are:", choices: ["The official record", "Fine to send to the builder as the job record", "Not the official job record — use the crew app", "Required by the inspector"], answer: 2, explain: "The official record is the watermarked crew-app photos." },
    ],
  },

  {
    id: "roughin-rooms",
    number: 15,
    title: "Residential rough-in",
    recap: "Room-by-room rough-in: kitchen small-appliance rules, 240V boxes, smoke and CO, attic routing, panel labels, and HVAC service receptacles.",
    topicId: "roughin",
    quiz: [
      { id: "rr1", q: "How many 20A kitchen small-appliance circuits does a house need at least?", choices: ["One", "Two", "Four area circuits", "None if the fridge is gas"], answer: 1, explain: "At least two 20A small-appliance circuits (NEC 210.11(C)(1)), with 12 AWG copper." },
      { id: "rr2", q: "May a kitchen small-appliance circuit feed an outdoor outlet?", choices: ["Yes, it is convenient", "Yes, if it is GFCI", "No (NEC 210.52(B)(2))", "Only at the back door"], answer: 2, explain: "Small-appliance circuits must not feed outdoor outlets." },
      { id: "rr3", q: "Which 240V loads get a receptacle box on Sharma jobs?", choices: ["Water heater, condenser, and air handler", "The dryer, and the range when the plan uses a receptacle (sometimes surface-mount)", "Every 240V appliance", "Only the air handler"], answer: 1, explain: "Water heater, AC, and air handler are hardwired or landed at a disconnect." },
      { id: "rr4", q: "A CO alarm is required, within 10 ft of bedrooms, when:", choices: ["Every house, no exceptions", "The house has a fuel-burning appliance or an attached garage", "Only if the buyer pays extra", "Only in high-rise condos"], answer: 1, explain: "F.S. 553.885 and FBC R315: fuel-burning appliances or an attached garage." },
      { id: "rr5", q: "How does Sharma usually interconnect smoke alarms?", choices: ["Each alarm on its own 20A circuit", "One power feed into a single detector on an unswitched 15A AFCI area circuit; the others daisy-chain on 14/3", "Battery only, no interconnect", "Wireless only, no box"], answer: 1, explain: "One feed, 14/3 interconnect, unswitched AFCI area circuit." },
      { id: "rr6", q: "In the attic, home runs and 240V runs should:", choices: ["Wander from truss to truss to use leftover cable", "Go diagonal, one clean line from the panel to the drop", "Always run on the bottom chord in a tight coil", "Be stapled to the drywall after it is up"], answer: 1, explain: "Home runs and 240V go diagonal. Other attic runs follow the trusses." },
      { id: "rr7", q: "An HVAC service receptacle must be:", choices: ["In the street", "Within 25 ft of the unit, on the same level (NEC 210.63)", "Inside the condenser disconnect", "Omitted if the unit has a whip"], answer: 1, explain: "125V receptacle within 25 ft, same level. Attic units also need a light switched at the entry." },
      { id: "rr8", q: "Home runs should be labelled:", choices: ["After the inspector leaves", "In a notebook only", "At the panel, with circuit number and room, before the cable goes into the can", "With the helper's first name only"], answer: 2, explain: "Label to match the panel schedule, on the sheath, before the cable enters the can. One cable per connector." },
      { id: "rr9", q: "A panel may not be installed:", choices: ["On a garage wall", "In a bathroom, a clothes closet, or over steps", "In a laundry room", "On the first floor"], answer: 1, explain: "NEC 240.24(D), (E), and (F)." },
      { id: "rr10", q: "Low-voltage cable should:", choices: ["Be dropped into the nearest power box to save time", "Stay out of power boxes and at least 2 in from power wiring, unless a listed barrier is used", "Replace NM for lighting", "Never get a nail plate"], answer: 1, explain: "Keep 2 inches of separation (725.136, 800.133). Nail plates still apply." },
      { id: "rr11", q: "An island or under-slab kitchen feed must be:", choices: ["Regular NM-B, if the run is short", "UF, or THWN-2 in conduit — never NM", "14/2 on a 20A breaker", "Any leftover 12/3"], answer: 1, explain: "Never NM in underground or under-slab conduit (300.9, 334.12(B)(4))." },
      { id: "rr12", q: "The condenser / AC breaker should be:", choices: ["A GFCI breaker, always", "A standard 2-pole sized to the nameplate MOCP — never GFCI", "A 15A single-pole", "Any leftover 20A"], answer: 1, explain: "Condensers get a standard 2-pole to MOCP, no GFCI. Size comes from the nameplate, not a guess." },
      { id: "rr13", q: "Within 6 ft of a scuttle that has no permanent stairs, how should you run NM?", choices: ["Loose across the tops of the joists, with guard strips", "Along the sides of the joists or framing, or through bored holes — never loose across the tops", "Leave a 6 ft no-wire zone and move devices", "Only on top of the joists if they are marked"], answer: 1, explain: "NEC 320.23(A) and (B) via 334.23: run along the sides or through bored holes. Do not use guard strips as the method, do not create a no-wire zone, and do not move devices." },
      { id: "rr14", q: "An island with 20 sq ft of countertop needs at least how many receptacles under NEC 2020 210.52(C)(2)?", choices: ["One, because it is larger than 24 in by 12 in", "Two — one for the first 9 sq ft, and one more for the remaining 11 sq ft (a fraction of 18 sq ft)", "Three, one per 6 sq ft", "None if the walls already have receptacles"], answer: 1, explain: "At least one receptacle for the first 9 sq ft or fraction, and one more for every additional 18 sq ft or fraction. 20 sq ft is 9 plus 11, and 11 is a fraction of 18, so two receptacles." },
    ],
  },
];

export function publicModules() {
  return MODULES.map((m) => ({
    id: m.id,
    number: m.number,
    title: m.title,
    recap: m.recap,
    topicId: m.topicId,
    questions: m.quiz.length,
    quiz: m.quiz.map((q) => ({ id: q.id, q: q.q, choices: q.choices })),
  }));
}

export function gradeQuiz(moduleId, answers) {
  const mod = MODULES.find((m) => m.id === moduleId);
  if (!mod) return { error: "Unknown module." };
  const results = [];
  let correct = 0;
  for (const q of mod.quiz) {
    const picked = Number(answers && answers[q.id]);
    const ok = picked === q.answer;
    if (ok) correct += 1;
    results.push({
      id: q.id,
      q: q.q,
      choices: q.choices,
      picked: Number.isInteger(picked) ? picked : null,
      answer: q.answer,
      ok,
      explain: q.explain,
    });
  }
  const total = mod.quiz.length;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  return { moduleId, title: mod.title, correct, total, pct, passed: pct >= PASS_PCT, results };
}

export function moduleById(id) {
  return MODULES.find((m) => m.id === id) || null;
}
