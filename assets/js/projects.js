/*
  ============================================================
  PORTFOLIO CONTENT
  Edit this file to change any text, add images or add projects.
  Images live in /images/<project-slug>/ . Add a file there and
  list it in that project's "gallery" (or set it as "cover").
  Any image that is missing shows a placeholder with its path,
  so you can see exactly which file to drop in.
  ============================================================
*/

window.SITE = {
  name: "Kene Okwoli",
  role: "Robotics and Embedded Systems Engineer",
  github: "https://github.com/KeneOkwoli",
  email: "keneokwoli@gmail.com",      // e.g. "kene@example.com"  (hidden while empty)
  linkedin: "https://www.linkedin.com/in/kenechukwu-okwoli-957985224",   // e.g. "https://www.linkedin.com/in/your-handle"  (hidden while empty)
  cv: "assets/Kene_Okwoli_CV.pdf"          // e.g. "assets/Kene_Okwoli_CV.pdf"  (hidden while empty)
};

window.PROJECTS = [
  /* ---------------------------------------------------------- */
  {
    slug: "myomimic",
    title: "MyoMimic",
    subtitle: "Wireless EMG-Controlled Robotic Hand",
    category: "University",
    year: "2026",
    featured: true,
    short: "Five-channel surface EMG, on-device kNN gesture classification and an ESP-NOW link driving a tendon-driven InMoov hand.",
    lede: "BEng final year project. A wireless EMG-based robotic hand that replicates four human hand gestures in real time, built for around £251. Presented at CICET 2026.",
    tags: ["ESP32", "EMG", "kNN", "ESP-NOW", "InMoov"],
    github: "https://github.com/KeneOkwoli/MyoMimic",
    video: { id: "WmzaVyjg9OY", vertical: true },
    cover: "images/myomimic/cover.jpg",
    gallery: [
      { video: "images/myomimic/servo-test.mp4", cap: "Servo test: forearm pulleys driving the tendons" },
      { src: "images/myomimic/01.jpg", cap: "Pinch classified and executed (gesture 2)" },
      { src: "images/myomimic/02.jpg", cap: "Fist classified and executed (gesture 1)" },
      { src: "images/myomimic/03.jpg", cap: "Peace classified and executed (gesture 3)" },
      { src: "images/myomimic/04.jpg", cap: "Full arm with the servo bed exposed (early test build with Parallax servos; the final build uses MG996Rs)" },
      { src: "images/myomimic/05.jpg", cap: "Five servos mounted in the forearm during early testing (Parallax servos, later replaced with MG996Rs)" },
      { src: "images/myomimic/06.jpg", cap: "Tendons routed through the palm and fingers" },
      { src: "images/myomimic/07.jpg", cap: "Printed servo mount fitted inside the forearm shell" },
      { src: "images/myomimic/08.jpg", cap: "Printed finger segments and wrist parts before assembly" }
    ],
    results: [
      { v: "83.33%", l: "Overall accuracy (35/42 trials)" },
      { v: "100%", l: "ESP-NOW delivery (361/361)" },
      { v: "~96%", l: "Noise reduction" },
      { v: "~£251", l: "Total build cost" }
    ],
    facts: {
      Hardware: "Dual ESP32, 5x OYMotion surface EMG sensors, 5x MG996R servos, 3D-printed InMoov hand (PLA), 5V/5A supply, I2C LCD",
      Software: "Arduino IDE, EMGFilters, ESP32Servo, MATLAB",
      Skills: "Biosignal processing, feature engineering, embedded ML, wireless comms, servo control, CAD assembly, soldering"
    },
    sections: [
      { h: "Overview", p: [
        "Five OYMotion surface EMG sensors sit circumferentially around the mid-forearm (8 to 12 cm above the wrist), targeting the dorsal, radial, dorsal-radial, ventral and ulnar muscle groups. Signals are filtered and classified on a transmitter ESP32, then sent over ESP-NOW to a receiver ESP32 that drives five MG996R servos through a tendon-driven InMoov hand.",
        "The system classifies four gestures (OpenPalm, Fist, Pinch and Peace) using an on-device k-Nearest Neighbour classifier operating on 15-dimensional feature vectors."
      ]},
      { h: "Per-gesture results", ul: [
        "<b>OpenPalm:</b> 100% (11/11)", "<b>Pinch:</b> 100% (10/10)",
        "<b>Peace:</b> 81.82% (9/11)", "<b>Fist:</b> 54.55% (6/11)"
      ]},
      { h: "Signal pipeline", ul: [
        "<b>Acquisition:</b> all five sensors on ADC1 pins (GPIO 33, 32, 34, 35, 36) to avoid the ADC2 and WiFi conflict, sampled at 500 Hz via timer interrupt.",
        "<b>Three-stage filtering:</b> 20 to 500 Hz bandpass with a 50 Hz notch, a Kalman filter (Q=500, R=2000) and a 5-sample moving average.",
        "<b>RMS:</b> computed over 200 ms windows, kept consistent between calibration and runtime after fixing a double-squaring bug.",
        "<b>15-dimensional features:</b> normalised per-channel RMS ratios, dorsal vs ventral and radial vs ulnar dominance, absolute RMS per channel and peak channel value.",
        "<b>Classification:</b> kNN with K=3 and squared Euclidean distance, 15 samples per gesture stored in RAM, plus temporal majority voting to suppress transient misclassifications."
      ]},
      { h: "Wireless and actuation", ul: [
        "<b>ESP-NOW:</b> change-only protocol, sending a gesture label only when the classification changes. 100% delivery achieved by calling <code>WiFi.begin()</code>, disabling power-save and setting maximum TX power.",
        "<b>Servo control:</b> a dispatch table maps each gesture to target angles; all five fingers move together with cosine ease-in/out transitions.",
        "<b>Hand:</b> I 3D printed the InMoov parts, routed the tendons and mounted the servos myself."
      ]},
      { h: "Outcome", p: [
        "The hand executed all four gestures with no stalling, binding or mechanical failure. The main limitation was Fist accuracy, caused by high trial-to-trial RMS variability during sustained high-intensity contraction, which is the clearest direction for improvement."
      ]},
      { h: "Key learnings", ul: [
        "Normalised channel ratios are more robust to sensor placement than absolute magnitudes alone.",
        "ADC1-only pin selection is essential on the ESP32 when WiFi or ESP-NOW is active.",
        "Kalman convergence lag (10 to 30 s) can cause a calibration/runtime mismatch if warm-up is too short.",
        "On-device kNN fits comfortably in ESP32 RAM (about 3.6 KB for 60 samples x 15 dimensions)."
      ]},
      { h: "Future development", ul: [
        "Improve Fist accuracy with more training data, MAV or waveform-length features, or a lightweight neural network.",
        "Store calibration vectors in flash to remove per-session recalibration.",
        "Add FSR grip-force feedback and more degrees of freedom."
      ]}
    ]
  },

  /* ---------------------------------------------------------- */
  {
    slug: "dor-15",
    title: "DOR-15",
    subtitle: "Biologically-Inspired Hexapod Robot",
    category: "University",
    year: "2025",
    featured: true,
    short: "Team-built six-legged robot with phototaxis, obstacle avoidance and a predator response, run on a Raspberry Pi Pico.",
    lede: "A hexapod with a rotating head and wings that navigates towards light, avoids obstacles and reacts to predators. Built as a multi-student team project using Agile sprints; I acted as sprint leader for several sprints.",
    tags: ["Raspberry Pi Pico", "PCA9685", "Fusion 360", "CircuitPython", "Team"],
    github: "https://github.com/KeneOkwoli/DOR-15",
    video: { id: "owJRCTvDJKI" },
    cover: "images/dor-15/cover.jpg",
    gallery: [
      { src: "images/dor-15/01.jpg", cap: "Wings open: the predator response pose" },
      { src: "images/dor-15/02.jpg", cap: "Full assembly in Fusion 360" },
      { src: "images/dor-15/03.jpg", cap: "CAD assembly with the wings open" },
      { src: "images/dor-15/04.jpg", cap: "Rotating component plate and sensor mounts in Fusion 360" },
      { src: "images/dor-15/05.jpg", cap: "Plate design: PCA9685 standoffs and ultrasonic sensor mounts" },
      { src: "images/dor-15/06.jpg", cap: "Printed component plate with the Raspberry Pi Pico fitted" },
      { src: "images/dor-15/07.jpg", cap: "Head shell with the BH1750 light sensor and dual HC-SR04s" },
      { src: "images/dor-15/08.jpg", cap: "BH1750 light sensor mounted above the ultrasonic sensors" },
      { src: "images/dor-15/09.jpg", cap: "Leg servos mounted to the printed body" },
      { src: "images/dor-15/10.jpg", cap: "Whiteboard planning: servo numbering and joint angle ranges" },
      { src: "images/dor-15/11.jpg", cap: "Gait planning: servo angles for each walking position" },
      { src: "images/dor-15/12.jpg", cap: "Wiring the PCA9685 driver and Pico on a test stand" },
      { src: "images/dor-15/13.jpg", cap: "Integration testing with every servo labelled by channel" },
      { src: "images/dor-15/14.jpg", cap: "Front view during behaviour testing" },
      { src: "images/dor-15/15.jpg", cap: "Final assembly with the dome and rotating head" },
      { src: "images/dor-15/16.jpg", cap: "Completed robot with the dome closed" }
    ],
    results: [
      { v: "15", l: "Servos coordinated" },
      { v: "4", l: "Behaviours demonstrated" },
      { v: "Agile", l: "Sprint-based team delivery" }
    ],
    facts: {
      Hardware: "Raspberry Pi Pico, Adafruit PCA9685 servo driver, FS90MG servos, Adafruit BH1750 light sensor, ultrasonic sensors, PLA frame",
      Software: "CircuitPython, Thonny, Fusion 360, GitHub, Trello",
      Skills: "Servo kinematics, I2C, CAD, FDM printing, manual milling, mechanical assembly, sprint leadership"
    },
    sections: [
      { h: "Overview", p: [
        "DOR-15 is a six-legged robot designed around multi-servo coordination and gait generation, with the goal of navigating an environment in search of light sources (phototaxis). The project combined mechanical design, embedded control and multi-channel servo actuation as part of the Team Project module."
      ]},
      { h: "Goals", ul: [
        "Stable multi-leg walking",
        "Head rotation to improve object detection",
        "A predator response by flapping the wings",
        "Light sensing to detect and navigate towards light sources"
      ]},
      { h: "My contribution", ul: [
        "<b>CAD design:</b> led the initial design sprint, creating the rotating component plate and sensor mounts in Fusion 360, coordinating measurements across the team and iterating to resolve fit and tolerance issues.",
        "<b>Mechatronics:</b> soldered and mounted the Pico, servo driver, sensors and magnets; helped assemble the legs, wings and rotating head, resolving mechanical issues through redesign and post-processing.",
        "<b>Low-level programming:</b> built the servo-control architecture (12 leg servos plus head and wings) as a dictionary-based structure, with calibration, reset functions and initial gait tests; developed and validated the ultrasonic sensor code.",
        "<b>Behavioural programming:</b> implemented forward and turning locomotion, phototaxis with EMA filtering, head-scanning object avoidance and the predator response, and designed the finite state machine for full autonomy.",
        "<b>Leadership:</b> acted as sprint leader for several sprints, planning tasks and coordinating integration across sub-systems."
      ]},
      { h: "Outcome", p: [
        "The robot demonstrated all four behaviours: locomotion, phototaxis, object avoidance and predator response. The rotating head allowed dynamic scanning for both light and obstacles, and EMA-filtered light readings produced stable decisions. The full autonomous FSM was not completely integrated within the time available, but each behaviour ran reliably on its own."
      ]},
      { h: "Key learnings", ul: [
        "Small CAD misalignments cascade into assembly problems; allow for print tolerance early.",
        "Servo selection matters: mismatched servos (360 vs 180 degree, plastic vs metal gear) caused gait failures and forced hardware and code changes.",
        "A servo dictionary made it quick to reassign channels when a PCA9685 channel failed.",
        "Breaking gait into discrete positions and using a scalable FSM kept behaviour design maintainable."
      ]}
    ]
  },

  /* ---------------------------------------------------------- */
  {
    slug: "pokedex",
    title: "Pokedex Handheld (In Development)",
    subtitle: "ESP32-P4 Handheld with Custom PCBs (In Development)",
    category: "Personal",
    year: "2026",
    featured: true,
    short: "A hinged handheld built around an ESP32-P4, with three custom KiCad PCBs, a 4-inch screen, a camera and a printed enclosure.",
    lede: "A working Pokedex built from the ground up: three custom PCBs, a Fusion 360 enclosure with a hinged lid, and ESP32-P4 firmware that recognises all 151 original Pokemon with an on-device neural network. Version 1.1, still in development.",
    tags: ["ESP32-P4", "KiCad", "Fusion 360", "PCB design", "In development"],
    github: "https://github.com/KeneOkwoli/PokedexCNN",
    cover: "images/pokedex/cover.jpg",
    gallery: [
      { video: "images/pokedex/scan-result.mp4", cap: "Scan result on the ESP32-P4: Starmie recognised at 100% confidence, with its Pokedex entry" },
      { video: "images/pokedex/prototype-test.mp4", cap: "Prototype test in the enclosure: the PCBs joined with crimped wiring, browsing the Kanto Dex, with the blue LED flashing as Charmander's entry is read out" },
      { video: "images/pokedex/menu-demo.mp4", cap: "Menu interface running on the screen, navigated with the button PCB" },
      { video: "images/pokedex/lid-hinge.mp4", cap: "Lid hinge motion in the Fusion 360 assembly" },
      { src: "images/pokedex/18.jpg", cap: "Prototype assembled in the enclosure: status LEDs lit and the main menu on the 4-inch screen" },
      { src: "images/pokedex/19.jpg", cap: "Inside the prototype: LED board, DSI display and button PCB mounted and joined with crimped connectors, checking everything fits" },
      { src: "images/pokedex/01.jpg", cap: "First printed body with the screen fitted" },
      { src: "images/pokedex/02.jpg", cap: "Printed base with standoffs and component pockets" },
      { src: "images/pokedex/03.jpg", cap: "Internal layout: LED board, control board, speaker and button board" },
      { src: "images/pokedex/04.jpg", cap: "Section view showing the PCBs inside the body" },
      { src: "images/pokedex/17.jpg", cap: "Enclosure with the 4-inch screen and custom keycaps" },
      { src: "images/pokedex/05.jpg", cap: "Camera lens, status LEDs and speaker grille on the top face" },
      { src: "images/pokedex/06.jpg", cap: "Side view with the power switch and lid catch" },
      { src: "images/pokedex/07.jpg", cap: "Camera Module 3 centred inside the LED ring diffuser" },
      { src: "images/pokedex/08.jpg", cap: "Fabricated button PCB with MX Blue switches fitted" },
      { src: "images/pokedex/09.jpg", cap: "Switches soldered on the back of the button PCB" },
      { src: "images/pokedex/sch-buttons.png", cap: "Button PCB v1.0 schematic: six switches, each with a series resistor, to a 7-pin header" },
      { src: "images/pokedex/10.jpg", cap: "Button PCB v1.0 layout in KiCad" },
      { src: "images/pokedex/11.jpg", cap: "Button PCB 3D view with switches" },
      { src: "images/pokedex/12.jpg", cap: "Button PCB with the GPIO header labelled" },
      { src: "images/pokedex/sch-control.png", cap: "Control board v1.1 schematic: ESP32-P4, Adafruit 6106 charger, INA219 battery monitor, buttons, LEDs, audio and display power" },
      { src: "images/pokedex/13.jpg", cap: "Control board v1.1 layout: ESP32-P4, charger, INA219 and connectors" },
      { src: "images/pokedex/14.jpg", cap: "Control board v1.1 3D view" },
      { src: "images/pokedex/sch-led.png", cap: "LED board v1.1 schematic: four status LEDs with 330 ohm resistors and the LED ring connector" },
      { src: "images/pokedex/15.jpg", cap: "LED board v1.1 layout" },
      { src: "images/pokedex/16.jpg", cap: "LED board v1.1 3D view" }
    ],
    results: [
      { v: "151", l: "Species recognised on-device" },
      { v: "3", l: "Custom PCBs designed in KiCad" },
      { v: "INT8", l: "MobileNetV2 running on the ESP32-P4" }
    ],
    facts: {
      Hardware: "Waveshare ESP32-P4-WIFI6, Raspberry Pi Camera Module 3 (IMX708), Waveshare 4-inch DSI touch screen, WS2812 LED ring, INA219 power monitor, BQ25185 charger, STEMMA speaker, 3000 mAh battery, KW12 lid microswitch, MX Blue switches",
      Software: "ESP-IDF 6.1, LVGL 9.3, ESP-DL, KiCad, Fusion 360",
      Skills: "Multi-board PCB design, embedded ML deployment, embedded UI, enclosure and hinge design, power monitoring",
      Versions: "v1 ran on a Raspberry Pi 3A+ (see the GitHub repository). v1.1 moves to the ESP32-P4 with custom PCBs"
    },
    sections: [
      { h: "Overview", p: [
        "A handheld Pokedex with a hinged lid, a 4-inch screen, a camera and six mechanical-switch buttons. The electronics are split across three boards I designed in KiCad, and the enclosure was modelled in Fusion 360 around the real component models so everything fits before printing.",
        "Version 1 ran on a Raspberry Pi 3A+. Version 1.1 moves everything onto an ESP32-P4, which meant porting the interface and running the recognition model directly on the microcontroller."
      ]},
      { h: "Recognition", ul: [
        "A MobileNetV2 network, quantised to INT8 and run with ESP-DL, turns a 224 x 224 camera crop into a 128-number embedding.",
        "The embedding is compared by cosine similarity with stored prototypes, three per species, for all 151 original Pokemon. The best match ranks the answer, and a score below a set threshold means the scan is not a Pokemon it knows.",
        "The camera is a Raspberry Pi Camera Module 3 (IMX708), with its own tuning for white balance and 50 Hz anti-flicker."
      ]},
      { h: "Hardware architecture", ul: [
        "<b>Button PCB (v1.0):</b> my first KiCad board. Six MX Blue switches for up, down, left, right, A and B, each with a series resistor, broken out to a header mapped to individual GPIO pins. Fabricated by JLCPCB and fully working.",
        "<b>Control board (v1.1):</b> carries the ESP32-P4, a BQ25185 battery charger, an INA219 current and voltage monitor, and connectors for the screen, speaker, lid switch, power switch, LEDs and buttons. A copper-free keep-out sits under the module antenna.",
        "<b>LED board (v1.1):</b> red, yellow, green and blue status LEDs with 330 ohm resistors, plus a connector for the WS2812 ring around the camera.",
        "<b>Enclosure:</b> base, body and hinged lid on a revolute joint, M2 screw mounts for every board, a lid microswitch, speaker grille and a diffuser around the camera."
      ]},
      { h: "Firmware features", ul: [
        "Interface built with LVGL: Scan, Kanto Dex, My Team, PC Box, Bag, Shop, Gym Badges and Settings.",
        "Save system in flash storing every catch, a party of six and five PC boxes.",
        "After a scan, it plays the Pokemon's cry and reads out its Pokedex entry, with the blue LED flashing.",
        "Closing the lid puts it to sleep with an animation; opening it returns to the last screen.",
        "During development the screen was streamed to a browser over WiFi, so the interface could be tested before the display driver worked."
      ]},
      { h: "Current status", ul: [
        "Button PCB fabricated, assembled and fully working.",
        "Interface and recognition running on the ESP32-P4.",
        "First enclosure printed and the screen test-fitted.",
        "Control and LED boards ordered and awaiting delivery."
      ]},
      { h: "Next steps", ul: [
        "Bring up the control and LED boards and move off the breadboard wiring.",
        "Fit everything into the enclosure and refine the print.",
        "Add the battery monitoring and LED ring drivers."
      ]}
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "orbitallink",
    title: "OrbitalLink",
    subtitle: "Satellite-to-Ground Station Telemetry System",
    category: "University",
    year: "2026",
    featured: false,
    short: "Two STM32 Nucleo boards exchanging encrypted 5-byte telemetry over Zigbee, with EEPROM logging and live LDR sensing.",
    lede: "Embedded C firmware for two STM32 Nucleo-F411RE boards: one simulates a Low Earth Orbit satellite, the other a ground station that decrypts, logs and acknowledges every packet.",
    tags: ["STM32", "C / HAL", "Zigbee", "I2C", "AES-128"],
    github: "https://github.com/KeneOkwoli/Orbital-Link",
    video: { id: "Hqu0IHtYJxg" },
    cover: "images/orbitallink/cover.jpg",
    gallery: [
      { src: "images/orbitallink/01.png", cap: "PuTTY terminals: satellite transmissions and ACKs (left), ground station decrypting and logging telemetry with fault counts (right)" },
      { src: "images/orbitallink/02.jpg", cap: "Satellite and ground station: two STM32 Nucleo-F411RE boards, each with an XBee module" }
    ],
    results: [
      { v: "5 bytes", l: "Telemetry payload" },
      { v: "2 layers", l: "AES-128 + XOR encryption" },
      { v: "6", l: "Subsystems monitored" },
      { v: "14 bytes", l: "EEPROM memory map" }
    ],
    facts: {
      Hardware: "2x STM32 Nucleo-F411RE (ARM Cortex-M4), XBee Zigbee modules, 24LC64 EEPROM, LDR with 10k divider",
      Software: "C (HAL), STM32CubeIDE, STM32CubeMX, XCTU, PuTTY",
      Skills: "Embedded firmware, wireless protocols, interrupt-driven UART, ADC, I2C drivers, embedded security"
    },
    sections: [
      { h: "Overview", p: [
        "Robot A simulates an Earth observation satellite, reading onboard subsystem health data and a real ambient light sensor, then sending 5-byte encrypted telemetry packets to Robot B over a Zigbee RF link. Robot B decrypts the packet, persists health statuses, fault counts and orbital distance to a 24LC64 EEPROM, triggers severity-coded LED alerts and sends a 1-byte ACK back."
      ]},
      { h: "Process", ul: [
        "<b>Wireless protocol:</b> XBee modules in API mode with AES-128 network encryption; custom 0x10 Transmit Request frames built from scratch with manual checksum calculation, plus an application-layer XOR cipher (key 0x5A) as a second layer.",
        "<b>Payload:</b> subsystem ID, health status, 16-bit orbital distance split big-endian across two bytes, and a sender identifier. A 32-step table simulates LEO distance between 400 and 1200 km.",
        "<b>Live solar sensor:</b> an LDR on PA0 read via the 12-bit ADC, converted to a percentage and mapped to nominal, degraded or critical. Covering the LDR simulates the satellite entering Earth's shadow.",
        "<b>EEPROM:</b> I2C at 100 kHz with 2-byte addressing; a 14-byte map stores per-subsystem status, cumulative fault counts and the latest orbital distance.",
        "<b>LED alerts:</b> five distinct patterns on a single LED distinguish nominal, degraded, critical, transmit and ACK events."
      ]},
      { h: "Outcome", p: [
        "A working telemetry pipeline with live sensing, persistent logging, fault counting, dual-layer encryption and optical status signalling. Covering the LDR triggered a live critical alert at the ground station."
      ]},
      { h: "Key learnings", ul: [
        "Byte-order mismatches in multi-byte values corrupt data silently.",
        "Defining the EEPROM memory map before coding prevented address conflicts during integration.",
        "Both encryption layers need consistent keys; a mismatch passes checksums but yields garbage payloads.",
        "Bounds-checking the UART receive buffer fixed intermittent hard-fault resets on start-up."
      ]}
    ]
  },

  /* ---------------------------------------------------------- */
  {
    slug: "electronics-practice",
    title: "Circuit Prototyping and Soldering",
    subtitle: "555 Timer, Christmas Tree PCB and Robot Control Board",
    category: "University",
    short: "From Multisim simulation to breadboard, veroboard and soldered PCBs, finishing with a compact Pico control board for sensors and a servo.",
    lede: "Electronics Practice coursework covering the full prototyping path: simulate, breadboard, then build compact soldered boards and test them with a multimeter before power-up.",
    tags: ["Multisim", "Veroboard", "Soldering", "Raspberry Pi Pico", "Testing"],
    github: "",
    cover: "images/electronics-practice/cover.jpg",
    gallery: [
      { src: "images/electronics-practice/01.png", cap: "555 timer in astable mode, simulated in Multisim" },
      { src: "images/electronics-practice/02.jpg", cap: "555 timer on a breadboard with a 5V regulator" },
      { src: "images/electronics-practice/03.jpg", cap: "Compact veroboard version running from a 9V battery" },
      { src: "images/electronics-practice/04.jpg", cap: "Soldered Christmas tree PCB" },
      { src: "images/electronics-practice/05.jpg", cap: "Robot control board on veroboard with a shared ground track" },
      { src: "images/electronics-practice/06.jpg", cap: "Underside: track breaks between the Pico pins" },
      { src: "images/electronics-practice/07.jpg", cap: "Control board with the Pico, servo and sensors connected" }
    ],
    facts: {
      Hardware: "NE555 timer, 5V regulator, Christmas tree PCB kit, Raspberry Pi Pico, servo, ambient light sensor, ultrasonic sensor, veroboard",
      Software: "Multisim, MicroPython",
      Skills: "Circuit simulation, through-hole soldering, veroboard layout, continuity testing, design for assembly"
    },
    sections: [
      { h: "555 timer", ul: [
        "Simulated a 555 timer in astable mode in Multisim, varying the resistor and capacitor values to see how they change the LED blink rate.",
        "Built it on a breadboard with a 5V regulator so it could run safely from a 9V battery, then rebuilt it on veroboard as small as possible."
      ]},
      { h: "Christmas tree PCB", ul: [
        "Soldered capacitors, transistors, resistors and LEDs, taking care with the polarity of the capacitors and transistors.",
        "Inspected every joint under a magnifier for bridges, then continuity-tested each connection with a multimeter before connecting the battery. Every LED lit first time."
      ]},
      { h: "Robot control board", ul: [
        "Planned every connection and voltage requirement from the datasheets before soldering, for a Pico, servo, ambient light sensor and ultrasonic sensor.",
        "Ran all grounds along one track and kept the 5V and 3.3V lines separate, so the light sensor stayed on 3.3V.",
        "Cut track breaks between the Pico pins to prevent shorts, continuity-tested the power and ground lines, then wrote MicroPython that drives the servo from the sensor readings."
      ]},
      { h: "Key learnings", ul: [
        "Grouping components by voltage early simplifies soldering and reduces errors.",
        "Compactness has to be traded against soldering access and the risk of bridged tracks.",
        "Consistent pin spacing and logical grouping make boards easier to assemble."
      ]}
    ]
  },

  /* ---------------------------------------------------------- */
  {
    slug: "robotic-arm-pcb",
    title: "Robotic Arm Control PCB",
    subtitle: "Custom Controller Board for a 6-DOF Arm",
    category: "University",
    featured: false,
    short: "STM32-based board design integrating USB-C power, servo and DC motor drive, encoders, limit switches and thermal monitoring.",
    lede: "Schematic capture and layout for a single board that controls every joint of a 6-DOF robotic arm, designed for low-cost manufacture.",
    tags: ["PCB design", "DesignSpark", "STM32", "USB-C", "Motor drive"],
    github: "",
    video: { id: "-jEo5k2Vdvk" },
    cover: "images/robotic-arm-pcb/cover.jpg",
    gallery: [
      { src: "images/robotic-arm-pcb/01.png", cap: "Board layout in DesignSpark PCB" },
      { src: "images/robotic-arm-pcb/02.png", cap: "Full schematic overview" },
      { src: "images/robotic-arm-pcb/03.png", cap: "Power: USB-C input and 3.3V regulator" },
      { src: "images/robotic-arm-pcb/04.png", cap: "STM32F107 microcontroller pin mapping" },
      { src: "images/robotic-arm-pcb/05.png", cap: "Motor outputs: servo headers and H-bridge" },
      { src: "images/robotic-arm-pcb/06.png", cap: "Rotary encoder inputs" },
      { src: "images/robotic-arm-pcb/07.png", cap: "LM92 temperature sensor circuit" },
      { src: "images/robotic-arm-pcb/08.jpg", cap: "PCBWay quote for a five-board run" }
    ],
    results: [
      { v: "100-pin", l: "STM32F107 MCU" },
      { v: "122.6 x 121.9 mm", l: "Board size" },
      { v: "6", l: "Limit switch inputs" }
    ],
    facts: {
      Hardware: "STM32F107VBT6, USB-C input, 5V to 3.3V regulator, BD6211FE2 H-bridge, MG90S/SG90 servos, microswitches, rotary encoders, LM92CIM temperature sensor",
      Software: "DesignSpark PCB",
      Skills: "Schematic capture, PCB layout, power regulation, sensor interfacing, design for manufacture"
    },
    sections: [
      { h: "Overview", p: [
        "A custom PCB for a 6-DOF robotic arm, integrating power management, a high-pin-count microcontroller, servos, a DC motor driver, limit switches, rotary encoders and a temperature sensor, with clean signal routing and room for expansion."
      ]},
      { h: "Process", ul: [
        "<b>Power:</b> USB-C for power and programming, with 5.1k CC resistors and decoupling; a 5V rail for servos and the motor driver and a regulated 3.3V rail for logic.",
        "<b>Microcontroller:</b> STM32F107VBT6 (ARM Cortex-M3) selected for GPIO headroom, with pins mapped for PWM, encoder channels, switch inputs and I2C.",
        "<b>Motor control:</b> PWM routing for the servos and a BD6211FE2 H-bridge for the base DC motor, giving full bidirectional rotation.",
        "<b>Sensors:</b> six microswitch inputs with pull-ups for homing, quadrature encoders for joint feedback and an LM92CIM on I2C for thermal monitoring, with its critical output used as an overheat trigger.",
        "<b>Layout:</b> components grouped by function (motors left, power top, encoders right, switches bottom, MCU central) with mounting holes in each corner.",
        "<b>Manufacture:</b> Gerbers produced and the board costed with PCBWay for a five-unit run. This board was not fabricated."
      ]},
      { h: "Key learnings", ul: [
        "USB-C needs specific CC resistor configuration and noise filtering.",
        "High-pin-count MCUs demand early pin planning.",
        "Grouping components by function leads to cleaner routing and easier debugging.",
        "Manufacturability has to be considered from the first layout decisions."
      ]}
    ]
  },

  /* ---------------------------------------------------------- */
  {
    slug: "digital-clock",
    title: "Digital Clock",
    subtitle: "RTC Clock with Adaptive Display and Custom PCB",
    category: "Personal",
    short: "Beetle RP2040 clock with a DS3231 RTC, a custom I2C driver for the display and a PCB I designed and had fabricated.",
    lede: "An accurate desk clock that dims its display in dark rooms, built on a custom PCB fabricated through PCBWay and housed in a printed enclosure.",
    tags: ["RP2040", "DS3231", "I2C", "PCB", "Enclosure"],
    github: "https://github.com/KeneOkwoli/ClockProject",
    cover: "images/digital-clock/cover.jpg",
    gallery: [
      { video: "images/digital-clock/dimming-demo.mp4", cap: "Dimming demo: the display fades when the room goes dark" },
      { src: "images/digital-clock/01.jpg", cap: "Fully assembled: RTC, display, battery and PCB inside the enclosure" },
      { src: "images/digital-clock/02.jpg", cap: "Printed enclosure with heat-set brass inserts" },
      { src: "images/digital-clock/03.jpg", cap: "Fabricated PCB with the DS3231 RTC and wiring fitted" },
      { src: "images/digital-clock/04.jpg", cap: "Breadboard prototype driving the 7-segment display" },
      { src: "images/digital-clock/05.jpg", cap: "PCB layout in DesignSpark" },
      { src: "images/digital-clock/06.jpg", cap: "Enclosure CAD model with the PCB and RTC" },
      { src: "images/digital-clock/07.png", cap: "Final PCB layout: Beetle, RTC, display header, LDR, switch and 9V input" }
    ],
    facts: {
      Hardware: "Beetle RP2040, DS3231 RTC, M5Stack 7-segment unit, LDR divider, custom PCB with a 5V voltage regulator and slide toggle switch, 9V battery, PLA enclosure",
      Software: "MicroPython (Thonny), DesignSpark PCB",
      Skills: "Driver development, PCB design and bring-up, enclosure design, soldering"
    },
    sections: [
      { h: "Overview", p: [
        "A digital clock on a Beetle RP2040 that keeps accurate time with a DS3231 RTC and adjusts its display when the surrounding environment is dark."
      ]},
      { h: "Process", ul: [
        "<b>Hardware:</b> DS3231 and display on the I2C bus, with an LDR voltage divider for analogue light readings.",
        "<b>Custom I2C driver:</b> the M5Stack 7-segment unit had no ready-made driver for the RP2040, so I wrote my own MicroPython I2C commands to set digits, update segments, control brightness and refresh the display.",
        "<b>Adaptive display:</b> a light threshold switches the display to a fade transition in dark rooms.",
        "<b>PCB and enclosure:</b> designed a small PCB to mount the RP2040, RTC and LDR, with a 5V voltage regulator to run everything from the 9V battery and a slide toggle switch for power, had it fabricated through PCBWay and brought it up; the PLA enclosure has a removable divider so the battery can be changed without exposing the electronics."
      ]},
      { h: "Key learnings", ul: [
        "Enclosures must anticipate tolerances; early prints exposed screw alignment and fit issues.",
        "A dedicated PCB improved cable management, reduced noise on analogue inputs and simplified debugging."
      ]}
    ]
  },

  /* ---------------------------------------------------------- */
  {
    slug: "rp2040-music-box",
    title: "RP2040 Music Box",
    subtitle: "Register-Level Light, Sound and Motion",
    category: "University",
    short: "Forth on a Maker RP2040 synchronising PWM tones, binary LED output and a servo pointer to play a full song.",
    lede: "An embedded music box written with low-level register programming: LEDs show each note's ASCII value in binary, a buzzer plays the pitch and a servo points to the note.",
    tags: ["RP2040", "Forth", "PWM", "Registers", "Oscilloscope"],
    github: "https://github.com/KeneOkwoli/Embedded-Systems",
    cover: "images/rp2040-music-box/cover.jpg",
    gallery: [
      { src: "images/rp2040-music-box/01.jpg", cap: "Hand-drawn note sheet, A to G" },
      { src: "images/rp2040-music-box/02.jpg", cap: "Pointer on A, with the note shown in binary on the status LEDs" },
      { src: "images/rp2040-music-box/03.jpg", cap: "Pointer on C" },
      { src: "images/rp2040-music-box/04.jpg", cap: "Pointer on D" },
      { src: "images/rp2040-music-box/05.jpg", cap: "Pointer on E" },
      { src: "images/rp2040-music-box/06.jpg", cap: "Pointer on F" },
      { src: "images/rp2040-music-box/07.jpg", cap: "Pointer on G" },
      { src: "images/rp2040-music-box/08.jpg", cap: "Calibrating the servo limits before tuning each note position" },
      { src: "images/rp2040-music-box/09.jpg", cap: "Parallax servo and Cytron Maker Pi RP2040 on the mounting board" }
    ],
    facts: {
      Hardware: "Cytron Maker Pi RP2040 (on-board status LEDs and piezo buzzer), Parallax standard servo, hand-drawn note sheet",
      Software: "Forth (Zeptoforth, zeptocom.js)",
      Skills: "GPIO bitmasking, PWM register configuration, duty-cycle maths, oscilloscope validation"
    },
    sections: [
      { h: "Process", ul: [
        "<b>Light:</b> eight GPIO pins driven through a single bitmask to display each note's ASCII value in binary, verified against a truth table.",
        "<b>Sound:</b> PWM registers (CSR, DIV, TOP, CC) configured per note in octave 4, for example C4 at 261.6 Hz, validated with an oscilloscope and tuner apps.",
        "<b>Motion:</b> servo duty cycles calculated from the 20 ms period, then tuned iteratively to match the servo's physical limits.",
        "<b>Integration:</b> calling a note triggers LEDs, servo and buzzer together; verses are chained into a complete performance of Twinkle Twinkle Little Star."
      ]},
      { h: "Key learnings", ul: [
        "Register-level programming builds a real understanding of PWM frequency and duty cycle.",
        "Real servos rarely match theoretical duty cycles; iterative tuning is essential.",
        "Oscilloscopes give essential evidence when validating generated signals."
      ]}
    ]
  },

  /* ---------------------------------------------------------- */
  {
    slug: "cnn-sign-language",
    title: "CNN Sign Language Recognition",
    subtitle: "Deep Learning for Static ASL Gestures",
    category: "University",
    short: "A PyTorch CNN decoding ASL letters into words, evaluated on validation data, test images and live webcam input.",
    lede: "A convolutional neural network that classifies static ASL hand gestures and reconstructs words, with a focus on understanding generalisation and domain shift outside the dataset.",
    tags: ["PyTorch", "CNN", "OpenCV", "Computer vision"],
    github: "https://github.com/KeneOkwoli/CNN-Based-Sign-Language-Recognition",
    coverFit: "contain",
    cover: "images/cnn-sign-language/cover.png",
    gallery: [
      { src: "images/cnn-sign-language/data-p.png", cap: "Training and test data examples for the letter P, across varied backgrounds and lighting" },
      { src: "images/cnn-sign-language/data-w.png", cap: "Training and test data examples for the letter W" },
      { src: "images/cnn-sign-language/comparison.png", cap: "Published precision and recall for SVM, random forest, k-NN and CNN approaches" },
      { src: "images/cnn-sign-language/01.png", cap: "Training log: loss, accuracy, precision and recall per epoch" },
      { src: "images/cnn-sign-language/02.png", cap: "Word decoding from pre-captured images" },
      { src: "images/cnn-sign-language/webcam-capture.png", cap: "Live webcam testing: the user sets how many gestures to capture, then each frame is taken and classified" }
    ],
    results: [
      { v: "94%", l: "Classification accuracy" },
      { v: "27", l: "Classes (A to Z + space)" },
      { v: "48 x 48", l: "Greyscale input" }
    ],
    facts: {
      Software: "Python, PyTorch, NumPy, OpenCV, Pygame",
      Hardware: "Google Colab, NVIDIA A100 GPU",
      Skills: "Deep learning, dataset preprocessing, model evaluation, debugging ML pipelines"
    },
    sections: [
      { h: "Process", ul: [
        "<b>Data:</b> an early dataset with uniform black backgrounds led the model to rely on background features, so I switched to a more varied dataset. Images were converted to greyscale and resized to 48 x 48.",
        "<b>Architecture:</b> three convolutional blocks (3 x 3 kernels, batch normalisation, ReLU, max-pooling) with dropout, a 512-neuron dense layer and a 27-class output.",
        "<b>Training:</b> Adam and cross-entropy loss, tracking accuracy, precision and recall on a held-out validation split.",
        "<b>Algorithm choice:</b> compared published precision and recall for SVM, random forest, k-NN and CNN approaches to gesture recognition; the CNN performed best on both, which set the direction for the project."
      ]},
      { h: "Evaluation", ul: [
        "<b>Validation:</b> metrics improved steadily without severe overfitting.",
        "<b>Pre-captured images:</b> decoded words such as \"hello\", with confusion between similar gestures such as L and Y.",
        "<b>Webcam:</b> the program asks how many gestures to capture, then takes each frame from the camera on a key press and classifies it. Accuracy dropped here due to domain shift (lighting, angle and background) rather than classic overfitting."
      ]},
      { h: "Key learnings", ul: [
        "High validation accuracy does not guarantee real-world robustness.",
        "Dataset diversity is critical for deployment.",
        "Temporal aggregation across frames (as later used in MyoMimic) improves stability."
      ]}
    ]
  },

  /* ---------------------------------------------------------- */
  {
    slug: "behaviour-based-robot",
    title: "Behaviour-Based Robot",
    subtitle: "Resource Seeking and Navigation in Webots",
    category: "University",
    year: "2024",
    short: "A Khepera III robot in Webots that balances hunger, thirst and health using a state machine, three RGB cameras and IR obstacle avoidance.",
    lede: "An autonomous robot written in C that navigates, avoids obstacles, escapes predators and seeks food and water to keep itself alive.",
    tags: ["Webots", "C", "FSM", "Behavioural robotics"],
    github: "https://github.com/KeneOkwoli/WeBots",
    coverFit: "contain",
    cover: "images/behaviour-based-robot/cover.png",
    gallery: [
      { src: "images/behaviour-based-robot/06.png", cap: "The Khepera III robot in Webots" },
      { src: "images/behaviour-based-robot/05.png", cap: "Path traced during a run across the food and water areas" },
      { src: "images/behaviour-based-robot/flowchart.png", cap: "State machine flowchart" },
      { src: "images/behaviour-based-robot/01.png", cap: "RGB thresholds defined for food (dark green) and water (blue)" },
      { src: "images/behaviour-based-robot/02.png", cap: "State machine code: switching from Free Roam when thirst or hunger drop" },
      { src: "images/behaviour-based-robot/03.png", cap: "Console output: thirst crosses its threshold and the robot switches to Search Water" },
      { src: "images/behaviour-based-robot/04.png", cap: "Motor energy use in each state" }
    ],
    facts: {
      Software: "Webots, C, Khepera III API",
      Hardware: "Simulated: 3 RGB cameras, 8 IR proximity sensors, receiver module",
      Skills: "Behaviour-based architectures, perception thresholds, state logic, simulation testing"
    },
    sections: [
      { h: "Overview", p: [
        "A Khepera III robot in Webots, programmed in C with a layered, behaviour-based architecture inspired by Brooks' subsumption model. It explores, avoids walls, escapes predators and seeks food and water to keep its internal needs in balance, with no pre-planned route."
      ]},
      { h: "Process", ul: [
        "<b>State machine:</b> Free Roam, Search Water, Search Food and Dead states. The robot leaves Free Roam when thirst drops below 5000 or hunger below 4000, and returns once the need is satisfied.",
        "<b>Perception:</b> started with one camera split into left, middle and right zones, then moved to three independent cameras. Each frame's RGB values are averaged and compared with thresholds for water (blue) and food (dark green).",
        "<b>Threshold tuning:</b> early runs mistook the light green floor for food, so I compared the RGB values of both and narrowed the dark green range until only food triggered it.",
        "<b>Homeostasis:</b> thirst and hunger fall every step. Health recovers when both are in their optimal range and drains when both are critical; any reaching zero moves the robot to Dead.",
        "<b>Obstacle avoidance:</b> any of the eight IR sensors above threshold makes the robot reverse and pivot away, overriding the current behaviour.",
        "<b>Predators:</b> a receiver listens for a \"Red\" message; when one is nearby the robot loses health and drives away at speed."
      ]},
      { h: "Results", ul: [
        "State transitions happened cleanly at the set thresholds, for example switching to Search Water as soon as thirst went critical.",
        "Free Roam used the most motor energy (combined speed around 29) against about 18 for each search state, so resource seeking was far more energy-efficient than exploring."
      ]},
      { h: "Key learnings", ul: [
        "Behaviour-based control adapts in real time where a pre-planned (GOFAI) approach would break down once predators make the environment unpredictable.",
        "Colour thresholds need tuning against real readings to avoid false positives.",
        "The robot tended to stay near the area with both food and water; adding a reward resource elsewhere would encourage more exploration."
      ]}
    ]
  },

  /* ---------------------------------------------------------- */
  {
    slug: "scara-kinematics",
    title: "SCARA Forward Kinematics",
    subtitle: "DH Analysis and Teaching-Mode GUI",
    category: "University",
    short: "Hand-derived DH matrices for a SCARA RRP robot, a validated MATLAB kinematics function and a live teaching-mode GUI.",
    lede: "Industrial Robotics coursework: a full kinematic analysis of a 3-DOF SCARA robot, plus a strategic essay on autonomous servicing robots in the UK space sector.",
    tags: ["MATLAB", "Robotics Toolbox", "DH parameters", "Kinematics"],
    github: "https://github.com/KeneOkwoli/SCARA-Forward-Kinematics",
    video: { id: "SV4mDW4J6j0" },
    coverFit: "contain",
    cover: "images/scara-kinematics/cover.png",
    gallery: [
      { src: "images/scara-kinematics/cover.png", cap: "Teaching-mode simulation of the SCARA arm in MATLAB" },
      { src: "images/scara-kinematics/derivation.png", cap: "Hand-derived DH transformation matrices, from T1 to the full transform" }
    ],
    facts: {
      Software: "MATLAB, Peter Corke's Robotics Toolbox (RTB 10.4)",
      Hardware: "SCARA RRP, 3 DOF (simulated)",
      Skills: "DH derivation, homogeneous transforms, MATLAB GUI development, technical writing"
    },
    sections: [
      { h: "Process", ul: [
        "<b>DH derivation:</b> assigned frames using the standard convention and derived T1, T2, T3 and the full transform analytically.",
        "<b>Forward kinematics:</b> <code>scara_fkine(theta1, theta2, d5)</code> built with <code>Link()</code> and <code>SerialLink()</code>, with input validation on the prismatic joint (0 to 0.2 m).",
        "<b>Validation:</b> checked against hand-calculated cases, for example the zero configuration giving x = 0.6 m, z = 0.36 m, and full prismatic extension dropping z to 0.16 m.",
        "<b>Teaching mode:</b> a GUI with three sliders, PostSet listeners for live re-plotting, a live x, y, z readout and a DH reference panel.",
        "<b>Essay:</b> analysed in-space servicing and debris removal in the UK, covering signal latency, the £105 million ISAM investment, the Space Industry Act 2018 and dual-use concerns."
      ]},
      { h: "Key learnings", ul: [
        "Errors in alpha or d propagate silently through the matrix chain.",
        "RTB 10.4 SE3 objects need <code>double()</code> before element indexing.",
        "PostSet listeners give responsive GUI updates without polling loops."
      ]}
    ]
  },

  /* ---------------------------------------------------------- */
  {
    slug: "pendulum-system-id",
    title: "Damped Pendulum System Identification",
    subtitle: "Vibration Analysis in MATLAB",
    category: "University",
    short: "Extracted damping ratio, natural frequency and pendulum length from real acceleration data using logarithmic decrement.",
    lede: "System identification of a damped pendulum from recorded acceleration data, producing a fully automated MATLAB analysis workflow.",
    tags: ["MATLAB", "Signal processing", "System ID"],
    github: "https://github.com/KeneOkwoli/Damped-Pendulum-Analysis",
    cover: "images/pendulum-system-id/cover.png",
    gallery: [
      { src: "images/pendulum-system-id/01.png", cap: "Raw X-axis acceleration data" },
      { src: "images/pendulum-system-id/02.png", cap: "MATLAB analysis script" }
    ],
    facts: {
      Software: "MATLAB",
      Skills: "Peak detection, logarithmic decrement, vibration theory, data interpretation"
    },
    sections: [
      { h: "Process", ul: [
        "Imported and plotted about 25 s of acceleration data showing a decaying oscillation of roughly ±4 m/s².",
        "Used <code>findpeaks</code> to extract consecutive peaks and overlaid them for visual confirmation.",
        "Calculated logarithmic decrement, damping ratio and natural frequency, then estimated pendulum length.",
        "Combined everything into one script that outputs an annotated figure with a parameter summary."
      ]},
      { h: "Key learnings", ul: [
        "Small errors in peak selection significantly affect damping estimates.",
        "Physical sanity checks, such as expected pendulum length, are essential for validating results."
      ]}
    ]
  },

  /* ---------------------------------------------------------- */
  {
    slug: "connect-four-ai",
    title: "Connect Four AI Agent",
    subtitle: "Minimax with Alpha-Beta Pruning",
    category: "University",
    short: "An interactive Pygame Connect Four with a Minimax opponent, alpha-beta pruning and adjustable difficulty.",
    lede: "A competitive Connect Four opponent that searches future board states, balancing attack and defence through a custom heuristic.",
    tags: ["Python", "Pygame", "Minimax", "AI"],
    github: "https://github.com/KeneOkwoli/Artificial-Intelligence-Principles",
    coverFit: "contain",
    cover: "images/connect-four-ai/cover.png",
    gallery: [
      { video: "images/connect-four-ai/gameplay.mp4", cap: "A full game against the AI agent" },
      { src: "images/connect-four-ai/01.png", cap: "Start screen with Easy and Hard difficulty" }
    ],
    facts: {
      Software: "Python, Pygame, NumPy",
      Skills: "Adversarial search, game-tree pruning, heuristic design, event-driven UI"
    },
    sections: [
      { h: "Process", ul: [
        "<b>Board:</b> a 6 x 7 NumPy array with move validation and win checks across rows, columns and both diagonals.",
        "<b>UI:</b> Pygame board where the player's token follows the mouse before dropping, plus an Easy/Hard start screen.",
        "<b>AI:</b> recursive Minimax with alpha-beta pruning, searching one move ahead on Easy and four on Hard.",
        "<b>Heuristic:</b> scores every window of four cells: +100 for four in a row, +10 for an open three, +5 for an open two, and -80 when the opponent has an open three, so the agent blocks threats as well as building its own."
      ]},
      { h: "Outcome", p: [
        "Pruning kept the AI's moves near-instant even at the deeper Hard setting. In user testing, players found it engaging, with Easy beatable and Hard a genuine challenge."
      ]},
      { h: "Key learnings", ul: [
        "The heuristic weights define the agent's style as much as the search depth.",
        "Alpha-beta pruning is what makes deeper search usable in real-time play.",
        "Reinforcement learning across repeated games is a natural next step."
      ]}
    ]
  },

  /* ---------------------------------------------------------- */
  {
    slug: "storm-cartographer",
    title: "Storm Cartographer",
    subtitle: "Variable-Altitude Buoyancy Drone Concept",
    category: "University",
    short: "A conceptual autonomous explorer for Jupiter's Great Red Spot, using buoyancy instead of propulsion for altitude control.",
    lede: "A systems-level concept for long-duration atmospheric science on Jupiter, presented as an A1 research poster, then tested as a MATLAB navigation simulation for the Mobile Robots and Drones module.",
    github: "https://github.com/KeneOkwoli/MobileRobots-StormCartographer-",
    cover: "images/storm-cartographer/cover.jpg",
    facts: {
      Software: "MATLAB R2025b, Fusion 360, Adobe Illustrator / Canva",
      Skills: "Systems design, path planning, sensor fusion, PID control, simulation, scientific communication"
    },
    gallery: [
      { src: "images/storm-cartographer/poster.jpg", cap: "A1 research poster" },
      { src: "images/storm-cartographer/01.png", cap: "Simulated 3D path around obstacles to the goal" },
      { src: "images/storm-cartographer/02.png", cap: "Buoyancy-driven altitude change over the mission" },
      { src: "images/storm-cartographer/03.png", cap: "3D distance to the goal over time" },
      { src: "images/storm-cartographer/04.png", cap: "Position error: IMU only vs fused with optical flow" },
      { src: "images/storm-cartographer/05.png", cap: "Velocity components, including vertical buoyancy" }
    ],
    tags: ["MATLAB", "Sensor fusion", "Path planning", "Research poster"],
    video: { id: "mjo2obXeeDI" },
    sections: [
      { h: "Process", ul: [
        "<b>Concept:</b> identified buoyancy-driven altitude control as more energy-efficient than propellers for long-endurance flight in Jupiter's layered atmosphere.",
        "<b>VAB mechanism:</b> adjusts internal gas volume or ballast to reach neutral buoyancy at target altitudes, riding wind currents horizontally.",
        "<b>Autonomy:</b> a sensor-driven stack that detects atmospheric layer transitions, avoids hazardous pressure gradients and executes planned science passes.",
        "<b>Fault tolerance:</b> redundant subsystems and a safe-mode protocol for sensor failures and communication dropouts."
      ]},
      { h: "Navigation simulation", ul: [
        "<b>Built from first principles in MATLAB:</b> raycast obstacle sensor, potential field planner, IMU dead reckoning, optical flow model, sensor fusion and PID control, with no toolboxes.",
        "<b>Sensor fusion:</b> a complementary filter weighting the IMU at 0.85 and optical flow at 0.15 corrects horizontal drift; vertical position relies more on the IMU, as there is no independent vertical velocity sensor.",
        "<b>Buoyancy model:</b> altitude error drives a target vertical velocity, clamped to 0.4 m/s and damped to reflect slow, passive buoyancy control.",
        "<b>Escape behaviour:</b> a random perturbation frees the drone when potential field forces cancel out in a local minimum.",
        "<b>Result:</b> the drone reached the goal within its 0.3 m tolerance, and fusion kept position error well below IMU-only dead reckoning."
      ]},
      { h: "Key learnings", ul: [
        "Redundancy is far more effective designed in from the start than retrofitted.",
        "Communication delays of tens of minutes force fully independent decision-making."
      ]}
    ]
  },

  /* ---------------------------------------------------------- */
  {
    slug: "voice-controlled-car",
    title: "Voice Controlled Car",
    subtitle: "From Obstacle Avoidance to Speech Control, in Three Stages",
    category: "Personal",
    short: "A robot car developed in three stages: Pico obstacle avoidance, a Nano voice test, then an ESP32 car with a speech-driven state machine.",
    lede: "Started as an autonomous car that avoids obstacles and table edges, then gained voice control. The final ESP32 version, built for the Visual and Spoken Interfaces module, navigates on spoken commands and switches into sensor-driven behaviours.",
    github: "https://github.com/KeneOkwoli/Visual-and-Spoken-Interfaces",
    video: { id: "mDlRB4VgWxE" },
    cover: "images/voice-controlled-car/cover.jpg",
    gallery: [
      { video: "images/voice-controlled-car/final-drive.mp4", sound: true, cap: "Stage 2: Nano test car responding to spoken commands (sound on)" },
      { video: "images/voice-controlled-car/prototype-drive.mp4", sound: true, cap: "Stage 2: early voice control test (sound on)" },
      { src: "images/voice-controlled-car/05.jpg", cap: "Stage 3: ESP32 car with the voice module fitted" },
      { src: "images/voice-controlled-car/06.jpg", cap: "DFRobot DF2301Q voice recognition module" },
      { src: "images/voice-controlled-car/07.png", cap: "Stage 3 wiring: ESP32, motor driver, DC motors, ultrasonic sensors and voice module" },
      { src: "images/voice-controlled-car/08.png", cap: "Command handling as a finite state machine" },
      { src: "images/voice-controlled-car/09.png", cap: "Serial monitor: command IDs and distance readings" },
      { src: "images/voice-controlled-car/01.jpg", cap: "Stage 1: printed chassis with ultrasonic and IR sensors" },
      { src: "images/voice-controlled-car/02.jpg", cap: "Stage 1: Raspberry Pi Pico, breadboard and continuous-rotation servos" },
      { src: "images/voice-controlled-car/03.jpg", cap: "Stage 1: underside IR sensors for edge detection" },
      { src: "images/voice-controlled-car/04.jpg", cap: "Stage 1: printed chassis parts before assembly" }
    ],
    facts: {
      Hardware: "Stage 1: Raspberry Pi Pico, ultrasonic and IR sensors, continuous-rotation servos. Stage 2: Arduino Nano. Stage 3: ESP32 car, DFRobot DF2301Q voice module, motor driver, DC motors, ultrasonic sensors",
      Software: "MicroPython (Pico), Arduino IDE (Nano and ESP32)",
      Skills: "Speech interfaces, I2C, state machines, sensor integration, motor control, iterative prototyping"
    },
    sections: [
      { h: "Stage 1: obstacle and edge avoidance", ul: [
        "Built for a separate task without voice control: a printed chassis on a Raspberry Pi Pico with ultrasonic sensors to avoid obstacles and underside IR sensors to stop it driving off a table or platform."
      ]},
      { h: "Stage 2: voice control test", ul: [
        "Added a DFRobot voice recognition module on an Arduino Nano to test whether the car could follow spoken commands: forward, back, left, right and stop.",
        "Trained the command set and mapped each command ID to a drive action on the continuous-rotation servos."
      ]},
      { h: "Stage 3: final ESP32 design", ul: [
        "Moved the voice module into the ESP32 robot car I use for teaching at London Robotics School.",
        "<b>Speech:</b> the DF2301Q processes speech on the module and sends a numerical command ID to the ESP32 over I2C; a FIFO register means each command is handled once. Volume, mute and wake time are tuned to cope with motor noise.",
        "<b>Control:</b> command IDs drive a finite state machine for Forward, Reverse, Stop, Object Recognition and Wander, controlling DC motors through a motor driver.",
        "<b>Sensors:</b> ultrasonic distance readings feed the Object Recognition and Wander states, so the car keeps moving until it detects an object.",
        "<b>Timing:</b> short 100 to 200 ms delays replaced blocking waits, so the car could keep listening for commands while acting."
      ]},
      { h: "Key learnings", ul: [
        "Pairing spoken commands with sensor-driven behaviours makes a speech interface much more useful than direct driving alone.",
        "A finite state machine keeps speech events and sensor events from conflicting.",
        "Recognition reliability depends heavily on training samples and on managing motor noise."
      ]}
    ],
    tags: ["ESP32", "DF2301Q", "Voice control", "FSM", "Ultrasonic"],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "lcd-message-box",
    title: "LCD Message Box",
    subtitle: "Animated Affirmation Display",
    featured: true,
    category: "Personal",
    short: "A Raspberry Pi Pico device with scrolling LCD messages, matrix-scanned buttons and servo choreography.",
    lede: "An interactive gift that shows encouraging messages with animated scrolling synchronised to servo movement.",
    tags: ["Raspberry Pi Pico", "MicroPython", "I2C LCD", "Servo"],
    github: "https://github.com/KeneOkwoli/MessageBox",
    cover: "images/lcd-message-box/cover.jpg",
    gallery: [
      { video: "images/lcd-message-box/final.mp4", cap: "Finished box: cycling messages with the three buttons" },
      { video: "images/lcd-message-box/breadboard.mp4", cap: "Breadboard prototype scrolling messages" },
      { src: "images/lcd-message-box/01.jpg", cap: "Finished enclosure on start-up" },
      { src: "images/lcd-message-box/02.jpg", cap: "Enclosure CAD model with the LCD window, heart and button panel" },
      { src: "images/lcd-message-box/03.jpg", cap: "Veroboard tracks laid in solder for the Pico, power and headers" },
      { src: "images/lcd-message-box/04.jpg", cap: "Pico header pins soldered on the veroboard" },
      { src: "images/lcd-message-box/05.jpg", cap: "Raspberry Pi Pico mounted with headers for the LCD, servo and buttons" },
      { src: "images/lcd-message-box/06.jpg", cap: "Wiring test: Pico board to the I2C LCD and button panel" },
      { src: "images/lcd-message-box/07.jpg", cap: "First message on the LCD from the veroboard build" },
      { src: "images/lcd-message-box/08.jpg", cap: "Servo and button panel wiring with crimped connectors" },
      { src: "images/lcd-message-box/09.jpg", cap: "Pico board screwed to the printed base" },
      { src: "images/lcd-message-box/10.jpg", cap: "Inside the enclosure: LCD, servo and heat-set inserts" }
    ],
    facts: {
      Hardware: "Raspberry Pi Pico on custom veroboard, LCD1602 with I2C backpack, MG90S servo, 3-button panel, 3D-printed enclosure with heat-set inserts",
      Software: "MicroPython",
      Skills: "I2C, PWM, matrix scanning, animation timing, state management"
    },
    sections: [
      { h: "Process", ul: [
        "<b>Display driver:</b> PCF8574-based LCD1602 driver in 4-bit mode, with word-aware pagination across two 16-character lines.",
        "<b>Animation:</b> three scrolling modes (next, previous, random) synchronised with servo movement across 33 animation frames.",
        "<b>Buttons:</b> matrix scanning on three GPIOs with debouncing and release detection.",
        "<b>Build:</b> moved from breadboard to a soldered veroboard carrying the Pico and headers, then fitted everything into a Fusion 360 enclosure with brass heat-set inserts and a servo-driven heart on top.",
        "<b>Debugging:</b> I2C bus scanning confirmed the LCD address (0x27) and revealed that GPIO 18/19 needed I2C(1), not I2C(0)."
      ]},
      { h: "Key learnings", ul: [
        "Animation timing is what makes a device feel polished rather than mechanical.",
        "I2C bus scanning is the first step when a device does not respond."
      ]}
    ]
  },

  /* ---------------------------------------------------------- */
  {
    slug: "rotating-picture-frame",
    title: "Rotating Picture Frame",
    subtitle: "Motorised Photo Display",
    category: "Personal",
    short: "An Arduino Nano and L298N driven frame that rotates photos at timed intervals with all electronics hidden.",
    lede: "A motorised picture frame with a custom 3D-printed enclosure, built as a gift.",
    tags: ["Arduino", "H-bridge", "PWM", "3D printing"],
    github: "https://github.com/KeneOkwoli/Rotating-Picture-Frame",
    cover: "images/rotating-picture-frame/cover.jpg",
    gallery: [
      { video: "images/rotating-picture-frame/belt-drive.mp4", cap: "Testing the belt drive that rotates the photo" },
      { video: "images/rotating-picture-frame/finished.mp4", cap: "Finished frame on its printed stand" },
      { src: "images/rotating-picture-frame/01.jpg", cap: "Finished frame from the back, showing the stand" },
      { src: "images/rotating-picture-frame/02.jpg", cap: "First bench test: Arduino Nano, L298N and geared DC motors" },
      { src: "images/rotating-picture-frame/03.jpg", cap: "L298N motor driver wiring" },
      { src: "images/rotating-picture-frame/04.jpg", cap: "Belt test on the rollers inside the enclosure" },
      { src: "images/rotating-picture-frame/05.jpg", cap: "Electronics, 9V battery and motors fitted in the enclosure" },
      { src: "images/rotating-picture-frame/06.jpg", cap: "Printed fold-out stand" },
      { src: "images/rotating-picture-frame/07.jpg", cap: "Printed hinge for the stand" }
    ],
    facts: {
      Hardware: "Arduino Nano, L298N H-bridge, DC motors, PLA frame",
      Software: "Arduino IDE",
      Skills: "Motor control, PWM, CAD, mechanical assembly, wiring management"
    },
    sections: [
      { h: "Process", ul: [
        "<b>Mechanical:</b> printed enclosure with the motor mount aligned precisely to the shaft to prevent wobble and binding.",
        "<b>Motor control:</b> L298N at fixed PWM, with delays and power calibrated for consistent rotation.",
        "<b>Testing:</b> iterated speed, timing and clearances to reduce friction over repeated cycles."
      ]},
      { h: "Key learnings", ul: [
        "Motor-driven mechanisms need precise alignment to avoid stalling.",
        "Internal layout and wire routing affect long-term reliability."
      ]}
    ]
  },

  /* ---------------------------------------------------------- */
  {
    slug: "light-fixture-mount",
    title: "Outdoor Light Fixture Mount",
    subtitle: "Failure Analysis and Redesign",
    category: "Home Projects",
    short: "Reverse-engineered a snapped plastic mount and redesigned it in Fusion 360 with a fillet at the failure point.",
    lede: "Rather than copying the broken original, I redesigned it to remove the weakness that caused it to fail.",
    tags: ["Fusion 360", "Reverse engineering", "Failure analysis", "PLA"],
    github: "",
    cover: "images/light-fixture-mount/cover.jpg",
    gallery: [
      { src: "images/light-fixture-mount/01.jpg", cap: "The failed original: cracked through where the upright meets the base" },
      { src: "images/light-fixture-mount/02.jpg", cap: "Snapped clean off at the sharp joint" },
      { src: "images/light-fixture-mount/03.jpg", cap: "Broken base measured on the cutting mat for the redesign" },
      { src: "images/light-fixture-mount/cad.jpg", cap: "Fusion 360 redesign, keeping the slotted holes and spoked boss, with a fillet added at the joint" },
      { src: "images/light-fixture-mount/04.jpg", cap: "Redesigned mount sliced and ready to print" },
      { src: "images/light-fixture-mount/cover.jpg", cap: "The reprinted replacement mount, with the filleted joint" }
    ],
    facts: {
      Software: "Fusion 360",
      Hardware: "FDM printing (PLA)",
      Skills: "Reverse engineering, measurement, CAD, failure analysis, design for strength"
    },
    sections: [
      { h: "Process", ul: [
        "<b>Measurement:</b> measured the original part, including the slotted mounting holes and the spoked boss that locates the fitting.",
        "<b>Failure analysis:</b> the original snapped at the sharp joint between the upright and the base plate.",
        "<b>Redesign:</b> kept the original mounting interface and added a fillet at that joint to spread stress.",
        "<b>Manufacture:</b> printed in PLA and fitted to the existing fixture without modification."
      ]},
      { h: "Key learnings", ul: [
        "The fracture location is the starting point for the redesign.",
        "Fillets at internal corners reduce stress concentration.",
        "For outdoor parts, PETG or ASA would outlast PLA."
      ]}
    ]
  }
];
