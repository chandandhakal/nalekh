export const expandedSources={
 cpu:'https://openstax.org/books/introduction-computer-science/pages/5-1-computer-systems-organization',
 bits:'https://openstax.org/books/introduction-computer-science/pages/5-3-machine-level-information-representation',
 translate:'https://openstax.org/books/introduction-computer-science/pages/4-1-models-of-computation',
 os:'https://www.ibm.com/think/topics/operating-systems',
 netcore:'https://learn.microsoft.com/en-us/windows-server/networking/core-network-guide/core-network-guide',
 switching:'https://www.cisco.com/site/us/en/learn/topics/small-business/network-switch-how.html'
}
export const expandedQuestions=[]
function add(topic,src,rows){
 for(const line of rows.trim().split('\n')){
  const [question,choices,explanation,skill]=line.split('~'),options=choices.split('|')
  expandedQuestions.push({id:src+'-'+question,topic,src,question,answer:options[0],options,explanation:options[0]+'. '+explanation,skill})
 }
}
add(2,'cpu',`
Which CPU unit carries out arithmetic and logical operations?~ALU|Scanner|Power supply|Display panel~ALU performs calculations and comparisons during execution.~CPU
Which CPU storage holds an instruction or intermediate value temporarily?~Register|Printer tray|Optical disc|Monitor frame~Registers are small storage locations within the processor.~CPU
In the instruction cycle, which action normally comes before decoding?~Fetching the instruction|Printing the result|Deleting the program|Closing the application~The instruction must be brought from memory before it can be decoded.~CPU
What happens during instruction decoding?~The processor identifies the operation to perform|A document is encrypted|A scanner reads paper|A monitor changes brightness~Decoding interprets the fetched machine instruction.~CPU
What does one byte contain?~8 bits|4 bits|16 bits|64 bits~A byte is an eight-bit unit.~Data representation
What values can a single bit hold?~0 or 1|0 through 9|A through Z|Any decimal fraction~Binary storage has two states per bit.~Data representation
A keyboard is used primarily to do which task?~Supply input|Permanently archive files|Display output|Generate mains electricity~Key presses provide information to the computer.~Input/output
Which operation is an example of output?~Displaying a calculated balance|Typing an amount|Scanning a receipt|Clicking a checkbox~The computer presents the result to a person.~Input/output
Why does an application use main memory while running?~To access working instructions and data faster than disk storage|To replace its monitor|To prevent every power failure|To avoid any CPU instructions~The processor accesses working data from memory.~Memory
Which term is another name for the CPU in this context?~Processor|Worksheet|Directory|Display~The processor executes program instructions.~CPU
`)
add(2,'bits',`
What is the base of the binary number system?~2|8|10|16~Binary place values are powers of two.~Number systems
What is the base of the decimal number system?~10|2|8|16~Decimal positions are powers of ten.~Number systems
An unsigned 4-bit number can represent how many distinct values?~16|4|8|32~Four bits have 2 × 2 × 2 × 2 combinations.~Number systems
What is the largest unsigned value stored in 8 bits?~255|256|128|127~The values run from zero through 2^8 minus one.~Number systems
What is binary 1011 in decimal?~11|9|10|13~8 + 0 + 2 + 1 equals 11.~Number systems
What is decimal 13 in binary?~1101|1011|1110|1001~13 is 8 + 4 + 1.~Number systems
What is the decimal value of hexadecimal A?~10|11|12|16~Hexadecimal uses A through F for values ten through fifteen.~Number systems
How many binary digits correspond to one hexadecimal digit?~4|2|8|16~Sixteen hexadecimal values correspond to 2^4 binary combinations.~Number systems
Which encoding standard is designed to represent characters across many writing systems?~Unicode|A single printer font size|A file permission bit|An RGB channel~Unicode assigns character identities across scripts.~Character encoding
How many character codes are in the original 7-bit ASCII set?~128|64|256|1024~Seven bits provide 2^7 codes. Extended eight-bit encodings are separate.~Character encoding
What does the same bit pattern require before it can be interpreted correctly?~An agreed representation or data type|A larger screen only|A different mouse only|A paper printout~The encoding determines whether bits describe a number, character or other data.~Data representation
What operation produces the one’s complement of a bit string?~Flip each 0 to 1 and each 1 to 0|Append a zero only|Reverse the order only|Remove its first bit~Each individual bit is inverted.~Number systems
How is the two’s complement of a fixed-width bit pattern formed?~Invert the bits and add one|Invert the bits and subtract one|Append two zeroes|Swap only the first and last bits~Keep the original bit width when carrying out the operation.~Number systems
`)
add(2,'translate',`
Which representation can the processor execute directly?~Machine instructions|A flowchart drawing|Untranslated English prose|A handwritten algorithm~Other program representations must ultimately be translated or interpreted for execution.~Programming languages
What is the main purpose of a compiler?~Translate a program to a target representation|Increase monitor size|Scan printed images|Supply power~Compilation transforms a source program for another execution form.~Programming languages
Why use a high-level programming language?~To express computation with abstractions easier for people to work with|To eliminate all possible mistakes|To make every instruction handwritten|To prevent translation~Higher-level descriptions reduce the need to manage every machine detail.~Programming languages
What does an algorithm describe?~A procedure for solving a problem|Only a physical keyboard|Only a display cable|Only a folder icon~An algorithm expresses a sequence of computational steps.~Algorithms
`)
add(3,'os',`
Which software allocates CPU time and memory to programs?~Operating system|Spreadsheet document|JPEG image|Printer paper~The OS manages shared computer resources.~OS functions
Which is a graphical user interface action?~Selecting an icon with a pointer|Typing only a shell command|Moving a physical cable|Changing a paper cartridge~A GUI exposes visual controls such as icons and windows.~Interfaces
Which interaction is characteristic of a command-line interface?~Entering textual commands at a prompt|Choosing only printed menu cards|Pointing at a paper image|Moving a scanner lid~A CLI accepts commands written as text.~Interfaces
What is the kernel’s role?~Manage core system operations and access to hardware|Store only presentation themes|Print all documents automatically|Replace the entire physical computer~The kernel is a central OS component.~OS components
Which OS component decides which ready process gets CPU time?~Scheduler|Slide transition|Page footer|Font file~Scheduling distributes processor time among processes.~Process management
What is the purpose of memory management?~Allocate and track memory used by programs|Generate all user passwords|Print receipts automatically|Design the motherboard~The OS coordinates programs’ memory use.~Memory management
What is multitasking?~Managing execution of more than one task over time|Using only one file forever|Removing every background service|Requiring several monitors~Scheduling allows multiple tasks to make progress.~Process management
What does a file system organize?~Files and directories on storage|Only the physical keyboard keys|Only the CPU fan speed|Only network cabling~A file system provides storage organization and access.~File management
Which is an operating system rather than a document?~Linux|A receipt PDF|A tax worksheet|A photograph~Linux is used in systems such as servers and desktop computers.~OS types
What is a central purpose of access permissions?~Restrict which users can perform which operations|Guarantee hardware never fails|Replace all backups|Make every file public~The system uses permissions to enforce allowed access.~OS security
A program needs to communicate with a printer. Which OS function is directly involved?~Input/output management|Changing the national calendar|Page proofreading only|Converting all data to audio~I/O management coordinates device operations.~Device management
What does a real-time operating system emphasize?~Predictable response within required deadlines|The largest wallpaper collection|Unlimited disk capacity|No scheduling at all~Timing requirements are central to real-time workloads.~OS types
What is an OS process in ordinary usage?~A running instance of a program|A blank sheet of paper|A monitor cable|A font size~The OS tracks resources and execution for running programs.~Process management
Why monitor system performance?~To identify resource use and bottlenecks|To ensure every password is shared|To remove all file permissions|To make backups unnecessary~CPU and memory observations help diagnose slow operation.~System tools
`)
add(9,'netcore',`
Which network service resolves domain names to IP addresses?~DNS|A paper filing index|A monitor driver|A printer cartridge~DNS supports name resolution.~DNS
Which service can automatically lease an IP address to a client?~DHCP|HTML|A font manager|A disk defragmenter~DHCP supplies host network configuration.~DHCP
What is the main role of a router between subnets?~Forward traffic between networks|Format every worksheet|Translate all text to Nepali|Replace every host’s RAM~Routing connects different IP network segments.~Devices
Which DHCP information helps a client reach other networks?~Default gateway|Paper size|Screen refresh rate|Keyboard layout~The gateway is the next hop for destinations outside the local subnet.~IP addressing
Why configure an address statically for an important server in the documented design?~To give it a predictable address|To remove the need for any security|To ensure it can never fail|To avoid all network cables~Stable addressing helps clients and administrators locate infrastructure.~IP addressing
If IP connectivity works but a hostname lookup fails, which service should be investigated first?~DNS|The paper tray|The slide master|The text cursor~The specific failure concerns name resolution.~Troubleshooting
What administrative task does DHCP reduce?~Manually configuring each client’s IP settings|Proofreading every letter|Replacing every monitor|Building all reports~A DHCP server distributes configuration centrally.~DHCP
Two subnets are separated by a router. Why may DHCP forwarding be needed in this design?~To relay client requests to a DHCP server on another subnet|To alter the page margins|To encrypt every printed document|To replace all user accounts~A relay permits DHCP communication across the routing boundary.~DHCP
Which of these is a network configuration value?~Subnet mask|Font weight|Paper orientation|Slide duration~The mask identifies the network portion of an IPv4 address.~IP addressing
`)
add(9,'switching',`
Which device commonly connects several wired devices within a LAN?~Network switch|Flatbed scanner|Plotter|UPS~A switch provides multiple ports for local network devices.~Devices
Which switch type provides configurable network controls?~Managed switch|Unmanaged switch with no configuration|Paper switch diagram|Printer tray~Managed switches offer configurable features and controls.~Switching
Which switch type is intended for basic plug-and-play connectivity?~Unmanaged switch|A managed-only configuration console|A scanner|A spreadsheet~An unmanaged switch is designed to work without configuration.~Devices
What is a LAN?~A network serving a limited local area|A document heading|A printer-only language|An optical storage standard~An office network is a common LAN example.~Network types
An office runs out of wired connection ports. Which device can extend its local connections?~Ethernet switch|New keyboard|Document scanner|Webcam~A suitable switch adds connection ports to the LAN.~Network design
`)
Object.assign(expandedSources,{
 management:'https://openstax.org/books/introduction-business/pages/6-1-the-role-of-management',
 effects:'https://support.microsoft.com/en-us/powerpoint/the-difference-between-animations-and-transitions',
 timing:'https://support.microsoft.com/en-us/powerpoint/training/animate-text-or-objects',
 recovery:'https://support.microsoft.com/en-us/windows/experience/backup-recovery/backup-restore-and-recovery-in-windows'
})
add(1,'management',`
लक्ष्य तय गरी त्यसलाई पूरा गर्ने उपाय छनोट गर्नु कुन व्यवस्थापकीय कार्य हो?~योजना बनाउने|नियन्त्रण गर्ने|अभिलेख नष्ट गर्ने|नतिजा लुकाउने~योजनाले उद्देश्य र पुग्ने बाटो निर्धारण गर्छ।~Management functions
काम, पद र स्रोतको बाँडफाँट मुख्यतः कुन कार्यमा पर्छ?~सङ्गठन गर्ने|केवल अनुगमन गर्ने|केवल नारा बनाउने|केवल उजुरी सुन्ने~सङ्गठनले योजना कार्यान्वयनका लागि काम र स्रोत मिलाउँछ।~Management functions
कर्मचारीलाई मार्गदर्शन र उत्प्रेरणा दिनु कुन कार्यसँग नजिक छ?~नेतृत्व गर्ने|फाइल मेटाउने|लेखा बन्द गर्ने|भण्डार गणना गर्ने~नेतृत्वले मानिसलाई लक्ष्यतर्फ काम गर्न सहयोग गर्छ।~Leadership
वास्तविक उपलब्धि मापदण्डसँग तुलना गरी सुधार गर्नु कुन कार्य हो?~नियन्त्रण|केवल योजना लेखन|केवल नियुक्ति|केवल पत्राचार~नियन्त्रणमा कार्यसम्पादन नाप्ने र सुधार गर्ने काम पर्छ।~Control
Efficiency को अर्थसँग सबैभन्दा मिल्ने विकल्प कुन हो?~कामका लागि स्रोतको किफायती उपयोग|लक्ष्यको नाम मात्र परिवर्तन|अधिक खर्च नै सफलता|कामको नतिजा बेवास्ता~दक्षताले स्रोत उपयोगमा ध्यान दिन्छ।~Efficiency
Effectiveness को मुख्य आधार के हो?~निर्धारित नतिजा हासिल हुनु|कागजको रङ|कार्यालयको उचाइ|खर्च मात्र घट्नु~प्रभावकारिताले लक्ष्य प्राप्ति हेर्छ।~Effectiveness
सेवा केन्द्रले अर्को महिनाको लक्ष्य र कार्ययोजना तय गर्‍यो। यो कुन कार्यको उदाहरण हो?~योजना|नियन्त्रण मात्र|फाइलिङ मात्र|भुक्तानी मात्र~भविष्यका उद्देश्य र कामको बाटो छनोट गरिएको छ।~Planning scenario
प्रमुखले तीन कर्मचारीलाई काम र आवश्यक उपकरण बाँड्नुभयो। कुन कार्य प्रमुख छ?~सङ्गठन|नतिजा तुलना|लेखा परीक्षण|नीति खारेजी~काम र स्रोतको बाँडफाँट सङ्गठनको पक्ष हो।~Organizing scenario
टोलीले लक्ष्यभन्दा कम सेवा दिएको देखेर प्रक्रिया सुधार गरियो। कुन कार्य प्रमुख छ?~नियन्त्रण|केवल उद्देश्य लेखन|केवल पदनाम परिवर्तन|केवल विज्ञापन~मापन र सुधार नियन्त्रण चक्रमा पर्छन्।~Control scenario
किन व्यवस्थापनका कार्यहरू एकअर्कासँग जोडिन्छन्?~नतिजाको समीक्षा अर्को योजनाको आधार बन्छ|योजना भएपछि समीक्षा चाहिँदैन|सङ्गठनपछि नेतृत्व असम्भव हुन्छ|नियन्त्रणले सबै लक्ष्य हटाउँछ~प्रतिक्रियाले योजना र कार्यान्वयन सुधार्न सहयोग गर्छ।~Management cycle
`)
add(7,'effects',`
Which PowerPoint feature changes the effect between two slides?~Transition|Cell validation|Mail merge|Primary key~A transition occurs as the presentation moves to another slide.~Transitions
Which feature makes a single object appear on a slide?~Entrance animation|Page margin|Database relationship|Worksheet filter~An entrance effect brings an object into view.~Animation
Which effect removes an object from view during a slide?~Exit animation|Header insertion|Slide numbering|Font embedding~Exit effects act on an object within a slide.~Animation
Which animation category draws attention to an already visible object?~Emphasis|Entrance only|Exit only|Page break~Emphasis highlights an existing element.~Animation
Which animation category moves an object along a specified route?~Motion path|Mail merge|Data validation|Print area~Motion paths control movement within a slide.~Animation
How many transition effects can be assigned to one slide at a time?~One|Two independent transitions|Three independent transitions|Unlimited simultaneous transitions~Multiple object animations are possible, but a slide has one transition effect.~Transitions
Morph is classified by PowerPoint as what?~A transition|A database query|A spelling tool|An Excel formula~Its visual movement can resemble an animation, but it is a transition.~Transitions
`)
add(7,'timing',`
Which animation Start option runs alongside the preceding animation?~With Previous|After Previous|On Click|Delay~Both effects start together.~Animation timing
Which Start option waits until the preceding animation finishes?~After Previous|With Previous|On Click|Duration~The next effect follows the preceding one automatically.~Animation timing
Which setting controls how long an animation effect lasts?~Duration|Delay|Slide name|Font size~Duration changes the effect’s running time.~Animation timing
Which setting inserts waiting time before an effect runs?~Delay|Duration|Zoom|Page size~Delay changes the wait before starting.~Animation timing
Which command adds an additional effect to an already animated object?~Add Animation|Delete Slide|Reset Theme|Print Preview~Select the object, then add the extra animation.~Multiple effects
What do the numbers beside animated objects indicate?~Order of effects|File size in bytes|Slide width|Number of printed copies~The markers identify animation sequence.~Animation sequence
`)
add(11,'recovery',`
What is the purpose of a data backup?~Keep a separate copy for recovery|Increase screen size|Automatically approve every file|Replace all access permissions~Copies protect against loss or corruption.~Backup
What does restoring a file from backup do?~Recover the saved version|Guarantee every later edit exists|Create new hardware|Remove every password~The available content depends on when the backup was taken.~Restore
Which Windows feature keeps versions of personal files on an external drive or network location?~File History|Slide Master|Mail Merge|Taskbar alignment~File History can recover earlier file versions.~Backup tools
What does Windows System Protection create?~Restore points for system state|Only paper copies|Extra physical RAM|New monitor ports~Restore points support recovery of system files and settings.~System restore
Before a major system change, which preparation provides a system rollback point?~Create a restore point with System Protection|Delete every backup|Remove all recovery media|Hide file extensions~A restore point can help reverse system configuration problems.~System restore
A backup was made before yesterday’s edits. What is restored from that copy?~The version present when the backup was made|All future edits automatically|An empty file in every case|A guaranteed latest version~Later edits need a newer backup or another recovery source.~Backup scenario
Which term covers returning a malfunctioning operating system to a working state?~Recovery|Font substitution|Mail merge|Cell referencing~Recovery can involve restore points, reset or reinstallation.~Recovery
`)
Object.assign(expandedSources,{
 asean:'https://asean.org/about-asean/',
 eu:'https://european-union.europa.eu/principles-countries-history/principles-and-values/founding-agreements_en',
 records:'https://www.archives.gov/records-mgmt/scheduling/basics',
 climate:'https://science.nasa.gov/climate-change/faq/what-is-the-greenhouse-effect/',
 vaccine:'https://www.who.int/news-room/questions-and-answers/item/vaccines-and-immunization-what-is-vaccination/'
})
add(0,'asean',`
ASEAN कुन मितिमा स्थापना भएको हो?~8 August 1967|8 December 1985|6 June 1997|1 November 1993~ASEAN को स्थापना Bangkok Declaration सँग सम्बन्धित छ।~Regional organizations
ASEAN स्थापना गर्ने घोषणा कुन सहरमा हस्ताक्षर भएको थियो?~Bangkok|Dhaka|Kathmandu|Brussels~यो ASEAN Declaration लाई Bangkok Declaration पनि भनिन्छ।~Regional organizations
यीमध्ये ASEAN को संस्थापक सदस्य कुन हो?~Thailand|Nepal|Bhutan|Sri Lanka~पाँच संस्थापक Indonesia, Malaysia, Philippines, Singapore र Thailand हुन्।~Regional organizations
26 October 2025 मा ASEAN मा प्रवेश गर्ने राष्ट्र कुन हो?~Timor-Leste|Nepal|Bhutan|Maldives~ASEAN को आधिकारिक इतिहासमा यो प्रवेश मिति उल्लेख छ। यो निश्चित मितिको घटना हो।~Dated current affairs
`)
add(0,'eu',`
युरोपेली संघ स्थापना गर्ने सन्धि कुन हो?~Maastricht Treaty|Bangkok Declaration|SAARC Charter|BIMSTEC Declaration~Treaty on European Union यसको औपचारिक नाम हो।~Regional organizations
Maastricht Treaty कहिलेदेखि लागू भयो?~1 November 1993|7 February 1992|1 December 2009|25 March 1957~हस्ताक्षर मिति 7 February 1992 हो, लागू मिति फरक छ।~Regional organizations
Lisbon Treaty कहिलेदेखि लागू भयो?~1 December 2009|13 December 2007|1 November 1993|1 May 1999~13 December 2007 हस्ताक्षर मिति हो।~Regional organizations
`)
add(1,'records',`
अभिलेख जीवनचक्रको सामान्य पहिलो चरण कुन हो?~सिर्जना वा प्राप्ति|अन्तिम व्यवस्थापन|नष्ट गर्ने चरण|अभिलेखागारमा स्थायी हस्तान्तरण~यो अभिलेख व्यवस्थापनको सामान्य अवधारणा हो, नेपालको कानुनी संरक्षण अवधि होइन।~Records lifecycle
अभिलेखलाई व्यवस्थित गरी काममा प्रयोग गर्ने चरण कुन हो?~संरक्षण र उपयोग|केवल सिर्जना|अन्तिम नष्ट|नीति घोषणा~जीवनचक्रमा सिर्जनापछि संरक्षण र उपयोग आउँछ।~Records lifecycle
अभिलेख जीवनचक्रमा disposition ले के समेट्न सक्छ?~नियमानुसार नष्ट वा स्थायी संरक्षणका लागि हस्तान्तरण|हरेक कागज तुरुन्त जलाउने|सबै फाइल सार्वजनिक गर्ने|सबै अभिलेख दैनिक मेट्ने~निर्णय अभिलेखको मूल्य र लागू संरक्षण नियमअनुसार हुन्छ।~Records lifecycle
अभिलेख केवल कागजमै हुन्छ भन्ने भनाइ कस्तो हो?~गलत, डिजिटल स्वरूपमा पनि हुन सक्छ|सधैँ सही|केवल रङ्गीन कागज मान्य|कम्प्युटर फाइल कहिल्यै अभिलेख हुँदैन~अभिलेखको सूचना र प्रमाणिक उपयोग महत्त्वपूर्ण हुन्छ।~Records formats
`)
add(0,'climate',`
यीमध्ये हरितगृह ग्यास कुन हो?~कार्बन डाइअक्साइड|नाइट्रोजन|अर्गन|अक्सिजन~CO2 ले पृथ्वीबाट निस्कने तापीय विकिरण अवशोषित गर्न सक्छ।~Environment
हरितगृह प्रभाव मुख्यतः केसँग सम्बन्धित छ?~वायुमण्डलमा ताप रोकिने प्रक्रिया|समुद्री छालको नाम|पृथ्वीको घुमाइ बन्द हुनु|सबै सूर्यप्रकाश हराउनु~हरितगृह ग्यासले पृथ्वीको तापीय सन्तुलनमा प्रभाव पार्छ।~Environment
यीमध्ये कुन पनि हरितगृह ग्यास हो?~मिथेन|अर्गन|निओन|हिलियम~Methane हरितगृह ग्यासको सूचीमा पर्छ।~Environment
`)
add(0,'vaccine',`
खोपको मुख्य उद्देश्य के हो?~विशिष्ट संक्रमणविरुद्ध प्रतिरक्षा तयार गर्न मद्दत गर्ने|हरेक रोग तुरुन्त निको पार्ने|सबै औषधि प्रतिस्थापन गर्ने|रक्त समूह बदल्ने~खोपले शरीरको प्रतिरक्षा प्रणालीलाई प्रतिक्रिया दिन सिकाउँछ।~Public health
सबै खोप सुईबाट मात्र दिइन्छन् भन्ने भनाइ सही हो?~होइन, केही मुख वा नाकबाट पनि दिइन्छन्|हो, कुनै अपवाद छैन|खोप कहिल्यै सुईबाट दिइँदैन|खोप केवल छालामा दलिन्छ~खोपको प्रकारअनुसार दिने माध्यम फरक हुन्छ।~Public health
`)
add(10,'sec',`
Which term means granting a user permission to perform an action?~Authorization|Authentication only|Compression|Defragmentation~Identity checking and permission granting are different steps.~Access control
Which principle limits an account to permissions needed for its assigned work?~Least privilege|Unlimited access|Shared passwords|Public disclosure~Keep privileges appropriate to authorized duties.~Access control
Malicious software disguised as a useful program is called what?~Trojan|Spreadsheet|Backup archive|Plaintext~The disguise encourages the user to trust the program.~Threats
Which attack uses many compromised systems to overwhelm one service?~DDoS|Mail merge|Disk cleanup|Local sorting~Distributed traffic can prevent legitimate service access.~Threats
What is manipulating people into revealing confidential information called?~Social engineering|Page formatting|Data validation|File indexing~The attack targets human trust.~Threats
A digital signature primarily helps validate which properties?~Authenticity and integrity|Monitor brightness and size|File compression and speed|Printer ink and paper~A signature is a cryptographic mechanism, not simply a picture of handwriting.~Digital signatures
What is encrypted information called?~Ciphertext|Plaintext|A worksheet label|A table heading~Ciphertext conceals readable content through encryption.~Cryptography
What is information in an unencrypted form called?~Plaintext|Ciphertext|A digital certificate|A private key~Plaintext is the unencrypted representation.~Cryptography
Which control watches system events and warns about unauthorized access attempts?~Intrusion detection|Print preview|Font substitution|Page numbering~Detection monitors and reports suspicious activity.~Detection
A password and a physical security token belong to how many factor categories?~Two|One|Zero|Four~Something known and something possessed are different authentication factors.~Authentication
`)
