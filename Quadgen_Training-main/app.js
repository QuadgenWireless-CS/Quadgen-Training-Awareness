/* ============================= STATE ============================= */
var user = { name:"", empid:"", email:"" };
var results = {
  compliance: { done:false, score:0, total:15, pass:false },
  cyber: { done:false, score:0, total:25, pass:false }
};
var currentModule = null;
var currentTopicIndex = 0;
var quizAnswers = {};

/* ============================= CONTENT: COMPLIANCE ============================= */
var complianceTopics = [
  {
    icon:"⚖️",
    title:"Code of Conduct & Business Ethics",
    tip:"Our Code of Conduct is the baseline standard of behavior expected of every employee, contractor and leader — regardless of role or seniority.",
    body:"Every employee of QuadGen Wireless Solutions is expected to act with honesty, integrity and fairness in all business dealings. The Code of Conduct sets the minimum standard for how we treat colleagues, customers, partners and competitors. It applies equally at every level of the organization — there is no exception for seniority, tenure or performance.",
    points:[
      "Always act honestly in reporting, expenses, contracts and communications.",
      "Never offer, accept or facilitate bribes, kickbacks or improper gifts.",
      "Comply with all applicable laws, regulations and company policies in every country we operate in.",
      "Report suspected violations promptly — silence enables misconduct."
    ],
    example:"An employee is offered a expensive gift by a vendor shortly before a contract renewal. Accepting it — even 'just this once' — creates a real or perceived conflict and must be politely declined and reported to the Ethics desk."
  },
  {
    icon:"🚫",
    title:"Prevention of Harassment (POSH)",
    tip:"POSH — Prevention of Sexual Harassment — covers unwelcome conduct of a sexual nature, whether verbal, non-verbal or physical, in any work-related setting.",
    body:"QuadGen maintains a zero-tolerance policy toward sexual harassment in the workplace, including during travel, client visits, virtual meetings and company events. Harassment can be verbal (jokes, comments, innuendo), non-verbal (staring, gestures, unwanted messages) or physical (unwanted touching). Both the intent of the person and the impact on the recipient matter — 'I didn't mean it that way' is not a defense.",
    points:[
      "Unwelcome physical contact, comments or advances of a sexual nature are strictly prohibited.",
      "Harassment over chat, email or social media counts just as much as in-person conduct.",
      "Every location has a designated Internal Committee (IC) to receive and investigate complaints confidentially.",
      "Retaliation against a complainant or witness is a separate, serious violation."
    ],
    example:"A manager repeatedly comments on a team member's appearance despite being asked to stop. This is harassment regardless of the manager's seniority, and the employee has the right to file a confidential complaint with the IC without fear of career consequences."
  },
  {
    icon:"🤝",
    title:"Anti-Discrimination & Equal Opportunity",
    tip:"Discrimination means treating someone less favorably because of a protected characteristic rather than their skills, performance or conduct.",
    body:"Every hiring, promotion, pay and disciplinary decision at QuadGen must be based solely on merit, skills and performance. Discrimination on the basis of race, religion, gender, age, disability, marital status, sexual orientation, nationality or any other protected characteristic is prohibited in every part of the employment relationship.",
    points:[
      "Recruitment, appraisal and promotion decisions must be documented and merit-based.",
      "Reasonable accommodation must be provided for employees with disabilities.",
      "Equal pay for equal work is a legal and ethical obligation, not a courtesy.",
      "Bias — even unconscious — should be actively checked in interviews and reviews."
    ],
    example:"Two candidates apply for the same role with equal qualifications. Rejecting one because of assumptions about their age or family status, rather than documented job-related criteria, is unlawful discrimination."
  },
  {
    icon:"🌍",
    title:"Diversity, Equity & Inclusion (DEI)",
    tip:"Diversity is the mix of people; equity is fair treatment; inclusion is whether everyone in the mix genuinely feels heard and valued.",
    body:"A diverse workforce brings a wider range of perspectives, but diversity alone isn't enough — QuadGen is committed to equity (fair access to opportunity) and inclusion (a culture where different viewpoints are genuinely welcomed in meetings, projects and decision-making). DEI is not a compliance checkbox; it directly improves decision quality, innovation and retention.",
    points:[
      "Actively invite and credit contributions from quieter or underrepresented voices in meetings.",
      "Avoid assumptions based on someone's background, accent or appearance.",
      "Mentorship and stretch opportunities should be offered broadly, not only within existing networks.",
      "Inclusive language and accessible meeting formats benefit the whole team, not just a few."
    ],
    example:"During a brainstorm, one team member's idea is initially ignored, then praised minutes later when repeated by someone else. A good ally notices this pattern and redirects credit — small daily behaviors like this are what build (or erode) an inclusive culture."
  },
  {
    icon:"🧭",
    title:"Workplace Respect & Professional Conduct",
    tip:"Professional conduct covers everyday interactions: tone in emails, behavior in meetings, and how disagreements are handled.",
    body:"Respect at work goes beyond avoiding harassment — it means communicating professionally even under pressure, disagreeing without demeaning others, and maintaining appropriate boundaries between colleagues. This includes remote and hybrid interactions: tone in a Slack message or email can cause just as much harm as an in-person comment.",
    points:[
      "Critique ideas and work product, never the person.",
      "Avoid shouting, sarcasm, public humiliation or exclusionary behavior in meetings.",
      "Keep personal social media conduct free of content that could embarrass colleagues or the company.",
      "Alcohol at work events never excuses unprofessional or unsafe behavior."
    ],
    example:"During a heated project review, a senior employee raises their voice and mocks a junior colleague's mistake in front of the whole team. Even if the technical criticism is valid, the delivery is a professional conduct violation and should be reported."
  },
  {
    icon:"📣",
    title:"Whistleblower & Speak-Up Awareness",
    tip:"A whistleblower is anyone who reports suspected wrongdoing in good faith — they are protected by policy even if the concern later turns out to be unfounded.",
    body:"QuadGen encourages every employee to speak up about suspected fraud, safety issues, harassment, discrimination or policy violations — through their manager, HR, the Ethics Hotline, or an anonymous reporting channel. Reports made in good faith are protected: retaliation, demotion or exclusion against someone who raises a genuine concern is itself a serious violation, investigated independently.",
    points:[
      "Multiple reporting channels exist, including an anonymous hotline, for anyone uncomfortable naming themselves.",
      "You do not need proof to raise a concern — reasonable suspicion, raised in good faith, is enough.",
      "Retaliation against a whistleblower is grounds for disciplinary action, up to termination.",
      "All reports are handled confidentially and investigated by an independent team."
    ],
    example:"An employee notices a colleague repeatedly falsifying expense reports and reports it anonymously through the Ethics Hotline. The company is obligated to investigate and to protect the reporting employee's identity throughout the process."
  },
  {
    icon:"🔒",
    title:"Data Privacy & Confidentiality",
    tip:"Confidential information includes customer data, employee records, trade secrets, unreleased product plans and financial results — anything not meant for public release.",
    body:"Employees regularly handle sensitive company, customer and colleague information. This must be accessed only for legitimate business purposes, shared only with authorized people, and protected from accidental disclosure — including in casual conversation, on personal devices, or on social media. Confidentiality obligations continue even after an employee leaves the company.",
    points:[
      "Access only the data required for your role — 'need to know' applies to everyone.",
      "Never discuss confidential business matters in public spaces, rideshares or on social media.",
      "Use only company-approved tools to store or transmit sensitive data — not personal email or consumer cloud drives.",
      "Report any suspected data leak or lost device immediately, however small it seems."
    ],
    example:"An employee discusses an unreleased product feature with a friend at a coffee shop, unaware a competitor's contact is seated nearby. Even casual disclosure of confidential plans can cause real commercial harm."
  },
  {
    icon:"🧩",
    title:"Conflict of Interest Awareness",
    tip:"A conflict of interest exists whenever your personal interests could improperly influence — or appear to influence — a decision you make for the company.",
    body:"Conflicts of interest aren't automatically wrongdoing — but they must be disclosed so they can be managed transparently. Common examples include hiring or supervising a relative, holding a financial stake in a vendor or competitor, or accepting outside work that overlaps with company business. Employees must proactively disclose potential conflicts to their manager or the Ethics team.",
    points:[
      "Disclose any financial interest, family relationship or outside role that could influence a work decision.",
      "Recuse yourself from decisions (hiring, procurement, approvals) where a conflict exists.",
      "Outside employment or consulting must be disclosed and approved in advance if it overlaps with company business.",
      "When in doubt, disclose — an undisclosed conflict is far more damaging than a disclosed one."
    ],
    example:"A procurement manager's spouse owns a company bidding for a QuadGen vendor contract. The manager must disclose this relationship and step back from the vendor selection process entirely."
  }
];

