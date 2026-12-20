// Central Knowledge Registry for all 12 SSC CGL Computer Mains Chapters & 24 Topics
// Each content section supports: heading, lead, points ([{label, text}]), table ({headers, rows}), and callout

export const CHAPTERS = [
  { id: 'ch-1', number: 1, title: 'History & Classification', color: '#4f46e5', description: 'Evolution, generations, characteristics, speed units & computer types.' },
  { id: 'ch-2', number: 2, title: 'Computer Organization', color: '#0284c7', description: 'I/O devices, motherboard, BIOS/UEFI, CPU, buses & architectures.' },
  { id: 'ch-3', number: 3, title: 'Memory & Storage', color: '#0d9488', description: 'Primary RAM/ROM, cache, virtual memory, secondary storage & units.' },
  { id: 'ch-4', number: 4, title: 'Encoding & Number Systems', color: '#059669', description: 'BCD, EBCDIC, ASCII, ISCII, Unicode, Binary, Octal & Hexadecimal.' },
  { id: 'ch-5', number: 5, title: 'Software & Operating Systems', color: '#d97706', description: 'System/App/Utility software, translators, languages, OS, UNIX & Linux.' },
  { id: 'ch-6', number: 6, title: 'Windows OS & CMD', color: '#ea580c', description: 'Windows versions, File Explorer, shortcuts, CMD & file extensions.' },
  { id: 'ch-7', number: 7, title: 'Email Systems', color: '#dc2626', description: 'Email format, CC/BCC, folders & SMTP, POP3, IMAP, MIME protocols.' },
  { id: 'ch-8', number: 8, title: 'Internet & Networking', color: '#9333ea', description: 'WWW, Modem, topologies, OSI/TCP-IP, devices, IPv4/IPv6 & DNS.' },
  { id: 'ch-9', number: 9, title: 'Cyber Security, Malware & AI', color: '#e11d48', description: 'Cryptography, Malware, Firewall, and modern AI Cyber Threats & Defenses.' },
  { id: 'ch-10', number: 10, title: 'MS Word', color: '#2563eb', description: 'Ribbon tabs, formatting, Drop Cap, Gutter Margin, Mail Merge & shortcuts.' },
  { id: 'ch-11', number: 11, title: 'MS Excel', color: '#16a34a', description: 'Worksheet limits, cell referencing, formulas, errors & shortcuts.' },
  { id: 'ch-12', number: 12, title: 'MS PowerPoint', color: '#c2410c', description: 'Views, Slide Master, Transitions vs Animations & presentation shortcuts.' },
];

