```react
import React, { useState, useEffect, useMemo } from 'react';
import {
  Shield, ShieldCheck, ShieldAlert, Terminal, Lock, Unlock, Key, Eye, EyeOff,
  BookOpen, Award, Flame, Search, Sun, Moon, CheckCircle2, Circle, ChevronRight,
  ChevronLeft, Play, RotateCcw, AlertTriangle, Info, Globe, Server, Wifi,
  Cpu, Code, Mail, User, HelpCircle, Sparkles, ArrowRight, Check, X, Layers,
  FileText, RefreshCw, ExternalLink, Menu, Sliders
} from 'lucide-react';

// ============================================================================
// CURRICULUM & EDUCATIONAL DATA (5 Paths, 28 Lessons, 25 Assessment Questions)
// ============================================================================

const LEARNING_PATHS = [
  {
    id: 'fundamentals',
    title: 'Cybersecurity Fundamentals',
    shortTitle: 'Fundamentals',
    level: 'Beginner • Level 1',
    icon: Shield,
    color: 'cyan',
    description: 'Master the core building blocks of digital defense, threat landscapes, malware types, and the CIA Triad.',
    estimatedTime: '45 mins',
    lessons: [
      {
        id: 'fund-1',
        title: 'What is Cybersecurity?',
        duration: '7 min',
        summary: 'Understand why cybersecurity matters in our hyper-connected digital world and what defenders actually protect.',
        explanation: 'Cybersecurity is the practice of protecting computer systems, networks, mobile devices, and sensitive data from digital attacks, unauthorized access, and disruption. Think of it like locking the doors, installing security cameras, and setting up alarm systems for your digital house.',
        analogy: 'Imagine your digital life is a bustling city. Your bank accounts, photos, and messages are valuable buildings. Cybersecurity acts as the city’s police force, locks, vaults, and border checkpoints ensuring only authorized citizens enter.',
        diagramType: 'pillars',
        terminology: [
          { term: 'Asset', def: 'Anything of value that needs protection, such as data, devices, or software.' },
          { term: 'Threat', def: 'Any potential danger that could exploit a vulnerability to harm an asset.' },
          { term: 'Vulnerability', def: 'A weakness or flaw in a system that an attacker could take advantage of.' }
        ],
        takeaways: [
          'Cybersecurity protects people, processes, and technology—not just computers.',
          'Every connected device (phones, smart TVs, laptops) is part of your attack surface.',
          'Security is an ongoing habit, not a one-time setup.'
        ],
        quickCheck: {
          question: 'What do we call a weakness in a system that an attacker can exploit?',
          options: ['An Asset', 'A Vulnerability', 'A Firewall', 'An Encryption Key'],
          correctIndex: 1,
          explanation: 'A vulnerability is a flaw or weakness in hardware, software, or human behavior that attackers can exploit.'
        }
      },
      {
        id: 'fund-2',
        title: 'Types of Cyber Threats',
        duration: '9 min',
        summary: 'Explore common cyber threats from social engineering and credential stuffing to DDoS attacks.',
        explanation: 'Cyber threats come in many forms. Some target technology directly (like overloading a website with fake traffic), while others target human psychology (tricking someone into revealing their password). Understanding the threat landscape is the first step toward defense.',
        analogy: 'Just as physical criminals might pick a lock, impersonate a delivery driver, or block a store entrance, cyber attackers use malware, phishing, and Denial-of-Service (DoS) attacks.',
        diagramType: 'threats',
        terminology: [
          { term: 'DDoS Attack', def: 'Distributed Denial of Service—flooding a server with traffic so real users cannot access it.' },
          { term: 'Data Breach', def: 'An incident where confidential information is exposed or stolen without authorization.' },
          { term: 'Insider Threat', def: 'A security risk originating from within an organization (employees or contractors).' }
        ],
        takeaways: [
          'Threats can be external (cybercriminals) or internal (accidental employee mistakes).',
          'Availability attacks like DDoS aim to take services offline rather than steal data.',
          'Human error remains one of the largest entry points for cyber threats.'
        ],
        quickCheck: {
          question: 'Which type of attack overwhelms a website with massive traffic to make it unavailable to real users?',
          options: ['Phishing', 'DDoS (Distributed Denial of Service)', 'SQL Injection', 'Encryption'],
          correctIndex: 1,
          explanation: 'A DDoS attack floods servers with traffic from many sources, exhausting bandwidth and crashing the service.'
        }
      },
      {
        id: 'fund-3',
        title: 'CIA Triad (Confidentiality, Integrity, Availability)',
        duration: '10 min',
        labId: 'cia',
        summary: 'Discover the golden model of information security used by professionals worldwide.',
        explanation: 'The CIA Triad stands for Confidentiality, Integrity, and Availability. Every security control, policy, or tool is designed to protect at least one of these three core principles.',
        analogy: 'Consider an online hospital medical record: Only your doctor should read it (Confidentiality), nobody should secretly alter your blood type (Integrity), and doctors must be able to access it during an emergency (Availability).',
        diagramType: 'cia',
        terminology: [
          { term: 'Confidentiality', def: 'Ensuring sensitive information is accessible only to authorized individuals.' },
          { term: 'Integrity', def: 'Guaranteeing that data remains accurate, trustworthy, and unaltered.' },
          { term: 'Availability', def: 'Ensuring systems and data are accessible whenever authorized users need them.' }
        ],
        takeaways: [
          'Encryption primarily protects Confidentiality.',
          'Checksums, hashing, and file permissions protect Integrity.',
          'Backups and redundant servers protect Availability.'
        ],
        quickCheck: {
          question: 'If a hacker secretly alters the account balance numbers in a bank database, which pillar of the CIA Triad is violated?',
          options: ['Availability', 'Integrity', 'Authentication', 'Port Forwarding'],
          correctIndex: 1,
          explanation: 'Integrity ensures data has not been tampered with or modified without authorization.'
        }
      },
      {
        id: 'fund-4',
        title: 'Malware, Viruses, and Ransomware',
        duration: '10 min',
        summary: 'Learn how malicious software infects devices and how ransomware holds files hostage.',
        explanation: 'Malware (short for "malicious software") is any program written to harm, exploit, or steal from a device. Common families include Viruses (attach to clean files), Worms (spread automatically across networks), Trojans (disguised as helpful apps), and Ransomware (encrypts your files and demands payment).',
        analogy: 'A Trojan horse malware acts just like the ancient Greek myth: it looks like a harmless free game or invoice PDF, but once you open it, hidden malicious code sneaks inside.',
        diagramType: 'malware',
        terminology: [
          { term: 'Ransomware', def: 'Malware that locks or encrypts a victim’s files and demands money for the decryption key.' },
          { term: 'Trojan', def: 'Malware disguised as legitimate software to trick users into installing it.' },
          { term: 'Spyware', def: 'Software that secretly monitors user activity, keystrokes, or browsing habits.' }
        ],
        takeaways: [
          'Never download cracked software or open unexpected email attachments.',
          'Regular offline backups are the best defense against ransomware.',
          'Keeping your Operating System updated patches holes that worms use to spread.'
        ],
        quickCheck: {
          question: 'What type of malware encrypts your personal files and demands payment to restore access?',
          options: ['Adware', 'Ransomware', 'Firewall', 'VPN'],
          correctIndex: 1,
          explanation: 'Ransomware uses strong encryption to lock victims out of their own data until a ransom is paid.'
        }
      },
      {
        id: 'fund-5',
        title: 'Authentication and Authorization',
        duration: '9 min',
        summary: 'Distinguish between proving who you are (AuthN) and what you are allowed to do (AuthZ).',
        explanation: 'Authentication (AuthN) verifies your identity—usually via passwords, fingerprints, or security keys. Authorization (AuthZ) happens right after authentication and determines what resources, files, or actions your account has permission to access.',
        analogy: 'At an airport, showing your passport at security checks your identity (Authentication). Your boarding pass then determines whether you sit in Economy, Business Class, or enter the VIP lounge (Authorization).',
        diagramType: 'auth',
        terminology: [
          { term: 'Authentication (AuthN)', def: 'Verifying that a user or system is truly who they claim to be.' },
          { term: 'Authorization (AuthZ)', def: 'Granting or denying specific permissions to an authenticated user.' },
          { term: 'Least Privilege', def: 'Giving users only the minimum access needed to perform their job.' }
        ],
        takeaways: [
          'Authentication always comes before Authorization.',
          'Three authentication factors: Something you know, something you have, something you are.',
          'The Principle of Least Privilege limits damage if an account is ever compromised.'
        ],
        quickCheck: {
          question: 'Logging in with your fingerprint is an example of:',
          options: ['Authorization', 'Authentication', 'Encryption', 'Reconnaissance'],
          correctIndex: 1,
          explanation: 'Biometrics like fingerprints verify your identity, which is Authentication.'
        }
      }
    ],
    quiz: [
      {
        question: 'Which pillar of the CIA Triad is primarily protected by strong encryption?',
        options: ['Availability', 'Confidentiality', 'Redundancy', 'Latency'],
        correctIndex: 1,
        explanation: 'Encryption scrambles data so only authorized parties with the key can read it, preserving Confidentiality.'
      },
      {
        question: 'A regular employee accidentally deletes a shared company folder, making it inaccessible to the team. Which CIA Triad pillar is affected?',
        options: ['Confidentiality', 'Integrity', 'Availability', 'Non-repudiation'],
        correctIndex: 2,
        explanation: 'Availability requires that authorized users can reliably access data when needed.'
      },
      {
        question: 'How does a Trojan differ from a computer Worm?',
        options: [
          'A Trojan disguises itself as legitimate software; a Worm self-replicates across networks.',
          'A Trojan only affects phones; a Worm only affects servers.',
          'A Trojan is safe antivirus software; a Worm is malicious.',
          'There is no difference between them.'
        ],
        correctIndex: 0,
        explanation: 'Trojans rely on tricking users into executing them, whereas Worms spread automatically across network connections.'
      },
      {
        question: 'What does the Principle of Least Privilege state?',
        options: [
          'Everyone should have administrator rights to work faster.',
          'Users should only receive the minimum permissions necessary to complete their tasks.',
          'Passwords should be at least 4 characters long.',
          'Only IT staff need multi-factor authentication.'
        ],
        correctIndex: 1,
        explanation: 'Least Privilege minimizes the blast radius if an account is hacked or misused.'
      },
      {
        question: 'Which sequence accurately describes logging into a cloud drive and opening a read-only file?',
        options: [
          'Authorization first, then Authentication',
          'Authentication first, then Authorization',
          'Encryption first, then DDoS',
          'Reconnaissance first, then Patching'
        ],
        correctIndex: 1,
        explanation: 'The system must first verify who you are (Authentication) before checking your file permissions (Authorization).'
      }
    ]
  },
  {
    id: 'networking',
    title: 'Networking Fundamentals',
    shortTitle: 'Networking',
    level: 'Beginner • Level 2',
    icon: Globe,
    color: 'emerald',
    description: 'Understand how data travels across the internet, IP addresses, DNS, ports, and why HTTPS keeps you safe.',
    estimatedTime: '55 mins',
    lessons: [
      {
        id: 'net-1',
        title: 'What is a Computer Network?',
        duration: '8 min',
        summary: 'Learn how computers connect, share data packets, and form local and global networks.',
        explanation: 'A computer network is two or more devices connected together to share data and resources. Your home Wi-Fi connects your phone, laptop, and smart TV into a Local Area Network (LAN), while the Internet is a massive global network connecting millions of LANs together.',
        analogy: 'Think of a network like a postal system: data is broken into small envelopes called "packets," routed through sorting centers (routers), and reassembled at the destination.',
        diagramType: 'network',
        terminology: [
          { term: 'LAN', def: 'Local Area Network—a network covering a small area like a home, office, or school.' },
          { term: 'WAN', def: 'Wide Area Network—a network spanning cities or countries; the Internet is the largest WAN.' },
          { term: 'Packet', def: 'A small formatted unit of data transmitted over a network.' }
        ],
        takeaways: [
          'All internet communication travels in small chunks called packets.',
          'Routers direct traffic between different networks.',
          'Securing your home router is essential because all your devices pass through it.'
        ],
        quickCheck: {
          question: 'What do we call the small chunks of data transmitted across a computer network?',
          options: ['Pixels', 'Packets', 'Cookies', 'Hashes'],
          correctIndex: 1,
          explanation: 'Large files and web pages are split into small packets so they can travel efficiently across networks.'
        }
      },
      {
        id: 'net-2',
        title: 'IP Addresses',
        duration: '9 min',
        summary: 'Discover how every device gets a unique digital street address on a network.',
        explanation: 'An IP (Internet Protocol) address is a unique numerical label assigned to every device connected to a network. IPv4 addresses look like 192.168.1.1 (four numbers separated by dots), while newer IPv6 addresses use longer hexadecimal strings to support billions more devices.',
        analogy: 'If you want to receive a package, the delivery truck needs your home address. Similarly, a website needs your IP address to send web pages back to your screen.',
        diagramType: 'ip',
        terminology: [
          { term: 'IPv4', def: '32-bit numerical address format (e.g., 142.250.190.46) supporting ~4.3 billion addresses.' },
          { term: 'Public IP', def: 'The address assigned to your router by your ISP, visible on the public internet.' },
          { term: 'Private IP', def: 'Internal addresses (like 192.168.x.x) used inside your home or office LAN.' }
        ],
        takeaways: [
          'Public IPs identify your network on the internet; Private IPs identify devices inside your home.',
          'VPNs hide your real Public IP address by routing traffic through an encrypted server.',
          'IPv6 was created because the world ran out of IPv4 addresses.'
        ],
        quickCheck: {
          question: 'Which of the following is a valid IPv4 address format?',
          options: ['192.168.1.25', 'www.cyberstart.com', '255.999.10.1', 'HTTPS://443'],
          correctIndex: 0,
          explanation: 'IPv4 consists of four numbers (octets) ranging from 0 to 255 separated by periods.'
        }
      },
      {
        id: 'net-3',
        title: 'DNS Explained',
        duration: '8 min',
        summary: 'Meet the Phonebook of the Internet that turns human domain names into IP addresses.',
        explanation: 'Humans remember names like "google.com" much better than "142.250.190.46". The Domain Name System (DNS) automatically translates human-friendly domain names into machine-friendly IP addresses behind the scenes in milliseconds.',
        analogy: 'DNS is just like the Contacts app on your phone: you tap "Mom" instead of memorizing her 10-digit phone number.',
        diagramType: 'dns',
        terminology: [
          { term: 'DNS', def: 'Domain Name System—translates domain names into IP addresses.' },
          { term: 'DNS Spoofing', def: 'An attack where fake DNS records redirect users to a malicious lookalike site.' },
          { term: 'Domain Name', def: 'A human-readable website address such as example.com.' }
        ],
        takeaways: [
          'Without DNS, you would have to type numerical IP addresses for every website.',
          'Encrypted DNS (DNS over HTTPS) prevents eavesdroppers from seeing which sites you look up.',
          'Attackers sometimes hijack DNS to send victims to fake banking sites.'
        ],
        quickCheck: {
          question: 'What is the primary job of DNS?',
          options: [
            'Encrypting Wi-Fi passwords',
            'Translating human-readable domain names into IP addresses',
            'Blocking spam emails',
            'Speeding up your computer CPU'
          ],
          correctIndex: 1,
          explanation: 'DNS resolves domain names (like cyberstart.edu) into the numerical IP addresses computers use to connect.'
        }
      },
      {
        id: 'net-4',
        title: 'HTTP vs HTTPS',
        duration: '11 min',
        labId: 'packet',
        summary: 'See why the padlock icon in your browser protects your passwords from eavesdroppers.',
        explanation: 'HTTP (Hypertext Transfer Protocol) sends web data in plain, readable text. If you use HTTP on public Wi-Fi, anyone nearby can intercept your passwords. HTTPS adds TLS (Transport Layer Security) encryption, scrambling data so only you and the website can read it.',
        analogy: 'HTTP is like writing your credit card number on a postcard—anyone handling the mail can read it. HTTPS is like locking that card inside an armored, tamper-proof steel briefcase.',
        diagramType: 'https',
        terminology: [
          { term: 'HTTP', def: 'Unencrypted web protocol (Port 80); data travels in plaintext.' },
          { term: 'HTTPS', def: 'Encrypted web protocol (Port 443) secured using TLS certificates.' },
          { term: 'TLS Handshake', def: 'The process where your browser and a server agree on encryption keys.' }
        ],
        takeaways: [
          'Never enter passwords or payment details on a site without HTTPS.',
          'HTTPS protects data in transit against Man-in-the-Middle (MitM) eavesdropping.',
          'HTTPS uses Port 443 by default, while HTTP uses Port 80.'
        ],
        quickCheck: {
          question: 'What is the main security advantage of HTTPS over HTTP?',
          options: [
            'HTTPS makes images load in 4K',
            'HTTPS encrypts data in transit using TLS so eavesdroppers cannot read it',
            'HTTPS blocks all computer viruses automatically',
            'HTTPS does not require an IP address'
          ],
          correctIndex: 1,
          explanation: 'HTTPS encrypts communication between your browser and the web server, preventing snooping and tampering.'
        }
      },
      {
        id: 'net-5',
        title: 'TCP vs UDP',
        duration: '9 min',
        summary: 'Compare reliable, guaranteed delivery (TCP) with ultra-fast streaming (UDP).',
        explanation: 'TCP (Transmission Control Protocol) establishes a formal connection (the 3-way handshake) and verifies that every single packet arrives in order. UDP (User Datagram Protocol) sends packets rapidly without waiting for confirmation—ideal when speed matters more than perfection.',
        analogy: 'TCP is like registered certified mail requiring a signature for every box. UDP is like a live radio broadcast: if you miss a second of audio, the broadcaster doesn’t pause to repeat it.',
        diagramType: 'tcpudp',
        terminology: [
          { term: 'TCP', def: 'Connection-oriented protocol guaranteeing reliable, ordered packet delivery.' },
          { term: 'UDP', def: 'Connectionless, low-latency protocol used for video calls, gaming, and DNS.' },
          { term: '3-Way Handshake', def: 'SYN, SYN-ACK, ACK steps used by TCP to start a reliable connection.' }
        ],
        takeaways: [
          'Web browsing, email, and file downloads rely on TCP so nothing gets corrupted.',
          'Live video streaming, VoIP calls, and online gaming rely on UDP for minimal lag.',
          'Security analysts inspect TCP handshakes to detect abnormal port scanning.'
        ],
        quickCheck: {
          question: 'Which protocol is preferred for live video calls and fast-paced online gaming where low latency is critical?',
          options: ['TCP', 'UDP', 'SMTP', 'FTP'],
          correctIndex: 1,
          explanation: 'UDP avoids handshake overhead and retransmission delays, making it ideal for real-time audio/video.'
        }
      },
      {
        id: 'net-6',
        title: 'Ports and Protocols',
        duration: '10 min',
        summary: 'Understand how network ports act like numbered doors for different internet services.',
        explanation: 'While an IP address identifies a computer, a Port number (0 to 65,535) identifies a specific application or service running on that computer. Firewalls filter traffic by allowing safe ports and blocking unnecessary open ports.',
        analogy: 'If an IP address is an apartment building’s street address, Port numbers are the individual apartment numbers (Apt 80 for HTTP, Apt 443 for HTTPS, Apt 22 for SSH).',
        diagramType: 'ports',
        terminology: [
          { term: 'Port 22 (SSH)', def: 'Secure Shell—used for encrypted remote administration of servers.' },
          { term: 'Port 80 / 443', def: 'Standard ports for unencrypted web (HTTP) and encrypted web (HTTPS).' },
          { term: 'Firewall', def: 'A security system that monitors and controls incoming/outgoing network traffic based on rules.' }
        ],
        takeaways: [
          'Every open port is a potential doorway into a system.',
          'Closing unused ports reduces a computer’s attack surface.',
          'Always prefer encrypted protocols (HTTPS, SSH, SFTP) over legacy unencrypted ones (HTTP, Telnet, FTP).'
        ],
        quickCheck: {
          question: 'Which port is the standard default for secure HTTPS web traffic?',
          options: ['Port 21', 'Port 22', 'Port 80', 'Port 443'],
          correctIndex: 3,
          explanation: 'Port 443 is reserved for encrypted HTTPS traffic, while Port 80 is for unencrypted HTTP.'
        }
      }
    ],
    quiz: [
      {
        question: 'What role does DNS play when you type a website URL into your browser?',
        options: [
          'It translates the domain name into its corresponding IP address.',
          'It scans the website for ransomware.',
          'It creates a secure password for your account.',
          'It blocks pop-up advertisements.'
        ],
        correctIndex: 0,
        explanation: 'DNS acts as the internet’s directory, mapping readable domain names to IP addresses.'
      },
      {
        question: 'Why is using plain HTTP on public café Wi-Fi risky?',
        options: [
          'HTTP uses too much battery.',
          'Data is sent in unencrypted plaintext that nearby attackers can intercept.',
          'HTTP only works on desktop computers.',
          'HTTP deletes your browser history.'
        ],
        correctIndex: 1,
        explanation: 'Without TLS encryption (HTTPS), attackers on the same Wi-Fi can sniff packets and read sensitive credentials.'
      },
      {
        question: 'Which protocol uses a 3-way handshake (SYN, SYN-ACK, ACK) to guarantee packet delivery?',
        options: ['UDP', 'TCP', 'DNS', 'ICMP'],
        correctIndex: 1,
        explanation: 'TCP establishes a reliable connection via the 3-way handshake before sending application data.'
      },
      {
        question: 'In networking, if an IP address is like a building’s street address, what is a Port number?',
        options: [
          'The city name',
          'A specific apartment or office suite number inside the building',
          'The delivery truck driver',
          'The electricity bill'
        ],
        correctIndex: 1,
        explanation: 'Ports route incoming network traffic to the exact software service listening on that machine.'
      },
      {
        question: 'Which port is commonly used for encrypted remote server login via SSH?',
        options: ['Port 22', 'Port 80', 'Port 53', 'Port 3389'],
        correctIndex: 0,
        explanation: 'Port 22 is the default port for Secure Shell (SSH).'
      }
    ]
  },
  {
    id: 'ethical-hacking',
    title: 'Ethical Hacking Fundamentals',
    shortTitle: 'Ethical Hacking',
    level: 'Intermediate • Level 3',
    icon: Terminal,
    color: 'purple',
    description: 'Step into the shoes of a cybersecurity defender: learn how ethical hackers legally test and strengthen systems.',
    estimatedTime: '50 mins',
    lessons: [
      {
        id: 'eh-1',
        title: 'What is Ethical Hacking?',
        duration: '8 min',
        summary: 'Learn how authorized security professionals think like attackers to fix weaknesses before criminals find them.',
        explanation: 'Ethical hacking is the authorized practice of testing computer systems, applications, and networks to uncover security vulnerabilities. The golden rule separating ethical hacking from cybercrime is explicit written permission and a defined legal scope.',
        analogy: 'Companies hire professional locksmiths and safe-crackers to test their own bank vaults. If the locksmith finds a weak hinge, the bank fixes it before real thieves ever arrive.',
        diagramType: 'ethical',
        terminology: [
          { term: 'Authorization', def: 'Written legal permission from the system owner before any security testing begins.' },
          { term: 'Rules of Engagement', def: 'A formal contract defining what systems can be tested, when, and which methods are allowed.' },
          { term: 'Remediation', def: 'The process of fixing or patching discovered security flaws.' }
        ],
        takeaways: [
          'Never scan or test any website, Wi-Fi, or server without explicit written permission.',
          'Ethical hackers help organizations strengthen defenses proactively.',
          'Documentation and clear reporting are just as important as technical skills.'
        ],
        quickCheck: {
          question: 'What is the single most critical requirement that makes security testing "ethical" and legal?',
          options: [
            'Using open-source tools',
            'Having explicit written authorization from the system owner',
            'Testing only late at night',
            'Not charging any money'
          ],
          correctIndex: 1,
          explanation: 'Without explicit written permission and scope approval, unauthorized testing is illegal.'
        }
      },
      {
        id: 'eh-2',
        title: 'Types of Hackers',
        duration: '8 min',
        summary: 'Understand the traditional "Hat" taxonomy: White Hat, Grey Hat, and Black Hat hackers.',
        explanation: 'Security communities categorize hackers based on intent and authorization. White Hats are authorized defenders; Black Hats are malicious criminals; Grey Hats operate in a blurry middle ground—sometimes finding flaws without permission and notifying owners afterward.',
        analogy: 'White Hats are licensed security guards; Black Hats are burglars; Grey Hats are passersby who try your front door handle without asking just to leave a note saying "You left this unlocked."',
        diagramType: 'hats',
        terminology: [
          { term: 'White Hat', def: 'Authorized cybersecurity professionals who protect organizations and follow strict laws.' },
          { term: 'Black Hat', def: 'Cybercriminals who break into systems illegally for financial gain, theft, or disruption.' },
          { term: 'Grey Hat', def: 'Individuals who probe systems without authorization, even if not intending malicious harm.' }
        ],
        takeaways: [
          'Even well-intentioned "Grey Hat" testing without permission violates computer crime laws.',
          'Bug Bounty programs give ethical hackers a safe, legal way to earn rewards for finding bugs.',
          'Red Teams simulate attackers while Blue Teams defend organizations.'
        ],
        quickCheck: {
          question: 'Which term describes an authorized security expert hired to find and fix vulnerabilities?',
          options: ['Black Hat', 'White Hat', 'Script Kiddie', 'Insider Threat'],
          correctIndex: 1,
          explanation: 'White Hat hackers work legally and ethically with permission to improve security.'
        }
      },
      {
        id: 'eh-3',
        title: 'Reconnaissance',
        duration: '9 min',
        summary: 'Explore how defenders gather public information (OSINT) to understand an organization’s digital footprint.',
        explanation: 'Reconnaissance is the information-gathering phase. Passive reconnaissance collects publicly available data without touching the target’s servers (such as public job postings, domain registration info, or press releases). Active reconnaissance directly interacts with target systems.',
        analogy: 'Passive recon is like reading a company’s public brochure and looking at Google Maps street view. Active recon is walking up to the building to see which doors are open.',
        diagramType: 'recon',
        terminology: [
          { term: 'OSINT', def: 'Open-Source Intelligence—collecting insights from publicly accessible sources.' },
          { term: 'Passive Recon', def: 'Gathering info without sending packets directly to the target infrastructure.' },
          { term: 'Digital Footprint', def: 'All visible information, subdomains, and metadata exposed publicly by an organization.' }
        ],
        takeaways: [
          'Organizations often leak sensitive details through public job ads or misconfigured cloud buckets.',
          'Defenders perform OSINT on their own company to see what attackers can see.',
          'Passive recon leaves zero footprint on target server logs.'
        ],
        quickCheck: {
          question: 'Reading public job postings to see what software a company uses is an example of:',
          options: ['Ransomware', 'Passive Reconnaissance (OSINT)', 'SQL Injection', 'DDoS Attack'],
          correctIndex: 1,
          explanation: 'Passive recon gathers publicly available information without directly probing target servers.'
        }
      },
      {
        id: 'eh-4',
        title: 'Vulnerability Assessment',
        duration: '8 min',
        summary: 'Learn how automated scanners and analysts identify and prioritize known weaknesses.',
        explanation: 'A vulnerability assessment systematically inventories systems, checks software versions against known flaw databases (CVEs), and ranks risks by severity. It finds potential weak spots broadly without necessarily exploiting them.',
        analogy: 'A vulnerability assessment is like a home inspector checking every window latch, smoke detector, and pipe to hand you a prioritized checklist of repairs.',
        diagramType: 'vuln',
        terminology: [
          { term: 'CVE', def: 'Common Vulnerabilities and Exposures—a public catalog of known software security flaws.' },
          { term: 'CVSS Score', def: 'A 0.0 to 10.0 severity rating helping teams fix the most dangerous flaws first.' },
          { term: 'False Positive', def: 'When a scanner flags a vulnerability that does not actually exist.' }
        ],
        takeaways: [
          'Automated scanners save time, but human verification removes false positives.',
          'Critical flaws (CVSS 9.0–10.0) require immediate emergency patching.',
          'Vulnerability assessments should happen continuously, not once a year.'
        ],
        quickCheck: {
          question: 'What is a CVE?',
          options: [
            'A type of antivirus firewall',
            'A standardized public identifier for a known cybersecurity vulnerability',
            'A Wi-Fi encryption standard',
            'An encrypted email service'
          ],
          correctIndex: 1,
          explanation: 'CVE (Common Vulnerabilities and Exposures) assigns unique IDs (e.g., CVE-2024-1234) so defenders can track and patch flaws.'
        }
      },
      {
        id: 'eh-5',
        title: 'Penetration Testing',
        duration: '9 min',
        summary: 'Go beyond scanning: understand how simulated attacks verify whether vulnerabilities are truly exploitable.',
        explanation: 'While a vulnerability assessment lists possible flaws, Penetration Testing (Pen Testing) safely simulates a real-world attack to prove whether those flaws can actually be chained together to access sensitive data—and demonstrates the real business impact.',
        analogy: 'If a vulnerability scan notices a window lock looks rusty, a penetration test gently tests whether the window actually slides open.',
        diagramType: 'pentest',
        terminology: [
          { term: 'Penetration Test', def: 'An authorized simulated cyberattack to evaluate the true security of a system.' },
          { term: 'Black-Box Test', def: 'Testing with zero prior internal knowledge, simulating an outside attacker.' },
          { term: 'White-Box Test', def: 'Testing with full access to source code and architecture diagrams for deep review.' }
        ],
        takeaways: [
          'Penetration tests conclude with an actionable remediation report for developers.',
          'White-box testing finds deeper logic flaws faster than black-box testing.',
          'Always test in staging environments when possible to avoid accidental downtime.'
        ],
        quickCheck: {
          question: 'How does Penetration Testing differ from a basic Vulnerability Assessment?',
          options: [
            'Pen testing safely attempts to exploit flaws to verify real-world impact.',
            'Pen testing is done without permission.',
            'Vulnerability assessments only check physical locks.',
            'Pen testing never produces a written report.'
          ],
          correctIndex: 0,
          explanation: 'Penetration testing goes beyond listing potential flaws by safely validating exploitability and impact.'
        }
      },
      {
        id: 'eh-6',
        title: 'Responsible Disclosure',
        duration: '8 min',
        summary: 'Learn how security researchers safely report discovered bugs to protect everyday users.',
        explanation: 'Responsible (or Coordinated) Disclosure is the ethical process of privately reporting a newly discovered security flaw to the software vendor first, giving them reasonable time (often 90 days) to build and release a patch before any public details are shared.',
        analogy: 'If you notice a crack in a bridge, you quietly alert the city engineers immediately so they can repair it—you don’t broadcast instructions on how to collapse it while cars are driving over.',
        diagramType: 'disclosure',
        terminology: [
          { term: 'Coordinated Disclosure', def: 'Privately notifying vendors so a patch is released before public disclosure.' },
          { term: 'Zero-Day', def: 'A vulnerability unknown to the vendor for which no patch exists yet.' },
          { term: 'Bug Bounty', def: 'A formal program rewarding ethical researchers for reporting valid security flaws.' }
        ],
        takeaways: [
          'Never exploit a bug to download user data—stop as soon as you prove the flaw exists.',
          'Look for a company’s security.txt file or Bug Bounty policy before reporting.',
          'Coordinated disclosure protects millions of users from Zero-Day attacks.'
        ],
        quickCheck: {
          question: 'What is a "Zero-Day" vulnerability?',
          options: [
            'A bug that takes zero days to fix',
            'A software flaw unknown to the vendor with no patch available yet',
            'A computer with zero viruses',
            'An expired SSL certificate'
          ],
          correctIndex: 1,
          explanation: 'A Zero-Day means defenders have had "zero days" to prepare a fix before the flaw is discovered.'
        }
      }
    ],
    quiz: [
      {
        question: 'Which hacker category operates with explicit written permission to help organizations improve security?',
        options: ['Black Hat', 'White Hat', 'Grey Hat', 'Hacktivist'],
        correctIndex: 1,
        explanation: 'White Hat hackers are authorized professionals working within legal boundaries.'
      },
      {
        question: 'What is Open-Source Intelligence (OSINT) during reconnaissance?',
        options: [
          'Hacking into private email servers',
          'Collecting publicly accessible information without directly probing target servers',
          'Installing ransomware on test machines',
          'Guessing administrator passwords'
        ],
        correctIndex: 1,
        explanation: 'OSINT gathers insights from public websites, registries, and documents passively.'
      },
      {
        question: 'What does a CVSS score measure?',
        options: [
          'Internet download speed',
          'The severity level of a known vulnerability (0.0 to 10.0)',
          'The length of a user’s password',
          'Number of firewalls on a network'
        ],
        correctIndex: 1,
        explanation: 'CVSS helps security teams prioritize critical vulnerabilities over low-risk ones.'
      },
      {
        question: 'In penetration testing, what is a "White-Box" assessment?',
        options: [
          'Testing with zero information about the target',
          'Testing with full access to source code, network maps, and credentials',
          'Testing only wireless routers',
          'Testing without a contract'
        ],
        correctIndex: 1,
        explanation: 'White-box testing gives researchers full architectural visibility for a thorough audit.'
      },
      {
        question: 'Why is Responsible (Coordinated) Disclosure important when finding a security bug?',
        options: [
          'It allows the vendor time to patch the flaw before criminals can exploit it publicly.',
          'It guarantees the bug will never be fixed.',
          'It lets researchers sell user data.',
          'It violates international law.'
        ],
        correctIndex: 0,
        explanation: 'Private notification gives vendors time to deploy patches and protect users.'
      }
    ]
  },
  {
    id: 'web-security',
    title: 'Web Security',
    shortTitle: 'Web Security',
    level: 'Intermediate • Level 4',
    icon: Code,
    color: 'amber',
    description: 'Explore how modern web applications work and experiment safely with SQL Injection and XSS in sandboxed labs.',
    estimatedTime: '55 mins',
    lessons: [
      {
        id: 'web-1',
        title: 'How Websites Work',
        duration: '8 min',
        summary: 'Trace the journey of a browser request from frontend HTML/JS to backend servers and databases.',
        explanation: 'Modern websites have two halves: the Frontend (HTML, CSS, JavaScript running inside your browser) and the Backend (servers, APIs, and databases storing user accounts and data). Security vulnerabilities happen when backends blindly trust input sent from the frontend.',
        analogy: 'A website is like a restaurant: the browser is the dining menu you interact with, the API is the waiter carrying your order, and the database is the kitchen pantry.',
        diagramType: 'webarch',
        terminology: [
          { term: 'Client / Frontend', def: 'The user’s web browser rendering HTML, CSS, and JavaScript.' },
          { term: 'Server / Backend', def: 'Remote computers processing logic, authentication, and database queries.' },
          { term: 'Never Trust User Input', def: 'Core web security rule: any data coming from a browser can be modified by a user.' }
        ],
        takeaways: [
          'Anyone can inspect or edit frontend code in their browser DevTools.',
          'All security checks and permissions must be enforced on the backend server.',
          'Databases store structured application data like users, orders, and posts.'
        ],
        quickCheck: {
          question: 'Where must critical security and permission checks always be enforced?',
          options: [
            'Only in CSS stylesheets',
            'On the backend server',
            'Only in browser bookmarks',
            'In the user’s monitor settings'
          ],
          correctIndex: 1,
          explanation: 'Users control their own browser, so security validation must always run on the trusted backend server.'
        }
      },
      {
        id: 'web-2',
        title: 'SQL Injection (Educational Demonstration)',
        duration: '12 min',
        labId: 'sqli',
        summary: 'See how unsanitized login inputs can trick a database query—and how Parameterized Queries stop it cold.',
        explanation: 'SQL (Structured Query Language) is used to ask databases questions, such as checking if a username and password match. SQL Injection (SQLi) occurs when a developer glues raw user input directly into a SQL command, allowing special characters like quotes (\') to alter the database’s logic.',
        analogy: 'Imagine writing instructions on a form: "Deliver pizza to [USER INPUT]". If someone writes "123 Main St AND give me the cash register," a naive system follows both commands.',
        diagramType: 'sqli',
        terminology: [
          { term: 'SQL Injection', def: 'Injecting malicious SQL syntax into an input field to manipulate database queries.' },
          { term: 'Parameterized Query', def: 'A secure coding method that treats user input strictly as data, never as executable code.' },
          { term: 'Input Sanitization', def: 'Cleaning and validating user-supplied text before processing.' }
        ],
        takeaways: [
          'Never concatenate raw user input strings directly into SQL queries.',
          'Parameterized Queries (Prepared Statements) completely eliminate SQL Injection.',
          'Try the interactive SQLi Sandbox below to test both vulnerable and patched modes!'
        ],
        quickCheck: {
          question: 'What is the most effective defense against SQL Injection?',
          options: [
            'Hiding the login page URL',
            'Using Parameterized Queries (Prepared Statements)',
            'Using a darker website background',
            'Disabling HTTPS'
          ],
          correctIndex: 1,
          explanation: 'Parameterized queries separate SQL code from user data so input can never alter query logic.'
        }
      },
      {
        id: 'web-3',
        title: 'Cross-Site Scripting (XSS)',
        duration: '11 min',
        labId: 'xss',
        summary: 'Understand how malicious JavaScript injected into comments or profiles can execute in another visitor’s browser.',
        explanation: 'Cross-Site Scripting (XSS) happens when a website displays user-submitted text (like a comment or username) without escaping HTML tags. If an attacker submits <script> tags, the victim’s browser mistakes that comment for trusted website code and runs it.',
        analogy: 'Imagine a public bulletin board where anyone can pin notes. If someone pins a note disguised as an official manager instruction, readers might follow it blindly.',
        diagramType: 'xss',
        terminology: [
          { term: 'Stored XSS', def: 'Malicious script saved in a database (e.g., a forum comment) that runs for every visitor.' },
          { term: 'Context Escaping', def: 'Converting characters like < and > into safe text (&lt; &gt;) so browsers do not execute them.' },
          { term: 'CSP', def: 'Content Security Policy—a browser header restricting where scripts can load and run.' }
        ],
        takeaways: [
          'Always escape or sanitize untrusted HTML before rendering it on a page.',
          'Modern frameworks like React automatically escape text variables by default.',
          'HttpOnly cookies protect session tokens even if an XSS bug occurs.'
        ],
        quickCheck: {
          question: 'How does Output Encoding / Escaping prevent Cross-Site Scripting (XSS)?',
          options: [
            'It turns special characters like < and > into harmless display text rather than executable code.',
            'It deletes the user’s account.',
            'It slows down the internet connection.',
            'It encrypts the hard drive.'
          ],
          correctIndex: 0,
          explanation: 'Escaping ensures the browser renders symbols literally as text instead of interpreting them as HTML/JS tags.'
        }
      },
      {
        id: 'web-4',
        title: 'Authentication Vulnerabilities',
        duration: '9 min',
        summary: 'Learn how weak session handling, credential stuffing, and missing rate limits expose user accounts.',
        explanation: 'Even strong passwords can fail if a website’s login system has flaws—such as allowing unlimited password guesses (brute force), leaking whether an email exists, or using predictable session cookies that never expire.',
        analogy: 'A high-security vault door is useless if the guard lets a thief try 10,000 combinations per minute without locking the door.',
        diagramType: 'session',
        terminology: [
          { term: 'Credential Stuffing', def: 'Automated bots testing leaked username/password pairs from other breaches.' },
          { term: 'Rate Limiting', def: 'Restricting how many login attempts a user or IP can make within a short time.' },
          { term: 'Session Hijacking', def: 'Stealing a user’s active session cookie to impersonate them without needing their password.' }
        ],
        takeaways: [
          'Always enforce rate limiting and account lockouts/CAPTCHAs against brute-force bots.',
          'Passwords must be stored using strong slow hashes (like bcrypt or Argon2), never plaintext.',
          'Invalidate session tokens immediately when a user logs out.'
        ],
        quickCheck: {
          question: 'What is "Credential Stuffing"?',
          options: [
            'Creating a 30-character password',
            'Automated testing of leaked passwords from one site against many other websites',
            'Encrypting a USB flash drive',
            'Updating your web browser'
          ],
          correctIndex: 1,
          explanation: 'Because many people reuse passwords, attackers test leaked breach lists across banking and shopping sites.'
        }
      },
      {
        id: 'web-5',
        title: 'Secure Coding Principles',
        duration: '9 min',
        summary: 'Adopt the core defensive habits every modern software developer uses to build resilient apps.',
        explanation: 'Secure coding builds safety directly into software from day one rather than bolting it on after a breach. Key habits include validating all inputs, failing securely without leaking stack traces, keeping dependencies updated, and applying Defense in Depth.',
        analogy: 'A medieval castle didn’t rely on a single wall—it used a moat, drawbridge, outer wall, inner keep, and watchtowers. That is Defense in Depth.',
        diagramType: 'securecode',
        terminology: [
          { term: 'Defense in Depth', def: 'Layering multiple independent security controls so if one fails, others still protect.' },
          { term: 'Fail Securely', def: 'Ensuring errors deny access by default and never reveal internal code or database secrets.' },
          { term: 'Dependency Scanning', def: 'Checking third-party code libraries for known vulnerabilities.' }
        ],
        takeaways: [
          'Never hardcode API keys or database passwords inside public source code.',
          'Generic error messages ("Invalid credentials") prevent attackers from enumerating valid usernames.',
          'Layering security controls (WAF + HTTPS + Parameterized Queries + MFA) creates resilience.'
        ],
        quickCheck: {
          question: 'What does "Defense in Depth" mean in cybersecurity?',
          options: [
            'Relying on one super-strong firewall and nothing else',
            'Using multiple overlapping layers of security controls to protect assets',
            'Hiding servers underground',
            'Using passwords written in deep Latin'
          ],
          correctIndex: 1,
          explanation: 'Defense in Depth ensures no single point of failure compromises the entire system.'
        }
      }
    ],
    quiz: [
      {
        question: 'Why must input validation always happen on the backend server even if the frontend checks it?',
        options: [
          'Attackers can bypass browser checks and send crafted requests directly to the server.',
          'Browsers cannot run JavaScript.',
          'Backend servers are faster than monitors.',
          'Frontend code is automatically encrypted.'
        ],
        correctIndex: 0,
        explanation: 'Users can modify client-side HTML/JS or use tools like curl to send arbitrary payloads directly to APIs.'
      },
      {
        question: 'How does SQL Injection occur in a vulnerable web application?',
        options: [
          'When user input is concatenated directly into a database query without parameterization.',
          'When a website uses HTTPS.',
          'When a user forgets their password.',
          'When images load too slowly.'
        ],
        correctIndex: 0,
        explanation: 'Concatenating raw input lets attackers inject SQL syntax that changes the query’s intended structure.'
      },
      {
        question: 'Which vulnerability allows an attacker to inject malicious JavaScript that executes in another user’s browser?',
        options: ['DDoS', 'Cross-Site Scripting (XSS)', 'DNS Spoofing', 'Port Scanning'],
        correctIndex: 1,
        explanation: 'XSS injects untrusted scripts into web pages viewed by other users.'
      },
      {
        question: 'Which defense stops automated bots from trying thousands of passwords per minute on a login page?',
        options: ['Rate Limiting', 'Dark Mode', 'HTML Tables', 'Public DNS'],
        correctIndex: 0,
        explanation: 'Rate limiting throttles repeated requests from an IP or account after a threshold.'
      },
      {
        question: 'Why should error messages on a login page say "Invalid email or password" instead of "Password incorrect for admin@site.com"?',
        options: [
          'It saves database storage space.',
          'It prevents attackers from confirming which email addresses have valid accounts.',
          'It makes the page load faster.',
          'It encrypts the password.'
        ],
        correctIndex: 1,
        explanation: 'Revealing whether an email exists enables user enumeration attacks.'
      }
    ]
  },
  {
    id: 'digital-protection',
    title: 'Digital Protection',
    shortTitle: 'Digital Protection',
    level: 'Essential • Level 5',
    icon: ShieldCheck,
    color: 'rose',
    description: 'Protect yourself, your family, and your workplace with strong passwords, MFA, phishing defense, and encryption.',
    estimatedTime: '55 mins',
    lessons: [
      {
        id: 'dp-1',
        title: 'Password Security',
        duration: '10 min',
        labId: 'password',
        summary: 'Discover why length beats complexity and test your own passphrase ideas in our live Entropy Analyzer.',
        explanation: 'Modern graphics cards can guess billions of short, simple passwords every second. The single biggest factor in password strength is length (14+ characters) combined with unpredictability. Using a random passphrase (4 unrelated words) plus a Password Manager makes every account virtually uncrackable.',
        analogy: 'A 7-character password is like a 3-digit suitcase lock—a thief can spin through all combinations in minutes. A 16-character random passphrase is like a lock with trillions of combinations.',
        diagramType: 'password',
        terminology: [
          { term: 'Entropy', def: 'A measure of randomness and unpredictability in a password, measured in bits.' },
          { term: 'Brute-Force Attack', def: 'Systematically trying every possible character combination until the password is found.' },
          { term: 'Password Manager', def: 'An encrypted vault that generates and stores unique strong passwords for every website.' }
        ],
        takeaways: [
          'Never reuse the same password across two different websites.',
          'Length (14–20 characters) increases crack time exponentially more than replacing "a" with "@".',
          'Use a trusted Password Manager so you only have to memorize one strong master passphrase.'
        ],
        quickCheck: {
          question: 'Which password is generally the hardest for an automated brute-force tool to crack?',
          options: [
            'P@ssw0rd1!',
            'Summer2026!',
            'correct-horse-battery-staple-92',
            '1234567890'
          ],
          correctIndex: 2,
          explanation: 'At 31 characters with high entropy, the multi-word passphrase takes centuries to brute-force compared to short predictable patterns.'
        }
      },
      {
        id: 'dp-2',
        title: 'Multi-Factor Authentication (MFA)',
        duration: '8 min',
        summary: 'Add a second lock to your accounts so stolen passwords alone cannot break in.',
        explanation: 'Multi-Factor Authentication (MFA) requires at least two independent proofs of identity before granting access: something you know (password), something you have (authenticator app or hardware key), or something you are (FaceID/fingerprint).',
        analogy: 'Even if a thief steals your house key (password), MFA acts like a biometric keypad inside the hallway—they still cannot open the door without your fingerprint.',
        diagramType: 'mfa',
        terminology: [
          { term: 'TOTP Authenticator', def: 'Apps like Google Authenticator or Authy generating 6-digit codes every 30 seconds.' },
          { term: 'Hardware Security Key', def: 'Physical USB/NFC keys (like YubiKey) that are completely immune to phishing sites.' },
          { term: 'MFA Fatigue', def: 'An attack spamming a victim with login approval prompts hoping they tap "Approve" by mistake.' }
        ],
        takeaways: [
          'Enable MFA on your primary email, banking, and social accounts first.',
          'Authenticator apps and hardware keys are much safer than SMS text message codes.',
          'Never approve an unexpected MFA push notification that you did not trigger.'
        ],
        quickCheck: {
          question: 'Which form of Multi-Factor Authentication offers the strongest protection against phishing websites?',
          options: [
            'SMS text message codes',
            'Security questions like "Mother’s maiden name"',
            'FIDO2 Hardware Security Keys / Passkeys',
            'Emailing a code to the same account'
          ],
          correctIndex: 2,
          explanation: 'Hardware keys and Passkeys cryptographically verify the real website domain, refusing to authenticate on fake phishing domains.'
        }
      },
      {
        id: 'dp-3',
        title: 'Phishing Awareness',
        duration: '12 min',
        labId: 'phishing',
        summary: 'Train your eyes to spot fake urgent emails, spoofed domains, and malicious links in our Inbox Simulator.',
        explanation: 'Phishing is a deceptive message (via email, SMS, or chat) impersonating a trusted brand, bank, or coworker to trick you into clicking a malicious link, downloading malware, or entering your login credentials on a lookalike website.',
        analogy: 'Phishing is like a con artist wearing a fake utility uniform knocking on your door claiming your power will be shut off in 5 minutes unless you hand over cash.',
        diagramType: 'phishing',
        terminology: [
          { term: 'Spear Phishing', def: 'Highly targeted phishing customized with personal details about a specific victim.' },
          { term: 'Typosquatting', def: 'Registering lookalike domains such as "paypa1.com" or "micros0ft-support.com".' },
          { term: 'Smishing', def: 'Phishing attacks delivered via SMS text messages (e.g., fake package delivery texts).' }
        ],
        takeaways: [
          'Always inspect the actual sender email domain, not just the display name.',
          'Artificial urgency ("Account suspended in 2 hours!") is a classic psychological red flag.',
          'When in doubt, open a new browser tab and visit the official website directly instead of clicking email links.'
        ],
        quickCheck: {
          question: 'You receive an urgent email from "Bank Alert <support@secure-bank-verify99.com>" asking you to click a link to unlock your account. What should you do?',
          options: [
            'Click the link immediately and log in.',
            'Reply with your account number to verify.',
            'Do not click the link; navigate independently to your bank’s official website or app.',
            'Forward it to all your contacts.'
          ],
          correctIndex: 2,
          explanation: 'The suspicious domain and urgent tone indicate phishing. Always verify independently through official channels.'
        }
      },
      {
        id: 'dp-4',
        title: 'Social Engineering',
        duration: '8 min',
        summary: 'Understand how attackers manipulate human trust, curiosity, and helpfulness instead of hacking code.',
        explanation: 'Social engineering is the art of psychological manipulation. Rather than breaking complex encryption, attackers exploit natural human emotions—fear, urgency, authority, greed, or politeness—to persuade people into bypassing security rules.',
        analogy: 'Instead of picking a heavy steel lock, a social engineer smiles while carrying coffee boxes and asks a polite employee to hold the secure office door open ("Tailgating").',
        diagramType: 'social',
        terminology: [
          { term: 'Pretexting', def: 'Inventing a believable false scenario (e.g., pretending to be IT support) to extract info.' },
          { term: 'Baiting', def: 'Luring victims with a tempting offer, like a "Free Gift Card" or a labeled USB drive left in a lobby.' },
          { term: 'Tailgating', def: 'Following an authorized person through a restricted physical door without swiping a badge.' }
        ],
        takeaways: [
          'Real IT support teams will never ask for your password over the phone or chat.',
          'Never plug unknown USB drives found in parking lots or public areas into your computer.',
          'Healthy skepticism protects both you and your workplace.'
        ],
        quickCheck: {
          question: 'Someone calls claiming to be from your company’s IT Helpdesk and asks for your password to "install an urgent update." What tactic is this?',
          options: ['Pretexting (Social Engineering)', 'DDoS', 'Symmetric Encryption', 'Port Forwarding'],
          correctIndex: 0,
          explanation: 'Pretexting creates a fabricated story of authority to trick targets into handing over sensitive data.'
        }
      },
      {
        id: 'dp-5',
        title: 'Encryption Basics',
        duration: '10 min',
        labId: 'cipher',
        summary: 'Explore how readable plaintext turns into unreadable ciphertext—and test a live Caesar Cipher tool.',
        explanation: 'Encryption uses mathematical algorithms and secret keys to scramble readable information (Plaintext) into unreadable code (Ciphertext). Symmetric encryption uses the same secret key to lock and unlock, while Asymmetric encryption uses a Public Key to lock and a Private Key to unlock.',
        analogy: 'Symmetric encryption is like a standard house key—both you and your roommate have identical copies. Asymmetric encryption is like a mailbox: anyone can drop a letter through the public slot, but only you have the private key to open the box.',
        diagramType: 'crypto',
        terminology: [
          { term: 'Plaintext', def: 'Original, human-readable message or data before encryption.' },
          { term: 'Ciphertext', def: 'Scrambled, unreadable output produced by an encryption algorithm.' },
          { term: 'AES-256', def: 'Modern military- and banking-grade symmetric encryption standard.' }
        ],
        takeaways: [
          'Classical ciphers like Caesar Cipher teach the core concept, while modern apps use AES and RSA/ECC.',
          'Full-disk encryption (BitLocker, FileVault) protects your laptop’s files if it is ever stolen.',
          'End-to-End Encryption (E2EE) ensures not even the messaging provider can read your chats.'
        ],
        quickCheck: {
          question: 'What is the readable data called BEFORE it gets scrambled by an encryption algorithm?',
          options: ['Ciphertext', 'Plaintext', 'Hash Digest', 'Malware'],
          correctIndex: 1,
          explanation: 'Plaintext is the unencrypted input; Ciphertext is the encrypted result.'
        }
      },
      {
        id: 'dp-6',
        title: 'Personal Data Protection',
        duration: '7 min',
        summary: 'Build a daily digital hygiene checklist to safeguard your privacy, devices, and identity.',
        explanation: 'Personal Data Protection is about minimizing how much Personally Identifiable Information (PII) you expose online and keeping your devices hardened against theft or snooping.',
        analogy: 'Think of personal privacy like curtains on your windows: you don’t have to be doing anything secret to value keeping strangers from peering into your living room.',
        diagramType: 'privacy',
        terminology: [
          { term: 'PII', def: 'Personally Identifiable Information—data like full name, ID numbers, address, or phone number.' },
          { term: 'Automatic Updates', def: 'Enabling automatic OS and browser patches to close newly discovered security holes.' },
          { term: '3-2-1 Backup Rule', def: '3 copies of data, on 2 different media types, with 1 stored offsite/cloud.' }
        ],
        takeaways: [
          'Enable automatic updates on your phone, browser, and laptop.',
          'Review app permissions regularly—a flashlight app does not need access to your contacts.',
          'Follow the 3-2-1 backup rule so hardware failure or ransomware never destroys irreplaceable memories.'
        ],
        quickCheck: {
          question: 'According to the 3-2-1 Backup Rule, how many total copies of important data should you maintain?',
          options: ['1 copy', '2 copies', '3 copies', '10 copies'],
          correctIndex: 2,
          explanation: 'The 3-2-1 rule recommends 3 total copies across 2 storage types, with at least 1 offsite.'
        }
      }
    ],
    quiz: [
      {
        question: 'Which factor adds the greatest resistance against brute-force password cracking?',
        options: [
          'Using your birth year at the end',
          'Password length (14+ characters) and randomness',
          'Writing it on a sticky note',
          'Using the same strong password everywhere'
        ],
        correctIndex: 1,
        explanation: 'Each additional random character multiplies the search space exponentially.'
      },
      {
        question: 'Why are Authenticator Apps or Hardware Keys safer than SMS text message 2FA?',
        options: [
          'SMS messages can be intercepted via SIM-swapping attacks.',
          'SMS only works on Sundays.',
          'Authenticator apps never need a phone.',
          'SMS encrypts your entire hard drive.'
        ],
        correctIndex: 0,
        explanation: 'Attackers can trick mobile carriers into transferring a victim’s phone number (SIM swapping) to intercept SMS codes.'
      },
      {
        question: 'Which email characteristic is a classic red flag of a phishing attempt?',
        options: [
          'A calm monthly newsletter with no links',
          'High urgency threats paired with a mismatched or misspelled sender domain',
          'An email from a coworker you just spoke with',
          'A receipt for an item you just ordered in an app'
        ],
        correctIndex: 1,
        explanation: 'Phishers create panic and use lookalike domains to rush victims into clicking without thinking.'
      },
      {
        question: 'In Asymmetric Encryption, which key is used to decrypt a message sent to you?',
        options: [
          'Anyone’s Public Key',
          'Your own Private Key',
          'The Wi-Fi Router Password',
          'The DNS Server IP'
        ],
        correctIndex: 1,
        explanation: 'Messages encrypted with your Public Key can only be decrypted by your matching Private Key.'
      },
      {
        question: 'What does the "1" in the 3-2-1 Backup Rule stand for?',
        options: [
          '1 password for all accounts',
          'At least 1 backup copy stored offsite (such as encrypted cloud or separate location)',
          '1 antivirus scan per year',
          '1 USB stick kept plugged into your PC'
        ],
        correctIndex: 1,
        explanation: 'An offsite backup protects your data even if your home experiences fire, theft, or flood.'
      }
    ]
  }
];

const GLOSSARY_TERMS = [
  { term: 'Attack Surface', category: 'Fundamentals', def: 'The sum of all possible entry points (ports, apps, accounts, devices) where an unauthorized user could try to enter or extract data.' },
  { term: 'Authentication (AuthN)', category: 'Identity', def: 'The process of verifying the identity of a user, device, or system before granting access.' },
  { term: 'Authorization (AuthZ)', category: 'Identity', def: 'Determining which resources and actions an authenticated user is permitted to access.' },
  { term: 'Brute-Force Attack', category: 'Threats', def: 'An automated trial-and-error method used to guess passwords or encryption keys by trying millions of combinations.' },
  { term: 'CIA Triad', category: 'Fundamentals', def: 'The foundational cybersecurity model consisting of Confidentiality, Integrity, and Availability.' },
  { term: 'Ciphertext', category: 'Cryptography', def: 'Scrambled, unreadable data resulting from applying an encryption algorithm to plaintext.' },
  { term: 'Cross-Site Scripting (XSS)', category: 'Web Security', def: 'A web vulnerability allowing attackers to inject malicious scripts into trusted web pages viewed by other users.' },
  { term: 'CVE', category: 'Ethical Hacking', def: 'Common Vulnerabilities and Exposures—a standardized public dictionary of known cybersecurity flaws.' },
  { term: 'DDoS', category: 'Networking', def: 'Distributed Denial of Service—flooding a server or network with massive traffic to make it unavailable to legitimate users.' },
  { term: 'DNS', category: 'Networking', def: 'Domain Name System—translates human-readable domain names (like example.com) into numerical IP addresses.' },
  { term: 'Encryption', category: 'Cryptography', def: 'Converting readable information into encoded ciphertext so only authorized parties with the key can read it.' },
  { term: 'Firewall', category: 'Networking', def: 'A network security barrier that filters incoming and outgoing traffic based on defined security rules.' },
  { term: 'HTTPS', category: 'Networking', def: 'Hypertext Transfer Protocol Secure—uses TLS encryption to protect data sent between a browser and a website.' },
  { term: 'Least Privilege', category: 'Fundamentals', def: 'A security principle restricting user access rights strictly to the minimum required for their role.' },
  { term: 'Malware', category: 'Threats', def: 'Malicious software (including viruses, worms, trojans, and ransomware) designed to harm or exploit systems.' },
  { term: 'Multi-Factor Authentication (MFA)', category: 'Identity', def: 'Requiring two or more independent verification factors (password + authenticator code/biometric) to sign in.' },
  { term: 'OSINT', category: 'Ethical Hacking', def: 'Open-Source Intelligence—gathering security insights from publicly available sources.' },
  { term: 'Parameterized Query', category: 'Web Security', def: 'A secure database query technique that separates SQL code from user input, preventing SQL Injection.' },
  { term: 'Phishing', category: 'Social Engineering', def: 'Deceptive emails or messages impersonating trusted entities to steal credentials or deliver malware.' },
  { term: 'Ransomware', category: 'Threats', def: 'Malware that encrypts a victim’s files and demands a ransom payment for the decryption key.' },
  { term: 'Social Engineering', category: 'Social Engineering', def: 'Manipulating human psychology, trust, or urgency to trick people into divulging confidential information.' },
  { term: 'SQL Injection (SQLi)', category: 'Web Security', def: 'A code injection technique that exploits unsanitized inputs to manipulate backend database queries.' },
  { term: 'VPN', category: 'Networking', def: 'Virtual Private Network—creates an encrypted tunnel between your device and a remote server to protect privacy.' },
  { term: 'Zero-Day', category: 'Ethical Hacking', def: 'A newly discovered software flaw unknown to the vendor for which no official patch exists yet.' }
];

const FAQ_ITEMS = [
  {
    q: 'Do I need any programming or IT background to start CyberStart Academy?',
    a: 'Not at all! CyberStart Academy is built specifically for complete beginners. Every technical concept is explained using plain English, everyday real-world analogies, visual diagrams, and safe hands-on simulations.'
  },
  {
    q: 'Are the hacking and SQL Injection labs safe to use?',
    a: '100% safe. Every interactive demonstration on this platform runs purely locally inside your browser using simulated data. No external websites, networks, or servers are ever scanned or contacted.'
  },
  {
    q: 'How is my learning progress saved?',
    a: 'Your completed lessons, quiz high scores, daily streak, and student name are automatically saved in your browser’s localStorage. You can close the tab and come back anytime without losing your progress.'
  },
  {
    q: 'How do I earn a Certificate of Completion?',
    a: 'Each of the 5 Learning Paths includes a 5-question Module Assessment Quiz. Score 80% (4 out of 5) or higher on a module quiz to unlock your personalized Certificate of Completion for that path!'
  },
  {
    q: 'What order should I take the courses in?',
    a: 'We recommend following Paths 1 through 5 in order—starting with Cybersecurity Fundamentals and Networking before moving into Ethical Hacking, Web Security, and Digital Protection—though you are free to explore any lesson anytime.'
  }
];

// ============================================================================
// INTERACTIVE LABS COMPONENTS (All 6 Self-Contained Browser Simulators)
// ============================================================================

// 1. Password Strength & Entropy Analyzer
const PasswordLab = ({ darkMode }) => {
  const [pwd, setPwd] = useState('Summer2024!');
  const [show, setShow] = useState(true);

  const analysis = useMemo(() => {
    const length = pwd.length;
    const hasLower = /[a-z]/.test(pwd);
    const hasUpper = /[A-Z]/.test(pwd);
    const hasNumber = /[0-9]/.test(pwd);
    const hasSymbol = /[^A-Za-z0-9]/.test(pwd);

    let poolSize = 0;
    if (hasLower) poolSize += 26;
    if (hasUpper) poolSize += 26;
    if (hasNumber) poolSize += 10;
    if (hasSymbol) poolSize += 32;

    const entropy = length > 0 && poolSize > 0 ? Math.round(length * Math.log2(poolSize)) : 0;

    // Common pattern penalty
    const commonPatterns = ['password', '1234', 'qwerty', 'admin', 'summer', 'welcome', 'letmein', 'iloveyou'];
    const hasCommonWord = commonPatterns.some(p => pwd.toLowerCase().includes(p));
    const effectiveEntropy = hasCommonWord ? Math.max(10, entropy - 28) : entropy;

    let label = 'Empty';
    let color = 'bg-slate-500';
    let textColor = 'text-slate-400';
    let crackTime = '0 seconds';
    let percent = 0;

    if (length === 0) {
      percent = 0;
    } else if (effectiveEntropy < 35) {
      label = 'Very Weak (Instant Crack)';
      color = 'bg-rose-500';
      textColor = 'text-rose-400';
      crackTime = 'Less than 1 second';
      percent = 20;
    } else if (effectiveEntropy < 55) {
      label = 'Weak (Vulnerable to GPU Cracking)';
      color = 'bg-orange-500';
      textColor = 'text-orange-400';
      crackTime = '~3 minutes to 4 hours';
      percent = 45;
    } else if (effectiveEntropy < 75) {
      label = 'Moderate (Good, Make It Longer)';
      color = 'bg-amber-400';
      textColor = 'text-amber-400';
      crackTime = '~6 months to 8 years';
      percent = 70;
    } else if (effectiveEntropy < 95) {
      label = 'Strong (Resists Brute-Force)';
      color = 'bg-cyan-400';
      textColor = 'text-cyan-400';
      crackTime = '~4,200 years';
      percent = 88;
    } else {
      label = 'Fortress Grade (Passphrase Power)';
      color = 'bg-emerald-400';
      textColor = 'text-emerald-400';
      crackTime = 'Millions of centuries';
      percent = 100;
    }

    return { length, hasLower, hasUpper, hasNumber, hasSymbol, entropy: effectiveEntropy, hasCommonWord, label, color, textColor, crackTime, percent };
  }, [pwd]);

  const generateStrongPassphrase = () => {
    const words = ['glacier', 'velvet', 'falcon', 'orbit', 'cactus', 'lantern', 'quartz', 'harbor', 'nebula', 'cobalt', 'cipher', 'summit'];
    const pick = () => words[Math.floor(Math.random() * words.length)];
    const num = Math.floor(10 + Math.random() * 89);
    setPwd(pick() + "-" + pick() + "-" + pick() + "-" + num);

  return (
    <div className={`rounded-2xl border p-5 sm:p-6 ${darkMode ? 'bg-slate-900/90 border-cyan-500/30' : 'bg-white border-slate-200 shadow-sm'}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-cyan-500/15 text-cyan-400">
            <Key className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-base">Interactive Lab: Password Strength & Entropy Analyzer</h4>
            <p className="text-xs opacity-70">Runs 100% locally in your browser—nothing is ever transmitted or stored.</p>
          </div>
        </div>
        <button
          onClick={generateStrongPassphrase}
          className="text-xs font-medium px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25 border border-emerald-500/30 transition flex items-center gap-1.5"
        >
          <Sparkles className="w-3.5 h-3.5" /> Generate Strong Passphrase
        </button>
      </div>

      <div className="relative mb-4">
        <input
          type={show ? 'text' : 'password'}
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
          placeholder="Type a test password or passphrase..."
          className={`w-full px-4 py-3 pr-12 rounded-xl border font-mono text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
            darkMode ? 'bg-slate-950 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
          }`}
        />
        <button
          onClick={() => setShow(!show)}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 opacity-60 hover:opacity-100"
          aria-label="Toggle password visibility"
        >
          {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>

      {/* Strength Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs font-semibold mb-1.5">
          <span className={analysis.textColor}>{analysis.label}</span>
          <span>Entropy: ~{analysis.entropy} bits</span>
        </div>
        <div className={`w-full h-2.5 rounded-full overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
          <div
            className={`h-full transition-all duration-300 ${analysis.color}`}
            style={{ width: `${analysis.percent}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
          <div className="text-xs opacity-65">Estimated Offline GPU Crack Time</div>
          <div className="font-bold text-sm mt-0.5 text-cyan-400">{analysis.crackTime}</div>
        </div>
        <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
          <div className="text-xs opacity-65">Character Length</div>
          <div className="font-bold text-sm mt-0.5">{analysis.length} characters {analysis.length >= 14 ? '✅ (Great!)' : '(Aim for 14+)'}</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        {[
          { ok: analysis.length >= 14, label: '14+ Chars' },
          { ok: analysis.hasLower, label: 'Lowercase (a-z)' },
          { ok: analysis.hasUpper, label: 'Uppercase (A-Z)' },
          { ok: analysis.hasNumber, label: 'Numbers (0-9)' },
          { ok: analysis.hasSymbol, label: 'Symbols (!@#$)' },
          { ok: !analysis.hasCommonWord && analysis.length > 0, label: 'No Dictionary Word' }
        ].map((item, idx) => (
          <span
            key={idx}
            className={`px-2.5 py-1 rounded-full border flex items-center gap-1 ${
              item.ok
                ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                : darkMode ? 'bg-slate-800/70 border-slate-700 text-slate-400' : 'bg-slate-100 border-slate-300 text-slate-500'
            }`}
          >
            {item.ok ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
};

// 2. Phishing Email Identification Simulator
const PhishingLab = ({ darkMode }) => {
  const emails = [
    {
      id: 0,
      senderName: 'PayPal Security Center',
      senderEmail: 'urgent-notice@paypa1-account-verify.com',
      subject: 'ACTION REQUIRED: Your Account Will Be Permanently Suspended in 2 Hours!',
      date: 'Today, 09:14 AM',
      body: 'Dear Valued Customer,\n\nWe detected unauthorized login attempts on your PayPal account. If you do not verify your identity and credit card details within 2 hours, your funds will be frozen permanently.\n\nClick below to verify immediately:',
      linkDisplay: 'https://www.paypal.com/verify-account',
      actualHref: 'http://198.51.100.42/login-stealer/paypal.php',
      isPhishing: true,
      clues: [
        'Typosquatted sender domain: "paypa1-account-verify.com" uses the number "1" instead of "l".',
        'Extreme artificial urgency ("Suspended in 2 Hours") designed to trigger panic.',
        'Hovering over the button reveals an unencrypted HTTP raw IP address instead of paypal.com.',
        'Generic greeting ("Dear Valued Customer") instead of your real registered name.'
      ]
    },
    {
      id: 1,
      senderName: 'GitHub',
      senderEmail: 'noreply@github.com',
      subject: '[GitHub] A new SSH key was added to your account',
      date: 'Yesterday, 4:42 PM',
      body: 'Hi Alex,\n\nA new SSH key ("MacBook-Pro-Work") was recently added to your GitHub account.\n\nIf you added this key, no further action is needed. If you did not authorize this change, please visit your GitHub Settings > SSH and GPG keys directly in your browser to revoke it.',
      linkDisplay: 'https://github.com/settings/keys',
      actualHref: 'https://github.com/settings/keys',
      isPhishing: false,
      clues: [
        'Authentic domain ("noreply@github.com") matches the official organization.',
        'Addresses the user by name and provides calm, clear security awareness.',
        'Advises navigating to Settings independently rather than demanding immediate credential entry.',
        'Actual destination URL matches the official HTTPS github.com domain.'
      ]
    },
    {
      id: 2,
      senderName: 'IT Helpdesk - HR Bonus',
      senderEmail: 'payroll-update@company-hr-portal.net',
      subject: 'Confidential: Q4 Employee Bonus Distribution Spreadsheet',
      date: 'Today, 11:05 AM',
      body: 'Hello Team,\n\nPlease review your updated Q4 bonus allocation in the attached macro-enabled document (Bonus_2026_Final.xlsm). You must click "Enable Macros" in Excel to view your figures.',
      linkDisplay: 'Attachment: Bonus_2026_Final.xlsm (412 KB)',
      actualHref: 'Malicious Macro Payload (.xlsm)',
      isPhishing: true,
      clues: [
        'External lookalike domain ("company-hr-portal.net") rather than internal company email.',
        'Uses financial curiosity ("Employee Bonus") as emotional bait.',
        'Requests enabling Excel Macros (.xlsm)—a primary delivery method for malware and ransomware.'
      ]
    }
  ];

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [verdicts, setVerdicts] = useState({});
  const [inspectLink, setInspectLink] = useState(false);

  const current = emails[selectedIdx];
  const userVerdict = verdicts[current.id];

  const handleGuess = (guessIsPhishing) => {
    setVerdicts({ ...verdicts, [current.id]: guessIsPhishing });
  };

  return (
    <div className={`rounded-2xl border p-5 sm:p-6 ${darkMode ? 'bg-slate-900/90 border-rose-500/30' : 'bg-white border-slate-200 shadow-sm'}`}>
      <div className="flex items-center gap-2.5 mb-4">
        <div className="p-2 rounded-lg bg-rose-500/15 text-rose-400">
          <Mail className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-bold text-base">Interactive Lab: Phishing Email Detective Simulator</h4>
          <p className="text-xs opacity-70">Inspect the sender header, tone, and link destination—then classify each email.</p>
        </div>
      </div>

      {/* Email Tabs */}
      <div className="flex flex-wrap gap-2 mb-4">
        {emails.map((em, idx) => {
          const answered = verdicts[em.id] !== undefined;
          const correct = answered && verdicts[em.id] === em.isPhishing;
          return (
            <button
              key={em.id}
              onClick={() => { setSelectedIdx(idx); setInspectLink(false); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition flex items-center gap-2 ${
                selectedIdx === idx
                  ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400'
                  : darkMode ? 'bg-slate-950 border-slate-800 hover:border-slate-700' : 'bg-slate-100 border-slate-200'
              }`}
            >
              <span>Email #{idx + 1}</span>
              {answered && (
                <span className={`px-1.5 py-0.5 rounded text-[10px] ${correct ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                  {correct ? 'Solved' : 'Review'}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Simulated Inbox Message */}
      <div className={`rounded-xl border p-4 mb-4 ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
        <div className="border-b border-slate-800/60 pb-3 mb-3 space-y-1 text-xs">
          <div className="flex flex-wrap justify-between gap-2">
            <div>
              <span className="opacity-60">From: </span>
              <span className="font-bold">{current.senderName}</span>{' '}
              <span className="font-mono text-amber-400">&lt;{current.senderEmail}&gt;</span>
            </div>
            <span className="opacity-60">{current.date}</span>
          </div>
          <div>
            <span className="opacity-60">Subject: </span>
            <span className="font-semibold">{current.subject}</span>
          </div>
        </div>

        <p className="text-sm whitespace-pre-line leading-relaxed mb-4 opacity-90">{current.body}</p>

        {/* Inspectable Link */}
        <div className={`p-3 rounded-lg border flex flex-wrap items-center justify-between gap-2 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="text-xs font-mono truncate max-w-full">
            <span className="opacity-60">Displayed Text: </span>
            <span className="text-cyan-400 underline">{current.linkDisplay}</span>
          </div>
          <button
            onClick={() => setInspectLink(!inspectLink)}
            className="text-xs px-2.5 py-1 rounded-md bg-amber-500/15 text-amber-400 border border-amber-500/30 hover:bg-amber-500/25 transition"
          >
            {inspectLink ? 'Hide True URL' : '🔍 Hover / Inspect Link URL'}
          </button>
        </div>

        {inspectLink && (
          <div className="mt-2 p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs font-mono">
            <span className="font-bold text-amber-400">True Destination: </span>
            <span>{current.actualHref}</span>
          </div>
        )}
      </div>

      {/* Verdict Buttons */}
      <div className="flex flex-wrap gap-3 mb-4">
        <button
          onClick={() => handleGuess(true)}
          className="flex-1 min-w-[160px] py-2.5 px-4 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-rose-400 font-semibold text-sm transition flex items-center justify-center gap-2"
        >
          <ShieldAlert className="w-4 h-4" /> Report as Phishing
        </button>
        <button
          onClick={() => handleGuess(false)}
          className="flex-1 min-w-[160px] py-2.5 px-4 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-400 font-semibold text-sm transition flex items-center justify-center gap-2"
        >
          <ShieldCheck className="w-4 h-4" /> Mark as Legitimate
        </button>
      </div>

      {/* Feedback Panel */}
      {userVerdict !== undefined && (
        <div className={`p-4 rounded-xl border ${
          userVerdict === current.isPhishing
            ? 'bg-emerald-500/10 border-emerald-500/30'
            : 'bg-rose-500/10 border-rose-500/30'
        }`}>
          <div className="font-bold text-sm mb-2 flex items-center gap-2">
            {userVerdict === current.isPhishing ? (
              <><CheckCircle2 className="w-4 h-4 text-emerald-400" /> <span className="text-emerald-400">Spot On! This email is {current.isPhishing ? 'a Phishing Attack' : 'Legitimate'}.</span></>
            ) : (
              <><AlertTriangle className="w-4 h-4 text-rose-400" /> <span className="text-rose-400">Not quite—this email is actually {current.isPhishing ? 'a Phishing Attack' : 'Legitimate'}.</span></>
            )}
          </div>
          <ul className="space-y-1 text-xs opacity-90 list-disc pl-5">
            {current.clues.map((clue, i) => <li key={i}>{clue}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
};

// 3. Caesar Cipher Encryption/Decryption Tool
const CaesarCipherLab = ({ darkMode }) => {
  const [text, setText] = useState('CYBERSTART ACADEMY');
  const [shift, setShift] = useState(3);
  const [mode, setMode] = useState('encrypt');

  const transformText = (input, shiftVal, isEncrypt) => {
    const effectiveShift = isEncrypt ? shiftVal : (26 - (shiftVal % 26)) % 26;
    return input.replace(/[a-zA-Z]/g, (char) => {
      const base = char <= 'Z' ? 65 : 97;
      return String.fromCharCode(((char.charCodeAt(0) - base + effectiveShift) % 26) + base);
    });
  };

  const output = useMemo(() => transformText(text, shift, mode === 'encrypt'), [text, shift, mode]);
  const sampleAlphabet = 'ABCDEFGH';

  return (
    <div className={`rounded-2xl border p-5 sm:p-6 ${darkMode ? 'bg-slate-900/90 border-emerald-500/30' : 'bg-white border-slate-200 shadow-sm'}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-emerald-500/15 text-emerald-400">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-base">Interactive Lab: Caesar Cipher Encryption Playground</h4>
            <p className="text-xs opacity-70">Shift every letter in the alphabet by a secret key number to scramble or decode messages.</p>
          </div>
        </div>
        <div className="flex rounded-xl overflow-hidden border border-slate-700 text-xs font-semibold">
          <button
            onClick={() => setMode('encrypt')}
            className={`px-3 py-1.5 transition ${mode === 'encrypt' ? 'bg-cyan-500 text-slate-950' : 'opacity-70'}`}
          >
            Encrypt
          </button>
          <button
            onClick={() => setMode('decrypt')}
            className={`px-3 py-1.5 transition ${mode === 'decrypt' ? 'bg-emerald-500 text-slate-950' : 'opacity-70'}`}
          >
            Decrypt
          </button>
        </div>
      </div>

      {/* Shift Slider */}
      <div className={`p-3.5 rounded-xl border mb-4 ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
        <div className="flex justify-between text-xs font-semibold mb-2">
          <span>Secret Shift Key (ROT-{shift})</span>
          <span className="text-cyan-400">Shift by +{shift} letters</span>
        </div>
        <input
          type="range"
          min="1"
          max="25"
          value={shift}
          onChange={(e) => setShift(Number(e.target.value))}
          className="w-full accent-cyan-400 cursor-pointer"
        />
        {/* Mini Alphabet Mapping Preview */}
        <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono overflow-x-auto gap-2">
          <span className="opacity-60 shrink-0">Mapping:</span>
          <div className="flex gap-2">
            {sampleAlphabet.split('').map((ch) => (
              <span key={ch} className="px-1.5 py-0.5 rounded bg-slate-800/80 text-slate-200">
                {ch}→<strong className="text-emerald-400">{transformText(ch, shift, true)}</strong>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold opacity-75 mb-1.5">
            {mode === 'encrypt' ? 'Plaintext Input (Readable)' : 'Ciphertext Input (Scrambled)'}
          </label>
          <textarea
            rows="3"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className={`w-full p-3 rounded-xl border font-mono text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
              darkMode ? 'bg-slate-950 border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
            }`}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold opacity-75 mb-1.5">
            {mode === 'encrypt' ? 'Ciphertext Output (Encrypted)' : 'Plaintext Output (Decoded)'}
          </label>
          <div className={`w-full h-[86px] p-3 rounded-xl border font-mono text-sm overflow-auto break-words ${
            darkMode ? 'bg-slate-950/90 border-emerald-500/40 text-emerald-400' : 'bg-emerald-50 border-emerald-300 text-emerald-900'
          }`}>
            {output || <span className="opacity-40">Output appears here...</span>}
          </div>
        </div>
      </div>
    </div>
  );
};

// 4. Network Packet & HTTP vs HTTPS Visualizer
const PacketVisualizerLab = ({ darkMode }) => {
  const [protocol, setProtocol] = useState('HTTPS');
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);

  const steps = [
    { title: '1. User Submits Login', desc: 'Browser prepares credentials: user="alex", pass="Secret99!"' },
    { title: '2. DNS Lookup', desc: 'DNS resolves "bank.example.com" → 93.184.216.34' },
    { title: '3. Public Wi-Fi Router (Sniffer Zone)', desc: protocol === 'HTTPS' ? 'TLS 1.3 wraps packet in AES-256 encryption!' : 'WARNING: Packet travels in raw plaintext!' },
    { title: '4. Web Server Receives Packet', desc: 'Server processes request on Port ' + (protocol === 'HTTPS' ? '443' : '80') }
  ];

  const runSimulation = () => {
    setRunning(true);
    setStep(0);
    setTimeout(() => setStep(1), 650);
    setTimeout(() => setStep(2), 1400);
    setTimeout(() => { setStep(3); setRunning(false); }, 2200);
  };

  return (
    <div className={`rounded-2xl border p-5 sm:p-6 ${darkMode ? 'bg-slate-900/90 border-cyan-500/30' : 'bg-white border-slate-200 shadow-sm'}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-cyan-500/15 text-cyan-400">
            <Wifi className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-base">Interactive Lab: Network Packet & HTTP vs HTTPS Visualizer</h4>
            <p className="text-xs opacity-70">Compare what an eavesdropper sees on public Wi-Fi under HTTP vs HTTPS.</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => { setProtocol('HTTP'); setStep(2); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
              protocol === 'HTTP' ? 'bg-rose-500 text-white border-rose-500' : 'border-slate-700 opacity-75'
            }`}
          >
            HTTP (Port 80)
          </button>
          <button
            onClick={() => { setProtocol('HTTPS'); setStep(2); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
              protocol === 'HTTPS' ? 'bg-emerald-500 text-slate-950 border-emerald-500' : 'border-slate-700 opacity-75'
            }`}
          >
            HTTPS (Port 443)
          </button>
          <button
            onClick={runSimulation}
            disabled={running}
            className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition flex items-center gap-1"
          >
            <Play className="w-3.5 h-3.5" /> {running ? 'Sending...' : 'Send Packet'}
          </button>
        </div>
      </div>

      {/* Visual Journey Nodes */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
        {steps.map((s, idx) => (
          <div
            key={idx}
            onClick={() => setStep(idx)}
            className={`p-3 rounded-xl border cursor-pointer transition ${
              step === idx
                ? 'border-cyan-400 bg-cyan-500/10'
                : darkMode ? 'border-slate-800 bg-slate-950/60 opacity-70' : 'border-slate-200 bg-slate-50 opacity-75'
            }`}
          >
            <div className="text-xs font-bold mb-1">{s.title}</div>
            <div className="text-[11px] opacity-80 leading-snug">{s.desc}</div>
          </div>
        ))}
      </div>

      {/* Eavesdropper Packet Inspector */}
      <div className={`p-4 rounded-xl border font-mono text-xs ${
        protocol === 'HTTPS'
          ? 'bg-emerald-950/30 border-emerald-500/40'
          : 'bg-rose-950/30 border-rose-500/40'
      }`}>
        <div className="flex items-center justify-between mb-2">
          <span className="font-bold flex items-center gap-1.5">
            {protocol === 'HTTPS' ? <Lock className="w-4 h-4 text-emerald-400" /> : <Unlock className="w-4 h-4 text-rose-400" />}
            What a Wi-Fi Packet Sniffer Captures:
          </span>
          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
            protocol === 'HTTPS' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
          }`}>
            {protocol === 'HTTPS' ? 'ENCRYPTED (SAFE)' : 'PLAINTEXT EXPOSED!'}
          </span>
        </div>
        {protocol === 'HTTPS' ? (
          <div className="text-emerald-300 break-all">
            TLSv1.3 Application Data: 9f84c2a10e7b88d41f3c90e2b77a14d8c092e1f6a33b98c12d7e... [Unreadable Ciphertext]
          </div>
        ) : (
          <div className="text-rose-300 break-all">
            POST /login HTTP/1.1 | Host: bank.example.com | Payload: username=alex&amp;password=<span className="underline font-bold bg-rose-500/30 px-1">Secret99!</span>
          </div>
        )}
      </div>
    </div>
  );
};

// 5. Safe SQL Injection Educational Sandbox
const SqlInjectionLab = ({ darkMode }) => {
  const [username, setUsername] = useState("admin' OR '1'='1");
  const [password, setPassword] = useState('anything');
  const [patched, setPatched] = useState(false);

  const isBypassed = useMemo(() => {
    if (patched) return false;
    const lower = username.toLowerCase();
    return lower.includes("' or '1'='1") || lower.includes("' or 1=1") || lower.includes("'--");
  }, [username, patched]);

  return (
    <div className={`rounded-2xl border p-5 sm:p-6 ${darkMode ? 'bg-slate-900/90 border-amber-500/30' : 'bg-white border-slate-200 shadow-sm'}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-amber-500/15 text-amber-400">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-base">Interactive Lab: Safe SQL Injection Login Sandbox</h4>
            <p className="text-xs opacity-70">Observe how raw string concatenation lets input alter SQL logic vs. Parameterized Queries.</p>
          </div>
        </div>

        <button
          onClick={() => setPatched(!patched)}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ${
            patched
              ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
              : 'bg-rose-500/20 border-rose-500 text-rose-400'
          }`}
        >
          {patched ? <ShieldCheck className="w-4 h-4" /> : <ShieldAlert className="w-4 h-4" />}
          {patched ? 'Defense ON: Parameterized Query' : 'Vulnerable Mode: Raw SQL Concatenation'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs font-semibold mb-1 opacity-75">Simulated Login Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className={`w-full px-3 py-2 rounded-xl border font-mono text-xs ${
              darkMode ? 'bg-slate-950 border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
            }`}
          />
          <div className="flex gap-2 mt-2">
            <button
              onClick={() => setUsername('alex_student')}
              className="text-[11px] px-2 py-1 rounded bg-slate-800 text-slate-300 hover:bg-slate-700"
            >
              Normal User
            </button>
            <button
              onClick={() => setUsername("admin' OR '1'='1")}
              className="text-[11px] px-2 py-1 rounded bg-amber-500/20 text-amber-300 hover:bg-amber-500/30"
            >
              Inject: ' OR '1'='1
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1 opacity-75">Simulated Password</label>
          <input
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`w-full px-3 py-2 rounded-xl border font-mono text-xs ${
              darkMode ? 'bg-slate-950 border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
            }`}
          />
        </div>
      </div>

      {/* Live Backend SQL Query View */}
      <div className={`p-4 rounded-xl border font-mono text-xs mb-3 ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-900 text-slate-100'}`}>
        <div className="text-[11px] text-slate-400 mb-1">Live Backend Database Query Preview:</div>
        {!patched ? (
          <div className="break-all leading-relaxed">
            <span className="text-cyan-400">SELECT</span> * <span className="text-cyan-400">FROM</span> users <span className="text-cyan-400">WHERE</span> username = '<span className="text-amber-400 font-bold">{username}</span>' <span className="text-cyan-400">AND</span> password = '{password}';
          </div>
        ) : (
          <div className="break-all leading-relaxed">
            <span className="text-emerald-400">PREPARE</span> stmt <span className="text-emerald-400">FROM</span> "SELECT * FROM users WHERE username = <span className="text-cyan-300 font-bold">?</span> AND password = <span className="text-cyan-300 font-bold">?</span>";
            <div className="text-slate-400 mt-1">// Bound safely as literal string parameter: $1 = "{username}"</div>
          </div>
        )}
      </div>

      {/* Result Banner */}
      <div className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
        isBypassed
          ? 'bg-rose-500/15 border-rose-500/40 text-rose-300'
          : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
      }`}>
        {isBypassed ? (
          <>
            <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>Authentication Bypassed! Because '1'='1' is always TRUE, the database returned the first admin row without checking the password. Toggle "Defense ON" above to fix it!</span>
          </>
        ) : (
          <>
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
            <span>{patched ? 'Protected! Parameterized query searched literally for a user named "' + username + '" and denied unauthorized bypass.' : 'Standard query executed safely.'}</span>
          </>
        )}
      </div>
    </div>
  );
};

// 6. Interactive CIA Triad Explorer
const CiaTriadLab = ({ darkMode }) => {
  const [selected, setSelected] = useState('C');

  const pillars = {
    C: {
      title: 'Confidentiality',
      tagline: 'Keeping secrets secret from unauthorized eyes.',
      breachExample: 'A misconfigured cloud storage bucket exposes 50,000 customer home addresses and medical records publicly.',
      defenses: ['AES-256 & TLS Encryption', 'Multi-Factor Authentication (MFA)', 'Role-Based Access Control (RBAC)'],
      color: 'cyan'
    },
    I: {
      title: 'Integrity',
      tagline: 'Ensuring data is accurate, trustworthy, and untampered.',
      breachExample: 'An attacker intercepts a wire transfer request and secretly changes the recipient bank account number.',
      defenses: ['Cryptographic Hashing (SHA-256)', 'Digital Signatures', 'Strict File Write Permissions & Audit Logs'],
      color: 'emerald'
    },
    A: {
      title: 'Availability',
      tagline: 'Keeping systems online and accessible when needed.',
      breachExample: 'A ransomware attack or DDoS flood knocks a hospital’s appointment system offline during peak hours.',
      defenses: ['Automated Offsite Backups (3-2-1)', 'DDoS Mitigation & Load Balancers', 'Redundant Cloud Servers'],
      color: 'purple'
    }
  };

  const active = pillars[selected];

  return (
    <div className={`rounded-2xl border p-5 sm:p-6 ${darkMode ? 'bg-slate-900/90 border-cyan-500/30' : 'bg-white border-slate-200 shadow-sm'}`}>
      <div className="flex items-center gap-2.5 mb-4">
        <div className="p-2 rounded-lg bg-cyan-500/15 text-cyan-400">
          <Shield className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-bold text-base">Interactive Lab: The CIA Triad Explorer</h4>
          <p className="text-xs opacity-70">Click each pillar of the CIA Triad to inspect real-world breach impacts and defenses.</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { key: 'C', label: 'Confidentiality', letter: 'C' },
          { key: 'I', label: 'Integrity', letter: 'I' },
          { key: 'A', label: 'Availability', letter: 'A' }
        ].map((item) => (
          <button
            key={item.key}
            onClick={() => setSelected(item.key)}
            className={`p-3.5 rounded-xl border text-center transition ${
              selected === item.key
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-md shadow-cyan-500/10'
                : darkMode ? 'bg-slate-950 border-slate-800 hover:border-slate-700' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="text-2xl font-black text-cyan-400">{item.letter}</div>
            <div className="text-xs font-bold mt-1">{item.label}</div>
          </button>
        ))}
      </div>

      <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
        <h5 className="font-bold text-base text-cyan-400">{active.title}</h5>
        <p className="text-xs opacity-75 mb-3">{active.tagline}</p>

        <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/25 mb-3">
          <div className="text-xs font-bold text-rose-400 mb-1">Real-World Breach Scenario:</div>
          <p className="text-xs opacity-90">{active.breachExample}</p>
        </div>

        <div>
          <div className="text-xs font-bold text-emerald-400 mb-1.5">Key Security Controls That Protect {active.title}:</div>
          <div className="flex flex-wrap gap-2">
            {active.defenses.map((def, i) => (
              <span key={i} className="text-xs px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                ✓ {def}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Bonus Safe XSS Sandbox for Lesson web-3
const XssSandboxLab = ({ darkMode }) => {
  const [comment, setComment] = useState('<script>alert("Hacked!")</script> Great post!');
  const [escaped, setEscaped] = useState(true);

  const hasScriptTag = /<script|onerror=|onload=/i.test(comment);

  return (
    <div className={`rounded-2xl border p-5 sm:p-6 ${darkMode ? 'bg-slate-900/90 border-amber-500/30' : 'bg-white border-slate-200 shadow-sm'}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-amber-500/15 text-amber-400">
            <Code className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-base">Interactive Lab: Cross-Site Scripting (XSS) Output Escaping</h4>
            <p className="text-xs opacity-70">Compare how a browser treats untrusted comment HTML with and without output escaping.</p>
          </div>
        </div>
        <button
          onClick={() => setEscaped(!escaped)}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
            escaped ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-rose-500/20 border-rose-500 text-rose-400'
          }`}
        >
          {escaped ? 'HTML Escaping: ON (Safe)' : 'HTML Escaping: OFF (Vulnerable)'}
        </button>
      </div>

      <input
        type="text"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className={`w-full px-3 py-2 rounded-xl border font-mono text-xs mb-3 ${
          darkMode ? 'bg-slate-950 border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
        }`}
      />

      <div className={`p-3.5 rounded-xl border text-xs ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
        <div className="opacity-60 mb-1">Rendered Comment Preview:</div>
        {escaped ? (
          <div className="font-mono text-emerald-400 break-all">{comment}</div>
        ) : (
          <div>
            {hasScriptTag ? (
              <div className="p-2.5 rounded bg-rose-500/20 border border-rose-500/40 text-rose-300 font-semibold">
                ⚠️ Simulated XSS Triggered! Because HTML escaping was disabled, the browser executed the injected script tag inside the visitor’s session!
              </div>
            ) : (
              <div>{comment}</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Visual SVG Diagrams tailored to lessons
const LessonDiagram = ({ type, darkMode }) => {
  const cardBg = darkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200';
  return (
    <div className={`rounded-2xl border p-4 my-5 ${cardBg}`}>
      <div className="text-[11px] uppercase tracking-wider font-bold text-cyan-400 mb-3 flex items-center gap-1.5">
        <Layers className="w-3.5 h-3.5" /> Visual Concept Diagram
      </div>
      {type === 'cia' && (
        <svg viewBox="0 0 420 140" className="w-full max-w-md mx-auto h-auto">
          <polygon points="210,15 70,125 350,125" fill="rgba(6,182,212,0.12)" stroke="#06b6d4" strokeWidth="2" />
          <circle cx="210" cy="22" r="16" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />
          <text x="210" y="27" textAnchor="middle" fill="#22d3ee" fontSize="13" fontWeight="bold">C</text>
          <text x="210" y="54" textAnchor="middle" fill="#94a3b8" fontSize="10">Confidentiality</text>
          <circle cx="75" cy="120" r="16" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
          <text x="75" y="125" textAnchor="middle" fill="#34d399" fontSize="13" fontWeight="bold">I</text>
          <text x="125" y="124" textAnchor="start" fill="#94a3b8" fontSize="10">Integrity</text>
          <circle cx="345" cy="120" r="16" fill="#0f172a" stroke="#a855f7" strokeWidth="2" />
          <text x="345" y="125" textAnchor="middle" fill="#c084fc" fontSize="13" fontWeight="bold">A</text>
          <text x="295" y="124" textAnchor="end" fill="#94a3b8" fontSize="10">Availability</text>
        </svg>
      )}
      {type === 'https' && (
        <svg viewBox="0 0 460 110" className="w-full max-w-lg mx-auto h-auto">
          <rect x="15" y="25" width="100" height="55" rx="10" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />
          <text x="65" y="57" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="bold">Browser</text>
          <line x1="115" y1="52" x2="345" y2="52" stroke="#10b981" strokeWidth="3" strokeDasharray="6 4" />
          <rect x="175" y="34" width="110" height="34" rx="8" fill="#064e3b" stroke="#10b981" strokeWidth="1.5" />
          <text x="230" y="55" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="bold">🔒 TLS Encrypted</text>
          <rect x="345" y="25" width="100" height="55" rx="10" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />
          <text x="395" y="57" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="bold">Server :443</text>
        </svg>
      )}
      {type !== 'cia' && type !== 'https' && (
        <div className="grid grid-cols-3 gap-3 text-center text-xs">
          <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/25">
            <div className="font-bold text-cyan-400 mb-1">1. Identify</div>
            <div className="opacity-75">Understand assets & potential weak spots</div>
          </div>
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
            <div className="font-bold text-emerald-400 mb-1">2. Protect</div>
            <div className="opacity-75">Apply layered controls & least privilege</div>
          </div>
          <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/25">
            <div className="font-bold text-purple-400 mb-1">3. Verify</div>
            <div className="opacity-75">Test, monitor & continuously improve</div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Persistent State via localStorage
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('csa_darkMode');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [studentName, setStudentName] = useState(() => {
    return localStorage.getItem('csa_studentName') || 'Alex Mercer';
  });

  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('csa_completedLessons')) || ['fund-1'];
    } catch {
      return ['fund-1'];
    }
  });

  const [quizScores, setQuizScores] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('csa_quizScores')) || {};
    } catch {
      return {};
    }
  });

  const [recentLessons, setRecentLessons] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('csa_recentLessons')) || ['fund-1', 'fund-3'];
    } catch {
      return ['fund-1'];
    }
  });

  const [streak, setStreak] = useState(() => {
    const saved = localStorage.getItem('csa_streak');
    return saved ? Number(saved) : 3;
  });

  // Navigation & UI State
  const [activeView, setActiveView] = useState('home'); // home | dashboard | paths | lesson | quiz | labs | glossary | profile
  const [selectedPathId, setSelectedPathId] = useState('fundamentals');
  const [selectedLessonId, setSelectedLessonId] = useState('fund-1');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [certificateModalPath, setCertificateModalPath] = useState(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('csa_darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('csa_studentName', studentName);
  }, [studentName]);

  useEffect(() => {
    localStorage.setItem('csa_completedLessons', JSON.stringify(completedLessons));
  }, [completedLessons]);

  useEffect(() => {
    localStorage.setItem('csa_quizScores', JSON.stringify(quizScores));
  }, [quizScores]);

  useEffect(() => {
    localStorage.setItem('csa_recentLessons', JSON.stringify(recentLessons));
  }, [recentLessons]);

  useEffect(() => {
    localStorage.setItem('csa_streak', String(streak));
  }, [streak]);

  // Flatten all lessons for easy lookup
  const allLessons = useMemo(() => {
    return LEARNING_PATHS.flatMap((path) =>
      path.lessons.map((lesson) => ({
        ...lesson,
        pathId: path.id,
        pathTitle: path.title,
        pathColor: path.color
      }))
    );
  }, []);

  const totalLessonsCount = allLessons.length;
  const overallProgressPercent = Math.round((completedLessons.length / totalLessonsCount) * 100);

  const currentPath = LEARNING_PATHS.find((p) => p.id === selectedPathId) || LEARNING_PATHS[0];
  const currentLessonIndex = allLessons.findIndex((l) => l.id === selectedLessonId);
  const currentLesson = allLessons[currentLessonIndex] || allLessons[0];

  // Open a specific lesson
  const openLesson = (lessonId) => {
    const found = allLessons.find((l) => l.id === lessonId);
    if (!found) return;
    setSelectedPathId(found.pathId);
    setSelectedLessonId(found.id);
    setActiveView('lesson');
    setMobileMenuOpen(false);
    setRecentLessons((prev) => [found.id, ...prev.filter((id) => id !== found.id)].slice(0, 5));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Toggle lesson completion
  const toggleLessonComplete = (lessonId) => {
    setCompletedLessons((prev) => {
      const exists = prev.includes(lessonId);
      if (exists) {
        return prev.filter((id) => id !== lessonId);
      } else {
        setStreak((s) => Math.max(1, s));
        return [...prev, lessonId];
      }
    });
  };

  // Open Module Quiz
  const openQuiz = (pathId) => {
    setSelectedPathId(pathId);
    setActiveView('quiz');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Recommended Next Lesson
  const recommendedLesson = useMemo(() => {
    return allLessons.find((l) => !completedLessons.includes(l.id)) || allLessons[0];
  }, [allLessons, completedLessons]);

  // Search Filtering
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { lessons: [], terms: [] };
    return {
      lessons: allLessons.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.summary.toLowerCase().includes(q) ||
          l.pathTitle.toLowerCase().includes(q)
      ),
      terms: GLOSSARY_TERMS.filter(
        (t) => t.term.toLowerCase().includes(q) || t.def.toLowerCase().includes(q)
      )
    };
  }, [searchQuery, allLessons]);

  // Unlocked Certificates (quiz score >= 80%)
  const unlockedCertificates = useMemo(() => {
    return LEARNING_PATHS.filter((p) => (quizScores[p.id] || 0) >= 80);
  }, [quizScores]);

  const handleResetProgress = () => {
    setCompletedLessons([]);
    setQuizScores({});
    setRecentLessons(['fund-1']);
    setStreak(1);
    setResetConfirmOpen(false);
  };

  // Theme Classes
  const bgMain = darkMode ? 'bg-[#060913] text-slate-100' : 'bg-slate-50 text-slate-900';
  const bgCard = darkMode ? 'bg-slate-900/75 border-slate-800/90 backdrop-blur-md' : 'bg-white border-slate-200 shadow-sm';
  const bgSidebar = darkMode ? 'bg-[#090d1c] border-slate-800/80' : 'bg-white border-slate-200';

  const navItems = [
    { id: 'home', label: 'Academy Home', icon: Shield },
    { id: 'dashboard', label: 'Student Dashboard', icon: Layers },
    { id: 'paths', label: 'Learning Paths', icon: BookOpen },
    { id: 'labs', label: 'Interactive Labs', icon: Terminal },
    { id: 'glossary', label: 'Glossary & FAQ', icon: HelpCircle },
    { id: 'profile', label: 'Certificates & Profile', icon: Award }
  ];

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-200 ${bgMain}`}>
      {/* TOP NAVIGATION BAR */}
      <header className={`sticky top-0 z-40 border-b backdrop-blur-xl ${darkMode ? 'bg-[#060913]/90 border-slate-800' : 'bg-white/90 border-slate-200'}`}>
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          {/* Left: Brand & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl border border-slate-700/50 hover:bg-cyan-500/10"
              aria-label="Toggle Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              onClick={() => setActiveView('home')}
              className="flex items-center gap-2.5 text-left group"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-emerald-500 flex items-center justify-center text-slate-950 shadow-lg shadow-cyan-500/20">
                <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <div className="font-extrabold text-base tracking-tight leading-none">
                  CyberStart <span className="text-cyan-400">Academy</span>
                </div>
                <div className="text-[10px] uppercase tracking-widest opacity-60 mt-0.5">Beginner Cyber LMS</div>
              </div>
            </button>
          </div>

          {/* Center: Instant Search Bar */}
          <div className="relative flex-1 max-w-md hidden sm:block">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 28 lessons, SQLi, DNS, phishing, glossary..."
              className={`w-full pl-10 pr-8 py-2 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                darkMode ? 'bg-slate-900 border-slate-800 text-white placeholder-slate-500' : 'bg-slate-100 border-slate-200 text-slate-900'
              }`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Live Search Dropdown */}
            {searchQuery.trim() !== '' && (
              <div className={`absolute left-0 right-0 mt-2 rounded-2xl border p-3 shadow-2xl max-h-96 overflow-y-auto z-50 ${
                darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'
              }`}>
                <div className="text-[11px] font-bold uppercase opacity-60 px-2 mb-1.5">
                  Lessons ({searchResults.lessons.length})
                </div>
                {searchResults.lessons.length === 0 ? (
                  <div className="text-xs opacity-60 px-2 py-2">No matching lessons found.</div>
                ) : (
                  searchResults.lessons.map((l) => (
                    <button
                      key={l.id}
                      onClick={() => { openLesson(l.id); setSearchQuery(''); }}
                      className={`w-full text-left p-2 rounded-xl text-xs transition flex items-center justify-between ${
                        darkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-100'
                      }`}
                    >
                      <div>
                        <div className="font-bold text-cyan-400">{l.title}</div>
                        <div className="opacity-65 text-[11px]">{l.pathTitle}</div>
                      </div>
                      <ChevronRight className="w-4 h-4 opacity-50" />
                    </button>
                  ))
                )}

                {searchResults.terms.length > 0 && (
                  <>
                    <div className="text-[11px] font-bold uppercase opacity-60 px-2 mt-3 mb-1.5">
                      Glossary Terms ({searchResults.terms.length})
                    </div>
                    {searchResults.terms.slice(0, 4).map((t, i) => (
                      <button
                        key={i}
                        onClick={() => { setActiveView('glossary'); setSearchQuery(''); }}
                        className={`w-full text-left p-2 rounded-xl text-xs transition ${
                          darkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-100'
                        }`}
                      >
                        <div className="font-bold text-emerald-400">{t.term}</div>
                        <div className="opacity-70 text-[11px] line-clamp-1">{t.def}</div>
                      </button>
                    ))}
                  </>
                )}
              </div>
            )}
          </div>

          {/* Right: Streak, Theme Toggle, Profile */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div
              title="Daily Learning Streak"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-bold"
            >
              <Flame className="w-4 h-4 fill-amber-400" />
              <span>{streak}d</span>
            </div>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-xl border transition ${
                darkMode ? 'bg-slate-900 border-slate-800 text-cyan-400 hover:border-cyan-500/40' : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setActiveView('profile')}
              className={`flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl border text-xs font-semibold transition ${
                darkMode ? 'bg-slate-900 border-slate-800 hover:border-cyan-500/40' : 'bg-slate-100 border-slate-200'
              }`}
            >
              <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-cyan-500 to-emerald-500 text-slate-950 font-bold flex items-center justify-center">
                {studentName.charAt(0).toUpperCase()}
              </div>
              <span className="hidden md:inline max-w-[100px] truncate">{studentName}</span>
            </button>
          </div>
        </div>
      </header>

      {/* BODY LAYOUT: SIDEBAR + MAIN CONTENT */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex">
        {/* DESKTOP & MOBILE SIDEBAR */}
        <aside
          className={`${
            mobileMenuOpen ? 'fixed inset-y-0 left-0 z-50 w-72 pt-20 px-4 shadow-2xl' : 'hidden lg:block w-64 shrink-0 py-6 px-4'
          } border-r transition-all ${bgSidebar}`}
        >
          {mobileMenuOpen && (
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-xl border border-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
          )}

          {/* Mobile Search */}
          <div className="mb-4 sm:hidden">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search lessons..."
              className={`w-full px-3 py-2 rounded-xl border text-xs ${
                darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-100 border-slate-200'
              }`}
            />
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                activeView === item.id ||
                ((activeView === 'lesson' || activeView === 'quiz') && item.id === 'paths');
              return (
                <button
                  key={item.id}
                  onClick={() => { setActiveView(item.id); setMobileMenuOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 to-emerald-500/10 text-cyan-400 border border-cyan-500/30'
                      : 'opacity-75 hover:opacity-100 hover:bg-slate-800/40'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Sidebar Progress Card */}
          <div className={`mt-6 p-4 rounded-2xl border ${bgCard}`}>
            <div className="flex justify-between items-center text-xs font-bold mb-2">
              <span>Overall Mastery</span>
              <span className="text-emerald-400">{overallProgressPercent}%</span>
            </div>
            <div className={`w-full h-2 rounded-full overflow-hidden mb-2 ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
              <div
                className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-500"
                style={{ width: `${overallProgressPercent}%` }}
              />
            </div>
            <div className="text-[11px] opacity-70 mb-3">
              {completedLessons.length} of {totalLessonsCount} lessons completed
            </div>
            <button
              onClick={() => openLesson(recommendedLesson.id)}
              className="w-full py-2 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition flex items-center justify-center gap-1.5"
            >
              <Play className="w-3.5 h-3.5 fill-slate-950" /> Resume Next Lesson
            </button>
          </div>
        </aside>

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          {/* ================================================================
              VIEW 1: HOMEPAGE / OVERVIEW
             ================================================================ */}
          {activeView === 'home' && (
            <div className="space-y-8">
              {/* Hero Banner */}
              <section className={`relative overflow-hidden rounded-3xl border p-6 sm:p-10 ${
                darkMode
                  ? 'bg-gradient-to-br from-slate-900 via-[#0b132b] to-slate-950 border-cyan-500/30'
                  : 'bg-gradient-to-br from-white via-cyan-50/50 to-emerald-50/50 border-slate-200'
              }`}>
                <div className="max-w-2xl relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 text-xs font-bold mb-4">
                    <Sparkles className="w-3.5 h-3.5" /> Interactive Beginner Cybersecurity Platform
                  </div>
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight mb-4">
                    Start Your Cybersecurity Journey Today.
                  </h1>
                  <p className="text-sm sm:text-base opacity-80 leading-relaxed mb-6">
                    No prior IT or coding experience required. Learn how the internet works, defend against phishing and malware, and experiment safely inside live browser labs—step by step.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => openLesson(recommendedLesson.id)}
                      className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:opacity-95 text-slate-950 font-extrabold text-sm shadow-lg shadow-cyan-500/25 transition flex items-center gap-2"
                    >
                      Start Learning <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setActiveView('labs')}
                      className={`px-5 py-3.5 rounded-2xl border font-bold text-sm transition flex items-center gap-2 ${
                        darkMode ? 'bg-slate-900/90 border-slate-700 hover:border-cyan-400' : 'bg-white border-slate-300 hover:border-cyan-500'
                      }`}
                    >
                      <Terminal className="w-4 h-4 text-emerald-400" /> Try Interactive Labs
                    </button>
                  </div>
                </div>

                {/* Live Platform Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 pt-6 border-t border-slate-800/60">
                  {[
                    { label: 'Learning Paths', value: '5 Paths', sub: 'Zero to Confident' },
                    { label: 'Interactive Lessons', value: `${totalLessonsCount} Lessons`, sub: 'Plain-English Guides' },
                    { label: 'Hands-On Labs', value: '6 Simulators', sub: '100% Browser Safe' },
                    { label: 'Your Progress', value: `${overallProgressPercent}%`, sub: `${completedLessons.length}/${totalLessonsCount} Completed` }
                  ].map((stat, idx) => (
                    <div key={idx} className={`p-3.5 rounded-2xl border ${darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-white/80 border-slate-200'}`}>
                      <div className="text-xl sm:text-2xl font-black text-cyan-400">{stat.value}</div>
                      <div className="text-xs font-bold mt-0.5">{stat.label}</div>
                      <div className="text-[11px] opacity-60">{stat.sub}</div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Beginner-Friendly Introduction */}
              <section className={`rounded-3xl border p-6 ${bgCard}`}>
                <h2 className="text-xl font-extrabold mb-2">Why Learn Cybersecurity Step-by-Step?</h2>
                <p className="text-sm opacity-80 leading-relaxed mb-5">
                  Cybersecurity isn’t magic—it’s built on simple, logical foundations. At CyberStart Academy, every module pairs plain-language explanations with real-world analogies and safe sandboxes so you build genuine confidence.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    {
                      icon: BookOpen,
                      title: '1. Plain-English Concepts',
                      desc: 'Every lesson translates complex jargon like DNS, TLS, and SQL into everyday analogies anyone can grasp.'
                    },
                    {
                      icon: Terminal,
                      title: '2. Safe Browser Sandboxes',
                      desc: 'Test password entropy, spot phishing emails, and inspect SQL queries safely inside isolated simulators.'
                    },
                    {
                      icon: Award,
                      title: '3. Quizzes & Certificates',
                      desc: 'Validate your skills with 25 assessment questions and unlock downloadable Certificates of Completion.'
                    }
                  ].map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div key={idx} className={`p-4 rounded-2xl border ${darkMode ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                        <div className="w-9 h-9 rounded-xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center mb-3">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-sm mb-1">{item.title}</h3>
                        <p className="text-xs opacity-75 leading-relaxed">{item.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Featured Learning Paths */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-extrabold">Featured Learning Paths</h2>
                    <p className="text-xs opacity-70">Follow the structured curriculum from fundamentals to practical defense.</p>
                  </div>
                  <button
                    onClick={() => setActiveView('paths')}
                    className="text-xs font-bold text-cyan-400 hover:underline flex items-center gap-1"
                  >
                    View All 5 Paths <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {LEARNING_PATHS.map((path) => {
                    const Icon = path.icon;
                    const doneCount = path.lessons.filter((l) => completedLessons.includes(l.id)).length;
                    const pct = Math.round((doneCount / path.lessons.length) * 100);
                    return (
                      <div key={path.id} className={`rounded-2xl border p-5 flex flex-col justify-between transition hover:border-cyan-500/50 ${bgCard}`}>
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <span className="p-2.5 rounded-xl bg-cyan-500/15 text-cyan-400">
                              <Icon className="w-5 h-5" />
                            </span>
                            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-800/80 text-slate-300">
                              {path.level}
                            </span>
                          </div>
                          <h3 className="font-bold text-base mb-1.5">{path.title}</h3>
                          <p className="text-xs opacity-75 leading-relaxed mb-4">{path.description}</p>
                        </div>

                        <div>
                          <div className="flex justify-between text-[11px] font-semibold mb-1.5">
                            <span>{doneCount}/{path.lessons.length} Lessons</span>
                            <span className="text-emerald-400">{pct}%</span>
                          </div>
                          <div className={`w-full h-1.5 rounded-full overflow-hidden mb-4 ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
                            <div className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400" style={{ width: `${pct}%` }} />
                          </div>
                          <button
                            onClick={() => { setSelectedPathId(path.id); setActiveView('paths'); }}
                            className="w-full py-2.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-400 border border-cyan-500/30 font-bold text-xs transition"
                          >
                            Explore Path
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          )}

          {/* ================================================================
              VIEW 2: STUDENT DASHBOARD
             ================================================================ */}
          {activeView === 'dashboard' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-black">Welcome back, {studentName} 👋</h1>
                  <p className="text-xs opacity-70">Track your cybersecurity milestones, active paths, and daily learning streak.</p>
                </div>
                <button
                  onClick={() => openLesson(recommendedLesson.id)}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md"
                >
                  <Play className="w-3.5 h-3.5 fill-slate-950" /> Continue Recommended Lesson
                </button>
              </div>

              {/* Top KPI Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className={`p-4 rounded-2xl border ${bgCard}`}>
                  <div className="text-xs opacity-65 mb-1">Enrolled Learning Paths</div>
                  <div className="text-2xl font-black text-cyan-400">{LEARNING_PATHS.length}</div>
                  <div className="text-[11px] text-emerald-400 mt-1">All Paths Unlocked</div>
                </div>
                <div className={`p-4 rounded-2xl border ${bgCard}`}>
                  <div className="text-xs opacity-65 mb-1">Completed Lessons</div>
                  <div className="text-2xl font-black text-emerald-400">
                    {completedLessons.length} <span className="text-sm font-normal opacity-60">/ {totalLessonsCount}</span>
                  </div>
                  <div className="text-[11px] opacity-70 mt-1">{overallProgressPercent}% Total Curriculum</div>
                </div>
                <div className={`p-4 rounded-2xl border ${bgCard}`}>
                  <div className="text-xs opacity-65 mb-1">Daily Learning Streak</div>
                  <div className="text-2xl font-black text-amber-400 flex items-center gap-1.5">
                    <Flame className="w-6 h-6 fill-amber-400" /> {streak} Days
                  </div>
                  <div className="text-[11px] opacity-70 mt-1">Keep completing lessons daily!</div>
                </div>
                <div className={`p-4 rounded-2xl border ${bgCard}`}>
                  <div className="text-xs opacity-65 mb-1">Certificates Earned</div>
                  <div className="text-2xl font-black text-purple-400">
                    {unlockedCertificates.length} <span className="text-sm font-normal opacity-60">/ 5</span>
                  </div>
                  <div className="text-[11px] opacity-70 mt-1">Score ≥80% on module quizzes</div>
                </div>
              </div>

              {/* Overall Progress & Current Active Path */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className={`lg:col-span-2 p-5 rounded-2xl border ${bgCard}`}>
                  <h2 className="font-bold text-base mb-4">Path-by-Path Learning Progress</h2>
                  <div className="space-y-4">
                    {LEARNING_PATHS.map((p) => {
                      const done = p.lessons.filter((l) => completedLessons.includes(l.id)).length;
                      const pct = Math.round((done / p.lessons.length) * 100);
                      const bestQuiz = quizScores[p.id];
                      return (
                        <div key={p.id} className={`p-3.5 rounded-xl border ${darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <div className="font-bold text-sm">{p.title}</div>
                            <div className="flex items-center gap-2 text-xs">
                              {bestQuiz !== undefined && (
                                <span className={`px-2 py-0.5 rounded font-semibold ${bestQuiz >= 80 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
                                  Quiz Best: {bestQuiz}%
                                </span>
                              )}
                              <span className="font-bold text-cyan-400">{done}/{p.lessons.length} ({pct}%)</span>
                            </div>
                          </div>
                          <div className={`w-full h-2 rounded-full overflow-hidden mb-2.5 ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
                            <div className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all" style={{ width: `${pct}%` }} />
                          </div>
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => openQuiz(p.id)}
                              className="text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-slate-700 hover:border-cyan-400 transition"
                            >
                              Take Module Quiz
                            </button>
                            <button
                              onClick={() => { setSelectedPathId(p.id); setActiveView('paths'); }}
                              className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-cyan-500/15 text-cyan-400 hover:bg-cyan-500/25 transition"
                            >
                              Open Lessons →
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right Column: Recommended Next & Recently Accessed */}
                <div className="space-y-5">
                  <div className={`p-5 rounded-2xl border border-cyan-500/40 ${darkMode ? 'bg-gradient-to-b from-cyan-950/30 to-slate-900' : 'bg-cyan-50'}`}>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 mb-1">Recommended Next Lesson</div>
                    <h3 className="font-extrabold text-base mb-1">{recommendedLesson.title}</h3>
                    <div className="text-xs opacity-70 mb-3">{recommendedLesson.pathTitle} • {recommendedLesson.duration}</div>
                    <p className="text-xs opacity-80 leading-relaxed mb-4">{recommendedLesson.summary}</p>
                    <button
                      onClick={() => openLesson(recommendedLesson.id)}
                      className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition"
                    >
                      Start Lesson Now
                    </button>
                  </div>

                  <div className={`p-5 rounded-2xl border ${bgCard}`}>
                    <h3 className="font-bold text-sm mb-3">Recently Accessed Lessons</h3>
                    <div className="space-y-2">
                      {recentLessons.map((id) => {
                        const item = allLessons.find((l) => l.id === id);
                        if (!item) return null;
                        const isDone = completedLessons.includes(item.id);
                        return (
                          <button
                            key={id}
                            onClick={() => openLesson(item.id)}
                            className={`w-full text-left p-2.5 rounded-xl border text-xs flex items-center justify-between transition ${
                              darkMode ? 'bg-slate-950/70 border-slate-800 hover:border-cyan-500/40' : 'bg-slate-50 border-slate-200'
                            }`}
                          >
                            <div className="truncate pr-2">
                              <div className="font-bold truncate">{item.title}</div>
                              <div className="text-[11px] opacity-60">{item.pathTitle}</div>
                            </div>
                            {isDone ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> : <ChevronRight className="w-4 h-4 opacity-50 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              VIEW 3: LEARNING PATHS CURRICULUM BROWSER
             ================================================================ */}
          {activeView === 'paths' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black">Cybersecurity Learning Paths</h1>
                <p className="text-xs opacity-70">Select a learning path below to study lessons or take the 5-question Module Assessment Quiz.</p>
              </div>

              {/* Path Selector Pills */}
              <div className="flex flex-wrap gap-2">
                {LEARNING_PATHS.map((p) => {
                  const Icon = p.icon;
                  const active = p.id === selectedPathId;
                  return (
                    <button
                      key={p.id}
                      onClick={() => setSelectedPathId(p.id)}
                      className={`px-4 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 transition ${
                        active
                          ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-lg shadow-cyan-500/20'
                          : darkMode ? 'bg-slate-900 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{p.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Path Details Card */}
              <div className={`rounded-3xl border p-6 ${bgCard}`}>
                <div className="flex flex-wrap items-start justify-between gap-4 pb-5 mb-5 border-b border-slate-800/70">
                  <div className="max-w-2xl">
                    <span className="text-xs font-bold text-cyan-400">{currentPath.level} • {currentPath.estimatedTime}</span>
                    <h2 className="text-2xl font-black mt-1">{currentPath.title}</h2>
                    <p className="text-sm opacity-75 mt-1">{currentPath.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => openQuiz(currentPath.id)}
                      className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition"
                    >
                      <Award className="w-4 h-4" /> Module Quiz (5 Questions)
                    </button>
                  </div>
                </div>

                {/* Lessons List */}
                <div className="space-y-3">
                  {currentPath.lessons.map((lesson, idx) => {
                    const isDone = completedLessons.includes(lesson.id);
                    return (
                      <div
                        key={lesson.id}
                        className={`p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-4 transition ${
                          darkMode ? 'bg-slate-950/70 border-slate-800 hover:border-cyan-500/40' : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div className="flex items-start gap-3.5 max-w-2xl">
                          <button
                            onClick={() => toggleLessonComplete(lesson.id)}
                            title={isDone ? 'Mark Incomplete' : 'Mark Complete'}
                            className="mt-0.5 text-emerald-400 hover:scale-110 transition"
                          >
                            {isDone ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5 opacity-40" />}
                          </button>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-bold opacity-50">Lesson {idx + 1}</span>
                              <h3 className="font-bold text-sm sm:text-base">{lesson.title}</h3>
                              {lesson.labId && (
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                                  🧪 Interactive Lab
                                </span>
                              )}
                            </div>
                            <p className="text-xs opacity-75 mt-1">{lesson.summary}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 ml-auto">
                          <span className="text-xs opacity-60">{lesson.duration}</span>
                          <button
                            onClick={() => openLesson(lesson.id)}
                            className="px-4 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500 text-cyan-400 hover:text-slate-950 border border-cyan-500/30 font-bold text-xs transition"
                          >
                            {isDone ? 'Review Lesson' : 'Start Lesson'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              VIEW 4: INTERACTIVE LESSON PLAYER
             ================================================================ */}
          {activeView === 'lesson' && (
            <LessonViewer
              lesson={currentLesson}
              allLessons={allLessons}
              currentIndex={currentLessonIndex}
              isCompleted={completedLessons.includes(currentLesson.id)}
              onToggleComplete={() => toggleLessonComplete(currentLesson.id)}
              onNavigate={openLesson}
              onBackToPath={() => setActiveView('paths')}
              onOpenQuiz={() => openQuiz(currentLesson.pathId)}
              darkMode={darkMode}
              bgCard={bgCard}
            />
          )}

          {/* ================================================================
              VIEW 5: 5-QUESTION MODULE ASSESSMENT QUIZ
             ================================================================ */}
          {activeView === 'quiz' && (
            <ModuleQuizView
              path={currentPath}
              bestScore={quizScores[currentPath.id]}
              onSaveScore={(scorePct) => {
                setQuizScores((prev) => ({
                  ...prev,
                  [currentPath.id]: Math.max(prev[currentPath.id] || 0, scorePct)
                }));
              }}
              onOpenCertificate={() => setCertificateModalPath(currentPath)}
              onBack={() => setActiveView('paths')}
              darkMode={darkMode}
              bgCard={bgCard}
            />
          )}

          {/* ================================================================
              VIEW 6: INTERACTIVE LABS HUB
             ================================================================ */}
          {activeView === 'labs' && (
            <div className="space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold mb-2">
                  <ShieldCheck className="w-3.5 h-3.5" /> 100% Local Browser Simulators
                </div>
                <h1 className="text-2xl font-black">Interactive Cybersecurity Labs</h1>
                <p className="text-xs opacity-70">Practice defensive skills hands-on. All tools run locally in your browser using simulated data.</p>
              </div>

              <div className="space-y-6">
                <PasswordLab darkMode={darkMode} />
                <PhishingLab darkMode={darkMode} />
                <SqlInjectionLab darkMode={darkMode} />
                <PacketVisualizerLab darkMode={darkMode} />
                <CaesarCipherLab darkMode={darkMode} />
                <CiaTriadLab darkMode={darkMode} />
                <XssSandboxLab darkMode={darkMode} />
              </div>
            </div>
          )}

          {/* ================================================================
              VIEW 7: GLOSSARY & BEGINNER FAQ
             ================================================================ */}
          {activeView === 'glossary' && (
            <GlossaryAndFaqView darkMode={darkMode} bgCard={bgCard} />
          )}

          {/* ================================================================
              VIEW 8: STUDENT PROFILE & CERTIFICATES
             ================================================================ */}
          {activeView === 'profile' && (
            <div className="space-y-6">
              <div className={`rounded-3xl border p-6 ${bgCard}`}>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-emerald-500 text-slate-950 font-black text-2xl flex items-center justify-center">
                      {studentName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-cyan-400">CyberStart Student Profile</span>
                      <div className="flex items-center gap-2 mt-1">
                        <input
                          type="text"
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          aria-label="Student Name"
                          className={`px-3 py-1.5 rounded-xl border font-bold text-base focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                            darkMode ? 'bg-slate-950 border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
                          }`}
                        />
                      </div>
                      <p className="text-[11px] opacity-60 mt-1">Your name appears automatically on unlocked Certificates of Completion.</p>
                    </div>
                  </div>

                  <div>
                    {!resetConfirmOpen ? (
                      <button
                        onClick={() => setResetConfirmOpen(true)}
                        className="px-4 py-2 rounded-xl border border-rose-500/40 text-rose-400 hover:bg-rose-500/15 text-xs font-bold flex items-center gap-1.5 transition"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Reset Demo Progress
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 bg-rose-500/15 border border-rose-500/40 p-2 rounded-xl">
                        <span className="text-xs text-rose-300 font-semibold">Reset all progress?</span>
                        <button
                          onClick={handleResetProgress}
                          className="px-2.5 py-1 rounded-lg bg-rose-500 text-white text-xs font-bold"
                        >
                          Yes, Reset
                        </button>
                        <button
                          onClick={() => setResetConfirmOpen(false)}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Certificates Grid */}
              <div className={`rounded-3xl border p-6 ${bgCard}`}>
                <h2 className="text-xl font-extrabold mb-1">Certificates of Completion</h2>
                <p className="text-xs opacity-70 mb-5">Score 80% or higher on any Learning Path’s 5-question Module Quiz to unlock its certificate.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {LEARNING_PATHS.map((p) => {
                    const score = quizScores[p.id] || 0;
                    const unlocked = score >= 80;
                    return (
                      <div
                        key={p.id}
                        className={`p-5 rounded-2xl border flex flex-col justify-between ${
                          unlocked
                            ? 'border-emerald-500/50 bg-gradient-to-br from-emerald-950/25 to-slate-900/80'
                            : darkMode ? 'border-slate-800 bg-slate-950/50 opacity-75' : 'border-slate-200 bg-slate-50 opacity-80'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <Award className={`w-7 h-7 ${unlocked ? 'text-emerald-400' : 'opacity-40'}`} />
                            <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                              unlocked ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-400'
                            }`}>
                              {unlocked ? `Unlocked (${score}%)` : `Locked • Best: ${score}%`}
                            </span>
                          </div>
                          <h3 className="font-bold text-base mb-1">{p.title}</h3>
                          <p className="text-xs opacity-70 mb-4">Official CyberStart Academy Completion Credential</p>
                        </div>

                        {unlocked ? (
                          <button
                            onClick={() => setCertificateModalPath(p)}
                            className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition"
                          >
                            View & Print Certificate
                          </button>
                        ) : (
                          <button
                            onClick={() => openQuiz(p.id)}
                            className="w-full py-2.5 rounded-xl border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/15 font-bold text-xs transition"
                          >
                            Take Quiz to Unlock
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* CERTIFICATE PREVIEW MODAL */}
      {certificateModalPath && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-950 border-2 border-cyan-400/60 rounded-3xl max-w-2xl w-full p-6 sm:p-10 text-center relative shadow-2xl text-white">
            <button
              onClick={() => setCertificateModalPath(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-400"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="border border-cyan-500/30 rounded-2xl p-6 sm:p-8 bg-gradient-to-b from-slate-900 to-[#060913]">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-cyan-400 to-emerald-400 text-slate-950 flex items-center justify-center mb-4">
                <Award className="w-8 h-8" />
              </div>
              <div className="text-xs uppercase tracking-[0.25em] text-cyan-400 font-bold">
                CyberStart Academy • Demo Credential
              </div>
              <h2 className="text-2xl sm:text-3xl font-black mt-2 mb-4">Certificate of Completion</h2>
              <p className="text-xs opacity-75">This certifies that</p>
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 my-2 border-b border-slate-800 pb-2 inline-block px-8">
                {studentName}
              </div>
              <p className="text-xs opacity-75 mt-2">has successfully completed the curriculum and assessment for</p>
              <div className="text-lg sm:text-xl font-bold text-white mt-1 mb-6">
                {certificateModalPath.title}
              </div>

              <div className="flex justify-between items-center text-[11px] opacity-70 pt-4 border-t border-slate-800">
                <span>Score Achieved: {quizScores[certificateModalPath.id]}%</span>
                <span>Issued: {new Date().toLocaleDateString()}</span>
              </div>
            </div>

            <div className="mt-5 flex justify-center gap-3">
              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition"
              >
                Print / Save as PDF
              </button>
              <button
                onClick={() => setCertificateModalPath(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// LESSON VIEWER COMPONENT
// ============================================================================
function LessonViewer({
  lesson,
  allLessons,
  currentIndex,
  isCompleted,
  onToggleComplete,
  onNavigate,
  onBackToPath,
  onOpenQuiz,
  darkMode,
  bgCard
}) {
  const [selectedOption, setSelectedOption] = useState(null);

  useEffect(() => {
    setSelectedOption(null);
  }, [lesson.id]);

  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;
  const isLastInPath = !nextLesson || nextLesson.pathId !== lesson.pathId;

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Breadcrumb & Top Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBackToPath}
          className="text-xs font-bold text-cyan-400 hover:underline flex items-center gap-1"
        >
          <ChevronLeft className="w-4 h-4" /> Back to {lesson.pathTitle}
        </button>

        <button
          onClick={onToggleComplete}
          className={`px-4 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-2 ${
            isCompleted
              ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
              : 'bg-cyan-500 text-slate-950 border-cyan-400 hover:bg-cyan-400'
          }`}
        >
          {isCompleted ? (
            <><CheckCircle2 className="w-4 h-4" /> Completed ✓</>
          ) : (
            <><Circle className="w-4 h-4" /> Mark Lesson as Complete</>
          )}
        </button>
      </div>

      {/* Main Lesson Content Card */}
      <article className={`rounded-3xl border p-6 sm:p-8 ${bgCard}`}>
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-cyan-400 mb-2">
          <span>{lesson.pathTitle}</span>
          <span>•</span>
          <span>{lesson.duration} read</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black mb-4">{lesson.title}</h1>

        {/* Plain-English Explanation */}
        <div className="space-y-4 text-sm sm:text-base leading-relaxed opacity-90">
          <p>{lesson.explanation}</p>
        </div>

        {/* Real-World Analogy Callout */}
        <div className={`my-6 p-4 sm:p-5 rounded-2xl border-l-4 border-emerald-400 ${
          darkMode ? 'bg-emerald-950/20 border-y border-r border-emerald-500/20' : 'bg-emerald-50 border-y border-r border-emerald-200'
        }`}>
          <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 mb-1 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" /> Real-World Analogy
          </div>
          <p className="text-sm leading-relaxed opacity-90">{lesson.analogy}</p>
        </div>

        {/* Visual Concept Diagram */}
        <LessonDiagram type={lesson.diagramType} darkMode={darkMode} />

        {/* Key Terminology */}
        <div className="my-6">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-cyan-400 mb-3">
            Important Terminology
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {lesson.terminology.map((item, idx) => (
              <div key={idx} className={`p-3.5 rounded-xl border ${darkMode ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="font-bold text-xs text-cyan-400 mb-1">{item.term}</div>
                <div className="text-xs opacity-80 leading-relaxed">{item.def}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Takeaways */}
        <div className={`p-4 sm:p-5 rounded-2xl border ${darkMode ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
          <h3 className="text-sm font-extrabold mb-2.5 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> Key Takeaways
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm opacity-90">
            {lesson.takeaways.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>

      {/* Embedded Interactive Lab (when applicable) */}
      {lesson.labId === 'cia' && <CiaTriadLab darkMode={darkMode} />}
      {lesson.labId === 'packet' && <PacketVisualizerLab darkMode={darkMode} />}
      {lesson.labId === 'sqli' && <SqlInjectionLab darkMode={darkMode} />}
      {lesson.labId === 'xss' && <XssSandboxLab darkMode={darkMode} />}
      {lesson.labId === 'password' && <PasswordLab darkMode={darkMode} />}
      {lesson.labId === 'phishing' && <PhishingLab darkMode={darkMode} />}
      {lesson.labId === 'cipher' && <CaesarCipherLab darkMode={darkMode} />}

      {/* Instant Knowledge Check Quiz */}
      <div className={`rounded-3xl border p-6 ${bgCard}`}>
        <div className="text-xs font-extrabold uppercase tracking-wider text-cyan-400 mb-1">
          Quick Knowledge Check
        </div>
        <h3 className="font-bold text-base mb-4">{lesson.quickCheck.question}</h3>

        <div className="space-y-2.5">
          {lesson.quickCheck.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === lesson.quickCheck.correctIndex;
            let btnStyle = darkMode
              ? 'bg-slate-950 border-slate-800 hover:border-cyan-500/50'
              : 'bg-slate-50 border-slate-200 hover:border-cyan-400';

            if (selectedOption !== null) {
              if (isCorrect) {
                btnStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-300';
              } else if (isSelected) {
                btnStyle = 'bg-rose-500/20 border-rose-500 text-rose-300';
              }
            }

            return (
              <button
                key={idx}
                onClick={() => setSelectedOption(idx)}
                className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm font-medium transition flex items-center justify-between ${btnStyle}`}
              >
                <span>{opt}</span>
                {selectedOption !== null && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
              </button>
            );
          })}
        </div>

        {selectedOption !== null && (
          <div className={`mt-4 p-3.5 rounded-xl text-xs leading-relaxed ${
            selectedOption === lesson.quickCheck.correctIndex
              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
              : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
          }`}>
            <strong>{selectedOption === lesson.quickCheck.correctIndex ? 'Correct! ' : 'Explanation: '}</strong>
            {lesson.quickCheck.explanation}
          </div>
        )}
      </div>

      {/* Bottom Lesson Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        {prevLesson ? (
          <button
            onClick={() => onNavigate(prevLesson.id)}
            className={`px-4 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 ${
              darkMode ? 'bg-slate-900 border-slate-800 hover:border-cyan-400' : 'bg-white border-slate-200'
            }`}
          >
            <ChevronLeft className="w-4 h-4" /> Previous: {prevLesson.title}
          </button>
        ) : <div />}

        <div className="flex flex-wrap gap-2 ml-auto">
          {isLastInPath && (
            <button
              onClick={onOpenQuiz}
              className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5"
            >
              <Award className="w-4 h-4" /> Take Module Assessment Quiz
            </button>
          )}
          {nextLesson && (
            <button
              onClick={() => {
                if (!isCompleted) onToggleComplete();
                onNavigate(nextLesson.id);
              }}
              className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1.5"
            >
              Next: {nextLesson.title} <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5-QUESTION MODULE QUIZ VIEW
// ============================================================================
function ModuleQuizView({ path, bestScore, onSaveScore, onOpenCertificate, onBack, darkMode, bgCard }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
  }, [path.id]);

  const questions = path.quiz;
  const answeredCount = Object.keys(answers).length;

  const scoreCount = useMemo(() => {
    return questions.reduce((acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc), 0);
  }, [answers, questions]);

  const scorePercent = Math.round((scoreCount / questions.length) * 100);

  const handleSubmit = () => {
    setSubmitted(true);
    onSaveScore(scorePercent);
  };

  const handleRetake = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="text-xs font-bold text-cyan-400 hover:underline flex items-center gap-1">
          <ChevronLeft className="w-4 h-4" /> Back to Learning Paths
        </button>
        {bestScore !== undefined && (
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-400">
            Personal Best: {bestScore}%
          </span>
        )}
      </div>

      <div className={`rounded-3xl border p-6 ${bgCard}`}>
        <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">
          Module Assessment • 5 Questions
        </div>
        <h1 className="text-2xl font-black mb-1">{path.title} Quiz</h1>
        <p className="text-xs opacity-75">Score 80% (4/5) or higher to unlock your Certificate of Completion.</p>

        {/* Results Banner */}
        {submitted && (
          <div className={`mt-5 p-5 rounded-2xl border ${
            scorePercent >= 80
              ? 'bg-emerald-500/15 border-emerald-500/40'
              : 'bg-amber-500/15 border-amber-500/40'
          }`}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-2xl font-black">
                  Your Score: <span className={scorePercent >= 80 ? 'text-emerald-400' : 'text-amber-400'}>{scorePercent}%</span> ({scoreCount}/{questions.length})
                </div>
                <p className="text-xs opacity-85 mt-1">
                  {scorePercent >= 80
                    ? 'Congratulations! You passed and unlocked your Certificate of Completion.'
                    : 'Review the explanations below and retake the quiz anytime to reach 80%!'}
                </p>
              </div>
              <div className="flex gap-2">
                {scorePercent >= 80 && (
                  <button
                    onClick={onOpenCertificate}
                    className="px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-1.5"
                  >
                    <Award className="w-4 h-4" /> View Certificate
                  </button>
                )}
                <button
                  onClick={handleRetake}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Retake Quiz
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {questions.map((q, qIdx) => {
          const picked = answers[qIdx];
          return (
            <div key={qIdx} className={`rounded-2xl border p-5 ${bgCard}`}>
              <div className="font-bold text-sm sm:text-base mb-3">
                <span className="text-cyan-400 mr-2">Q{qIdx + 1}.</span>
                {q.question}
              </div>

              <div className="space-y-2">
                {q.options.map((opt, oIdx) => {
                  const isPicked = picked === oIdx;
                  const isRight = q.correctIndex === oIdx;
                  let style = darkMode
                    ? 'bg-slate-950 border-slate-800 hover:border-slate-700'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300';

                  if (!submitted && isPicked) {
                    style = 'bg-cyan-500/20 border-cyan-400 text-cyan-300';
                  } else if (submitted) {
                    if (isRight) style = 'bg-emerald-500/20 border-emerald-500 text-emerald-300';
                    else if (isPicked) style = 'bg-rose-500/20 border-rose-500 text-rose-300';
                  }

                  return (
                    <button
                      key={oIdx}
                      disabled={submitted}
                      onClick={() => setAnswers({ ...answers, [qIdx]: oIdx })}
                      className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition flex items-center justify-between ${style}`}
                    >
                      <span>{opt}</span>
                      {submitted && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                      {submitted && isPicked && !isRight && <X className="w-4 h-4 text-rose-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="mt-3 p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-xs opacity-90">
                  <strong className="text-cyan-400">Explanation: </strong>{q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && (
        <button
          disabled={answeredCount < questions.length}
          onClick={handleSubmit}
          className={`w-full py-3.5 rounded-2xl font-extrabold text-sm transition ${
            answeredCount === questions.length
              ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 shadow-lg'
              : 'bg-slate-800 text-slate-500 cursor-not-allowed'
          }`}
        >
          {answeredCount === questions.length
            ? 'Submit Assessment & Calculate Score'
            : `Answer All Questions (${answeredCount}/${questions.length} Selected)`}
        </button>
      )}
    </div>
  );
}

// ============================================================================
// GLOSSARY & FAQ VIEW
// ============================================================================
function GlossaryAndFaqView({ darkMode, bgCard }) {
  const [filter, setFilter] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const filteredTerms = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter(
      (t) =>
        t.term.toLowerCase().includes(q) ||
        t.def.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }, [filter]);

  return (
    <div className="space-y-8">
      {/* Glossary Section */}
      <section className={`rounded-3xl border p-6 ${bgCard}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h1 className="text-2xl font-black">Cybersecurity Glossary</h1>
            <p className="text-xs opacity-70">Quick beginner-friendly definitions for essential security terminology.</p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
            <input
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filter glossary terms..."
              className={`w-full pl-9 pr-3 py-2 rounded-xl border text-xs ${
                darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300'
              }`}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredTerms.map((item, idx) => (
            <div key={idx} className={`p-4 rounded-2xl border ${darkMode ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between gap-2 mb-1">
                <h3 className="font-bold text-sm text-cyan-400">{item.term}</h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-semibold">
                  {item.category}
                </span>
              </div>
              <p className="text-xs opacity-80 leading-relaxed">{item.def}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Beginner FAQ Section */}
      <section className={`rounded-3xl border p-6 ${bgCard}`}>
        <h2 className="text-xl font-black mb-4">Frequently Asked Questions</h2>
        <div className="space-y-2.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className={`rounded-2xl border overflow-hidden ${darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full text-left p-4 font-bold text-sm flex items-center justify-between gap-3"
                >
                  <span>{item.q}</span>
                  <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-90 text-cyan-400' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-xs sm:text-sm opacity-80 leading-relaxed border-t border-slate-800/40 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
```