var complianceQuiz = [
  {q:"What is the primary purpose of QuadGen's Code of Conduct?", options:["To restrict employee benefits","To set the minimum standard of honest and ethical behavior for everyone, regardless of seniority","To apply only to new employees during probation","To replace local laws where they are inconvenient"], correct:1},
  {q:"An employee is offered an expensive gift by a vendor just before a contract renewal. What should they do?", options:["Accept it quietly since it's a personal gift","Accept it and mention it later if asked","Politely decline and report it to the Ethics desk","Accept but split it with the team"], correct:2},
  {q:"Which of the following best describes sexual harassment under POSH policy?", options:["Only unwanted physical touching counts","Only in-person conduct is covered, not chat or email","Unwelcome verbal, non-verbal or physical conduct of a sexual nature, in any work setting","Only conduct that is intended to offend"], correct:2},
  {q:"An employee wants to report a harassment concern but is afraid of career consequences. What does QuadGen's POSH policy guarantee?", options:["Nothing, they must accept the risk","Protection from retaliation and a confidential investigation process","The complaint will only be reviewed if a manager approves it first","Anonymous complaints are automatically dismissed"], correct:1},
  {q:"Which hiring practice would violate QuadGen's Anti-Discrimination policy?", options:["Selecting the most qualified candidate based on documented criteria","Rejecting a candidate due to assumptions about their age or family status","Interviewing all shortlisted candidates using the same rubric","Providing reasonable accommodation to a candidate with a disability"], correct:1},
  {q:"What is required for equal pay for equal work at QuadGen?", options:["It is a courtesy offered only in some regions","It is a legal and ethical obligation applied consistently","It only applies to management roles","It applies only if requested by the employee"], correct:1},
  {q:"What is the key difference between diversity and inclusion?", options:["They mean exactly the same thing","Diversity is the mix of people present; inclusion is whether everyone genuinely feels heard and valued","Diversity applies to customers; inclusion applies to employees","Inclusion is a legal requirement, diversity is optional"], correct:1},
  {q:"In a meeting, a quieter colleague's idea is ignored, then praised when repeated by someone else. What is the appropriate DEI-aligned response?", options:["Let it go since the idea was still heard eventually","Redirect credit to the original contributor", "Discuss it privately only, never in the meeting","Assume it was an honest mistake and ignore it"], correct:1},
  {q:"A senior employee shouts and mocks a junior colleague during a project review. Even if the criticism was technically valid, this is:", options:["Acceptable because seniority allows a firmer tone","A workplace respect and professional conduct violation","Only a concern if the junior employee complains publicly","Standard practice in high-pressure reviews"], correct:1},
  {q:"Which of the following is considered unprofessional conduct at a company event?", options:["Networking with colleagues from other teams","Using alcohol consumption as an excuse for inappropriate behavior","Leaving early due to a prior commitment","Discussing work projects informally"], correct:1},
  {q:"What protection does a whistleblower have under QuadGen policy if their good-faith report later turns out to be incorrect?", options:["They can be disciplined for wasting investigators' time","They remain protected as long as the report was made in good faith","They must publicly retract the claim","Protection only applies to anonymous reports"], correct:1},
  {q:"Which of these is a valid channel for raising an ethics concern at QuadGen?", options:["Only your direct manager","Manager, HR, the Ethics Hotline, or anonymous reporting channels","Only the anonymous hotline","Social media posts about the company"], correct:1},
  {q:"An employee discusses an unreleased product feature at a public coffee shop. This is a violation of:", options:["Conflict of Interest policy","Data Privacy & Confidentiality policy","Whistleblower policy","Anti-Discrimination policy"], correct:1},
  {q:"What is the 'need to know' principle in data confidentiality?", options:["All employees should have access to all company data","Access to sensitive data should be limited to what is required for your role","Only executives need to know sensitive information","Data can be shared freely within the same department"], correct:1},
  {q:"A procurement manager's spouse owns a company bidding for a vendor contract. What should the manager do?", options:["Say nothing since it is a personal matter","Disclose the relationship and recuse themselves from the vendor decision","Approve the bid quietly to avoid awkwardness","Ask a friend to approve it instead"], correct:1}
];

