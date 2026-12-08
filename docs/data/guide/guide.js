import { ROUGHIN_PAGES, ROUGHIN_ANSWERS } from "./roughin.js";

/* Residential Rough-In Guide field guide — Sharma Electric & HVAC.
   Plain-language reference for helpers on Florida residential new construction.
   Content pending review by Sharma's master electrician. */

export const BANNER =
  "Content pending review by Sharma's master electrician; follow your foreman and the plans.";

export const REVIEWED =
  "Reviewed by Sharma's master electrician. Follow your foreman and the plans.";

export const LIC = "Sharma Electric & HVAC";

export const TOPICS = [
  {
    id: "wire",
    title: "Wire sizes",
    blurb: "14 with 15A, 12 with 20A, colors, and how to read the jacket.",
    tags: ["wire", "cable", "nm-b", "nmb", "romex", "awg", "gauge", "14", "12", "10", "15a", "20a", "30a", "colors", "black", "white", "red", "neutral", "ground", "14/2", "12/2", "14/3", "12/3"],
    sections: [
      { type: "lead", text: "The writing on the cable jacket tells you the size and how many wires are inside. The breaker size must match the wire size." },
      { type: "diagram", id: "wire-pair" },
      {
        type: "table",
        caption: "NM-B (Romex) sizes you will see most",
        headers: ["Wire", "Breaker", "Typical use on our houses"],
        rows: [
          ["14 AWG", "15A", "Lights, fans, and general wall receptacles (area circuits)"],
          ["12 AWG", "20A", "Kitchen small-appliance, laundry, bath receptacles, garage, and dishwasher / disposal / hood"],
          ["10 AWG", "30A", "Some water heaters, condensers, or dryers — follow the plan"],
          ["8 or 6 AWG", "Per plan", "Ranges and larger loads — follow the plan and the foreman"],
        ],
      },
      {
        type: "table",
        caption: "How to read the jacket",
        headers: ["Printed", "Means"],
        rows: [
          ["12/2 w/ground", "Two insulated wires (black, white) plus a bare ground, 12 AWG"],
          ["12/3 w/ground", "Three insulated wires (black, red, white) plus a ground, 12 AWG"],
          ["14/2 or 14/3", "Same idea, but 14 AWG — use only on 15A circuits"],
        ],
      },
      { type: "diagram", id: "colors" },
      {
        type: "table",
        caption: "Wire colors",
        headers: ["Color", "Usually"],
        rows: [
          ["Black, red, or blue", "Hot (the ungrounded conductor)"],
          ["White or gray", "Neutral — do not use as a hot unless the foreman has you re-identify it"],
          ["Bare or green", "Equipment ground — never use it as a neutral"],
        ],
      },
      {
        type: "do",
        items: [
          "Match the breaker to the wire: 14 AWG with 15A, 12 AWG with 20A.",
          "Read the jacket before you pull or land a cable.",
          "Ask the foreman if a size is not on the plan or looks wrong.",
        ],
      },
      {
        type: "never",
        items: [
          "Never put 14 AWG on a 20A breaker.",
          "Never use the bare or green ground as a neutral.",
          "Never guess a feeder or appliance size — check the plan.",
        ],
      },
      { type: "note", text: "The 15A / 14 AWG and 20A / 12 AWG pairing comes from the small-conductor rule in NEC 240.4(D). On Sharma jobs, 15A area circuits carry an area's lights, fans, and general receptacles together. 20A is used where the Code requires it." },
    ],
  },
  {
    id: "heights",
    title: "Box heights",
    blurb: "Wall receptacles are 18 inches to the bottom of the box when the plans don't say. Switches are 48 inches to center. Counters follow the plan.",
    tags: ["height", "heights", "box", "receptacle", "outlet", "switch", "counter", "18", "inches", "center", "kitchen", "device height"],
    sections: [
      { type: "lead", text: "Receptacles measure to the BOTTOM of the box. Switches measure to the CENTER. If the plans show a height, use the plans. If they don't, use the rules below and confirm with your foreman." },
      { type: "diagram", id: "heights" },
      {
        type: "table",
        caption: "Default heights on Sharma jobs",
        headers: ["Device", "Height"],
        rows: [
          ["Wall receptacles", "18 inches to the bottom of the box, when the plans do not specify"],
          ["Switches", "48 inches to the center (Sharma standard)"],
          ["Counter receptacles", "Per plan or foreman"],
        ],
      },
      {
        type: "do",
        items: [
          "Use 18 inches to the bottom of the box for ordinary wall receptacles when the plans are silent.",
          "Set switches at 48 inches to center, unless the plan shows a different height.",
          "Keep a run of receptacles level and consistent.",
          "Ask the foreman whether you are measuring from the subfloor or the finished floor.",
        ],
      },
      {
        type: "never",
        items: [
          "Do not invent a number for counter-receptacle height. That one is per plan or foreman only.",
          "Do not mix heights on the same wall unless the plan calls for it.",
        ],
      },
    ],
  },
  {
    id: "gfci",
    title: "GFCI / AFCI where",
    blurb: "GFCI is shock protection. AFCI is fire protection from dangerous arcs. Know where each belongs.",
    tags: ["gfci", "afci", "gfi", "gfp", "arc", "fault", "dual-function", "breaker", "kitchen", "bath", "garage", "outdoor", "laundry", "reset", "trip"],
    sections: [
      { type: "lead", text: "Two different protections, often in one breaker. If a breaker trips, tell your foreman. Do not bypass it." },
      { type: "diagram", id: "gfci-afci" },
      {
        type: "table",
        caption: "What each one does",
        headers: ["Device", "Protects against", "Plain meaning"],
        rows: [
          ["GFCI", "Ground faults (shock)", "Current leaves the hot and does not come back on the neutral — for example through a person or water."],
          ["AFCI", "Dangerous arcing (fire)", "A damaged or pinched wire, or a loose connection, starts arcing inside a wall or cord."],
          ["Dual-function breaker", "Both", "One breaker in the panel that does GFCI and AFCI together."],
        ],
      },
      {
        type: "table",
        caption: "Where you will usually see this",
        headers: ["Protection", "Typical locations (follow the plan and current code)"],
        rows: [
          ["GFCI", "Kitchens, bathrooms, garages, outdoors, laundry, and other wet or damp areas (NEC 210.8)."],
          ["AFCI", "Many of the dwelling circuits in a house (NEC 210.12)."],
        ],
      },
      {
        type: "do",
        items: [
          "On Sharma new houses the standard is dual-function AFCI/GFCI breakers, not GFCI receptacles, unless the plan or the foreman says otherwise.",
          "If a breaker or GFCI trips, stop and tell the foreman.",
        ],
      },
      {
        type: "never",
        items: [
          "Never bypass, tape over, or 'fix' a GFCI or AFCI that trips.",
          "Never reset a breaker over and over to keep working. Something is wrong.",
          "Do not swap in a GFCI receptacle on your own. On Sharma jobs, GFCI protection comes from the breaker in the panel — if protection looks wrong, tell the foreman.",
        ],
      },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    blurb: "Everyday hand tools, testers, and how to use a meter without guessing.",
    tags: ["tools", "meter", "multimeter", "tester", "pliers", "strippers", "lineman", "voltage", "continuity", "leads", "com"],
    sections: [
      { type: "lead", text: "Use the right tool, keep it in shape, and never trust a tester you have not just proven." },
      { type: "diagram", id: "meter" },
      {
        type: "table",
        caption: "Hand tools you will carry",
        headers: ["Tool", "Used for"],
        rows: [
          ["Lineman's pliers", "Twisting, cutting, and pulling"],
          ["Diagonal cutters / dikes", "Clean cuts on conductors"],
          ["Needle-nose", "Tight boxes and forming hooks"],
          ["Wire strippers", "Removing insulation without nicking the copper"],
          ["Screwdrivers and nut drivers", "Devices, plates, and lugs — use insulated tools near live parts"],
          ["Tape measure and level", "Box heights and straight device rows"],
          ["Fish tape", "Pulling cable through walls or conduit, as directed"],
        ],
      },
      {
        type: "table",
        caption: "Testers",
        headers: ["Tester", "What it is"],
        rows: [
          ["Non-contact voltage tester (tick tracer)", "A first check only — not the final word"],
          ["Multimeter", "Measures voltage, and often continuity or resistance"],
          ["Receptacle tester", "Checks polarity and ground at a plugged-in outlet"],
        ],
      },
      {
        type: "do",
        items: [
          "Prove your tester on a known live source, test the circuit, then prove the tester again.",
          "Black lead in COM, red lead in V when measuring voltage.",
          "Start on a high range if the meter is not auto-ranging.",
        ],
      },
      {
        type: "never",
        items: [
          "Do not measure continuity or resistance on a live circuit.",
          "Do not treat a dead tester as a dead circuit.",
          "If you do not know how to take a reading, ask. Do not guess.",
        ],
      },
    ],
  },
  {
    id: "safety",
    title: "Safety",
    blurb: "Lockout, PPE, ladders, test-before-you-touch, heat, and staying out of the panel.",
    tags: ["safety", "loto", "lockout", "tagout", "ppe", "glasses", "ladder", "fiberglass", "heat", "attic", "test", "touch", "panel", "deadfront", "shock"],
    sections: [
      { type: "lead", text: "Nothing on the job is worth a shock, a fall, or heat illness. If you are not sure, stop and ask the foreman." },
      { type: "diagram", id: "prove" },
      {
        type: "table",
        caption: "The rules that keep you safe",
        headers: ["Topic", "Remember"],
        rows: [
          ["Lockout / tagout", "Lock it, tag it, then test it. Only the person who put the lock on may take it off."],
          ["PPE", "Safety glasses all day. Work boots, not sneakers. Gloves for pulling or sharp edges. Hard hat when others are working overhead."],
          ["Ladders", "Use fiberglass around electrical work, not aluminum. 4-to-1 angle. Three points of contact. Do not stand on the top cap."],
          ["Test before you touch", "Prove the tester, test the circuit, prove the tester again. Never trust a label or 'someone said it's off.'"],
          ["Heat", "Florida attics get dangerous. Drink water, take shade breaks, and tell the foreman at the first sign of dizziness, nausea, or confusion."],
          ["The panel", "Helpers do not remove a deadfront or work in an energized panel. Stay back when it is open."],
        ],
      },
      { type: "diagram", id: "panel" },
      {
        type: "do",
        items: [
          "Treat every circuit as live until you have tested it.",
          "On new construction, never assume the panel is dead.",
          "Hold a light, fetch tools, or photograph a closed panel if you are asked.",
        ],
      },
      {
        type: "never",
        items: [
          "Never touch bus bars, lugs, or service conductors.",
          "Never leave a panel open and walk away.",
          "Never work in a panel with wet hands or while standing in water.",
          "Never climb a damaged ladder or overreach — move the ladder.",
        ],
      },
    ],
  },
  {
    id: "roughin",
    title: "Rough-in",
    blurb: "Stapling, drilling, nail plates, boxes, and what to photograph before drywall.",
    tags: ["rough", "rough-in", "roughin", "staple", "securing", "support", "drill", "stud", "nail plate", "kick plate", "truss", "box fill", "fan box", "12 inches", "4.5", "8 inches"],
    sections: [
      { type: "lead", text: "Rough-in is after framing and before insulation and drywall. This is when boxes go in, cable is pulled and stapled, and the inspector looks. Photos now save a tear-out later." },
      { type: "diagram", id: "staple" },
      {
        type: "table",
        caption: "Stapling and securing NM cable (NEC 334.30)",
        headers: ["Rule", "What to do"],
        rows: [
          ["Most boxes", "Secure the cable within 12 inches of the box"],
          ["Along the run", "Support at least every 4½ feet"],
          ["Plastic box with no cable clamp", "Secure within 8 inches of the box"],
          ["How tight", "Snug — not so tight that the staple cuts the jacket"],
        ],
      },
      { type: "diagram", id: "nailplate" },
      {
        type: "table",
        caption: "Drilling and protection",
        headers: ["Rule", "What to do"],
        rows: [
          ["Where to drill", "Center of the stud when you can"],
          ["Nail plates (kick plates)", "Required when the edge of a hole or notch is closer than 1¼ inch to the face of the framing (NEC 300.4)"],
          ["Trusses", "Never cut or notch a truss. Stop and tell the foreman."],
        ],
      },
      {
        type: "table",
        caption: "Boxes",
        headers: ["Rule", "What to do"],
        rows: [
          ["Keep them accessible", "Never bury a junction in a wall or ceiling (NEC 314.29)"],
          ["Ceiling fans", "A fan needs a listed fan-rated box — a regular ceiling box is not enough"],
          ["Box fill", "Every wire, device, and clamp takes space (NEC 314.16). If it looks stuffed, use a bigger box or ask."],
        ],
      },
      {
        type: "do",
        items: [
          "Take clear photos of boxes, runs, and problem areas before drywall. Use the crew app so they are watermarked.",
          "Use the right size staple for the cable. Do not stack cables under one staple unless that staple is listed for it.",
        ],
      },
      {
        type: "never",
        items: [
          "Never bury a splice or a box.",
          "Never cut a truss or a structural member on your own.",
          "Never force a device into a packed box.",
        ],
      },
    ],
  },
  {
    id: "roughin-1",
    title: "Rough-in 1 — Order of work & the plan",
    blurb: "Work the house in order: walk it with the latest plan, mark everything, then build. The plan always wins.",
    tags: ["order", "sequence", "plan", "drawing", "legend", "walk the house", "revision", "helper", "first day", "start"],
    sections: [
      { type: "lead", text: "Rough-in is how a drawing becomes a wired house: boxes, cable, and a panel, installed after framing and before insulation and drywall. Nothing is energized yet. Work the house in one order, from the latest revision of the plan — and when this guide and the plan disagree, the plan wins and you ask your foreman." },
      { type: "diagram", id: "ri-order" },
      {
        type: "table",
        caption: "Work the house in this order",
        headers: ["Step", "Do this"],
        rows: [
          ["1", "Walk the house — foreman + latest plan. Mark panel, meter, every box."],
          ["2", "Set meter-main and panel cans."],
          ["3", "Set the boxes — right type, right place."],
          ["4", "Set vanity bar-light and smoke / CO boxes."],
          ["5", "Drill top plates and studs on layout."],
          ["6", "Pull home runs and circuits per the plan."],
          ["7", "Pull the 240V runs: range, dryer, water heater, condenser, air handler."],
          ["8", "Staple and support every cable. Nail plates where needed."],
          ["9", "Make up grounds and splices. Fold wire in neat."],
          ["10", "Label every home run at the panel."],
          ["11", "Grounding and bonding: rods, GEC, bonding bridge. Ufer only if the plan or footing has one."],
          ["12", "Pipe the service per the plan (often 2 in PVC, sweeps, straps)."],
          ["13", "Walk the checklist with your foreman, take crew-app photos, call for inspection."],
        ],
      },
      {
        type: "table",
        caption: "How to read the drawing",
        headers: ["Sheet", "What it is"],
        rows: [
          ["Legend and notes (often E-0)", "Read first — it defines every symbol on that job."],
          ["Floor plan (often E-1)", "Every box, light, switch, run."],
          ["Panel schedule and load calc (often E-2)", "Each breaker: what it feeds, wire size, breaker size."],
          ["Circuit sheets (often E-3)", "One circuit at a time, and its path back to the panel."],
        ],
      },
      {
        type: "table",
        caption: "What a new helper may do — and what to wait on",
        headers: ["You can do this", "Do not do this alone"],
        rows: [
          ["Stage material, set boxes to the marks, foreman checks them", "Work in or near the panel or meter"],
          ["Drill holes exactly where marked", "Touch anything energized, or a temp power pole"],
          ["Pull wire smooth off the spool — no kinks or twists", "Use a ladder over 6 ft, or go in the attic alone"],
          ["Staple cable, fit nail plates, label ends clearly", "Cut block or a truss, or drill past the marked spot"],
          ["Sweep up as you go", "Make up a 240V run, or move a box off the plan"],
        ],
      },
      { type: "note", text: "Work only from the latest revision. A tag next to a device is its circuit number — it must match the panel schedule. If the spool does not match the schedule, stop and ask. Do not substitute." },
      {
        type: "do",
        items: [
          "Trace one circuit on paper, then walk that path in the house, before you pull wire.",
          "Treat every wire as live until your foreman tests it. Glasses on all day. Boots, not sneakers. Drink water before you are thirsty.",
          "Builder questions go through the office — never from you to the builder.",
        ],
      },
      {
        type: "never",
        items: [
          "Never work on anything energized.",
          "Never move, skip, or add a box on your own. Never change a wire or breaker size.",
          "Never cut or drill a truss, beam, or block to make a drawing fit. Never re-route a home run to another circuit to “save wire.”",
          "House and drawing do not match? Stop, tell your foreman, mark the spot, move to another circuit.",
        ],
      },
    ],
  },
  {
    id: "roughin-2",
    title: "Rough-in 2 — Boxes & heights",
    blurb: "The right box in the right place: S-04 and S-05 heights, fan boxes, smoke boxes, and box fill.",
    tags: ["box", "boxes", "height", "heights", "18", "48", "fan box", "bracket", "cut-in", "nail-on", "box fill", "smoke box", "S-04", "S-05"],
    sections: [
      { type: "lead", text: "The right box, at the right height, set for the finished wall. Receptacles measure to the BOTTOM of the box; switches measure to the CENTER. If the plans show a height, the plans win." },
      { type: "diagram", id: "heights" },
      {
        type: "table",
        caption: "Default heights on Sharma jobs",
        headers: ["Device", "Height"],
        rows: [
          ["Wall receptacles", "18 inches to the bottom of the box, when the plans do not specify (S-04)"],
          ["Switches", "48 inches to the center, when the plans do not specify (S-05)"],
          ["Counter receptacles", "Per plan or foreman — no default number"],
          ["Garage receptacles", "48 inches to center (Sharma standard; Code allows up to 5½ ft — 210.52(G)(1))"],
          ["Outdoor receptacles", "24 inches above grade (Sharma standard; Code allows up to 6½ ft — 210.52(E)(1))"],
        ],
      },
      {
        type: "table",
        caption: "Which box goes where",
        headers: ["Where", "Box"],
        rows: [
          ["Wood framing", "Nail-on boxes (a typical 1-gang is about 22 cu in, or the size your foreman hands you)"],
          ["Outside walls and garage (block houses)", "Cut-in boxes"],
          ["Interior face of a block wall", "Bracket boxes. A 2-gang there is a 2-gang bracket."],
          ["Ceiling fans", "A listed fan-rated box only"],
          ["Smoke / CO", "A 1-gang nail-on box — not a round box"],
          ["Vanity lights only", "Bar-light boxes"],
          ["Next to the panel, on framing", "Nail-on"],
        ],
      },
      {
        type: "table",
        caption: "Box fill and makeup basics",
        headers: ["Rule", "What to do"],
        rows: [
          ["Box fill (NEC 314.16)", "Every conductor, device, and clamp takes space. Stuffed? Use a bigger box or ask — never force a device in."],
          ["Free conductor (300.14)", "At least 6 in of free wire at the box, with 3 in past the box face."],
          ["Sheath (314.17)", "The cable sheath extends at least ¼ in into the box."],
          ["Depth", "Set the box for the drywall thickness so the device sits flush with the finished wall."],
          ["Accessible (314.29)", "Boxes and splices stay accessible. Never bury a junction in a wall or ceiling."],
        ],
      },
      { type: "note", text: "S-04 and S-05 are Sharma rules: when the plan states a height, the plan governs. When it is silent, receptacles are 18 in to the bottom of the box and switches are 48 in to center." },
      {
        type: "do",
        items: [
          "Ask whether you are measuring from the subfloor or the finished floor.",
          "Keep a run of receptacles level and consistent.",
          "Put a fan-rated box at every fan location, even if the fan is not picked yet.",
        ],
      },
      {
        type: "never",
        items: [
          "Do not invent a number for counter-receptacle height. That one is per plan or foreman only.",
          "Do not use a regular ceiling box for a fan, or a round box for a smoke alarm.",
          "Do not force a device into a packed box, and do not mix heights on the same wall unless the plan calls for it.",
        ],
      },
    ],
  },
  {
    id: "roughin-3",
    title: "Rough-in 3 — Drilling, stapling & protection",
    blurb: "Holes on layout, staples within 12 in, the right staple size, zip ties, nail plates, and foam.",
    tags: ["drill", "hole", "holes", "staple", "staples", "staple size", "stacker", "zip tie", "zip ties", "nail plate", "kick plate", "foam", "sealing", "fire-stop", "334.30", "300.4", "truss"],
    sections: [
      { type: "lead", text: "Drill on your lead's layout, staple every cable the way inspectors check, protect it where framing gets close, and seal the holes you make. This is the part of rough-in that fails houses when it gets sloppy." },
      { type: "diagram", id: "staple" },
      {
        type: "table",
        caption: "Drilling holes",
        headers: ["Rule", "What to do"],
        rows: [
          ["On layout", "Drill holes exactly where your lead marked them — top plates and studs, on the layout."],
          ["Position", "Center of the stud when you can. Keep holes in line so the pull runs straight."],
          ["Structural members", "Never cut, notch, or drill a truss, beam, or block past the marked spot. Stop and tell the foreman."],
          ["Block houses", "Where cable crosses a furring strip close to the face, that spot gets protection — see nail plates below."],
        ],
      },
      {
        type: "table",
        caption: "Stapling and support (NEC 334.30)",
        headers: ["Rule", "What to do"],
        rows: [
          ["Most boxes", "Secure the cable within 12 inches of the box"],
          ["Along the run", "Support at least every 4½ feet"],
          ["Single-gang box with no cable clamp", "Secure within 8 inches (314.17(C) exception)"],
          ["How tight", "Snug, driven straight — never so tight that the staple cuts the jacket"],
        ],
      },
      {
        type: "table",
        caption: "Staple sizes — typical; the listing on the box wins",
        headers: ["Staple", "Fits"],
        rows: [
          ["Small single-cable staple", "One 14/2, 12/2, 14/3, or 12/3"],
          ["Large or wide staple", "One 10/2, 10/3, or 8/2"],
          ["Listed cable stacker", "Several home runs on one stud — never double up a plain staple"],
        ],
      },
      { type: "diagram", id: "nailplate" },
      {
        type: "table",
        caption: "Nail plates and zip ties",
        headers: ["Item", "What to do"],
        rows: [
          ["Nail plates (kick plates)", "16-ga steel, at least 1/16 in thick, where a hole or notch edge is closer than 1¼ in to the face of the framing (NEC 300.4(A)). Center-bored studs need no plate."],
          ["Zip ties — where", "Screw-mount ties anchor bundles: attic home runs, panel-area bundles, low voltage. Screw through the hole into wood — stud, top plate, or blocking."],
          ["Zip ties — how many", "Sharma stocks 2 bags of zip ties per house on a rough-in."],
          ["Zip ties — how", "Cinch snug, never crush the sheath, trim the tail flush. Black is outdoor / UV, white is indoor."],
          ["Zip ties — the limit", "A tie is a support, not a shortcut around required stapling. The 12 in / 4½ ft rules still apply at boxes and along runs."],
        ],
      },
      {
        type: "table",
        caption: "Foam and sealing",
        headers: ["Where", "What to do"],
        rows: [
          ["Penetrations and top plates", "Foam or seal the holes you make where required, so air and fire cannot chase the cable path between floors and into the attic."],
          ["Exterior walls", "Sleeve and seal power and low-voltage cable where it leaves the house."],
          ["Fire-stopping", "Fire-stop where required — the pre-inspection walk checks that holes are foamed or fire-stopped."],
          ["Photos", "Foam / sealing where required is on the rough-in photo list, with the nail plates."],
        ],
      },
      {
        type: "do",
        items: [
          "Staple on a line — same height, cables flat and side by side, never crushed.",
          "Use the right size staple for the cable, and a stacker when home runs share a stud.",
          "Photograph foam, sealing, and nail plates before they are covered.",
        ],
      },
      {
        type: "never",
        items: [
          "Never cut or notch a truss, or drill a structural member past the marked spot.",
          "Never staple so tight you cut the sheath, and never double up a plain staple.",
          "Never skip a nail plate that 300.4 requires, and never leave a required penetration unsealed.",
        ],
      },
    ],
  },
  {
    id: "roughin-4",
    title: "Rough-in 4 — Wire, CCA & home runs",
    blurb: "Copper 14/15 and 12/20, CCA one size up (S-10), reading the jacket, and labelling every home run.",
    tags: ["wire", "cable", "cca", "cu-clad", "copper", "awg", "jacket", "home run", "label", "attic", "diagonal", "backstab", "S-10"],
    sections: [
      { type: "lead", text: "This guide teaches both wires Sharma runs. Copper NM-B: 14 AWG on a 15A breaker, 12 AWG on a 20A breaker. CCA (the jacket reads CU-CLAD AL): one size up — 12 AWG on 15A, 10 AWG on 20A. With CCA, use the screw terminals, never the push-in holes, and wire nuts must say AL-CU. The lead decides which wire a job gets — never swap on your own, and never backstab." },
      { type: "diagram", id: "wire-pair" },
      {
        type: "table",
        caption: "Copper NM-B — match the wire to the breaker",
        headers: ["Copper wire", "Breaker", "Typical Sharma use"],
        rows: [
          ["14 AWG (14/2, 14/3)", "15A", "Area circuits: lights, fans, and general receptacles"],
          ["12 AWG (12/2, 12/3)", "20A", "Kitchen small-appliance, laundry, bath receptacles, garage, exterior, and dishwasher / disposal / hood"],
          ["10 AWG copper", "30A, or per plan", "Electric dryer (often 10/3) and some water heaters — follow the plan"],
          ["8 or 6 AWG copper", "Per plan and nameplate", "Range and larger loads"],
        ],
      },
      {
        type: "table",
        caption: "CCA — one size up (S-10)",
        headers: ["Rule", "What to do"],
        rows: [
          ["15A circuit", "12 AWG CCA"],
          ["20A circuit", "10 AWG CCA"],
          ["Why bigger", "Table 310.16 rates CCA in the aluminum column, so the same breaker takes the next AWG size up."],
          ["Terminations", "Screw terminals only — never the push-in holes. Splice connectors must be marked AL-CU. Ordinary 15/20A device screw terminals are fine with CCA; CO/ALR is only for plain aluminum."],
          ["Reading it", "The jacket print says CU-CLAD AL. If the spool does not match what the lead called for, stop and ask."],
        ],
      },
      {
        type: "table",
        caption: "How to read the jacket",
        headers: ["Printed", "Means"],
        rows: [
          ["12/2 w/ground", "Two insulated wires (black, white) plus a bare ground, 12 AWG"],
          ["12/3 w/ground", "Three insulated wires (black, red, white) plus a ground, 12 AWG"],
          ["Colors", "Black, red, or blue is hot. White or gray is the neutral. Bare or green is the equipment ground — never use it as a neutral."],
        ],
      },
      { type: "diagram", id: "ri-attic" },
      {
        type: "table",
        caption: "Home runs",
        headers: ["Rule", "What to do"],
        rows: [
          ["Path", "Home runs and 240V runs go diagonal through the attic — one clean line from the panel to the drop. Trace every home run back to the panel on the plan before you pull."],
          ["Labels", "Label every home run at the panel end with circuit number and room, exactly as the panel schedule says — e.g. “12 – Kitchen counter.” Marker on tape on the sheath, clear enough to read in a photo. Labels go on before the cable enters the can."],
          ["Connectors", "One cable per connector. Never jam two under one."],
          ["Numbers", "Do not renumber circuits or swap breakers. A foreman-approved field change gets marked in red on the field set."],
          ["Drops", "Down through top plates into stud bays. Chain receptacles box to box through bored studs — prefer a wall chain over an attic jump."],
        ],
      },
      { type: "note", text: "Leave at least 6 in of free conductor at each box, 3 in past the box face (300.14), and the sheath at least ¼ in into the box (314.17). Spare wire lives at the box — never leave coils of spare cable in the wall or the attic." },
      {
        type: "do",
        items: [
          "Read the print on the jacket before you pull. Copper 14 with 15A, copper 12 with 20A (NEC 240.4(D)).",
          "Count labelled home runs against the panel schedule before you call it done.",
          "Pick the line before you pull: start, path, drop. If the run does not read as a clean line, fix it before cover.",
        ],
      },
      {
        type: "never",
        items: [
          "Never put 14 AWG on a 20A breaker.",
          "Never swap copper and CCA on your own, and never backstab.",
          "Never re-route a home run to another circuit to “save wire,” and never put two cables under one connector.",
        ],
      },
    ],
  },
  {
    id: "roughin-5",
    title: "Rough-in 5 — Panel, service & grounding",
    blurb: "Frame the panel wall, keep the working space, the TUG meter-main is the service, grounding, and one SPD.",
    tags: ["panel", "panel wall", "framing", "backing", "blocking", "meter-main", "tug", "service", "grounding", "ground rod", "gec", "ufer", "spd", "working space", "110.26", "230.67", "230.85"],
    sections: [
      { type: "lead", text: "The panel area is set at rough-in: the wall that carries it, the can, the working space in front of it, and the grounding. Helpers do not work in an energized panel or remove a deadfront — your jobs are the wall, the labels, and keeping the space clear." },
      { type: "diagram", id: "panel" },
      {
        type: "table",
        caption: "Framing out a panel wall",
        headers: ["Step", "What to do"],
        rows: [
          ["Location", "The panel and meter locations come from the plan — the meter-main outside and the panel inside land back to back where the plan puts them, so the service run stays short."],
          ["Backing / blocking", "Set backing or blocking between the studs where the can and the service conduit land, so every screw bites wood — never air, never just drywall. The wall must carry the can plumb and solid."],
          ["Layout", "Lay the wall out before other trades fill it: keep pipes, ducts, and other trades' work out of the panel's working-space zone."],
          ["Working space starts now", "The 30 in × 36 in × 6½ ft space in front of the panel is protected from framing day one — nothing gets framed, piped, or stored in it."],
        ],
      },
      {
        type: "table",
        caption: "Panel and service gear",
        headers: ["Item", "What to check"],
        rows: [
          ["New gear", "A Siemens 200A meter-main (often an MM0202B1200) and a Siemens 200A 30-space panel, per the plan (S-02: new gear is Siemens). Existing Square D panels get Square D breakers (S-03)."],
          ["TUG meter gear", "The TUG-set meter gear IS the final permanent service gear — set it like it is staying, because it is."],
          ["Working space", "30 in wide (or the panel width), 36 in deep, and 6½ ft high, kept clear (110.26(A))."],
          ["Where the panel cannot go", "Not in a bathroom, a clothes closet, or over steps (240.24(D), (E), and (F))."],
          ["Emergency disconnect", "An outdoor emergency disconnect, labeled “EMERGENCY DISCONNECT, SERVICE DISCONNECT” (NEC 230.85)."],
          ["Service", "Pipe the service per the plan (often 2 in PVC, sweeps, straps)."],
        ],
      },
      {
        type: "table",
        caption: "Grounding — Sharma standard, per the plan",
        headers: ["Item", "What to do"],
        rows: [
          ["Rods", "Two 5/8 in × 8 ft ground rods, acorn clamps."],
          ["GEC", "#4 bare copper grounding electrode conductor, with an intersystem bonding bridge."],
          ["Ufer", "A concrete-encased electrode counts only when the plans or the footing actually have one. It is decided before the pour and cannot be added after."],
          ["Bonding", "Bond every electrode present (250.50, 250.52). Metal water pipe bonded within 5 ft of entry where 250.68(C) applies."],
          ["Surge protection", "One Type 1 or Type 2 SPD at the service — integral to the service equipment or immediately adjacent (NEC 230.67). Never one per panel."],
        ],
      },
      {
        type: "do",
        items: [
          "Count labelled home runs against the panel schedule before you call the panel area done.",
          "Keep drinks, scraps, and leftover wire off the panel, and keep the working space clear.",
          "Photograph a closed panel if you are asked.",
        ],
      },
      {
        type: "never",
        items: [
          "Never work in an open energized panel. Never touch bus bars, lugs, or service conductors.",
          "Never leave a panel open and walk away.",
          "Never store material in the working space, and never land a 15A home run in a bathroom box.",
        ],
      },
    ],
  },
  {
    id: "roughin-6",
    title: "Rough-in 6 — Rooms, smokes & inspection-ready",
    blurb: "The circuits each room needs, smoke and CO placement, low-voltage separation, and the walk that passes.",
    tags: ["kitchen", "bath", "laundry", "garage", "small-appliance", "smoke", "co", "low voltage", "inspection", "checklist", "photos", "ready"],
    sections: [
      { type: "lead", text: "Finish the house room by room, put the life-safety boxes where the Code wants them, then walk the whole house like an inspector before anyone calls it in." },
      { type: "diagram", id: "ri-smoke" },
      {
        type: "table",
        caption: "The circuits rooms need",
        headers: ["Room", "Circuit rules"],
        rows: [
          ["Kitchen", "At least two 20A small-appliance circuits (210.11(C)(1)), 12 AWG copper. They serve kitchen, pantry, breakfast, and dining receptacles plus the fridge (210.52(B)). Split the counter receptacles across the two circuits. No other outlets — and never outdoor outlets (210.52(B)(2))."],
          ["Bath", "One 20A circuit for bath receptacles (210.11(C)(3)), a receptacle within 3 ft of the outside edge of each basin (210.52(D)). Never land a 15A home run in a bathroom box."],
          ["Laundry", "A 20A circuit (210.11(C)(2)) and a required laundry receptacle (210.52(F)). It must not supply any other outlets."],
          ["Garage", "A 20A circuit (210.11(C)(4)), at least one receptacle per car bay (210.52(G)). No other outlets except readily accessible outdoor receptacles."],
          ["Living, dining, halls", "15A area circuits carry lights, fans, and general receptacles — but dining receptacles ride the small-appliance circuits, not an area circuit. Hallways 10 ft or longer need a receptacle (210.52(H))."],
        ],
      },
      {
        type: "table",
        caption: "Smoke and CO",
        headers: ["Alarm", "Where and how"],
        rows: [
          ["Smoke locations", "In each bedroom, outside each sleeping area, and on each story (FBC R314.3). At least 3 ft from a bath door or a supply register."],
          ["Smoke box", "A 1-gang nail-on box — not a round box."],
          ["Smoke wiring", "One 15A area circuit (unswitched, AFCI at the breaker). One power feed into a single detector; the rest daisy-chain on 14/3 so if one sounds, they all sound."],
          ["CO", "Within 10 ft of each bedroom when the house has a fuel-burning appliance or an attached garage (F.S. 553.885, FBC R315)."],
        ],
      },
      {
        type: "table",
        caption: "Low voltage",
        headers: ["Rule", "What to do"],
        rows: [
          ["Separation", "Keep low-voltage cable out of power boxes and raceways unless a listed barrier is used. Keep 2 in from power wiring (725.136, 800.133)."],
          ["Protection", "Support and protect it. Nail plates go on wherever the cable is within 1¼ in of the stud face."],
          ["Scope", "Pull low-voltage only where it is in scope and on the plan. Thermostat wire is not included unless someone has added it."],
        ],
      },
      { type: "diagram", id: "photos" },
      {
        type: "table",
        caption: "The inspection-ready walk",
        headers: ["Check", "Look for"],
        rows: [
          ["Boxes", "They match the plans. Fan-rated boxes at every fan. Depth fits the drywall. Heights right: 18 in to the bottom, 48 in to center, counters per plan."],
          ["Staples and plates", "NM within 12 in of each box and every 4½ ft (8 in at a single-gang box with no clamp). Nail plates where holes are closer than 1¼ in to the face. Holes foamed or fire-stopped."],
          ["Makeup", "6 in free, 3 in past the face, sheath ¼ in into the box. Grounds spliced and made up. Neutrals at switch locations. Box fill OK."],
          ["Circuits", "Two 20A small-appliance circuits; 20A laundry; 20A bath; 20A garage. 240V landings pulled. No NM under a slab."],
          ["Attic", "Within 6 ft of a scuttle with no permanent stairs: NM along the sides of the joists or framing, or through bored holes — never loose across the tops. Attic light beside the scuttle, switched at entry."],
          ["Panel and service", "Working space clear. No panel in a bath, closet, or over steps. Home runs labelled. Grounding in. Emergency disconnect labeled. One SPD at the service."],
          ["Close-out", "Exterior and garage boxes weather-ready. Site clean. Foreman walk done. Permit card and plans on site."],
        ],
      },
      {
        type: "table",
        caption: "Photos — every phase, through the crew app",
        headers: ["Shoot", "What to capture"],
        rows: [
          ["Permit and service", "Permit card posted; meter and service; grounding (rods, GEC, bonding bridge); interior panel with home runs labelled"],
          ["Protection", "Foam or sealing, nail plates and furring, island or UF feeds"],
          ["Equipment and life safety", "Every 240V location, neat switch-box makeup, smoke / CO locations"],
          ["Problems", "Problem spots, taped and noted, before they are covered"],
        ],
      },
      {
        type: "do",
        items: [
          "Walk the list out loud with your foreman. Cannot check a line? You are not ready.",
          "Upload photos in the crew app — watermarked with company, licenses, date/time (Eastern), address.",
        ],
      },
      {
        type: "never",
        items: [
          "Do not call for inspection with missing labels, missing plates, or a dirty house.",
          "Do not leave out a bedroom smoke box, and do not use unwatermarked personal photos as the job record.",
        ],
      },
    ],
  },
  {
    id: "trim",
    title: "Trim",
    blurb: "Devices, screw colors, service loops, testing, and photo checklists.",
    tags: ["trim", "trim-out", "device", "receptacle", "switch", "plate", "brass", "silver", "pigtail", "service loop", "photo", "watermark", "crew app"],
    sections: [
      { type: "lead", text: "Trim-out is after drywall and paint. Devices go in, plates go on, and everything gets tested. The house should look clean when you leave." },
      { type: "diagram", id: "device" },
      {
        type: "table",
        caption: "Screw colors on a receptacle or switch",
        headers: ["Screw", "Lands"],
        rows: [
          ["Brass", "Hot"],
          ["Silver", "Neutral"],
          ["Green", "Ground"],
        ],
      },
      {
        type: "table",
        caption: "Making up a device",
        headers: ["Step", "How"],
        rows: [
          ["Hooks", "Wrap the wire clockwise around a screw so tightening closes the hook"],
          ["Grounds", "Pigtail the grounds"],
          ["In the box", "Leave a service loop so the device can come out later without going tight"],
          ["Plates", "Device flush and square so the plate sits flat and does not rock"],
          ["Test", "Check polarity and ground on every receptacle, as the foreman directs"],
        ],
      },
      { type: "diagram", id: "photos" },
      {
        type: "table",
        caption: "Photo checklist — every phase gets photos",
        headers: ["When", "What to shoot"],
        rows: [
          ["Rough-in", "Boxes, cable runs, nail plates, the panel area, and anything unusual"],
          ["Inspections", "What the inspector will see, plus any correction"],
          ["Trim and final", "Finished devices, plates, and the completed work"],
        ],
      },
      {
        type: "do",
        items: [
          "Use the crew app for official job photos. It watermarks them with the company name, license numbers, date and time (Eastern), and the address.",
          "Take clear, well-lit photos. Take more rather than fewer.",
          "Tell the foreman right away if you nick a wire, crack a plate, or damage a surface.",
        ],
      },
      {
        type: "never",
        items: [
          "Do not use push-in 'stab' connections unless the device is listed for that use. Prefer the screws or listed clamps.",
          "Do not send unofficial, unwatermarked photos as the job record.",
          "Do not leave scraps, screws, or cable bits on the floor.",
        ],
      },
    ],
  },
  {
    id: "glossary",
    title: "Glossary",
    blurb: "Plain meanings for the words you will hear on the job.",
    tags: ["glossary", "terms", "definitions", "words", "dictionary"],
    sections: [
      { type: "lead", text: "Tap a word on the home search, or scan the list below. If a term is used differently on your job, follow your foreman." },
    ],
  },
];

export const ANSWERS = [
  { id: "14-15", title: "14 AWG goes on a 15A breaker", answer: "14-gauge wire is protected at 15 amps. Use it on 15A area circuits (lights, fans, general receptacles). Never put 14 AWG on a 20A breaker.", topic: "wire", tags: ["14", "15a", "15 amp", "awg", "breaker", "wire size"] },
  { id: "12-20", title: "12 AWG goes on a 20A breaker", answer: "12-gauge wire is protected at 20 amps. Typical uses: kitchen small-appliance circuits, laundry, bath receptacles, garage, and dishwasher / disposal / hood.", topic: "wire", tags: ["12", "20a", "20 amp", "kitchen", "laundry"] },
  { id: "no-14-on-20", title: "Never put 14 AWG on a 20A breaker", answer: "The breaker must match the wire. 14 AWG can only be protected at 15 amps (NEC 240.4(D)). If the circuit is 20A, it has to be 12 AWG or larger.", topic: "wire", tags: ["14", "20a", "mismatch", "too small", "overfuse"] },
  { id: "read-jacket", title: "How to read 12/2 w/ground", answer: "12 is the wire size (AWG). 2 means two insulated conductors (usually black and white). “W/ground” means there is also a bare equipment ground. 12/3 adds a red wire, often used for 3-way switches.", topic: "wire", tags: ["12/2", "14/2", "12/3", "14/3", "romex", "jacket", "nm-b"] },
  { id: "colors", title: "Wire colors: hot, neutral, ground", answer: "Black, red, or blue is usually hot. White or gray is the neutral. Bare or green is the equipment ground. Never use the ground as a neutral.", topic: "wire", tags: ["color", "black", "white", "green", "bare", "hot", "neutral", "ground"] },
  { id: "rec-height", title: "Wall receptacle height is 18 inches to the bottom of the box when the plans do not specify", answer: "When the plans do not specify a height, wall receptacles go 18 inches to the bottom of the box. Confirm whether you are measuring from the subfloor or the finished floor.", topic: "heights", tags: ["18", "outlet height", "receptacle height", "box height", "bottom"] },
  { id: "switch-height", title: "Switches go 48 inches to center", answer: "Sharma standard: switches sit 48 inches to the center of the box. If the plan shows a different height, the plan wins.", topic: "heights", tags: ["switch height", "switch box", "48"] },
  { id: "counter-height", title: "Counter receptacles are per plan or foreman", answer: "Kitchen and other counter receptacles have no default height in this guide. Use the plan or ask the foreman.", topic: "heights", tags: ["counter", "kitchen outlet", "backsplash"] },
  { id: "gfci-is", title: "GFCI protects people from shock", answer: "A GFCI watches for current leaving the hot and not coming back on the neutral. It trips to protect a person. Typical areas: kitchens, baths, garages, outdoors, and laundry. See NEC 210.8 and follow the plan.", topic: "gfci", tags: ["gfci", "gfi", "shock", "ground fault"] },
  { id: "afci-is", title: "AFCI protects against fire from arcing", answer: "An AFCI looks for dangerous arcing from damaged wires or loose connections that can start a fire. Many house circuits need it. See NEC 210.12.", topic: "gfci", tags: ["afci", "arc", "fire"] },
  { id: "dual-function", title: "Sharma uses dual-function breakers", answer: "On Sharma new houses the standard is dual-function AFCI/GFCI breakers in the panel, not GFCI receptacles, unless the plan or the foreman says otherwise.", topic: "gfci", tags: ["dual", "breaker", "company", "receptacle"] },
  { id: "no-bypass", title: "Never bypass a GFCI or AFCI", answer: "A trip is a warning. Tell the foreman. Do not reset it over and over, tape it, or jump it out so you can keep working.", topic: "gfci", tags: ["bypass", "trip", "reset"] },
  { id: "test-touch", title: "Test before you touch", answer: "Prove your tester on a known live source, test the circuit, then prove the tester again. A dead tester looks just like a dead circuit. Do not trust a breaker label alone.", topic: "safety", tags: ["test", "touch", "prove", "meter", "live"] },
  { id: "loto", title: "Only you can remove your lock", answer: "The person who puts a lockout lock on is the only person who may take it off. Lock it, tag it, then test it before you work.", topic: "safety", tags: ["lockout", "tagout", "loto", "lock"] },
  { id: "ladder", title: "Use a fiberglass ladder around electrical work", answer: "Do not use aluminum around electrical work. Set an extension ladder at a 4-to-1 angle (1 foot out for every 4 feet of height). Keep three points of contact. Stay off the top cap.", topic: "safety", tags: ["ladder", "fiberglass", "aluminum", "4-to-1"] },
  { id: "heat", title: "Heat illness: stop and tell the foreman", answer: "Florida attics get dangerously hot. Drink water before you are thirsty. Dizziness, nausea, headache, or confusion means stop now and tell your foreman. Do not tough it out.", topic: "safety", tags: ["heat", "attic", "water", "hot", "heat stroke"] },
  { id: "panel", title: "Helpers stay out of the panel", answer: "Do not remove a deadfront or work in an energized panel. Never touch bus bars, lugs, or service conductors. Stay back when the panel is open unless the foreman calls you over and it is safe.", topic: "safety", tags: ["panel", "deadfront", "bus", "breaker box", "service"] },
  { id: "staple-12", title: "Staple NM within 12 inches of most boxes", answer: "Secure NM cable within 12 inches of most boxes and at least every 4½ feet along the run (NEC 334.30). If a plastic box has no cable clamp, secure within 8 inches. Do not staple so tight that you cut the jacket.", topic: "roughin", tags: ["staple", "12", "4.5", "8 inch", "support", "secure"] },
  { id: "nail-plate", title: "Nail plate if closer than 1¼ inch", answer: "If the edge of a bored hole or notch is closer than 1¼ inch to the face of the stud or plate, add a steel nail plate (kick plate). That is NEC 300.4.", topic: "roughin", tags: ["nail plate", "kick plate", "1.25", "1 1/4", "drill", "300.4"] },
  { id: "no-truss", title: "Never cut a truss", answer: "Do not cut, notch, or drill a truss or other structural member on your own. Stop and tell the foreman. The builder has to approve any alteration.", topic: "roughin", tags: ["truss", "cut", "structural", "attic"] },
  { id: "no-bury", title: "Never bury a junction", answer: "Every splice has to stay in an accessible box with a cover. Do not hide a junction in a wall, ceiling, or attic insulation (NEC 314.29).", topic: "roughin", tags: ["junction", "splice", "bury", "accessible", "box"] },
  { id: "fan-box", title: "A ceiling fan needs a fan-rated box", answer: "A regular ceiling box is not enough for a fan. Use a box listed for ceiling-fan support.", topic: "roughin", tags: ["fan", "ceiling box", "listed"] },
  { id: "screws", title: "Brass is hot, silver is neutral, green is ground", answer: "On a receptacle or switch, the brass screw gets the hot, the silver screw gets the neutral, and the green screw gets the ground. Hook the wire clockwise around the screw.", topic: "trim", tags: ["brass", "silver", "green", "screw", "hot", "neutral", "polarity"] },
  { id: "service-loop", title: "Leave a service loop in the box", answer: "Leave a neat extra loop of wire in the box so the device can be pulled out later for service without going tight or tearing a splice.", topic: "trim", tags: ["service loop", "extra wire", "make up"] },
  { id: "photos", title: "Every phase gets photos in the crew app", answer: "Take photos at rough-in, inspections, trim, and final. Official job photos go through the crew app, which watermarks them with the company name, license numbers, date and time (Eastern), and the address.", topic: "trim", tags: ["photo", "pictures", "watermark", "crew app", "camera"] },
  { id: "tick-tracer", title: "A tick tracer is only a first check", answer: "A non-contact voltage tester can hint that something is live, but it is not the final word. Confirm with a meter and the prove-test-prove method.", topic: "tools", tags: ["tick", "non-contact", "ncvt", "tester"] },
  { id: "com-lead", title: "Black meter lead goes in COM", answer: "For voltage, the black lead goes in COM and the red lead goes in the V jack. Do not measure continuity on a live circuit.", topic: "tools", tags: ["com", "leads", "meter", "multimeter"] },
  { id: "glasses", title: "Safety glasses stay on all day", answer: "Wear safety glasses the whole day, not just when you are cutting or drilling. Add a hard hat when other trades are working overhead.", topic: "safety", tags: ["ppe", "glasses", "eye", "hard hat"] },
];

export const GLOSSARY = [
  { term: "AFCI", def: "Arc-fault circuit interrupter. A device that trips when it sees dangerous arcing that can start a fire." },
  { term: "Area circuit", def: "On Sharma jobs, a 15A circuit that carries one area's lights, fans, and general receptacles together." },
  { term: "AWG", def: "American Wire Gauge. The wire size. A smaller number is a thicker wire (12 is thicker than 14)." },
  { term: "Box fill", def: "The space wires, devices, and clamps take up in a box. A stuffed box is a fail and a hazard (NEC 314.16)." },
  { term: "Bus bar", def: "The live metal bars inside a panel that feed the breakers. Helpers do not touch these." },
  { term: "Deadfront", def: "The cover on a panel that hides the live parts. Helpers do not remove it." },
  { term: "Device", def: "A switch, receptacle, dimmer, or similar item that gets mounted in a box." },
  { term: "Dual-function breaker", def: "A panel breaker that provides both AFCI and GFCI protection. Sharma's usual standard on new houses." },
  { term: "Equipment ground", def: "The bare or green wire that bonds metal and devices back to the panel for fault current. It is not a neutral." },
  { term: "GFCI", def: "Ground-fault circuit interrupter. A device that trips to protect people from shock." },
  { term: "Home run", def: "The cable that runs from the panel (or a feed point) out to the first box on a circuit." },
  { term: "Hot", def: "The ungrounded conductor. Usually black, red, or blue. This is the wire that is live when the circuit is on." },
  { term: "Kick plate / nail plate", def: "A steel plate that protects cable where a hole or notch is too close to the face of the framing." },
  { term: "LOTO", def: "Lockout / tagout. Lock and tag a circuit off, then test, before you work. Only you remove your lock." },
  { term: "Mud ring", def: "A plaster ring on a square box that sets the device at the finished wall surface." },
  { term: "Neutral", def: "The grounded conductor. Usually white or gray. It carries current back to the source under normal operation." },
  { term: "New-work box", def: "A nail-on box used when the walls are still open, before drywall." },
  { term: "NM-B (Romex)", def: "Nonmetallic sheathed cable used in dry residential work. The jacket is labeled with the size and wire count." },
  { term: "Old-work box", def: "A cut-in box used after the wall is closed, with ears or clamps that catch the drywall." },
  { term: "Pigtail", def: "A short jumper wire that connects several wires to one screw, often used on grounds or in a crowded box." },
  { term: "Polarity", def: "Hot on the brass, neutral on the silver, ground on the green. Reversed polarity is a fail." },
  { term: "Receptacle", def: "An outlet. The device you plug into." },
  { term: "Rough-in", def: "The stage after framing and before drywall, when boxes and cable are installed and inspected." },
  { term: "Service loop", def: "Extra wire left in a box so a device can be pulled out later for service." },
  { term: "Small-appliance circuit", def: "A 20A circuit that serves receptacle outlets in the kitchen, pantry, breakfast room, and dining room, including countertop receptacles. On Sharma jobs the fridge rides on one of these. These circuits must not supply any other outlets and must not feed outdoor outlets (NEC 210.52(B)). A dwelling needs at least two of them (210.11(C)(1))." },
  { term: "Stab-back", def: "Push-in connections on the back of a device. Do not use them unless the device is listed for that. Prefer screws or listed clamps." },
  { term: "Tick tracer", def: "A non-contact voltage tester. Useful as a first check, not the final word." },
  { term: "Traveler", def: "The wires that run between 3-way or 4-way switches, often on 14/3 or 12/3." },
  { term: "Trim-out", def: "The stage after drywall and paint, when devices, plates, and final testing are done." },
  { term: "Ufer", def: "A concrete-encased grounding electrode in the footing. Use it only when the plans or the footing actually have one." },
  { term: "Scuttle", def: "The attic access opening. Within 6 ft of a scuttle that has no permanent stairs, run NM along the sides of the joists or framing, or through bored holes — never loose across the tops (NEC 320.23(A) and (B) via 334.23). Do not use guard strips, do not create a no-wire zone, and do not move devices." },
  { term: "Meter-main", def: "The outdoor meter and service disconnect combination, usually a Siemens 200A can on a new Sharma house." },
  { term: "3-way switch", def: "A switch that controls a light from two locations. Usually wired with 14/3 or 12/3." },
];

export function searchGuide(query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return { answers: [], topics: [], terms: [], query: "" };
  const tokens = q.split(/\s+/).filter(Boolean);
  const scoreParts = (parts) => {
    const bags = parts.map((p) => String(p || "").toLowerCase());
    let s = 0;
    for (const tok of tokens) {
      const hits = bags.map((b) => b.includes(tok));
      if (!hits.some(Boolean)) return 0;
      if (hits[0]) s += 5;
      else if (hits[1]) s += 3;
      else s += 2;
    }
    return s;
  };

  const answers = ANSWERS.concat(ROUGHIN_ANSWERS).map((a) => {
    const s = scoreParts([a.title, a.answer, (a.tags || []).join(" "), a.id]);
    return { kind: "answer", item: a, s };
  })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s);

  const topics = TOPICS.filter((tp) => tp.id !== "roughin").map((tp) => {
    const s = scoreParts([tp.title, tp.blurb, (tp.tags || []).join(" ")]);
    return { kind: "topic", item: tp, s };
  }).concat(ROUGHIN_PAGES.map((pg) => {
    const s = scoreParts([pg.title, pg.blurb, (pg.tags || []).join(" ") + " residential rough-in"]);
    return { kind: "rpage", item: pg, s };
  }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s);

  const terms = GLOSSARY.map((g) => {
    const s = scoreParts([g.term, g.def]);
    return { kind: "term", item: g, s };
  })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s);

  return { answers, topics, terms, query: q };
}

export function topicById(id) {
  return TOPICS.find((t) => t.id === id) || null;
}

export function answerById(id) {
  return ANSWERS.concat(ROUGHIN_ANSWERS).find((a) => a.id === id) || null;
}

export function answersForTopic(id) {
  return ANSWERS.concat(ROUGHIN_ANSWERS).filter((a) => a.topic === id);
}
