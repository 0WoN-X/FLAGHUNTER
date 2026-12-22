
export type ChallengeContent = {
  story: string;
  mission: string;
  evidenceTitle: string;
  evidence: string[];
  objective: string;
};

export const challengeContent: Record<string, ChallengeContent> = {
  // WEB SECURITY
  "hidden-login": {
    story:
      "You are reviewing a fictional company's training portal. The security team found an undocumented administrator area.",
    mission:
      "Inspect the simulated login information and identify the account name associated with the administrator portal.",
    evidenceTitle: "Portal information",
    evidence: [
      "Portal: Northstar Training",
      "Public account: student",
      "Administrator area: /training-admin",
      "Security note: The administrator account is documented in the training records.",
    ],
    objective: "Identify the administrator account from the supplied records.",
  },

  "source-of-secrets": {
    story:
      "A developer prepared a demonstration website and left a set of fictional configuration notes.",
    mission:
      "Review the supplied configuration excerpt and identify the name of the application environment.",
    evidenceTitle: "Configuration excerpt",
    evidence: [
      "APP_NAME=Northstar",
      "APP_ENV=training",
      "DEBUG_MODE=false",
      "DATABASE_LABEL=northstar_demo",
      "Note: These are fictional training values, not real credentials.",
    ],
    objective: "Find the value assigned to APP_ENV.",
  },

  "broken-identity": {
    story:
      "The identity team is auditing a simulated user directory after discovering inconsistent account records.",
    mission:
      "Compare the supplied records and identify the account with the verified administrator role.",
    evidenceTitle: "Identity records",
    evidence: [
      "User: learner01 | Role: STUDENT | Verified: YES",
      "User: support02 | Role: SUPPORT | Verified: YES",
      "User: admin03 | Role: ADMIN | Verified: NO",
      "User: admin04 | Role: ADMIN | Verified: YES",
    ],
    objective: "Identify the verified administrator account.",
  },

  "vulnerable-upload": {
    story:
      "A fictional media platform is reviewing its upload policy in a controlled security lab.",
    mission:
      "Inspect the upload review report and identify the file type that the platform policy explicitly permits.",
    evidenceTitle: "Upload policy report",
    evidence: [
      "Allowed: image/png",
      "Allowed: image/jpeg",
      "Rejected: application/x-executable",
      "Rejected: application/x-script",
      "Maximum file size: 2 MB",
    ],
    objective: "Identify one permitted image MIME type.",
  },

  "web-exploit-chain": {
    story:
      "The Northstar training portal has undergone a security review. Several fictional audit findings were collected.",
    mission:
      "Read the findings and identify the security control that was missing from the administrator workflow.",
    evidenceTitle: "Security audit findings",
    evidence: [
      "Finding 1: Login page uses HTTPS.",
      "Finding 2: Administrator actions do not request a second verification step.",
      "Finding 3: User passwords are stored as password hashes.",
      "Finding 4: Session cookies use secure transport.",
    ],
    objective: "Identify the missing administrator security control.",
  },

  // NETWORK SECURITY
  "lost-in-traffic": {
    story:
      "A training analyst received a fictional network activity report and needs to identify the main communication protocol.",
    mission:
      "Review the traffic summary and identify the protocol used by the web request.",
    evidenceTitle: "Traffic summary",
    evidence: [
      "Record 1: TCP destination port 443",
      "Record 2: Protocol label HTTPS",
      "Record 3: Destination: training.example",
      "Record 4: Status: Completed",
    ],
    objective: "Identify the web communication protocol.",
  },

  "dns-mystery": {
    story:
      "The training network reports an unexpected domain lookup. Your task is to interpret the fictional DNS records.",
    mission:
      "Inspect the DNS report and identify the IPv4 address returned for the training host.",
    evidenceTitle: "DNS lookup report",
    evidence: [
      "Query: lab.northstar.test",
      "Record type: A",
      "Returned address: 192.0.2.42",
      "Resolver: 192.0.2.1",
      "Status: NOERROR",
    ],
    objective: "Identify the returned IPv4 address.",
  },

  "port-of-shadows": {
    story:
      "A network administrator is reviewing a fictional service inventory.",
    mission:
      "Match the service name with its documented port in the inventory.",
    evidenceTitle: "Service inventory",
    evidence: [
      "Service: HTTP | Port: 80",
      "Service: HTTPS | Port: 443",
      "Service: SSH | Port: 22",
      "Service: DNS | Port: 53",
      "Question: Which port is assigned to SSH?",
    ],
    objective: "Identify the documented SSH port.",
  },

  "intruders-trail": {
    story:
      "A fictional security operations team is reviewing a sequence of network events.",
    mission:
      "Read the event records and identify the source address associated with the rejected connection.",
    evidenceTitle: "Network event log",
    evidence: [
      "10:00 | Source 192.0.2.10 | Result ALLOWED",
      "10:02 | Source 192.0.2.15 | Result REJECTED",
      "10:04 | Source 192.0.2.20 | Result ALLOWED",
      "10:06 | Source 192.0.2.25 | Result ALLOWED",
    ],
    objective: "Identify the source address in the rejected event.",
  },

  "network-under-siege": {
    story:
      "The fictional Northstar network team received a monitoring summary showing unusual service availability.",
    mission:
      "Compare the monitoring records and identify the service that experienced repeated availability failures.",
    evidenceTitle: "Availability report",
    evidence: [
      "Web service: 100% availability",
      "DNS service: 100% availability",
      "Mail service: 65% availability",
      "SSH service: 100% availability",
      "Monitoring window: 60 minutes",
    ],
    objective: "Identify the service with reduced availability.",
  },

  // DIGITAL FORENSICS
  "hidden-evidence": {
    story:
      "A fictional investigator received a digital evidence inventory from a training workstation.",
    mission:
      "Review the inventory and identify the document marked as requiring further examination.",
    evidenceTitle: "Evidence inventory",
    evidence: [
      "report.txt | Status: Reviewed",
      "notes.txt | Status: Pending examination",
      "readme.txt | Status: Reviewed",
      "summary.txt | Status: Archived",
    ],
    objective: "Identify the pending evidence file.",
  },

  "silent-picture": {
    story:
      "A digital forensics analyst is examining metadata from a fictional image collection.",
    mission:
      "Inspect the metadata and identify the image with the unusual author field.",
    evidenceTitle: "Image metadata",
    evidence: [
      "photo01.png | Author: Northstar",
      "photo02.png | Author: Unknown",
      "photo03.png | Author: Northstar",
      "photo04.png | Author: Northstar",
      "All images are fictional training artifacts.",
    ],
    objective: "Identify the image with the Unknown author.",
  },

  "deleted-but-not-gone": {
    story:
      "A training workstation contains a fictional file recovery report.",
    mission:
      "Review the recovery report and identify the file marked as recoverable.",
    evidenceTitle: "Recovery report",
    evidence: [
      "draft.txt | State: Permanently unavailable",
      "archive.zip | State: Recoverable",
      "image.png | State: Unavailable",
      "log.txt | State: Unavailable",
    ],
    objective: "Identify the recoverable file.",
  },

  "memory-of-an-attack": {
    story:
      "A fictional incident response team has collected a memory-analysis summary.",
    mission:
      "Inspect the process report and identify the process marked as suspicious by the analyst.",
    evidenceTitle: "Process analysis",
    evidence: [
      "Process: explorer | Classification: Normal",
      "Process: browser | Classification: Normal",
      "Process: unknown_task | Classification: Suspicious",
      "Process: calculator | Classification: Normal",
    ],
    objective: "Identify the process marked Suspicious.",
  },

  "digital-crime-scene": {
    story:
      "Several fictional evidence records were collected during a digital investigation.",
    mission:
      "Review the evidence timeline and identify the earliest recorded event.",
    evidenceTitle: "Evidence timeline",
    evidence: [
      "09:45 | File created",
      "09:20 | User login",
      "10:10 | Document modified",
      "10:30 | Session closed",
    ],
    objective: "Identify the earliest event in the timeline.",
  },

  // CRYPTOGRAPHY
  "caesars-secret": {
    story:
      "An educational cryptography exercise contains a message encoded using a Caesar cipher.",
    mission:
      "Decode the message using a shift of three positions backwards in the alphabet.",
    evidenceTitle: "Encoded message",
    evidence: [
      "Ciphertext: FUB",
      "Method: Caesar cipher",
      "Shift: 3",
      "Alphabet: English A-Z",
    ],
    objective: "Decode the three-letter message.",
  },

  "layers-of-deception": {
    story:
      "A fictional message was encoded using two simple transformations.",
    mission:
      "Identify the original text by reversing the documented encoding steps.",
    evidenceTitle: "Encoding notes",
    evidence: [
      "Encoded text: 343332",
      "Step 1: Each digit represents an ASCII decimal value.",
      "Step 2: The values are listed in reverse order.",
      "Hint: Reverse the order before interpreting the values.",
    ],
    objective: "Recover the original three-character message.",
  },

  "hash-of-the-unknown": {
    story:
      "A security analyst received a set of fictional password hash labels.",
    mission:
      "Identify the hashing algorithm from the provided digest format.",
    evidenceTitle: "Hash record",
    evidence: [
      "Digest: 5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8",
      "Digest length: 64 hexadecimal characters",
      "Format: Hexadecimal",
      "Question: Which common hash algorithm produces 256-bit digests?",
    ],
    objective: "Identify the hash algorithm.",
  },

  "the-weak-rsa": {
    story:
      "A cryptography class is reviewing a small fictional RSA mathematics example.",
    mission:
      "Use the supplied public parameters to calculate the modulus.",
    evidenceTitle: "RSA parameters",
    evidence: [
      "Prime p = 5",
      "Prime q = 11",
      "Public exponent e = 3",
      "RSA modulus n = p × q",
    ],
    objective: "Calculate the RSA modulus n.",
  },

  "cryptographic-collapse": {
    story:
      "A fictional organization is reviewing its cryptographic design after a training audit.",
    mission:
      "Identify the design weakness described in the audit notes.",
    evidenceTitle: "Cryptographic audit",
    evidence: [
      "The same encryption key is shared by every employee.",
      "The key has no rotation policy.",
      "The key is stored in a shared training document.",
      "The audit recommends individual access control and key management.",
    ],
    objective: "Identify the main key-management weakness.",
  },

  // REVERSE ENGINEERING
  "strings-of-secrets": {
    story:
      "A fictional training program has been represented as a readable strings report.",
    mission:
      "Inspect the strings and identify the application codename.",
    evidenceTitle: "Strings report",
    evidence: [
      "APP_TITLE=Northstar Viewer",
      "BUILD=2026.1",
      "CODENAME=ORBIT",
      "MODE=TRAINING",
    ],
    objective: "Identify the application codename.",
  },

  "crack-the-password": {
    story:
      "A password policy review is being performed using fictional sample records.",
    mission:
      "Read the policy report and identify the minimum required password length.",
    evidenceTitle: "Password policy",
    evidence: [
      "Minimum length: 12 characters",
      "Uppercase letters: Required",
      "Lowercase letters: Required",
      "Numbers: Required",
      "Password reuse: Restricted",
    ],
    objective: "Identify the minimum password length.",
  },

  "the-hidden-algorithm": {
    story:
      "A fictional application uses a simple documented transformation algorithm.",
    mission:
      "Apply the transformation to the supplied input and calculate the output.",
    evidenceTitle: "Algorithm notes",
    evidence: [
      "Input number: 7",
      "Step 1: Multiply the input by 3.",
      "Step 2: Add 2.",
      "Output: ?",
    ],
    objective: "Calculate the algorithm output.",
  },

  "anti-debugging": {
    story:
      "A training application contains a diagnostic report describing its execution checks.",
    mission:
      "Identify the diagnostic category that detects whether an application is being inspected.",
    evidenceTitle: "Diagnostic report",
    evidence: [
      "Check A: File integrity verification",
      "Check B: Debugger presence detection",
      "Check C: Version verification",
      "Check D: Configuration validation",
    ],
    objective: "Identify the debugger-related check.",
  },

  "black-box-reversing": {
    story:
      "An unknown fictional program is being studied through documented input-output observations.",
    mission:
      "Determine the output produced by the program's documented mathematical rule.",
    evidenceTitle: "Input-output observations",
    evidence: [
      "Input 2 → Output 5",
      "Input 4 → Output 9",
      "Input 6 → Output 13",
      "Rule: Output = (Input × 2) + 1",
      "Question: What is the output for input 10?",
    ],
    objective: "Calculate the output for input 10.",
  },
};