/* ============================= CONTENT: CYBER SECURITY ============================= */
var cyberTopics = [
  {
    icon:"🎣",
    title:"Phishing & Spear Phishing",
    tip:"Phishing casts a wide net with generic messages; spear phishing is personalized to you specifically, using your name, role or recent activity.",
    body:"Phishing emails impersonate a trusted sender — IT, a bank, a courier, a well-known brand — to trick you into clicking a malicious link, opening an infected attachment, or entering credentials on a fake login page. Spear phishing is a targeted variant that references real details about you or your organization (your manager's name, a current project, an internal tool) to appear far more convincing.",
    points:[
      "Check the sender's actual email address, not just the display name.",
      "Hover over links before clicking to preview the real destination URL.",
      "Be suspicious of urgency: 'your account will be suspended in 24 hours' is a classic pressure tactic.",
      "Never enter your company password on a page reached by clicking an email link — go to the site directly instead."
    ],
    example:"You receive an email that looks like it's from 'IT Support' asking you to 'verify your password' via a link because of a 'security update'. The sender's real address is it-support@quadgen-secure-check.net — a lookalike domain, not the real company domain. This is phishing."
  },
  {
    icon:"📱",
    title:"Smishing (SMS Phishing)",
    tip:"Smishing uses text messages instead of email, often impersonating delivery services, banks or even your own company's HR or IT department.",
    body:"Because text messages feel personal and immediate, people are often less guarded reading them than email. Smishing messages typically contain a shortened or unfamiliar link and create urgency around a package delivery, a payment issue, or an account problem, hoping you'll tap without checking.",
    points:[
      "Be wary of shortened links (bit.ly, tinyurl) in unexpected texts — they hide the real destination.",
      "Legitimate delivery and bank services rarely ask you to 'confirm' account details via SMS link.",
      "Never reply with personal information, OTPs or codes to an unsolicited text.",
      "Verify by contacting the organization directly through its official app or number, not the one in the text."
    ],
    example:"A text reads: 'Your package could not be delivered. Update your address here: bit.ly/xyz123'. You weren't expecting a delivery. This is a classic smishing attempt designed to harvest personal or payment details."
  },
  {
    icon:"📞",
    title:"Vishing (Voice Scams)",
    tip:"Vishing is phishing over a phone call — often using a spoofed caller ID that displays a trusted number, like your bank or IT helpdesk.",
    body:"A vishing caller may impersonate IT support, a bank fraud team, or even a senior executive (sometimes using AI-generated voice cloning) to pressure you into revealing passwords, OTPs, or approving a fraudulent transaction over the phone. These calls rely heavily on urgency and authority.",
    points:[
      "No legitimate IT or bank representative will ever ask for your full password or one-time passcode over the phone.",
      "Caller ID can be spoofed — a familiar number doesn't guarantee a legitimate caller.",
      "If pressured to act immediately, hang up and call back using an official number you look up independently.",
      "Be cautious of unexpected calls claiming to be a senior leader requesting an urgent fund transfer — verify through a second channel."
    ],
    example:"You get a call from someone claiming to be from 'QuadGen IT', saying your account was compromised and asking you to read out the OTP just sent to your phone 'to verify your identity'. This is vishing — hang up and report it."
  },
  {
    icon:"🔳",
    title:"QR Phishing (Quishing)",
    tip:"Quishing hides a malicious link inside a QR code, bypassing email link scanners and exploiting the fact that people rarely inspect where a QR code leads before scanning.",
    body:"Attackers place fraudulent QR codes on posters, parking meters, or emails asking you to 'scan to verify' or 'scan for a special offer.' Because a QR code doesn't show its destination in plain text, it's easy to be redirected to a credential-harvesting page without the usual visual warning signs of a phishing link.",
    points:[
      "Preview the URL your phone shows after scanning before tapping through — never proceed on trust alone.",
      "Be suspicious of QR codes that appear stuck over an original one, or arrive unexpectedly by email.",
      "Avoid scanning QR codes asking for login credentials or payment information directly.",
      "When in doubt, navigate to the organization's site manually instead of scanning."
    ],
    example:"An email claiming to be from HR asks you to 'scan this QR code to complete your annual benefits enrollment.' Scanning it redirects to a fake login page designed to steal your company credentials."
  },
  {
    icon:"💼",
    title:"Business Email Compromise (BEC)",
    tip:"BEC attacks compromise or spoof a real business email account — often an executive's — to authorize fraudulent payments or data transfers.",
    body:"Unlike generic phishing, BEC is highly targeted and often involves no malware or suspicious link at all — just a convincing, well-timed email that appears to come from a CEO, CFO, or trusted vendor, requesting an urgent wire transfer, gift card purchase, or change to bank account details for an upcoming payment.",
    points:[
      "Any request to change vendor payment details must be verified by phone using a known, independently sourced number.",
      "Be suspicious of unusual urgency or confidentiality requests from 'executives' ('don't mention this to anyone else yet').",
      "Check the reply-to address, not just the display name — attackers often use a lookalike domain.",
      "Establish and follow a dual-approval process for any wire transfer or payment detail change."
    ],
    example:"Finance receives an email appearing to be from the CFO: 'I'm in a meeting, please wire $48,000 to this new vendor account today, keep this confidential.' This is a textbook BEC attempt — verify by calling the CFO directly before acting."
  },
  {
    icon:"🎭",
    title:"Social Engineering Tactics",
    tip:"Social engineering manipulates human psychology — trust, urgency, authority, fear or helpfulness — rather than exploiting a technical vulnerability.",
    body:"Every phishing, vishing, smishing and BEC attack relies on social engineering principles at its core. Attackers may impersonate a delivery person to gain physical building access ('tailgating'), pretend to be a new hire needing help, or build rapport over several messages before making a request ('pretexting'). Awareness of these patterns is more valuable than any single technical control.",
    points:[
      "Authority: impersonating a senior leader or regulator to discourage questioning.",
      "Urgency: creating a false deadline so you act before you think.",
      "Tailgating: following an employee through a secure door without badging in.",
      "Pretexting: building a false but plausible backstory to earn your trust over time."
    ],
    example:"Someone in a delivery uniform, carrying boxes, asks an employee to 'hold the door' into a secure office area. Even though it seems polite to help, this is a common tailgating technique — every visitor should badge in independently."
  },
  {
    icon:"🔑",
    title:"Passwords & Passkeys Basics",
    tip:"A passkey replaces a password entirely with a cryptographic key tied to your device — there is no shared secret for an attacker to steal or phish.",
    body:"Strong password hygiene remains essential wherever passkeys aren't yet available. Passwords should be long, unique per account, and never reused across personal and work systems. Where offered, passkeys (using your device's biometric or PIN unlock) are more phishing-resistant than passwords because there is no secret to type into a fake site.",
    points:[
      "Use a unique, long passphrase (12+ characters) for every account — never reuse passwords across systems.",
      "Use a company-approved password manager rather than memorizing or writing passwords down.",
      "Enable passkeys wherever QuadGen systems support them for stronger, phishing-resistant login.",
      "Never share your password with anyone, including IT — legitimate support never needs it."
    ],
    example:"An employee uses the same password for their personal email and their work account. If that personal account is ever breached, attackers can immediately try the same password against company systems — this is called credential stuffing."
  },
  {
    icon:"🔔",
    title:"MFA Fatigue & Push Bombing",
    tip:"MFA fatigue (push bombing) is when an attacker who already has your password repeatedly triggers login approval requests, hoping you'll tap 'Approve' just to make the notifications stop.",
    body:"Multi-factor authentication (MFA) is a critical defense, but attackers have adapted by bombarding a user's phone with repeated push notifications late at night or during a busy moment, betting on fatigue or confusion rather than technical exploitation. Approving even one unexpected request can hand over full account access.",
    points:[
      "Never approve an MFA push notification you did not personally initiate — always tap 'Deny'.",
      "A flood of unexpected MFA requests means your password is likely already compromised — change it and report immediately.",
      "Where available, use number-matching MFA (entering a code shown on the login screen) instead of a simple approve/deny tap.",
      "Report repeated unexpected MFA prompts to IT Security even if you denied every one of them."
    ],
    example:"At 11pm, an employee's phone buzzes ten times in a row with 'Approve sign-in?' prompts they never requested. Tapping 'Approve' out of frustration would hand an attacker full access — the correct action is to deny all and report it immediately."
  },
  {
    icon:"🗂️",
    title:"Data Handling & Privacy Basics",
    tip:"Data classification (public, internal, confidential, restricted) determines how information may be stored, shared and disposed of.",
    body:"Every employee handles some level of sensitive data — customer records, financial data, source code or internal communications. Data must be stored only on approved company systems, shared only through approved channels, and disposed of securely (not simply deleted from the recycle bin) once no longer needed, in line with data retention policy.",
    points:[
      "Store company data only in approved systems — never on personal cloud drives or personal USB devices.",
      "Encrypt sensitive files when sending externally, and confirm the recipient before sending.",
      "Lock your screen every time you step away, even for a minute, in shared or public spaces.",
      "Dispose of physical documents containing sensitive data via secure shredding, not the regular trash."
    ],
    example:"An employee copies a customer database to a personal USB drive to 'work on it over the weekend.' Even with good intentions, this violates data handling policy and creates a serious, unencrypted point of exposure if the drive is lost."
  },
  {
    icon:"🧯",
    title:"Ransomware & Safe Backups",
    tip:"Ransomware encrypts your files and demands payment for the decryption key — the single best defense is a tested, offline or immutable backup you never have to negotiate for.",
    body:"Ransomware often enters through a phishing attachment, a compromised remote access tool, or an unpatched system, then spreads across the network encrypting files and disrupting operations. Paying the ransom does not guarantee recovery and funds further attacks. The most effective protection is prevention (avoiding the initial infection) combined with regularly tested backups kept separate from the main network.",
    points:[
      "Never enable 'macros' or 'editing' on an unexpected email attachment, even from a known contact whose account may be compromised.",
      "Report a locked screen, ransom note, or unusual mass file renaming immediately — do not attempt to pay or negotiate yourself.",
      "Keep systems patched and updated promptly — many ransomware strains exploit known, unpatched vulnerabilities.",
      "Follow the 3-2-1 backup principle: three copies of data, on two different media, with one copy stored offline or offsite."
    ],
    example:"An employee opens an unexpected invoice attachment and enables 'editing' as prompted. Within minutes, shared drive files begin showing a .locked extension and a ransom note appears — this is active ransomware, and IT Security must be alerted immediately, without shutting the machine off first if instructed otherwise by IT."
  }
];