export const TOPICS = [
  // Chapter 1
  {
    id: 'history-generations',
    chapterId: 'ch-1',
    title: 'History & Generations of Computers',
    aliases: ['Generations of Computers', 'ENIAC', 'EDVAC', 'Analytical Engine', 'Vacuum Tubes', 'IC Chips'],
    summary: 'Evolution from Abacus & Analytical Engine to 5th Gen ULSI & Quantum Chips.',
    subtopics: ['Early Calculating Devices', 'Stored Program Concept', 'Five Generations'],
    content: [
      {
        heading: 'Foundations & Early Computers',
        lead: 'Modern computing evolved from mechanical calculators to electronic stored-program machines.',
        points: [
          { label: 'Charles Babbage (Father of Computer)', text: 'Invented the Difference Engine (1822) and Analytical Engine (1833) — the first general-purpose mechanical computer featuring Mill (CPU), Store (Memory), and Punched Cards.' },
          { label: 'Ada Lovelace (First Programmer)', text: 'Wrote the first computer algorithm (1842) for the Analytical Engine.' },
          { label: 'Early Calculators', text: 'Abacus (earliest, beads & rods), Napier’s Bones (1617, logarithms), Pascaline (1642, first mechanical calculator), Leibniz Calculator (1673), and Hollerith Card Reader (1887, US Census -> founded IBM).' },
          { label: 'Pioneering Electronic Machines', text: 'ABC (first electronic digital), Colossus (first programmable electronic, WWII code-breaking), Harvard Mark I (first electro-mechanical), ENIAC (first electronic general-purpose, ~18,000 vacuum tubes), EDVAC (introduced Stored Program Concept by John von Neumann), and UNIVAC (first commercial computer).' }
        ],
        callout: 'Exam Trap: ENIAC was the first electronic general-purpose computer, but it did NOT use the Stored Program Concept — EDVAC did!'
      },
      {
        heading: 'Five Generations of Computers',
        lead: 'Each generation is defined by a major leap in core hardware technology.',
        table: {
          headers: ['Gen', 'Core Hardware', 'Memory', 'Language / Key Feature'],
          rows: [
            ['1st', 'Vacuum Tubes (J.A. Fleming)', 'Magnetic Drums', 'Machine Language only; Punched cards (ENIAC, EDVAC, UNIVAC)'],
            ['2nd', 'Transistors', 'Magnetic Tape / Core', 'Assembly Language; smaller & faster (IBM 1401)'],
            ['3rd', 'IC Chips (Silicon — Kilby & Noyce)', 'RAM & Magnetic Disks', 'High-level: C, BASIC, Pascal, ALGOL (IBM 360)'],
            ['4th', 'Microprocessors (LSI / VLSI)', 'Primary & Secondary', 'GUI, Personal Computers, SQL (Intel 4004)'],
            ['5th', 'ULSI & Quantum Chips', 'High-capacity / Cloud', 'AI, Robotics, Machine Learning, NLP']
          ]
        }
      }
    ],
    facts: [
      { type: 'Definition', q: 'Who is known as the Father of Computer and what were his two key inventions?', a: 'Charles Babbage; he invented the Difference Engine (1822) and the Analytical Engine (1833).' },
      { type: 'Fact', q: 'Which computer introduced the Stored Program Concept and who proposed it?', a: 'EDVAC introduced the Stored Program Concept, proposed by John von Neumann (Father of Computer Architecture).' },
      { type: 'Difference', q: 'What core hardware technology distinguishes the 1st, 2nd, 3rd, 4th, and 5th generations?', a: '1st: Vacuum Tubes | 2nd: Transistors | 3rd: IC Chips (Silicon) | 4th: Microprocessors (LSI/VLSI) | 5th: ULSI & Quantum Chips.' }
    ]
  },
  {
    id: 'classification-speed',
    chapterId: 'ch-1',
    title: 'Classification, Speed Units & Supercomputers',
    aliases: ['Supercomputers', 'FLOPS', 'MIPS', 'Hybrid Computer', 'Quantum Computers', 'Clock Speed'],
    summary: 'Analog/Digital/Hybrid types, Micro to Supercomputers, Hz, MIPS, FLOPS & Quantum Qubits.',
    subtopics: ['Speed Units', 'Characteristics & Limitations', 'Computer Types', 'Indian Supercomputers'],
    content: [
      {
        heading: 'Characteristics, Limitations & Speed Units',
        lead: 'Understanding what computers excel at — and how their processing power is measured.',
        points: [
          { label: 'Core Strengths', text: 'Speed, Accuracy, Versatility, Reliability, High Storage, and Diligence/Agility (24x7 work without fatigue).' },
          { label: 'Core Limitations', text: 'No IQ, No Heuristics (cannot learn from experience independently without AI/ML), and No Feelings.' },
          { label: 'Clock Speed (Hertz)', text: '1 kHz = 10^3 Hz | 1 MHz = 10^6 Hz (1 Million cycles/sec) | 1 GHz = 10^9 Hz (1 Billion cycles/sec).' },
          { label: 'MIPS vs FLOPS', text: 'General-purpose CPUs are measured in MIPS (Million Instructions Per Second), whereas Supercomputers are measured in FLOPS (Floating Point Operations Per Second).' }
        ]
      },
      {
        heading: 'Classification & Supercomputers',
        lead: 'Computers are classified by working method (Analog/Digital/Hybrid) and computing scale.',
        points: [
          { label: 'By Method', text: 'Analog (continuous physical signals: Voltmeter, Thermometer), Digital (Binary Number Systems 0/1), and Hybrid (both: ECG & ATM).' },
          { label: 'By Scale (Low -> High)', text: 'Microcomputer (PC; first: Micral 1973) < Minicomputer (first: PDP-8) < Mainframe (bulk load: railway reservations, banks) < Supercomputer.' },
          { label: 'World Supercomputers', text: 'First: CDC 6600 by Seymour Cray (Father of Supercomputers). Fastest: El Capitan (followed by Frontier, Fugaku).' },
          { label: 'Indian Supercomputers', text: 'First: PARAM 8000 (C-DAC Pune; Father: Vijay P. Bhatkar). Fastest AI: AIRAWAT. Weather: Pratyush & Mihir.' },
          { label: 'Quantum & Literacy Day', text: 'Quantum Computers use Qubits (Microsoft Majorana 1 chip). Computer Literacy Day is celebrated on 2 December.' }
        ]
      }
    ],
    facts: [
      { type: 'Formula', q: 'What is the difference between MIPS and FLOPS?', a: 'MIPS (Million Instructions Per Second) measures general-purpose CPU speed; FLOPS (Floating Point Operations Per Second) measures Supercomputer speed.' },
      { type: 'Fact', q: 'Name India’s first supercomputer, its father, and India’s fastest AI supercomputer.', a: 'First: PARAM 8000 (C-DAC Pune); Father: Vijay P. Bhatkar; Fastest AI Supercomputer: AIRAWAT.' }
    ]
  },

  // Chapter 2
  {
    id: 'io-devices',
    chapterId: 'ch-2',
    title: 'Input, Output & Dual Devices',
    aliases: ['Input Devices', 'Output Devices', 'OCR', 'OMR', 'MICR', 'Plotter', 'Impact Printers', 'Toggle Keys'],
    summary: 'Keyboards, Mouse, OCR/OMR/MICR, Monitors, Printers, Plotters, and Dual I/O devices.',
    subtopics: ['Input Devices & Keyboard Keys', 'Monitors & Printers', 'Dual I/O & Peripherals'],
    content: [
      {
        heading: 'Input Devices & Keyboard Taxonomy',
        lead: 'Devices that translate human actions or physical data into digital signals for the CPU.',
        points: [
          { label: 'Keyboard & Mouse', text: 'QWERTY layout by Christopher Latham Sholes (PS/2 Purple port). Mouse by Douglas Engelbart (1963, PS/2 Green port).' },
          { label: 'Optical & Magnetic Readers', text: 'OCR (Optical Character Recognition — image text to editable text), OMR (Optical Mark Recognition — exam bubble sheets), MICR (Magnetic Ink Character Recognition — bank cheques).' },
          { label: 'Toggle Keys', text: 'Caps Lock, Num Lock, Scroll Lock, Insert (switches between Insert mode and Overwrite mode).' },
          { label: 'Modifier Keys', text: 'Ctrl, Shift, Alt, Windows key — never act alone; used in key combinations.' },
          { label: 'Backspace vs Delete', text: 'Backspace deletes 1 character to the LEFT of the cursor; Delete deletes 1 character to the RIGHT.' }
        ]
      },
      {
        heading: 'Output & Dual (I/O) Devices',
        lead: 'Devices that present processed information — plus hybrids that do both.',
        points: [
          { label: 'Monitor (VDU)', text: 'Clarity depends on Resolution (Pixels). Types: CRT, LCD, LED, TFT.' },
          { label: 'Printers (PPM & DPI)', text: 'Speed in PPM (Pages Per Minute); Quality in DPI (Dots Per Inch). Impact (touches paper): Dot Matrix, Daisy Wheel. Non-Impact: Inkjet, Laser, Thermal (mall bills, ink fades).' },
          { label: 'Plotter', text: 'Prints large CAD engineering drawings, architectural maps, and HD banners.' },
          { label: 'Dual (Both Input & Output)', text: 'Touchscreen, Modem, Fax Machine, Digital Camera, and Headset.' }
        ],
        callout: 'Frequently Tested: Touchscreen, Modem, and Headset act as BOTH Input and Output devices.'
      }
    ],
    facts: [
      { type: 'Difference', q: 'What is the difference between OCR, OMR, and MICR?', a: 'OCR converts printed/image text to editable text; OMR reads shaded exam bubble sheets; MICR reads magnetic ink characters on bank cheques.' },
      { type: 'Confused', q: 'Which devices act as BOTH Input and Output devices?', a: 'Touchscreen, Modem, Fax Machine, Digital Camera, and Headset.' },
      { type: 'Difference', q: 'How do Toggle Keys differ from Modifier Keys?', a: 'Toggle Keys (Caps Lock, Num Lock, Scroll Lock, Insert) switch states On/Off; Modifier Keys (Ctrl, Shift, Alt, Win) work only in key combinations.' }
    ]
  },
  {
    id: 'cpu-motherboard-arch',
    chapterId: 'ch-2',
    title: 'Motherboard, CPU, Buses & Architectures',
    aliases: ['CPU', 'Motherboard', 'BIOS', 'UEFI', 'CMOS', 'ALU', 'Control Unit', 'Von Neumann Architecture', 'Harvard Architecture', 'Microcontroller'],
    summary: 'North/South Bridge, BIOS/UEFI, POST, CPU Fetch-Decode-Execute, Buses & Von Neumann vs Harvard.',
    subtopics: ['Motherboard & BIOS/UEFI', 'CPU Instruction Cycle', 'Buses & Architectures'],
    content: [
      {
        heading: 'Motherboard, BIOS & UEFI',
        lead: 'The motherboard is the Heart of the computer, coordinating power and data paths.',
        points: [
          { label: 'North Bridge vs South Bridge', text: 'North Bridge links high-speed parts (CPU, RAM, GPU); South Bridge links slower peripherals (USB, HDD, Keyboard, BIOS, CMOS).' },
          { label: 'BIOS Startup Sequence', text: 'Stored as Firmware in ROM -> runs first on power-on -> triggers POST (Power-On Self-Test) -> Boot Loader -> loads MBR (up to 2 TB) -> starts Operating System.' },
          { label: 'UEFI Advantage', text: 'Modern replacement for BIOS with faster booting, GUI (mouse + keyboard), GPT large disk support, and Secure Boot.' },
          { label: 'CMOS Battery', text: 'Complementary Metal-Oxide-Semiconductor — retains Date, Time, and BIOS settings when power is off.' }
        ]
      },
      {
        heading: 'CPU, System Buses & Architectures',
        lead: 'The CPU is the Brain of the computer, executing instructions via a 4-stage cycle.',
        points: [
          { label: '4-Step Instruction Cycle', text: '1. Fetch -> 2. Decode -> 3. Execute -> 4. Store (Write-back).' },
          { label: 'CPU Sub-units', text: 'ALU (arithmetic & logic), CU (coordinates signals), Registers (fastest temporary memory), and Cache Memory.' },
          { label: 'System Buses', text: 'Address Bus (carries memory addresses), Data Bus (carries actual data), Control Bus (carries control/timing signals).' },
          { label: 'ISA & Microcontrollers', text: 'CISC (Intel x86) vs RISC (ARM, AMD). A Microcontroller integrates CPU, RAM, ROM & I/O on one chip (washing machines, IoT).' }
        ],
        table: {
          headers: ['Feature', 'Von Neumann (Princeton)', 'Harvard Architecture'],
          rows: [
            ['Memory', 'Single shared memory for data & instructions', 'Separate memory for data & instructions'],
            ['Bus System', 'Single shared bus', 'Separate buses for data & instructions'],
            ['Bottleneck', 'Causes Von Neumann Bottleneck', 'No bottleneck (parallel fetch & data read)'],
            ['Common Use', 'General-purpose PCs, Laptops', 'Microcontrollers, DSPs, High-speed embedded']
          ]
        }
      }
    ],
    facts: [
      { type: 'Difference', q: 'What is the key difference between Von Neumann and Harvard Architecture?', a: 'Von Neumann uses a single shared memory & bus for data and instructions (causing Bottleneck); Harvard uses separate memory & buses for both.' },
      { type: 'Concept', q: 'What are the 4 sequential steps of the CPU Instruction Cycle?', a: '1. Fetch -> 2. Decode -> 3. Execute -> 4. Store (Write-back).' },
      { type: 'Definition', q: 'What is the role of the CMOS battery on a motherboard?', a: 'CMOS (Complementary Metal-Oxide-Semiconductor) retains system Date, Time, and BIOS settings even when power is turned off.' }
    ]
  },

  // Chapter 3
  {
    id: 'primary-cache-virtual',
    chapterId: 'ch-3',
    title: 'Primary Memory, Cache & Virtual Memory',
    aliases: ['Primary Memory', 'RAM', 'SRAM', 'DRAM', 'ROM', 'EPROM', 'EEPROM', 'Cache Memory', 'Virtual Memory', 'Registers'],
    summary: 'Volatile RAM (SRAM vs DRAM), Non-volatile ROM types, Cache L1-L3, and Virtual Memory.',
    subtopics: ['RAM: SRAM vs DRAM', 'ROM: MROM to Flash', 'Cache & Virtual Memory'],
    content: [
      {
        heading: 'RAM (Volatile) & ROM (Non-Volatile)',
        lead: 'Primary memory interacts directly with the CPU during active execution.',
        table: {
          headers: ['Memory Type', 'Hardware / Mechanism', 'Refresh / Erase', 'Primary Use'],
          rows: [
            ['SRAM (Volatile)', 'Flip-Flops (6 transistors/cell)', 'No refresh needed', 'CPU Cache (L1, L2, L3)'],
            ['DRAM (Volatile)', '1 Capacitor + 1 Transistor', 'Constant refreshing', 'Main System RAM (DDR1–DDR5)'],
            ['MROM / PROM', 'Factory masked / Write-once', 'Cannot erase', 'Permanent Firmware'],
            ['EPROM', 'Floating-gate transistor', 'Erased via UV light (~40 min)', 'Reprogrammable BIOS (old)'],
            ['EEPROM / Flash', 'Electrical floating-gate', 'Erased via Electrical charge', 'Modern BIOS, SSDs, Pen Drives']
          ]
        }
      },
      {
        heading: 'Registers, Cache & Virtual Memory',
        lead: 'Speed boosters that bridge the gap between ultra-fast CPUs and slower storage.',
        points: [
          { label: 'Registers', text: 'Smallest and fastest temporary memory located directly inside the CPU (16/32/64-bit).' },
          { label: 'Cache Memory', text: 'High-speed volatile memory between CPU and RAM storing frequently used instructions. Levels: L1 (fastest, inside core) > L2 (backup) > L3 (shared across cores).' },
          { label: 'Virtual Memory', text: 'An Operating System technique that borrows part of Secondary Storage (HDD/SSD) as an extension of RAM when physical RAM gets full.' }
        ],
        callout: 'Memory Rule: Volatile = loses data when power is off (Registers, Cache, RAM). Non-Volatile = retains data (ROM, SSD, HDD).'
      }
    ],
    facts: [
      { type: 'Difference', q: 'How do SRAM and DRAM differ in hardware, refreshing, and use case?', a: 'SRAM uses Flip-Flops, needs no refresh, and powers CPU Cache; DRAM uses Capacitors + Transistors, needs constant refreshing, and is used as Main RAM.' },
      { type: 'Difference', q: 'How are EPROM and EEPROM erased?', a: 'EPROM is erased using Ultraviolet (UV) light (~40 mins); EEPROM is erased and reprogrammed using electrical charge.' },
      { type: 'Definition', q: 'What is Virtual Memory?', a: 'A memory management technique where the OS uses a portion of secondary storage (HDD/SSD) as an extension of RAM when physical RAM is full.' }
    ]
  },
  {
    id: 'secondary-hierarchy-units',
    chapterId: 'ch-3',
    title: 'Secondary Storage, Hierarchy & Memory Units',
    aliases: ['Secondary Storage', 'SSD', 'HDD', 'Optical Media', 'Memory Hierarchy', 'Memory Units', 'RAID'],
    summary: 'HDD, SSD (NVMe/NAND), Optical Discs (CD/DVD/Blu-ray), Speed Hierarchy & Bit to Geopbyte.',
    subtopics: ['Magnetic & Solid State', 'Optical & Cloud Storage', 'Memory Hierarchy & Units'],
    content: [
      {
        heading: 'Secondary Storage Media (Non-Volatile)',
        lead: 'Permanent storage devices categorized by Magnetic, Solid-State, Optical, and Cloud tech.',
        points: [
          { label: 'Sequential vs Direct Access', text: 'Magnetic Tape uses Sequential Access (read in order); HDD, SSD, CD/DVD, and Floppy use Direct/Random Access.' },
          { label: 'HDD & RAID', text: 'SATA replaced PATA interfaces. RAID (Redundant Array of Independent Disks) combines drives for backup & speed. 3.5-inch Floppy = 1.44 MB.' },
          { label: 'SSD (Solid State Drive)', text: 'Uses NAND Flash memory; lighter, faster, lower power than HDD. NVMe interface is much faster than SATA SSD.' },
          { label: 'Optical Media (120 mm)', text: 'CD (~700 MB, Red laser; writing = Burning), DVD (4.7–17 GB, Red laser), Blu-ray (25–128 GB, Blue laser).' },
          { label: 'Cloud & Network Storage', text: 'Google Drive (15 GB free), OneDrive, iCloud, Dropbox; enterprise: DAS, NAS, SAN.' }
        ]
      },
      {
        heading: 'Memory Speed Hierarchy & Units',
        lead: 'As you move down the hierarchy, speed & cost/bit decrease while storage capacity increases.',
        points: [
          { label: 'Fastest -> Slowest', text: 'Registers > Cache (L1 > L2 > L3) > SRAM > DRAM > ROM > SSD > HDD > Optical Disks > Magnetic Tape.' },
          { label: 'Base Units', text: '1 Bit (0 or 1, smallest) | 4 Bits = 1 Nibble | 8 Bits = 1 Byte.' },
          { label: '1024 Progression', text: 'Byte -> KB -> MB -> GB -> TB -> PB (Peta) -> EB (Exa) -> ZB (Zetta) -> YB (Yotta) -> Brontobyte -> Geopbyte (Highest).' },
          { label: 'Speed Notation', text: 'bps (lowercase b) = bits per second; Bps (uppercase B) = Bytes per second.' }
        ]
      }
    ],
    facts: [
      { type: 'Fact', q: 'Arrange computer memories from fastest to slowest.', a: 'Registers > Cache (L1, L2, L3) > SRAM > DRAM > ROM > SSD > HDD > Optical Disks > Magnetic Tape.' },
      { type: 'Formula', q: 'How many bits make 1 Nibble and 1 Byte, and what is the highest storage unit?', a: '4 Bits = 1 Nibble; 8 Bits = 1 Byte; Highest unit in the standard chart = Geopbyte (after Brontobyte).' },
      { type: 'Difference', q: 'Compare capacity and laser color of CD, DVD, and Blu-ray Disc.', a: 'CD: ~700 MB (Red laser) | DVD: 4.7–17 GB (Red laser) | Blu-ray: 25–128 GB (Blue laser).' }
    ]
  },

  // Chapter 4
  {
    id: 'encoding-schemes',
    chapterId: 'ch-4',
    title: 'Character Encoding Schemes',
    aliases: ['ASCII', 'Unicode', 'BCD', 'EBCDIC', 'ISCII', 'UTF-8'],
    summary: 'BCD, EBCDIC, ASCII (7-bit/8-bit), ISCII & Unicode (UTF-8/16/32).',
    subtopics: ['BCD & EBCDIC', 'ASCII Values', 'ISCII & Unicode'],
    content: [
      {
        heading: 'Standard Character Encoding Schemes',
        lead: 'Encoding maps letters, digits, and symbols into binary numbers computers can process.',
        table: {
          headers: ['Scheme', 'Full Form', 'Bit Size', 'Key Exam Fact'],
          rows: [
            ['BCD', 'Binary Coded Decimal', '4-bit / digit', 'Encodes each decimal digit 0–9 separately'],
            ['EBCDIC', 'Extended BCD Interchange Code', '8-bit', 'Developed by IBM for Mainframes'],
            ['ASCII', 'American Standard Code for Info Interchange', '7-bit / 8-bit', '7-bit = 128 chars; Extended 8-bit = 256 chars'],
            ['ISCII', 'Indian Script Code for Info Interchange', '8-bit', 'Govt. of India standard for Indian languages'],
            ['Unicode', 'Universal Code', 'UTF-8 / 16 / 32', 'Supports all global languages & emojis']
          ]
        },
        callout: 'Must-Memorize ASCII Decimal Values: Space = 32 | Digit "0" = 48 | Uppercase "A" = 65 | Lowercase "a" = 97.'
      }
    ],
    facts: [
      { type: 'Fact', q: 'What are the standard bit lengths and key decimal values (A, a, 0, Space) in ASCII?', a: 'Standard ASCII = 7-bit (128 chars), Extended = 8-bit (256 chars). A = 65, a = 97, 0 = 48, Space = 32.' },
      { type: 'Difference', q: 'How does Unicode differ from ASCII?', a: 'ASCII supports only 128/256 English/control characters (7/8-bit), whereas Unicode supports all global languages via UTF-8, UTF-16, and UTF-32.' }
    ]
  },
  {
    id: 'number-systems',
    chapterId: 'ch-4',
    title: 'Number Systems (Binary, Octal, Decimal, Hex)',
    aliases: ['Number Systems', 'Binary', 'Octal', 'Hexadecimal', 'Base 16'],
    summary: 'Bases, digit sets, bit groupings, and real-world CS applications of number systems.',
    subtopics: ['Base & Digit Ranges', 'Bit Grouping Rules', 'CS Applications'],
    content: [
      {
        heading: 'Four Core Number Systems',
        lead: 'Positional number systems defined by their Base (Radix).',
        table: {
          headers: ['System', 'Base', 'Digits Used', 'Bit Equivalence & CS Use'],
          rows: [
            ['Binary', '2', '0, 1', 'Native hardware language (On/Off circuits)'],
            ['Octal', '8', '0 to 7', '1 Octal digit = 3 Binary bits'],
            ['Decimal', '10', '0 to 9', 'Human-readable arithmetic & IPv4 octets'],
            ['Hexadecimal', '16', '0–9, A–F (A=10..F=15)', '1 Hex digit = 4 Binary bits; IPv6, MAC Address, CSS colors']
          ]
        }
      }
    ],
    facts: [
      { type: 'Formula', q: 'How many binary bits correspond to 1 Octal digit and 1 Hexadecimal digit?', a: '1 Octal digit = 3 Binary bits (2^3 = 8); 1 Hexadecimal digit = 4 Binary bits (2^4 = 16).' },
      { type: 'Fact', q: 'Where is the Hexadecimal number system primarily used in networking and computing?', a: 'IPv6 addresses, 48-bit MAC addresses, memory addresses, and web (CSS) color codes.' }
    ]
  },

  // Chapter 5
  {
    id: 'software-translators',
    chapterId: 'ch-5',
    title: 'Software Types, Licensing & Language Translators',
    aliases: ['System Software', 'Application Software', 'Utility Software', 'Compiler', 'Interpreter', 'Assembler', 'FOSS', 'Disk Defragmentation'],
    summary: 'System/App/Utility software, FOSS vs Proprietary, Linker/Loader & Compiler vs Interpreter.',
    subtopics: ['Software Categories', 'Language Translators', 'Software Licensing'],
    content: [
      {
        heading: 'System, Application & Utility Software',
        lead: 'Software is divided into three functional layers depending on whether it serves hardware, users, or maintenance.',
        points: [
          { label: 'System Software (Mandatory)', text: 'Operating Systems, Device Drivers (hardware-OS bridge), Linker (combines object modules), Loader (loads code into RAM), and Translators.' },
          { label: 'Application Software', text: 'End-user task programs: MS Word, MS Excel, MS PowerPoint, Web Browsers, Photoshop, Games.' },
          { label: 'Utility Software (System Health)', text: 'Antivirus, Firewall, Disk Cleanup, Compression, and Disk Defragmentation (rearranges scattered disk blocks contiguously for faster access).' }
        ]
      },
      {
        heading: 'Language Translators & Licensing Models',
        lead: 'Translators convert human-readable source code into machine-executable object code.',
        points: [
          { label: 'Assembler', text: 'Converts Assembly Language into Machine Language.' },
          { label: 'Interpreter vs Compiler', text: 'Interpreter translates High-Level code line-by-line (great for debugging); Compiler translates the whole program at once (faster execution). Debugger finds bugs.' },
          { label: 'FOSS (Free & Open Source)', text: 'Free to use + public source code (Linux, Python, LibreOffice, Mozilla Firefox).' },
          { label: 'Proprietary / Freeware / Shareware', text: 'Proprietary = paid & closed (MS Windows, Tally). Freeware = free & closed (Chrome, VLC). Shareware = free limited trial. Nagware = repeated upgrade pop-ups.' }
        ]
      }
    ],
    facts: [
      { type: 'Difference', q: 'What is the key difference between a Compiler and an Interpreter?', a: 'A Compiler translates the entire high-level program into machine code at once, whereas an Interpreter translates and executes it line-by-line.' },
      { type: 'Difference', q: 'Distinguish between FOSS, Freeware, and Shareware.', a: 'FOSS is free with public source code (Linux, Firefox); Freeware is free but closed-source (Chrome, VLC); Shareware is free only for a limited trial period.' }
    ]
  },
  {
    id: 'programming-languages',
    chapterId: 'ch-5',
    title: 'Programming Languages & Inventors',
    aliases: ['Programming Languages', 'FORTRAN', 'COBOL', 'LISP', 'HTML', 'Python', 'SQL'],
    summary: 'Low-level vs High-level languages, key inventors, and domain uses.',
    subtopics: ['Low-Level Languages', 'High-Level Languages', 'Web & Mobile Languages'],
    content: [
      {
        heading: 'Key Languages, Inventors & Exam Uses',
        lead: 'Low-level languages (Machine 0/1, Assembly by Kathleen Booth) sit close to hardware; High-level languages are human-readable.',
        table: {
          headers: ['Language', 'Full Form / Domain', 'Creator / Inventor'],
          rows: [
            ['FORTRAN', 'Formula Translation (Scientific)', 'John Backus'],
            ['LISP', 'List Processing (AI & Machine Learning)', 'John McCarthy'],
            ['COBOL', 'Common Business Oriented Language', 'Grace Hopper'],
            ['BASIC', 'Beginner’s All-Purpose Symbolic Instruction Code', 'Kemeny & Kurtz'],
            ['C / C++', 'System & Object-Oriented Programming', 'Dennis Ritchie / Bjarne Stroustrup'],
            ['Java / Python', 'Enterprise / General-purpose & AI', 'James Gosling / Guido van Rossum'],
            ['HTML / CSS / PHP', 'Web Structure / Styling / Dynamic Backend', 'Tim Berners-Lee (HTML)'],
            ['SQL / Kotlin / Swift', 'Databases / Android Apps / iOS Apps', 'IBM (SQL) / JetBrains / Apple']
          ]
        }
      }
    ],
    facts: [
      { type: 'Fact', q: 'Match FORTRAN, LISP, and COBOL with their full forms and primary uses.', a: 'FORTRAN (Formula Translation — scientific), LISP (List Processing — AI/ML), COBOL (Common Business Oriented Language — business).' }
    ]
  },
  {
    id: 'operating-systems',
    chapterId: 'ch-5',
    title: 'Operating Systems, Booting, UNIX & Linux',
    aliases: ['Operating System', 'Kernel', 'Shell', 'Cold Booting', 'Warm Booting', 'PCB', 'UNIX', 'Linux'],
    summary: 'Kernel vs Shell, Booting types, OS management functions, PCB, UNIX & Linux.',
    subtopics: ['Booting & OS Components', 'OS Functions & Types', 'UNIX & Linux'],
    content: [
      {
        heading: 'Booting, Kernel, Shell & PCB',
        lead: 'The Operating System acts as the intermediary between User, Application Software, and Hardware.',
        points: [
          { label: 'Cold vs Warm Booting', text: 'Booting loads OS from disk to RAM. Cold Booting starts a powered-off PC; Warm Booting restarts an already running PC.' },
          { label: 'Kernel (Heart of OS)', text: 'Always stays in memory and interacts directly with hardware (CPU, RAM, Device Drivers).' },
          { label: 'Shell', text: 'Command interpreter that takes user/application instructions and passes them to the Kernel.' },
          { label: 'PCB Dual Meaning', text: 'In OS: Process Control Block (tracks Process ID, state, program counter, registers). In Electronics: Printed Circuit Board.' }
        ]
      },
      {
        heading: 'Interfaces, UNIX & Linux',
        lead: 'OS manages Process, Memory (including Virtual Memory), Files, Devices, and Security.',
        points: [
          { label: 'User Interfaces', text: 'CUI/CLI (MS-DOS, UNIX — keyboard commands only), GUI (Windows, macOS — icons/mouse), Touch (Android/iOS), Voice (Siri, Cortana, Alexa).' },
          { label: 'UNIX (1969)', text: 'Created by Ken Thompson & Dennis Ritchie at Bell Labs in C & Assembly; multi-user, multitasking.' },
          { label: 'Linux', text: 'Open-source (FOSS) UNIX-like OS by Linus Torvalds. Popular distros: Ubuntu, Fedora, Red Hat, and Kali Linux (used for Ethical Hacking).' }
        ]
      }
    ],
    facts: [
      { type: 'Difference', q: 'What is the difference between Cold Booting and Warm Booting?', a: 'Cold Booting starts a completely powered-off computer; Warm Booting restarts a computer that is already running.' },
      { type: 'Difference', q: 'What is the difference between Kernel and Shell in an Operating System?', a: 'Kernel is the heart of the OS that stays in memory and interacts directly with hardware; Shell is the command interpreter that interfaces with the user.' }
    ]
  },

  // Chapter 6
  {
    id: 'windows-os-features',
    chapterId: 'ch-6',
    title: 'Windows OS Versions, Explorer & Power States',
    aliases: ['Windows OS', 'BitLocker', 'Recycle Bin', 'Sleep vs Hibernate', 'Quick Access', 'Taskbar'],
    summary: 'Windows evolution, File Explorer, Quick Access, BitLocker, and Sleep vs Hibernate.',
    subtopics: ['Windows Milestones', 'File Explorer & Security', 'Sleep vs Hibernate'],
    content: [
      {
        heading: 'Windows Evolution & Core Features',
        lead: 'Key milestones and built-in utilities frequently asked in SSC exams.',
        points: [
          { label: 'Version Milestones', text: 'Windows 95 introduced Start Menu & Taskbar; Windows 98 added Internet Explorer & FAT; Windows 10 (2015) introduced Cortana & Microsoft Edge; Windows 11 launched in 2021.' },
          { label: 'File Explorer & Quick Access', text: 'Launched via explorer.exe or Win + E. Quick Access pins frequently opened folders to the left navigation pane.' },
          { label: 'BitLocker', text: 'Built-in full-disk encryption feature in Windows to protect drives against unauthorized access.' }
        ]
      },
      {
        heading: 'Deletion & Power States',
        lead: 'High-yield differences between Delete modes and Sleep vs Hibernate.',
        points: [
          { label: 'Delete vs Shift + Delete', text: 'Delete or Ctrl + D moves items to Recycle Bin; Shift + Delete permanently deletes items bypassing the Recycle Bin.' },
          { label: 'Sleep Mode', text: 'Saves open work in RAM and enters very low-power mode for instant resume.' },
          { label: 'Hibernate Mode', text: 'Saves open session to the Hard Disk and powers off completely (ZERO power consumed).' }
        ],
        callout: 'Exam Favorite: Hibernate uses the least power (0 W) because it writes state to the Hard Disk and turns the PC off.'
      }
    ],
    facts: [
      { type: 'Difference', q: 'What is the difference between Sleep and Hibernate in Windows?', a: 'Sleep saves open work in RAM and consumes very low power; Hibernate saves work to the Hard Disk and shuts down completely using no power.' },
      { type: 'Confused', q: 'How does Shift + Delete differ from Delete?', a: 'Delete moves the file to the Recycle Bin; Shift + Delete permanently deletes the file bypassing the Recycle Bin.' }
    ]
  },
  {
    id: 'windows-shortcuts-cmd',
    chapterId: 'ch-6',
    title: 'Windows Shortcuts, CMD Commands & Extensions',
    aliases: ['CMD Commands', 'Windows Shortcuts', 'File Extensions', 'DLL'],
    summary: 'High-yield Windows shortcuts, Command Prompt utilities, and system file extensions.',
    subtopics: ['Windows Shortcuts', 'CMD Commands', 'System File Extensions'],
    content: [
      {
        heading: 'High-Yield Windows Shortcuts',
        lead: 'Most commonly tested Windows desktop & File Explorer shortcuts.',
        points: [
          { label: 'System Navigation', text: 'Win + E (File Explorer) | Win + R (Run Dialog) | Win + L (Lock PC) | Win + D (Show/Hide Desktop) | Win + I (Settings) | Win + Shift + S (Snipping Screenshot).' },
          { label: 'App & Window Control', text: 'Ctrl + Shift + Esc (Task Manager) | Alt + Tab (Switch Apps) | Alt + F4 (Close App) | Ctrl + Esc (Start Menu).' },
          { label: 'File Operations', text: 'F2 (Rename) | F3 / Ctrl + F (Search) | F5 (Refresh) | Alt + Enter (Properties) | Ctrl + Shift + N (New Folder) | Alt + F (File Tab).' }
        ]
      },
      {
        heading: 'CMD Commands & System File Extensions',
        lead: 'Essential Command Prompt commands and Windows extension meanings.',
        points: [
          { label: 'CMD Commands', text: 'DIR (list files), CD (change directory), CLS (clear screen), MKDIR / RMDIR (create/remove folder), DEL (delete file), IPCONFIG (IP/network details), PING (connectivity check), SYSTEMINFO, TASKLIST / TASKKILL.' },
          { label: 'System Extensions', text: '.exe (Executable), .dll (Dynamic Link Library), .sys (System), .drv (Driver), .bat (Batch), .lnk (Shortcut file), .tmp (Temporary), .txt (Notepad).' }
        ]
      }
    ],
    facts: [
      { type: 'Fact', q: 'What are the Windows shortcuts for Task Manager, Lock PC, and New Folder?', a: 'Task Manager: Ctrl + Shift + Esc | Lock PC: Win + L | New Folder: Ctrl + Shift + N.' },
      { type: 'Fact', q: 'What do the extensions .dll and .lnk represent in Windows?', a: '.dll = Dynamic Link Library; .lnk = Windows Shortcut file.' }
    ]
  },

  // Chapter 7
  {
    id: 'email-protocols',
    chapterId: 'ch-7',
    title: 'Email Architecture, CC/BCC & Protocols',
    aliases: ['Email', 'SMTP', 'POP3', 'IMAP', 'MIME', 'CC vs BCC'],
    summary: 'Ray Tomlinson, address format, CC vs BCC, folders & SMTP/POP3/IMAP/MIME.',
    subtopics: ['Email Structure & Folders', 'CC vs BCC', 'SMTP, POP3, IMAP & MIME'],
    content: [
      {
        heading: 'Email Structure, CC/BCC & Folders',
        lead: 'Ray Tomlinson (Father of Email) sent the first email in 1971 over ARPANET.',
        points: [
          { label: 'Format', text: 'username@domainname (e.g., user@gmail.com; .com is the Top-Level Domain).' },
          { label: 'CC vs BCC', text: 'CC (Carbon Copy) reveals all recipients to everyone; BCC (Blind Carbon Copy) hides BCC recipients from To and CC users.' },
          { label: 'Key Folders', text: 'Inbox (received), Sent (delivered), Outbox (failed/queued due to network error), Draft (incomplete/unsent), Spam (unwanted/junk), Trash (deleted).' }
        ]
      },
      {
        heading: 'Email Protocols & Default Ports',
        lead: 'Different protocols handle sending, downloading, syncing, and attachments.',
        table: {
          headers: ['Protocol', 'Full Form', 'Role', 'Default Port'],
          rows: [
            ['SMTP', 'Simple Mail Transfer Protocol', 'Sending emails', 'Port 25 (TLS: 587)'],
            ['POP3', 'Post Office Protocol v3', 'Receiving / Downloading emails', 'Port 110'],
            ['IMAP', 'Internet Message Access Protocol', 'Accessing & syncing emails on server', 'Port 143'],
            ['MIME', 'Multipurpose Internet Mail Extensions', 'Standard for email attachments', '—']
          ]
        }
      }
    ],
    facts: [
      { type: 'Difference', q: 'Compare SMTP, POP3, IMAP, and MIME with their default ports.', a: 'SMTP (Port 25): Sending | POP3 (Port 110): Receiving/downloading | IMAP (Port 143): Server-side access | MIME: Attachments standard.' },
      { type: 'Difference', q: 'What is the difference between Outbox and Drafts in Email?', a: 'Drafts hold incomplete/unsent emails saved by the user; Outbox holds emails that failed or are queued due to a network error.' }
    ]
  },

  // Chapter 8
  {
    id: 'internet-www-modem',
    chapterId: 'ch-8',
    title: 'Internet, WWW, Browsers & Data Communication',
    aliases: ['Internet', 'WWW', 'ARPANET', 'Modem', 'Simplex', 'Half Duplex', 'Full Duplex', 'Chrome Shortcuts'],
    summary: 'DARPA to Internet, Tim Berners-Lee, Modem Modulation, Simplex/Duplex & Browser Shortcuts.',
    subtopics: ['Internet & WWW History', 'Modem & Transmission Modes', 'Wireless Standards & Chrome Shortcuts'],
    content: [
      {
        heading: 'Internet, WWW & Modem',
        lead: 'Evolution from military research network (DARPA/ARPANET) to the global World Wide Web.',
        points: [
          { label: 'Timeline & Pioneers', text: 'DARPA -> ARPANET (1969) -> Internet (1983). Father of Internet: Vint Cerf (co-created TCP/IP). Tim Berners-Lee invented WWW (1989) & HTML (governed by W3C).' },
          { label: 'First Browsers & Search', text: 'First browser: WorldWideWeb (renamed Nexus). First graphical: Mosaic (1993). First text-based: Lynx. First search engine: Archie.' },
          { label: 'Modem (DAM / AD)', text: 'Modulation (DAM) = Digital -> Analog. Demodulation (AD) = Analog -> Digital.' }
        ]
      },
      {
        heading: 'Transmission Modes, IEEE Standards & Chrome Shortcuts',
        lead: 'How data flows across links and essential wireless standards.',
        points: [
          { label: 'Transmission Modes', text: 'Simplex = one-way (Radio, TV, Keyboard). Half Duplex = two-way, one at a time (Walkie-Talkie). Full Duplex = two-way simultaneously (Mobile call, Video call).' },
          { label: 'IEEE Standards', text: 'Ethernet LAN = IEEE 802.3 (RJ-45) | Wi-Fi / WLAN = IEEE 802.11 | WiMAX = IEEE 802.16 | Bluetooth = Piconet (10–100 m).' },
          { label: 'Chrome Shortcuts', text: 'Ctrl + T (New Tab) | Ctrl + W (Close Tab) | Ctrl + Shift + T (Reopen closed tab) | Ctrl + Shift + N (Incognito) | Ctrl + J (Downloads) | Ctrl + H (History) | F11 (Full Screen).' }
        ]
      }
    ],
    facts: [
      { type: 'Formula', q: 'How do Modulation and Demodulation work in a Modem?', a: 'Modulation (DAM) = Digital to Analog; Demodulation (AD) = Analog to Digital.' },
      { type: 'Fact', q: 'Match Ethernet, Wi-Fi (WLAN), and WiMAX with their IEEE standards.', a: 'Ethernet (LAN): IEEE 802.3 | Wi-Fi (WLAN): IEEE 802.11 | WiMAX: IEEE 802.16.' }
    ]
  },
  {
    id: 'topologies-osi-devices',
    chapterId: 'ch-8',
    title: 'Network Types, Topologies, OSI Model & Devices',
    aliases: ['OSI Model', 'TCP/IP Model', 'Topologies', 'Mesh Topology', 'Router', 'Switch', 'Gateway', 'Hub', 'Repeater'],
    summary: 'PAN/LAN/MAN/WAN, 5 Topologies, 7-Layer OSI Model & Networking Hardware.',
    subtopics: ['Network Types & Topologies', '7-Layer OSI Model', 'Networking Devices by Layer'],
    content: [
      {
        heading: 'Network Types & Topologies',
        lead: 'Physical and logical ways computers connect across personal, local, and global scales.',
        points: [
          { label: 'Network Scope', text: 'PAN (~30 ft, Bluetooth) < LAN (building/office) < MAN (city) < WAN (country/world). VPN creates an encrypted private tunnel over public internet.' },
          { label: 'Bus Topology', text: 'Single backbone cable (n + 1 cables); if the backbone fails, the entire network fails.' },
          { label: 'Ring & Star Topology', text: 'Ring connects nodes in a closed loop; Star connects all nodes to a central Hub/Switch.' },
          { label: 'Tree Topology', text: 'Hierarchical combination of Star + Bus topologies.' },
          { label: 'Mesh Topology', text: 'Every node connects to every other node: n(n - 1)/2 cables. Most reliable & fault-tolerant.' }
        ]
      },
      {
        heading: 'OSI Model (7 Layers) & Networking Devices',
        lead: 'The ISO OSI Reference Model standardizes network communication into 7 distinct layers (while TCP/IP uses 4 layers: Application, Transport, Internet, Network Access).',
        table: {
          headers: ['Layer #', 'OSI Layer Name', 'Key Role / Data Unit', 'Operating Devices'],
          rows: [
            ['Layer 7 (Top)', 'Application', 'User interface & network services (HTTP, SMTP, DNS)', 'Gateway, Firewall'],
            ['Layer 6', 'Presentation', 'Encryption, compression, data translation (SSL/TLS)', 'Gateway'],
            ['Layer 5', 'Session', 'Establishes, maintains & terminates sessions', 'Gateway'],
            ['Layer 4', 'Transport', 'End-to-end delivery & error recovery (TCP / UDP)', 'Gateway, Firewall'],
            ['Layer 3', 'Network', 'Logical addressing (IPv4/IPv6) & shortest-path routing', 'Router (uses IP)'],
            ['Layer 2', 'Data Link', 'Physical MAC addressing, framing & error detection', 'Switch (MAC), Bridge, NIC'],
            ['Layer 1 (Bottom)', 'Physical', 'Raw bit transmission over cables/waves', 'Hub, Repeater, Modem']
          ]
        },
        callout: 'Quick Mnemonic (Top -> Bottom): All People Seem To Need Data Processing (Application, Presentation, Session, Transport, Network, Data Link, Physical). Gateway operates across ALL layers as a protocol converter.'
      }
    ],
    facts: [
      { type: 'Formula', q: 'How many cables are required in a Mesh Topology with n nodes?', a: 'n(n - 1) / 2 cables. Mesh is the most reliable and fault-tolerant topology.' },
      { type: 'Concept', q: 'List the 7 layers of the OSI Model from Layer 1 (Bottom) to Layer 7 (Top).', a: '1. Physical -> 2. Data Link -> 3. Network -> 4. Transport -> 5. Session -> 6. Presentation -> 7. Application.' },
      { type: 'Difference', q: 'Which OSI layers do Hub, Switch, Router, and Gateway operate on?', a: 'Hub/Repeater: Layer 1 (Physical) | Switch/Bridge: Layer 2 (Data Link, MAC) | Router: Layer 3 (Network, IP) | Gateway: All Layers.' }
    ]
  },
  {
    id: 'protocols-ip-dns',
    chapterId: 'ch-8',
    title: 'Protocols, IPv4/IPv6, MAC, DNS & HTTP Errors',
    aliases: ['IPv4', 'IPv6', 'MAC Address', 'DNS', 'DHCP', 'HTTP', 'HTTPS', 'HTTP Error Codes'],
    summary: 'IPv4 vs IPv6, MAC Address, DNS/DHCP/ARP, Ports & HTTP 400–503 Error Codes.',
    subtopics: ['IPv4, IPv6 & MAC Addresses', 'Core Network Protocols', 'HTTP Status Codes'],
    content: [
      {
        heading: 'IPv4, IPv6 & MAC Addressing',
        lead: 'Every networked device relies on logical (IP) and physical (MAC) identifiers.',
        table: {
          headers: ['Address Type', 'Bit Length', 'Format / Notation', 'Layer / Purpose'],
          rows: [
            ['IPv4', '32-bit (4 bytes)', 'Decimal (4 octets, 0–255)', 'Network Layer (Logical)'],
            ['IPv6', '128-bit', 'Hexadecimal (8 groups)', 'Network Layer (Solves IPv4 exhaustion)'],
            ['MAC Address', '48-bit (6 bytes)', 'Hexadecimal', 'Data Link Layer (Permanent hardware ID)']
          ]
        }
      },
      {
        heading: 'Core Network Protocols & HTTP Error Codes',
        lead: 'Must-know ports, protocol responsibilities, and browser status codes.',
        points: [
          { label: 'Web & File Ports', text: 'HTTP (Port 80) | HTTPS (Port 443, SSL/TLS encrypted) | FTP (Port 20/21) | SSH (Port 22) | DNS (Port 53).' },
          { label: 'Address & Control Protocols', text: 'DNS (translates Domain Name -> IP; Paul Mockapetris), DHCP (auto-assigns IP), ARP (maps IP -> MAC), ICMP (ping & error reports), Telnet (unsecured remote login).' },
          { label: 'HTTP 4xx Client Errors', text: '400 (Bad Request) | 401 (Unauthorized) | 403 (Forbidden) | 404 (Page Not Found) | 408 (Request Timeout).' },
          { label: 'HTTP 5xx Server Errors', text: '502 (Bad Gateway) | 503 (Service Unavailable) | 504 (Gateway Timeout).' }
        ]
      }
    ],
    facts: [
      { type: 'Difference', q: 'Compare bit lengths and notations of IPv4, IPv6, and MAC Address.', a: 'IPv4: 32-bit Decimal | IPv6: 128-bit Hexadecimal | MAC Address: 48-bit (6 bytes) Hexadecimal.' },
      { type: 'Difference', q: 'What are the functions of DNS, DHCP, and ARP?', a: 'DNS translates domain names to IP addresses (Port 53); DHCP auto-assigns IP addresses; ARP maps an IP address to a physical MAC address.' }
    ]
  },

  // Chapter 9 — EXPANDED WITH CURRENT IMPACT OF AI
  {
    id: 'cybersecurity-malware',
    chapterId: 'ch-9',
    title: 'Cyber Security, Malware & Impact of AI',
    aliases: ['Cryptography', 'Malware', 'Virus', 'Worm', 'Trojan Horse', 'Ransomware', 'Firewall', 'DDoS', 'AI Cyber Security', 'Deepfake Phishing', 'Prompt Injection'],
    summary: 'Cryptography, Malware taxonomy, Firewall, and modern AI-Powered Cyber Attacks & Defenses.',
    subtopics: ['Cryptography & Firewall', 'Malware Taxonomy', 'AI-Powered Cyber Threats', 'AI in Cyber Defense'],
    content: [
      {
        heading: 'Cryptography & Network Firewalls',
        lead: 'Core mechanisms that protect confidentiality, integrity, and access control.',
        points: [
          { label: 'Encryption & Decryption', text: 'Converts readable Plaintext into coded Ciphertext (Encryption) and back to Plaintext (Decryption).' },
          { label: 'Symmetric vs Asymmetric Key', text: 'Symmetric uses a single shared key for both operations; Asymmetric uses two keys — Public Key (encrypt) and Private Key (decrypt, used in HTTPS/SSL).' },
          { label: 'Firewall', text: 'Hardware or software security barrier that inspects and filters incoming/outgoing network traffic to block unauthorized access.' }
        ]
      },
      {
        heading: 'Classic Malware Taxonomy',
        lead: 'Malware (Malicious Software) categories frequently tested in SSC Mains.',
        table: {
          headers: ['Malware Type', 'Core Behavior', 'Famous Examples / Facts'],
          rows: [
            ['Virus', 'Attaches to host files; corrupts/slows system', 'First Virus: Creeper | Boot Sector: Brain | First Antivirus: Reaper (1971)'],
            ['Worm', 'Self-replicates across networks without human action', 'ILOVEYOU, MyDoom'],
            ['Trojan Horse', 'Disguises itself as legitimate software to gain access', 'Fake cracks/installers'],
            ['Ransomware', 'Encrypts files and demands ransom to unlock', 'WannaCry, Petya, CryptoLocker'],
            ['Spyware & Keylogger', 'Secretly steals info / records keystrokes (passwords)', 'Use virtual keyboard for banking'],
            ['Rootkit / Adware / Botnet', 'Hidden admin control / Unwanted ads / DDoS traffic floods', 'Botnets power DDoS attacks']
          ]
        }
      },
      {
        heading: 'Current Impact of AI: AI-Powered Cyber Threats',
        lead: 'Generative AI and autonomous agents have dramatically lowered the barrier for sophisticated cyberattacks.',
        points: [
          { label: 'Hyper-Personalized Phishing & Deepfakes', text: 'Attackers use LLMs to craft flawless, context-aware spear-phishing emails and AI voice/video cloning (vishing/deepfakes) to impersonate executives, bank officials, or family members.' },
          { label: 'Polymorphic AI Malware', text: 'AI-driven malware dynamically rewrites its own code signature on every infection, making traditional signature-based Antivirus detection obsolete.' },
          { label: 'Automated Vulnerability Exploitation', text: 'AI agents rapidly scan public servers to discover and weaponize zero-day bugs and legacy web flaws (such as unpatched PHP/CMS vulnerabilities) at machine speed.' },
          { label: 'Attacks on AI Models Themselves', text: 'Prompt Injection (tricking an LLM into bypassing safety rules or leaking data) and Data Poisoning (corrupting training datasets to create hidden backdoors).' }
        ],
        callout: '2025–2026 Shift: Traditional signature-based antivirus cannot catch AI-generated polymorphic malware — modern defense relies on behavioral AI monitoring.'
      },
      {
        heading: 'AI in Cyber Defense & Modern Governance',
        lead: 'Defenders increasingly deploy AI to match the speed and scale of automated threats.',
        points: [
          { label: 'Autonomous SIEM & SOAR', text: 'AI correlates millions of security logs in real time to detect subtle intrusions and automatically isolate compromised endpoints.' },
          { label: 'Behavioral Anomaly Detection (UEBA)', text: 'User & Entity Behavior Analytics learns normal login times, locations, and access patterns to flag hijacked accounts even when valid passwords are used.' },
          { label: 'Automated Patching & Red-Teaming', text: 'AI code scanners identify insecure legacy code and suggest patches before attackers exploit them.' },
          { label: 'Zero Trust & National Defense', text: 'Zero Trust ("Never Trust, Always Verify" + Multi-Factor Authentication) combined with advisories from CERT-In (Indian Computer Emergency Response Team) forms the backbone of modern resilience.' }
        ]
      }
    ],
    facts: [
      { type: 'Difference', q: 'How does a Computer Worm differ from a Virus and a Trojan Horse?', a: 'A Virus attaches to host files; a Worm self-replicates across networks without human intervention; a Trojan Horse disguises itself as legitimate software.' },
      { type: 'Difference', q: 'How do Symmetric and Asymmetric Cryptography differ?', a: 'Symmetric uses a single shared key for both encryption and decryption; Asymmetric uses a Public Key to encrypt and a Private Key to decrypt.' },
      { type: 'Concept', q: 'What is Polymorphic AI Malware and why does it evade classic antivirus?', a: 'It uses AI to dynamically rewrite its own code signature on every infection, bypassing static signature-based antivirus scanners.' },
      { type: 'Definition', q: 'What are Prompt Injection and Data Poisoning in AI Security?', a: 'Prompt Injection tricks an LLM into ignoring safety rules or leaking sensitive data; Data Poisoning injects malicious data into training sets to corrupt model behavior.' },
      { type: 'Concept', q: 'What is the Zero Trust security model?', a: 'A modern cybersecurity principle of "Never Trust, Always Verify" requiring continuous authentication, MFA, and least-privilege access for every user and device.' }
    ]
  },

  // Chapter 10
  {
    id: 'ms-word-basics-formatting',
    chapterId: 'ch-10',
    title: 'MS Word: Interface, Formatting & Paragraph Tools',
    aliases: ['MS Word', 'Format Painter', 'Change Case', 'Hanging Indent', 'Drop Cap', 'Gutter Margin'],
    summary: 'Extensions, Zoom, Font sizes, Change Case, Subscript/Superscript, Indents & Alignments.',
    subtopics: ['Word Basics & Limits', 'Font & Clipboard Tools', 'Paragraph & Layout'],
    content: [
      {
        heading: 'Word Basics, Fonts & Clipboard',
        lead: 'Developed by Charles Simonyi & Richard Brodie; launched via Run command winword.',
        points: [
          { label: 'Files, Zoom & Views', text: 'Default name: Document1 | Extensions: .docx (2007+), .doc (2003), .dotx (Template). Zoom: 10%–500% (Default 100%). Default view: Print Layout.' },
          { label: 'Font Limits', text: 'Default: Calibri, 11 pt | Dropdown: 8–72 pt | Overall: 1–1638 pt (72 pt = 1 inch).' },
          { label: 'Text Tools', text: 'Change Case (Shift + F3) cycles Sentence, lowercase, UPPERCASE, etc. Subscript (Ctrl + =) | Superscript (Ctrl + Shift + +) | Font Dialog (Ctrl + D).' },
          { label: 'Clipboard Extras', text: 'Format Painter copies formatting (Ctrl + Shift + C / V; double-click for multiple uses). Paste Special = Ctrl + Alt + V.' }
        ]
      },
      {
        heading: 'Paragraphs, Drop Cap & Page Layout',
        lead: 'Alignment, spacing, and page setup rules tested regularly in SSC Mains.',
        points: [
          { label: 'Alignments', text: 'Left (Ctrl + L, Default) | Center (Ctrl + E) | Right (Ctrl + R) | Justify (Ctrl + J).' },
          { label: 'Line Spacing & Indents', text: 'Default spacing: 1.15 | Single (Ctrl + 1), Double (Ctrl + 2), 1.5 (Ctrl + 5). Hanging Indent (Ctrl + T) indents all lines except the first. Clear text formatting: Ctrl + Space; clear paragraph formatting: Ctrl + Q.' },
          { label: 'Drop Cap & Gutter Margin', text: 'Drop Cap (Insert tab): Default 3 lines, Max 10 lines. Gutter Margin adds extra space (Left/Top; default Left) for book binding. Default Orientation: Portrait.' }
        ]
      }
    ],
    facts: [
      { type: 'Fact', q: 'What are the Zoom range, Dropdown font size range, and Overall font size range in MS Word?', a: 'Zoom: 10% to 500% (Default 100%) | Dropdown Font: 8–72 pt | Overall Font: 1–1638 pt.' },
      { type: 'Definition', q: 'What is Gutter Margin and what is Hanging Indent in MS Word?', a: 'Gutter Margin adds extra blank space (Left/Top) for book binding; Hanging Indent (Ctrl+T) indents every line of a paragraph except the first.' }
    ]
  },
  {
    id: 'ms-word-tabs-shortcuts',
    chapterId: 'ch-10',
    title: 'MS Word: Tables, Mail Merge, Review & Shortcuts',
    aliases: ['Mail Merge', 'Track Changes', 'Word Shortcuts', 'Footnote', 'Endnote', 'Macros'],
    summary: 'Table limits, Footnote vs Endnote, Mail Merge, Spelling/Thesaurus, Track Changes & Shortcuts.',
    subtopics: ['Insert & References', 'Review & View Tabs', 'High-Yield Word Shortcuts'],
    content: [
      {
        heading: 'Tables, References, Mailings & Review',
        lead: 'Advanced Word tabs for structured documents, collaboration, and automation.',
        points: [
          { label: 'Tables & Links', text: 'Max 63 columns & 32,767 rows. Hyperlink (Ctrl + K) | Bookmark (Ctrl + Shift + F5) | Comment (Ctrl + Alt + M).' },
          { label: 'Footnote vs Endnote', text: 'Footnote (Ctrl + Alt + F) appears at the bottom of the current page; Endnote (Ctrl + Alt + D) appears at the very end of the document.' },
          { label: 'Mail Merge & Track Changes', text: 'Mail Merge (Mailings tab) sends bulk personalized letters/emails. Track Changes (Review tab) records every edit made by reviewers.' },
          { label: 'Proofing & Macros', text: 'Spelling & Grammar (F7: Red wavy = spelling, Blue wavy = grammar) | Thesaurus (Shift + F7) | Word Count (Ctrl + Shift + G) | Macros (Alt + F8, View tab).' }
        ]
      },
      {
        heading: 'Essential Navigation & Mouse Shortcuts',
        lead: 'High-frequency shortcut keys for rapid editing.',
        points: [
          { label: 'Breaks & Preview', text: 'Line Break (same paragraph): Shift + Enter | Page Break: Ctrl + Enter | Print Preview: Ctrl + F2 | Save As: F12 | Repeat Last Action: F4.' },
          { label: 'Word Deletion & Mouse', text: 'Delete 1 word left: Ctrl + Backspace | Delete 1 word right: Ctrl + Delete. Mouse: Double-click = Word | Triple-click = Paragraph | Ctrl + Click = Sentence.' }
        ]
      }
    ],
    facts: [
      { type: 'Difference', q: 'What is the difference between a Footnote and an Endnote in MS Word?', a: 'A Footnote (Ctrl+Alt+F) appears at the bottom of the current page; an Endnote (Ctrl+Alt+D) appears at the very end of the document.' },
      { type: 'Fact', q: 'What are the shortcuts for Spelling & Grammar, Thesaurus, Hyperlink, and Print Preview in MS Word?', a: 'Spelling: F7 | Thesaurus: Shift+F7 | Hyperlink: Ctrl+K | Print Preview: Ctrl+F2.' }
    ]
  },

  // Chapter 11
  {
    id: 'ms-excel-basics-refs',
    chapterId: 'ch-11',
    title: 'MS Excel: Limits, Alignment & Cell Referencing',
    aliases: ['MS Excel', 'Cell Referencing', 'Relative Reference', 'Absolute Reference', 'Mixed Reference', 'Formula Bar'],
    summary: 'Workbook limits (1,048,576 x 16,384), default alignments, and Relative/Absolute/Mixed references.',
    subtopics: ['Workbook & Sheet Limits', 'Default Alignments', 'Cell Referencing'],
    content: [
      {
        heading: 'Excel Basics & Worksheet Limits',
        lead: 'Run command: excel | Default file name: Book1 | Extensions: .xlsx (2007+), .xls (2003), .xlsm (Macros).',
        points: [
          { label: 'Sheet Dimensions (2007+)', text: '1,048,576 rows (2^20) x 16,384 columns (2^14, A to XFD). Excel 2003 had 65,536 rows x 256 columns (A to IV).' },
          { label: 'Zoom & Bars', text: 'Zoom: 10%–400%. Name Box shows the active cell address; Formula Bar (fx) displays/edits the underlying formula.' },
          { label: 'Default Alignments', text: 'Text -> Left | Numbers & Dates -> Right | Logical (TRUE/FALSE) & Errors -> Center.' }
        ]
      },
      {
        heading: 'Cell Referencing ($ Toggle via F4)',
        lead: 'Controls how cell addresses behave when formulas are copied across rows or columns.',
        table: {
          headers: ['Reference Type', 'Example', 'Behavior When Copied'],
          rows: [
            ['Relative (Default)', 'A1', 'Both row and column adjust relative to new cell'],
            ['Absolute', '$A$1', 'Both column and row stay permanently locked'],
            ['Mixed', '$A1 or A$1', 'Locks only the column ($A1) or only the row (A$1)']
          ]
        }
      }
    ],
    facts: [
      { type: 'Fact', q: 'How many rows and columns exist in MS Excel (2007 and later)?', a: '1,048,576 rows (2^20) and 16,384 columns (2^14, A to XFD).' },
      { type: 'Difference', q: 'What are the default cell alignments for Text, Numbers, and Logical values in Excel?', a: 'Text -> Left | Numbers & Dates -> Right | Logical (TRUE/FALSE) & Errors -> Center.' }
    ]
  },
  {
    id: 'ms-excel-formulas-errors',
    chapterId: 'ch-11',
    title: 'MS Excel: Formulas, Functions, Errors & Shortcuts',
    aliases: ['Excel Formulas', 'Excel Errors', 'VLOOKUP', 'COUNT vs COUNTA', 'Pivot Table', 'Freeze Panes'],
    summary: 'SUM/COUNT/FLOOR/CEILING/VLOOKUP, #DIV/0! to ##### errors, Pivot Tables & shortcuts.',
    subtopics: ['High-Yield Functions', 'Common Excel Errors', 'Features & Shortcuts'],
    content: [
      {
        heading: 'Core Functions & Operator Precedence',
        lead: 'Every formula starts with =. Precedence order: () -> ^ -> * / -> + -.',
        points: [
          { label: 'Counting Functions', text: 'COUNT() counts numbers only | COUNTA() counts all non-empty cells | COUNTBLANK() counts empty cells | COUNTIF(range, criteria).' },
          { label: 'Math & Rounding', text: 'MOD(10,3) = 1 | FLOOR(14,4) = 12 (rounds down) | CEILING(14,4) = 16 (rounds up) | ROUND(12.345,2) = 12.35 | POWER(2,3) = 8.' },
          { label: 'Text, Lookup & Date', text: 'LEN() counts chars incl. spaces | TRIM() removes extra spaces | VLOOKUP / HLOOKUP | TODAY() = date only vs NOW() = date + time.' }
        ]
      },
      {
        heading: 'Common Excel Errors & Shortcuts',
        lead: 'Know every error code and high-yield keyboard shortcut cold.',
        table: {
          headers: ['Error Code', 'Cause / Meaning'],
          rows: [
            ['#DIV/0!', 'Dividing by zero or an empty cell'],
            ['#NAME?', 'Misspelled function name (e.g., =SUMA(A1:A5))'],
            ['#VALUE!', 'Wrong data type (e.g., adding text to a number)'],
            ['#REF!', 'Invalid/deleted cell reference'],
            ['#N/A', 'Value not found (common in VLOOKUP)'],
            ['#NUM!', 'Invalid numeric operation (e.g., =SQRT(-4))'],
            ['#####', 'Column width is too narrow to display the value']
          ]
        },
        callout: 'Top Shortcuts: F2 (Edit cell) | F4 (Toggle $) | Alt + = (AutoSum) | Alt + Enter (New line in cell) | Ctrl + Space (Select Column) | Shift + Space (Select Row) | Ctrl + ; (Date) | Ctrl + Shift + ; (Time) | Ctrl + ~ (Show Formulas) | Shift + F11 (New Sheet).'
      }
    ],
    facts: [
      { type: 'Difference', q: 'What is the difference between COUNT(), COUNTA(), and COUNTBLANK() in Excel?', a: 'COUNT() counts numbers only; COUNTA() counts all non-empty cells (numbers + text); COUNTBLANK() counts empty cells.' },
      { type: 'Confused', q: 'What do #NAME?, #VALUE!, #REF!, and ##### errors indicate in Excel?', a: '#NAME? = misspelled function; #VALUE! = wrong data type; #REF! = deleted reference; ##### = column width too narrow.' },
      { type: 'Formula', q: 'What is the output of =FLOOR(14, 4), =CEILING(14, 4), and =MOD(10, 3)?', a: 'FLOOR(14, 4) = 12 | CEILING(14, 4) = 16 | MOD(10, 3) = 1.' }
    ]
  },

  // Chapter 12
  {
    id: 'ms-powerpoint-views-effects',
    chapterId: 'ch-12',
    title: 'MS PowerPoint: Views, Slide Master & Effects',
    aliases: ['MS PowerPoint', 'Slide Master', 'Slide Sorter', 'Transition', 'Animation', 'Handouts'],
    summary: 'Extensions (.pptx/.ppsx), 7 Views, Slide Master, Transition vs Animation & Shortcuts.',
    subtopics: ['Basics & Presentation Views', 'Transition vs Animation', 'PowerPoint Shortcuts'],
    content: [
      {
        heading: 'Basics, Views & Slide Master',
        lead: 'Run command: powerpnt | Default name: Presentation1 | Default orientation: Landscape (16:9).',
        points: [
          { label: 'Extensions & Zoom', text: '.pptx (2007+), .ppsx (PowerPoint Show — opens directly in slideshow), .potx (Template). Zoom: 10%–400%.' },
          { label: 'Key Views', text: 'Normal (default editing), Slide Sorter (thumbnails for rearranging), Notes Page (speaker notes), Outline (text-only), Reading View, Slide Show (full-screen).' },
          { label: 'Slide Master & Handouts', text: 'Slide Master controls uniform theme, fonts, logos, and footers across all slides. Handouts with 3 slides/page include blank lines for audience notes.' }
        ]
      },
      {
        heading: 'Transition vs Animation & Shortcuts',
        lead: 'One of the most frequently tested distinctions in MS PowerPoint.',
        points: [
          { label: 'Transition (Between Slides)', text: 'Visual effect applied when moving from one slide to the next (Transitions tab).' },
          { label: 'Animation (Inside a Slide)', text: 'Visual effect applied to individual text/objects inside a slide (4 types: Entrance, Emphasis, Exit, Motion Paths).' },
          { label: 'Essential Shortcuts', text: 'Ctrl + M (Insert New Slide) | Ctrl + D (Duplicate) | F5 (Start from Beginning) | Shift + F5 (Start from Current Slide) | Esc (End Show) | B / W (Black/White screen) | Ctrl + P (Pen) | Ctrl + L (Laser Pointer) | E (Erase).' }
        ]
      }
    ],
    facts: [
      { type: 'Difference', q: 'What is the difference between Transition and Animation in MS PowerPoint?', a: 'Transition applies between slides when advancing; Animation applies to individual objects/text inside a slide (Entrance, Emphasis, Exit, Motion Paths).' },
      { type: 'Fact', q: 'What are the PowerPoint shortcuts for New Slide, Start from Beginning, and Start from Current Slide?', a: 'New Slide: Ctrl + M | Start from Beginning: F5 | Start from Current Slide: Shift + F5.' }
    ]
  },
  {
    id: 'office-suite-comparison',
    chapterId: 'ch-12',
    title: 'MS Office vs LibreOffice vs Zoho Equivalents',
    aliases: ['LibreOffice', 'Zoho', 'Office Equivalents', 'File Extensions Comparison'],
    summary: 'Cross-suite comparison of Word/Excel/PowerPoint equivalents, default names & zoom limits.',
    subtopics: ['Suite Equivalents', 'Default File Names & Zoom', 'OpenDocument Extensions'],
    content: [
      {
        heading: 'Cross-Suite Quick Comparison',
        lead: 'LibreOffice is Free & Open Source (FOSS), while MS Office is Proprietary.',
        table: {
          headers: ['Task', 'MS Office (Ext)', 'LibreOffice (Ext)', 'Zoho', 'Default Name / Zoom'],
          rows: [
            ['Word Processing', 'MS Word (.docx)', 'Writer (.odt)', 'Writer', 'Document1 | 10%–500%'],
            ['Spreadsheet', 'MS Excel (.xlsx)', 'Calc (.ods)', 'Sheet', 'Book1 | 10%–400%'],
            ['Presentation', 'MS PowerPoint (.pptx)', 'Impress (.odp)', 'Show', 'Presentation1 | 10%–400%'],
            ['Database', 'MS Access (.accdb)', 'Base (.odb)', 'Creator', 'Relational DBMS']
          ]
        }
      }
    ],
    facts: [
      { type: 'Difference', q: 'What are the LibreOffice equivalents and file extensions for MS Word, MS Excel, and MS PowerPoint?', a: 'Word -> Writer (.odt) | Excel -> Calc (.ods) | PowerPoint -> Impress (.odp).' }
    ]
  }
];

export const CHAPTER_MAP = Object.fromEntries(CHAPTERS.map((c) => [c.id, c]));
export const TOPIC_MAP = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