var cyberQuiz = [
  {q:"What is the key difference between phishing and spear phishing?", options:["Phishing only happens by phone","Spear phishing is a personalized attack referencing details specific to you or your organization","Phishing is always safe to click","Spear phishing only targets executives"], correct:1},
  {q:"Before clicking a link in an email, what is the safest first step?", options:["Click it quickly before it expires","Hover over it to preview the actual destination URL","Forward it to a coworker to test first","Reply asking if it's safe"], correct:1},
  {q:"An email creates urgency, saying your account will be suspended in 24 hours unless you click a link. This is most likely:", options:["A standard IT reminder","A phishing pressure tactic","Always a legitimate security notice","Something you should ignore without reporting"], correct:1},
  {q:"You receive an unexpected text saying a package couldn't be delivered, with a shortened link to 'update your address'. What should you do?", options:["Tap the link since it seems harmless","Reply with your address to be safe","Avoid the link and verify through the official delivery app or number directly","Forward it to friends to warn them"], correct:2},
  {q:"Why are shortened links (like bit.ly) risky in unexpected texts?", options:["They load slower than normal links","They hide the real destination, making it hard to verify safety before clicking","They are always fraudulent","They only work on certain phones"], correct:1},
  {q:"A caller claiming to be from IT asks you to read out the one-time passcode just sent to your phone. What should you do?", options:["Read it out since it's IT","Hang up — legitimate IT never needs your OTP or password","Text it instead of saying it aloud","Provide half the code only"], correct:1},
  {q:"Why can't you always trust caller ID during a suspicious phone call?", options:["Caller ID is always accurate","Caller ID can be spoofed to display a trusted number","Only mobile phones can show caller ID","Landlines cannot be spoofed"], correct:1},
  {q:"What makes QR phishing (quishing) particularly deceptive?", options:["QR codes always contain malware","The destination link isn't visible until after scanning, unlike a normal link","QR codes cannot be scanned by phones","QR codes are illegal to use"], correct:1},
  {q:"You receive an email asking you to scan a QR code to 'complete benefits enrollment.' What is the safest action?", options:["Scan it immediately since it's from HR","Preview the destination after scanning, or better, navigate to the HR site directly instead","Forward the QR code to a personal email","Ignore email security entirely for HR requests"], correct:1},
  {q:"What is a defining feature of Business Email Compromise (BEC)?", options:["It always contains a virus attachment","It is a highly targeted attack using a convincing, urgent request, often impersonating an executive, with no malware involved","It only targets personal Gmail accounts","It is always easy to detect due to spelling errors"], correct:1},
  {q:"Finance receives an urgent email 'from the CFO' asking for a wire transfer to a new vendor account, marked confidential. What should happen next?", options:["Process it immediately since it's urgent and confidential","Verify by calling the CFO directly using a known number before acting","Reply to the email asking for confirmation","Ask a junior colleague to approve it instead"], correct:1},
  {q:"What should be verified before changing any vendor's payment or bank details?", options:["Nothing, email instructions are sufficient","The request should be confirmed by phone using an independently sourced, known number","Only the email signature needs to match","Just confirm the amount is under a certain limit"], correct:1},
  {q:"What is 'tailgating' in the context of social engineering?", options:["Sending too many phishing emails at once","Following an authorized employee through a secure door without badging in independently","A type of ransomware","A password cracking technique"], correct:1},
  {q:"Which of these best describes 'pretexting'?", options:["Sending a text message before a call","Building a false but plausible backstory over time to earn trust and extract information","A type of QR code attack","Automatically blocking suspicious emails"], correct:1},
  {q:"What advantage do passkeys have over traditional passwords?", options:["They are shorter and easier to guess","There is no shared secret to steal or phish, since they're tied to your device","They never need to be set up","They work without any device at all"], correct:1},
  {q:"What is the risk of reusing the same password across personal and work accounts?", options:["There is no risk if the password is strong","If one account is breached, attackers can try the same password elsewhere (credential stuffing)","It slows down login times","It is required by most security policies"], correct:1},
  {q:"What is the recommended way to store and manage passwords?", options:["Write them on a sticky note near your desk","Use a company-approved password manager","Reuse one strong password everywhere","Share them with a trusted coworker as backup"], correct:1},
  {q:"What is MFA fatigue (push bombing)?", options:["A user forgetting their MFA device","An attacker repeatedly sending MFA approval requests, hoping the user taps 'approve' out of frustration","A technical failure in the MFA system","A method to reset forgotten passwords"], correct:1},
  {q:"You receive ten unexpected 'Approve sign-in?' push notifications in a row. What should you do?", options:["Approve one to make them stop","Deny all of them and report it to IT Security immediately","Turn off your phone and ignore it","Wait until morning to check"], correct:1},
  {q:"What does data classification (public, internal, confidential, restricted) help determine?", options:["Which font to use in documents","How information may be stored, shared and disposed of","Employee salary bands","Which meetings to attend"], correct:1},
  {q:"An employee copies a customer database to a personal USB drive to work on over the weekend. This is:", options:["Acceptable if done with good intentions","A violation of data handling policy that creates unencrypted exposure risk","Required for remote work","Only a problem if the drive is lost"], correct:1},
  {q:"What should you do with sensitive physical documents that are no longer needed?", options:["Place them in the regular trash bin","Dispose of them via secure shredding","Leave them on your desk for recycling later","Give them to a colleague to reuse the paper"], correct:1},
  {q:"What does ransomware typically do once it infects a system?", options:["Improves system performance","Encrypts files and demands payment for a decryption key","Automatically backs up your files","Only affects browser history"], correct:1},
  {q:"Why is paying a ransomware demand discouraged?", options:["It's illegal in every country","It does not guarantee recovery and funds further attacks","Payment is always instantly refunded","It automatically alerts law enforcement"], correct:1},
  {q:"What is the 3-2-1 backup principle?", options:["3 passwords, 2 devices, 1 login","3 copies of data, on 2 different media, with 1 copy stored offline or offsite","3 employees must approve every backup","3 minutes between each backup cycle"], correct:1}
];

/* ============================= EMPLOYEE ID PREFIX CONFIG ============================= */
var PREFIX_CONFIG = [
  { value:"CMS-QWS/", label:"CMS-QWS/", digits:3 },
  { value:"QGI",       label:"QGI",      digits:3 },
  { value:"QES",       label:"QES",      digits:4 },
  { value:"QGIA",      label:"QGIA",     digits:3 },
  { value:"INT/",      label:"INT/",     digits:5, splitAt:2 },
  { value:"QGUS",      label:"QGUS",     digits:4 },
  { value:"DRI",       label:"DRI",      digits:3 },
  { value:"QG-Ctr/",   label:"QG-Ctr/",  digits:3 }
];

function populatePrefixDropdown(){
  var select = document.getElementById('in-empid-prefix');
  if(!select || select.options.length > 0) return; // only populate once
  PREFIX_CONFIG.forEach(function(cfg){
    var opt = document.createElement('option');
    opt.value = cfg.value;
    opt.textContent = cfg.label;
    select.appendChild(opt);
  });
  onPrefixChange();
}

function getPrefixConfig(value){
  for(var i=0;i<PREFIX_CONFIG.length;i++){
    if(PREFIX_CONFIG[i].value === value) return PREFIX_CONFIG[i];
  }
  return PREFIX_CONFIG[0];
}

function formatEmpidDigitsInput(input){
  var container = input.closest ? input.closest('.compound-field') : null;
  var select = container ? container.querySelector('select') : null;
  var cfg = select ? getPrefixConfig(select.value) : null;
  var rawDigits = input.value.replace(/[^0-9]/g, '');

  if(cfg){
    rawDigits = rawDigits.slice(0, cfg.digits);
    if(cfg.splitAt && rawDigits.length > cfg.splitAt){
      input.value = rawDigits.slice(0, cfg.splitAt) + '/' + rawDigits.slice(cfg.splitAt);
    } else {
      input.value = rawDigits;
    }
  } else {
    input.value = rawDigits;
  }
}

function getRawDigits(input){
  return input.value.replace(/[^0-9]/g, '');
}

function getDigitsPlaceholder(cfg){
  if(cfg.splitAt){
    return '0'.repeat(cfg.splitAt) + '/' + '0'.repeat(cfg.digits - cfg.splitAt);
  }
  return '0'.repeat(cfg.digits);
}

function getFieldMaxLength(cfg){
  return cfg.splitAt ? cfg.digits + 1 : cfg.digits; // +1 for the inserted slash
}

function onPrefixChange(){
  var select = document.getElementById('in-empid-prefix');
  var digitsInput = document.getElementById('in-empid-digits');
  var cfg = getPrefixConfig(select.value);
  digitsInput.value = '';
  digitsInput.setAttribute('maxlength', getFieldMaxLength(cfg));
  digitsInput.placeholder = getDigitsPlaceholder(cfg);
}

function composeEmployeeId(prefixValue, digitsRaw){
  var cfg = getPrefixConfig(prefixValue);
  if(cfg.splitAt){
    return prefixValue + digitsRaw.slice(0, cfg.splitAt) + '/' + digitsRaw.slice(cfg.splitAt, cfg.digits);
  }
  return prefixValue + digitsRaw;
}

function isValidEmailFormat(email){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ============================= LOGIN / LOGOUT ============================= */
var loginMode = 'employee'; // 'employee' or 'admin'
var pendingUser = null;

function startLogin(mode){
  loginMode = mode;
  document.getElementById('login-mode-title').innerHTML = mode === 'admin'
    ? 'Admin Login<br>Sign in with your registered admin email to view the dashboard.'
    : 'Employee Awareness Training Portal<br>Please sign in to begin your mandatory certification.';
  populatePrefixDropdown();
  document.getElementById('login-error').textContent = '';
  showScreen('login');
}

function signIn(){
  var name = document.getElementById('in-name').value.trim();
  var prefix = document.getElementById('in-empid-prefix').value;
  var digits = getRawDigits(document.getElementById('in-empid-digits'));
  var emailLocal = document.getElementById('in-email').value.trim();
  var err = document.getElementById('login-error');
  var cfg = getPrefixConfig(prefix);

  if(!name || !digits || !emailLocal){
    err.textContent = "Please fill in your name, employee ID and email address.";
    return;
  }
  var expectedLen = cfg.digits;
  if(digits.length !== expectedLen || !/^[0-9]+$/.test(digits)){
    err.textContent = "Employee ID must be exactly " + expectedLen + " digits for this format.";
    return;
  }
  if(!/^[a-zA-Z0-9._-]+$/.test(emailLocal)){
    err.textContent = "Please enter a valid email username (letters, numbers, dots only).";
    return;
  }

  var empid = composeEmployeeId(prefix, digits);
  var email = (emailLocal + "@quadgenwireless.com").toLowerCase();
  if(!isValidEmailFormat(email)){
    err.textContent = "That doesn't look like a valid email address.";
    return;
  }

  err.textContent = "";
  pendingUser = { name:name, empid:empid, email:email };

  if(loginMode === 'admin'){
    var signInBtn = document.getElementById('btn-sign-in');
    signInBtn.disabled = true;
    signInBtn.textContent = "Checking access…";

    jsonpRequest(RESULTS_WEBAPP_URL + '?action=is_admin&empid=' + encodeURIComponent(empid) + '&email=' + encodeURIComponent(email))
      .then(function(adminData){
        signInBtn.disabled = false;
        signInBtn.textContent = "Sign in";
        if(adminData.isAdmin){
          completeLogin();
          showScreen('admin');
          loadAdminDashboard();
        } else {
          err.textContent = "This account is not authorized as admin. Contact your administrator to be added.";
        }
      })
      .catch(function(){
        signInBtn.disabled = false;
        signInBtn.textContent = "Sign in";
        err.textContent = "Couldn't reach the server. Please try again.";
      });
  } else {
    completeLogin();
    showScreen('home');
    checkPriorResults();
  }
}

function completeLogin(){
  resetResultsState();
  user = pendingUser;
  document.getElementById('greet-name').textContent = user.name.split(' ')[0];
  document.getElementById('hdr-name').textContent = user.name;
  document.getElementById('hdr-empid').textContent = "ID: " + user.empid;
  document.getElementById('hdr-name2').textContent = user.name;
  document.getElementById('hdr-empid2').textContent = "ID: " + user.empid;
}

function handleLogout(){
  showScreen('welcome');
  document.getElementById('in-name').value = "";
  document.getElementById('in-empid-digits').value = "";
  document.getElementById('in-email').value = "";
  document.getElementById('login-error').textContent = "";
  resetResultsState();
  pendingUser = null;
}

function resetResultsState(){
  results = {
    compliance: { done:false, score:0, total:15, pass:false },
    cyber: { done:false, score:0, total:25, pass:false }
  };
}

function showScreen(name){
  document.getElementById('screen-welcome').classList.add('hidden');
  document.getElementById('screen-login').classList.add('hidden');
  document.getElementById('screen-home').classList.add('hidden');
  document.getElementById('screen-module').classList.add('hidden');
  document.getElementById('screen-admin').classList.add('hidden');
  document.getElementById('screen-' + name).classList.remove('hidden');
  if(name === 'home') updateHomeStatuses();
  window.scrollTo(0,0);
}

function updateHomeStatuses(){
  var c = document.getElementById('status-compliance');
  var cy = document.getElementById('status-cyber');
  var btnC = document.getElementById('btn-compliance');
  var btnCy = document.getElementById('btn-cyber');

  if(results.compliance.done){
    c.textContent = results.compliance.pass
      ? 'Certified — ' + Math.round((results.compliance.score/results.compliance.total)*100) + '%'
      : 'Attempted — retake required';
    c.className = results.compliance.pass ? 'module-status' : 'module-status not-done';
    btnC.textContent = results.compliance.pass ? 'View certificate' : 'Retake assessment';
  } else {
    c.textContent = 'Not yet completed';
    c.className = 'module-status not-done';
    btnC.textContent = 'Start module';
  }

  if(results.cyber.done){
    cy.textContent = results.cyber.pass
      ? 'Certified — ' + Math.round((results.cyber.score/results.cyber.total)*100) + '%'
      : 'Attempted — retake required';
    cy.className = results.cyber.pass ? 'module-status' : 'module-status not-done';
    btnCy.textContent = results.cyber.pass ? 'View certificate' : 'Retake assessment';
  } else {
    cy.textContent = 'Not yet completed';
    cy.className = 'module-status not-done';
    btnCy.textContent = 'Start module';
  }
}

/* ============================= MODULE NAVIGATION ============================= */
function openModule(mod){
  currentModule = mod;
  currentTopicIndex = 0;
  quizAnswers = {};
  showScreen('module');
  if(results[mod].done && results[mod].pass){
    // Already passed — show the certificate again instead of allowing a retake
    document.getElementById('module-wrap').innerHTML = '';
    renderResult(results[mod].score, results[mod].total, true);
    return;
  }
  renderTopic();
}

function getTopics(){ return currentModule === 'compliance' ? complianceTopics : cyberTopics; }
function getQuiz(){ return currentModule === 'compliance' ? complianceQuiz : cyberQuiz; }
function getModuleTitle(){ return currentModule === 'compliance' ? 'Compliance & Workplace Conduct Awareness' : 'Cyber Security Awareness'; }
function getPassMark(){ return currentModule === 'compliance' ? 10 : 20; }

function renderTopic(){
  var topics = getTopics();
  var t = topics[currentTopicIndex];
  var wrap = document.getElementById('module-wrap');
  var dots = '';
  for(var i=0;i<topics.length;i++){
    var cls = 'progress-dot';
    if(i < currentTopicIndex) cls += ' done';
    if(i === currentTopicIndex) cls += ' current';
    dots += '<div class="'+cls+'"></div>';
  }
  var pointsHtml = t.points.map(function(p){ return '<li>'+p+'</li>'; }).join('');
  var isLast = currentTopicIndex === topics.length - 1;

  wrap.innerHTML =
    '<div class="module-heading"><h1>'+getModuleTitle()+'</h1></div>'+
    '<div class="progress-track">'+dots+'</div>'+
    '<div class="topic-eyebrow">Topic '+(currentTopicIndex+1)+' of '+topics.length+'</div>'+
    '<div class="topic-card">'+
      '<h2><span class="topic-icon">'+t.icon+'</span>'+t.title+
        '<span class="hover-tip">i<span class="tip-bubble">'+t.tip+'</span></span>'+
      '</h2>'+
      '<p>'+t.body+'</p>'+
      '<div class="key-points"><div class="kp-title">Key points to remember</div><ul>'+pointsHtml+'</ul></div>'+
      '<div class="example-box"><div class="ex-title">Real-world example</div><p>'+t.example+'</p></div>'+
    '</div>'+
    '<div class="topic-nav">'+
      '<button class="btn btn-ghost" onclick="prevTopic()" '+(currentTopicIndex===0?'disabled':'')+'>&larr; Previous topic</button>'+
      (isLast
        ? '<button class="btn btn-primary" onclick="startQuiz()">Proceed to assessment &rarr;</button>'
        : '<button class="btn btn-primary" onclick="nextTopic()">Next topic &rarr;</button>')+
    '</div>'+
    '<div style="text-align:center;margin-top:18px;"><button class="btn-ghost btn" style="border:none;" onclick="showScreen(\'home\')">&larr; Back to home</button></div>';
}

function nextTopic(){
  var topics = getTopics();
  if(currentTopicIndex < topics.length - 1){ currentTopicIndex++; renderTopic(); }
}
function prevTopic(){
  if(currentTopicIndex > 0){ currentTopicIndex--; renderTopic(); }
}

/* ============================= QUIZ ============================= */
function startQuiz(){
  quizAnswers = {};
  renderQuiz();
}

function renderQuiz(){
  var quiz = getQuiz();
  var wrap = document.getElementById('module-wrap');
  var qHtml = quiz.map(function(item, idx){
    var optsHtml = item.options.map(function(opt, oi){
      return '<label><input type="radio" name="q'+idx+'" value="'+oi+'" onchange="setAnswer('+idx+','+oi+')"> '+opt+'</label>';
    }).join('');
    return '<div class="quiz-q"><div class="q-num">Question '+(idx+1)+' of '+quiz.length+'</div>'+
      '<div class="q-text">'+item.q+'</div>'+
      '<div class="q-options">'+optsHtml+'</div></div>';
  }).join('');

  wrap.innerHTML =
    '<div class="module-heading"><h1>'+getModuleTitle()+' — Assessment</h1></div>'+
    '<div class="quiz-intro"><h2>Final assessment</h2><p>Answer all '+quiz.length+' questions below, then select Submit assessment. You need at least '+getPassMark()+' correct answers out of '+quiz.length+' to pass and receive your certificate.</p></div>'+
    qHtml+
    '<div class="quiz-warn" id="quiz-warn"></div>'+
    '<div class="quiz-submit-bar"><button class="btn btn-primary" onclick="submitQuiz()">Submit assessment</button></div>'+
    '<div style="text-align:center;"><button class="btn-ghost btn" style="border:none;" onclick="renderTopic()">&larr; Back to topics</button></div>';
}

function setAnswer(qIdx, optIdx){
  quizAnswers[qIdx] = optIdx;
}

function submitQuiz(){
  var quiz = getQuiz();
  if(Object.keys(quizAnswers).length < quiz.length){
    document.getElementById('quiz-warn').textContent = 'Please answer all '+quiz.length+' questions before submitting.';
    return;
  }
  var score = 0;
  quiz.forEach(function(item, idx){
    if(quizAnswers[idx] === item.correct) score++;
  });
  var pass = score >= getPassMark();
  results[currentModule] = { done:true, score:score, total:quiz.length, pass:pass };
  reportResultToSheet(score, quiz.length, pass);
  renderResult(score, quiz.length, pass);
}

/* ============================= ADMIN REPORTING (Google Sheet) ============================= */
var RESULTS_WEBAPP_URL = "https://script.google.com/macros/s/AKfycbxmonA_YQY_ep5stMzq2Ol1567edwDuXyTcmUrRdTzgYr--x1q8CXAORSONBPWmlNjT/exec";

function reportResultToSheet(score, total, pass){
  if(!RESULTS_WEBAPP_URL || RESULTS_WEBAPP_URL.indexOf('PASTE_YOUR') === 0){
    return;
  }
  var pct = Math.round((score/total)*100);
  var payload = {
    name: user.name,
    empid: user.empid,
    email: user.email,
    module: getModuleTitle(),
    score: score,
    total: total,
    percentage: pct,
    pass: pass
  };
  fetch(RESULTS_WEBAPP_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload)
  }).catch(function(err){
    console.error('Could not send result to admin sheet:', err);
  });
}

/* ============================= RESULT / CERTIFICATE ============================= */
function renderResult(score, total, pass){
  var wrap = document.getElementById('module-wrap');
  var pct = Math.round((score/total)*100);
  var today = new Date();
  var dateStr = today.toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' });

  if(!pass){
    wrap.innerHTML =
      '<div class="result-wrap">'+
        '<div class="fail-box">'+
          '<div style="font-size:44px;">📉</div>'+
          '<h2>Assessment not yet passed</h2>'+
          '<p>You answered <b>'+score+' of '+total+'</b> questions correctly ('+pct+'%). A minimum of <b>'+getPassMark()+' correct answers</b> is required to pass '+getModuleTitle()+' and receive your certificate. Review the topics again, then retake the assessment — you can attempt it as many times as needed.</p>'+
          '<div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap;">'+
            '<button class="btn btn-primary" onclick="retakeQuiz()">Retake the assessment</button>'+
            '<button class="btn btn-ghost" onclick="currentTopicIndex=0;renderTopic();">Review topics again</button>'+
          '</div>'+
        '</div>'+
        '<div style="margin-top:24px;"><button class="btn-ghost btn" style="border:none;" onclick="showScreen(\'home\')">&larr; Back to home</button></div>'+
      '</div>';
    return;
  }

  wrap.innerHTML =
    '<div class="result-wrap">'+
      '<div class="certificate" id="certificate-print">'+
        '<img class="cert-logo" src="logo.png" alt="QuadGen Wireless Solutions logo">'+
        '<p class="cert-org">Quad<span>Gen</span> Wireless Solutions</p>'+
        '<p class="cert-kicker">Employee Awareness Training Portal</p>'+
        '<p class="cert-heading">Certificate of Completion</p>'+
        '<p class="cert-sub">This certifies that</p>'+
        '<p class="cert-name">'+user.name+'</p>'+
        '<p class="cert-desc">has successfully completed the <b>'+getModuleTitle()+'</b> training module and passed the associated assessment, demonstrating a working understanding of the policies and practices covered.</p>'+
        '<div class="cert-details">'+
          '<div class="cert-detail"><div class="lbl">Employee ID</div><div class="val">'+user.empid+'</div></div>'+
          '<div class="cert-detail"><div class="lbl">Company</div><div class="val">QuadGen Wireless Solutions</div></div>'+
          '<div class="cert-detail"><div class="lbl">Training</div><div class="val">'+getModuleTitle()+'</div></div>'+
          '<div class="cert-detail"><div class="lbl">Date issued</div><div class="val">'+dateStr+'</div></div>'+
        '</div>'+
        '<div class="cert-score">Score: '+score+' / '+total+' correct ('+pct+'%)</div>'+
      '</div>'+
      '<div class="cert-actions no-print">'+
        '<button class="btn btn-primary" onclick="window.print()">Print / save as PDF</button>'+
        '<button class="btn btn-outline" onclick="showScreen(\'home\')">Back to home</button>'+
      '</div>'+
    '</div>';
}

function retakeQuiz(){
  quizAnswers = {};
  renderQuiz();
}

/* ============================= PRIOR RESULT CHECK (prevents duplicate passes) ============================= */
function checkPriorResults(){
  checkModuleStatus('compliance');
  checkModuleStatus('cyber');
}

/* JSONP helper — Google Apps Script GET requests are unreliable with fetch()
   due to CORS, so we load them as a <script> tag instead, which is immune
   to CORS restrictions entirely. */
function jsonpRequest(url){
  return new Promise(function(resolve, reject){
    var callbackName = 'jsonp_cb_' + Date.now() + '_' + Math.floor(Math.random()*100000);
    var script = document.createElement('script');
    var timeoutId = setTimeout(function(){
      cleanup();
      reject(new Error('JSONP request timed out'));
    }, 10000);
    function cleanup(){
      clearTimeout(timeoutId);
      delete window[callbackName];
      if(script.parentNode) script.parentNode.removeChild(script);
    }
    window[callbackName] = function(data){
      cleanup();
      resolve(data);
    };
    script.onerror = function(){
      cleanup();
      reject(new Error('JSONP script failed to load'));
    };
    var sep = url.indexOf('?') === -1 ? '?' : '&';
    script.src = url + sep + 'callback=' + callbackName;
    document.body.appendChild(script);
  });
}

function checkModuleStatus(mod){
  if(!RESULTS_WEBAPP_URL || RESULTS_WEBAPP_URL.indexOf('PASTE_YOUR') === 0) return;
  var moduleTitle = mod === 'compliance' ? 'Compliance & Workplace Conduct Awareness' : 'Cyber Security Awareness';
  var url = RESULTS_WEBAPP_URL + '?action=check&empid=' + encodeURIComponent(user.empid) + '&module=' + encodeURIComponent(moduleTitle);
  jsonpRequest(url)
    .then(function(data){
      if(data && data.found){
        results[mod] = {
          done:true,
          score:Number(data.score),
          total:Number(data.total),
          pass: String(data.result).toLowerCase() === 'pass'
        };
      } else {
        results[mod] = { done:false, score:0, total: (mod === 'compliance' ? 15 : 25), pass:false };
      }
      updateHomeStatuses();
    })
    .catch(function(err){ console.error('Could not check prior result for', mod, err); });
}

/* ============================= ADMIN DASHBOARD ============================= */
var adminRowsCache = [];
var adminSearchTerm = '';
var COMPLIANCE_TITLE = 'Compliance & Workplace Conduct Awareness';
var CYBER_TITLE = 'Cyber Security Awareness';

function loadAdminDashboard(){
  var wrap = document.getElementById('admin-wrap');
  wrap.innerHTML = '<p style="color:var(--muted);">Loading records…</p>';
  adminSearchTerm = '';

  if(!RESULTS_WEBAPP_URL || RESULTS_WEBAPP_URL.indexOf('PASTE_YOUR') === 0){
    wrap.innerHTML = '<p style="color:var(--danger);">RESULTS_WEBAPP_URL is not configured in app.js yet.</p>';
    return;
  }

  jsonpRequest(RESULTS_WEBAPP_URL + '?action=list')
    .then(function(data){
      adminRowsCache = data.rows || [];
      renderAdminTable(adminRowsCache);
    })
    .catch(function(err){
      wrap.innerHTML = '<p style="color:var(--danger);">Could not load records: '+err+'</p>';
    });
}

function onAdminSearchInput(value){
  adminSearchTerm = value;
  renderAdminTable(adminRowsCache);
  var input = document.getElementById('admin-search-input');
  if(input){
    input.focus();
    var pos = input.value.length;
    input.setSelectionRange(pos, pos);
  }
}

function buildAdminSectionTable(rows, sectionPrefix, includeModuleColumn){
  if(rows.length === 0){
    return '<p style="color:var(--muted);font-size:13.5px;padding:16px 4px;">No matching records.</p>';
  }
  var headerModuleCol = includeModuleColumn ? '<th>Module</th>' : '';
  var tableRows = rows.map(function(r){
    var resultClass = r.result === 'Pass' ? 'pill pill-pass' : 'pill pill-fail';
    var moduleCell = includeModuleColumn ? '<td>'+r.module+'</td>' : '';
    return '<tr id="admin-row-'+sectionPrefix+'-'+r.row+'">'+
      '<td>'+r.timestamp+'</td>'+
      '<td>'+r.name+'</td>'+
      '<td>'+r.empid+'</td>'+
      '<td>'+r.email+'</td>'+
      moduleCell+
      '<td class="admin-editable" data-field="score">'+r.score+'</td>'+
      '<td class="admin-editable" data-field="total">'+r.total+'</td>'+
      '<td>'+r.percentage+'</td>'+
      '<td><span class="'+resultClass+'">'+r.result+'</span></td>'+
      '<td><button class="btn-mini" onclick="startModifyRow('+r.row+',\''+sectionPrefix+'\')">Modify</button></td>'+
    '</tr>';
  }).join('');

  return '<div class="admin-table-wrap">'+
    '<table class="admin-table">'+
      '<thead><tr>'+
        '<th>Timestamp</th><th>Name</th><th>Employee ID</th><th>Email</th>'+
        headerModuleCol+
        '<th>Score</th><th>Total</th><th>%</th><th>Result</th><th>Action</th>'+
      '</tr></thead>'+
      '<tbody>'+tableRows+'</tbody>'+
    '</table>'+
  '</div>';
}

function renderAdminTable(allRows){
  var wrap = document.getElementById('admin-wrap');

  var totalEmployees = {};
  allRows.forEach(function(r){ totalEmployees[r.empid] = true; });
  var passCount = allRows.filter(function(r){ return r.result === 'Pass'; }).length;
  var failCount = allRows.filter(function(r){ return r.result !== 'Pass'; }).length;

  var summary =
    '<div class="admin-summary">'+
      '<div class="admin-stat"><div class="num">'+Object.keys(totalEmployees).length+'</div><div class="lbl">Employees with records</div></div>'+
      '<div class="admin-stat"><div class="num">'+allRows.length+'</div><div class="lbl">Total records</div></div>'+
      '<div class="admin-stat pass"><div class="num">'+passCount+'</div><div class="lbl">Passed</div></div>'+
      '<div class="admin-stat fail"><div class="num">'+failCount+'</div><div class="lbl">Failed / retake needed</div></div>'+
    '</div>';

  var term = adminSearchTerm.trim().toLowerCase();
  var filteredRows = term
    ? allRows.filter(function(r){ return String(r.empid).toLowerCase().indexOf(term) !== -1; })
    : allRows;

  var complianceRows = filteredRows.filter(function(r){ return r.module === COMPLIANCE_TITLE; });
  var cyberRows = filteredRows.filter(function(r){ return r.module === CYBER_TITLE; });
  var failedRows = filteredRows.filter(function(r){ return r.result !== 'Pass'; });

  wrap.innerHTML =
    '<h1 style="color:var(--navy);margin-bottom:4px;">Training Completion Records</h1>'+
    '<p style="color:var(--muted);font-size:13.5px;margin-bottom:20px;">Each employee has one row per module (Employee ID is the unique key) — retaking after a pass is blocked, and a failed attempt updates the same row instead of creating a duplicate.</p>'+
    summary+
    '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin:22px 0 10px;flex-wrap:wrap;">'+
      '<input id="admin-search-input" type="text" placeholder="🔍 Search by Employee ID (e.g. QGI042)" '+
        'value="'+adminSearchTerm.replace(/"/g,'&quot;')+'" oninput="onAdminSearchInput(this.value)" '+
        'style="flex:1;min-width:220px;max-width:340px;padding:10px 14px;border:1.5px solid var(--border);border-radius:9px;font-size:13.5px;">'+
      '<div style="display:flex;gap:10px;">'+
        '<button class="btn btn-ghost" onclick="exportResultsCsv()">⬇ Export CSV</button>'+
        '<button class="btn btn-ghost" onclick="loadAdminDashboard()">↻ Refresh</button>'+
      '</div>'+
    '</div>'+

    '<h2 style="color:var(--navy);font-size:17px;margin:26px 0 10px;">📋 Compliance & Workplace Conduct Awareness</h2>'+
    buildAdminSectionTable(complianceRows, 'compliance', false)+

    '<h2 style="color:var(--navy);font-size:17px;margin:30px 0 10px;">🛡️ Cyber Security Awareness</h2>'+
    buildAdminSectionTable(cyberRows, 'cyber', false)+

    '<h2 style="color:var(--danger);font-size:17px;margin:30px 0 10px;">⚠️ Failed / Retake Needed (both modules)</h2>'+
    buildAdminSectionTable(failedRows, 'failed', true)+

    '<h2 style="color:var(--navy);font-size:17px;margin:34px 0 10px;">👤 Manage Admin Users</h2>'+
    '<div id="admin-users-section"><p style="color:var(--muted);font-size:13.5px;">Loading admin list…</p></div>';

  populatePrefixDropdown(); // in case the login form hasn't been opened yet this session
  renderAdminUsersSection();
}

function renderAdminUsersSection(){
  var section = document.getElementById('admin-users-section');
  if(!section) return;

  var prefixOptions = PREFIX_CONFIG.map(function(cfg){
    return '<option value="'+cfg.value+'">'+cfg.label+'</option>';
  }).join('');

  section.innerHTML =
    '<div class="admin-table-wrap" style="padding:20px 22px;margin-bottom:16px;">'+
      '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;">'+
        '<div>'+
          '<label style="display:block;font-size:11.5px;font-weight:700;color:var(--navy);margin-bottom:5px;text-transform:uppercase;">Employee ID</label>'+
          '<div class="compound-field" style="min-width:200px;">'+
            '<select id="new-admin-prefix" onchange="onNewAdminPrefixChange()">'+prefixOptions+'</select>'+
            '<input id="new-admin-digits" type="text" placeholder="000" style="width:90px;" oninput="formatEmpidDigitsInput(this)">'+
          '</div>'+
        '</div>'+
        '<div>'+
          '<label style="display:block;font-size:11.5px;font-weight:700;color:var(--navy);margin-bottom:5px;text-transform:uppercase;">Email</label>'+
          '<div class="compound-field" style="min-width:220px;">'+
            '<input id="new-admin-email-local" type="text" placeholder="name" oninput="this.value=this.value.replace(/[^a-zA-Z0-9._-]/g,\'\');">'+
            '<span class="compound-fixed compound-fixed-suffix">@quadgenwireless.com</span>'+
          '</div>'+
        '</div>'+
        '<button class="btn btn-primary" onclick="addAdminUser()">+ Add Admin</button>'+
      '</div>'+
      '<div class="modal-error" id="add-admin-error" style="margin-top:8px;"></div>'+
    '</div>'+
    '<div id="admin-users-list"><p style="color:var(--muted);font-size:13.5px;">Loading…</p></div>';

  onNewAdminPrefixChange();
  refreshAdminUsersList();
}

function onNewAdminPrefixChange(){
  var select = document.getElementById('new-admin-prefix');
  var digitsInput = document.getElementById('new-admin-digits');
  if(!select || !digitsInput) return;
  var cfg = getPrefixConfig(select.value);
  digitsInput.value = '';
  digitsInput.setAttribute('maxlength', getFieldMaxLength(cfg));
  digitsInput.placeholder = getDigitsPlaceholder(cfg);
}

function refreshAdminUsersList(){
  var listEl = document.getElementById('admin-users-list');
  jsonpRequest(RESULTS_WEBAPP_URL + '?action=list_admins')
    .then(function(data){
      var admins = data.admins || [];
      if(admins.length === 0){
        listEl.innerHTML = '<p style="color:var(--muted);font-size:13.5px;">No admin users added yet.</p>';
        return;
      }
      var rows = admins.map(function(a){
        return '<tr>'+
          '<td>'+a.empid+'</td>'+
          '<td>'+a.email+'</td>'+
          '<td>'+a.addedOn+'</td>'+
          '<td><button class="btn-mini" style="background:var(--danger-bg);color:var(--danger);border-color:var(--danger-bg);" onclick="removeAdminUser('+a.row+')">Remove</button></td>'+
        '</tr>';
      }).join('');
      listEl.innerHTML =
        '<div class="admin-table-wrap"><table class="admin-table">'+
          '<thead><tr><th>Employee ID</th><th>Email</th><th>Added On</th><th>Action</th></tr></thead>'+
          '<tbody>'+rows+'</tbody>'+
        '</table></div>';
    })
    .catch(function(err){
      listEl.innerHTML = '<p style="color:var(--danger);font-size:13.5px;">Could not load admin list: '+err+'</p>';
    });
}

function addAdminUser(){
  var prefix = document.getElementById('new-admin-prefix').value;
  var digits = getRawDigits(document.getElementById('new-admin-digits'));
  var emailLocal = document.getElementById('new-admin-email-local').value.trim();
  var errEl = document.getElementById('add-admin-error');
  var cfg = getPrefixConfig(prefix);

  if(!digits || !emailLocal){
    errEl.textContent = 'Please fill in both the employee ID and email.';
    return;
  }
  if(digits.length !== cfg.digits || !/^[0-9]+$/.test(digits)){
    errEl.textContent = 'Employee ID must be exactly ' + cfg.digits + ' digits for this format.';
    return;
  }
  if(!/^[a-zA-Z0-9._-]+$/.test(emailLocal)){
    errEl.textContent = 'Please enter a valid email username.';
    return;
  }
  errEl.textContent = '';

  var empid = composeEmployeeId(prefix, digits);
  var email = (emailLocal + '@quadgenwireless.com').toLowerCase();

  fetch(RESULTS_WEBAPP_URL, {
    method:'POST',
    mode:'no-cors',
    headers:{ 'Content-Type':'text/plain;charset=utf-8' },
    body: JSON.stringify({ action:'add_admin', empid:empid, email:email })
  }).then(function(){
    document.getElementById('new-admin-digits').value = '';
    document.getElementById('new-admin-email-local').value = '';
    setTimeout(refreshAdminUsersList, 700);
  }).catch(function(err){
    errEl.textContent = 'Could not add admin: ' + err;
  });
}

function removeAdminUser(row){
  fetch(RESULTS_WEBAPP_URL, {
    method:'POST',
    mode:'no-cors',
    headers:{ 'Content-Type':'text/plain;charset=utf-8' },
    body: JSON.stringify({ action:'delete_admin', row:row })
  }).then(function(){
    setTimeout(refreshAdminUsersList, 700);
  }).catch(function(err){
    console.error('Could not remove admin', err);
    refreshAdminUsersList();
  });
}

function exportResultsCsv(){
  if(!adminRowsCache || adminRowsCache.length === 0){
    alert('No records to export yet.');
    return;
  }
  var headers = ['Timestamp','Name','Employee ID','Email','Module','Score','Total Questions','Percentage','Result'];
  var lines = [headers.join(',')];
  adminRowsCache.forEach(function(r){
    var fields = [r.timestamp, r.name, r.empid, r.email, r.module, r.score, r.total, r.percentage, r.result];
    var escaped = fields.map(function(f){
      var s = String(f == null ? '' : f);
      if(s.indexOf(',') !== -1 || s.indexOf('"') !== -1 || s.indexOf('\n') !== -1){
        s = '"' + s.replace(/"/g,'""') + '"';
      }
      return s;
    });
    lines.push(escaped.join(','));
  });
  var csvContent = lines.join('\r\n');
  var blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  var url = URL.createObjectURL(blob);
  var link = document.createElement('a');
  link.href = url;
  link.download = 'quadgen_training_results_' + new Date().toISOString().slice(0,10) + '.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function startModifyRow(rowNum, sectionPrefix){
  var row = document.getElementById('admin-row-' + sectionPrefix + '-' + rowNum);
  var scoreCell = row.querySelector('[data-field="score"]');
  var totalCell = row.querySelector('[data-field="total"]');
  var currentScore = scoreCell.textContent.trim();
  var currentTotal = totalCell.textContent.trim();

  scoreCell.innerHTML = '<input type="number" min="0" style="width:60px;" id="edit-score-'+sectionPrefix+'-'+rowNum+'" value="'+currentScore+'">';
  totalCell.innerHTML = '<input type="number" min="0" style="width:60px;" id="edit-total-'+sectionPrefix+'-'+rowNum+'" value="'+currentTotal+'">';

  var actionCell = row.lastElementChild;
  actionCell.innerHTML =
    '<button class="btn-mini btn-mini-primary" onclick="saveModifyRow('+rowNum+',\''+sectionPrefix+'\')">Save</button> '+
    '<button class="btn-mini" onclick="renderAdminTable(adminRowsCache)">Cancel</button>';
}

function saveModifyRow(rowNum, sectionPrefix){
  var score = Number(document.getElementById('edit-score-'+sectionPrefix+'-'+rowNum).value);
  var total = Number(document.getElementById('edit-total-'+sectionPrefix+'-'+rowNum).value);
  var pct = total > 0 ? Math.round((score/total)*100) : 0;
  var passMark = total === 15 ? 10 : (total === 25 ? 20 : Math.ceil(total*0.6));
  var pass = score >= passMark;

  fetch(RESULTS_WEBAPP_URL, {
    method:'POST',
    mode:'no-cors',
    headers:{ 'Content-Type':'text/plain;charset=utf-8' },
    body: JSON.stringify({ action:'modify', row:rowNum, score:score, total:total, percentage:pct, pass:pass })
  }).then(function(){
    setTimeout(loadAdminDashboard, 700);
  }).catch(function(err){
    console.error('Could not save row', err);
    loadAdminDashboard();
  });
}
