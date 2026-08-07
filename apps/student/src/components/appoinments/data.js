export const mockCourseContent = [
    {
        chapterName: "Module 1: Cybersecurity Fundamentals",
        topics: [
            {
                topicName: "Introduction to Cybersecurity",
                subtopics: [
                    {
                        subtopicName: "What is Cybersecurity?",
                        details: {
                            paragraphs: [
                                "Cybersecurity involves the practice of protecting systems, networks, and programs from digital attacks. These cyberattacks are usually aimed at accessing, changing, or destroying sensitive information; extorting money from users; or interrupting normal business processes.",
                                "It's a critical discipline in today's digital age, where nearly every aspect of our lives, from personal communication to global finance, relies on interconnected systems."
                            ],
                            bullets: [
                                "Protects data and privacy.",
                                "Safeguards financial assets and intellectual property.",
                                "Ensures the continuity of critical services.",
                                "Battles against cybercriminals, terrorists, and nation-state actors."
                            ],
                            tip: "Think of cybersecurity as the digital equivalent of locking your doors, securing your valuables, and having an alarm system for your home."
                        },
                        questions: [
                            {
                                question: "What is the primary goal of cybersecurity?",
                                options: ["Making computers faster", "Protecting digital assets from threats", "Designing new software", "Creating social media platforms"],
                                correctAnswer: 1
                            },
                            {
                                question: "Which of these is NOT typically a target of cyberattacks?",
                                options: ["Personal data", "Financial systems", "Physical furniture", "Government infrastructure"],
                                correctAnswer: 2
                            }
                        ]
                    },
                    {
                        subtopicName: "Importance of Cybersecurity in Daily Life",
                        details: {
                            paragraphs: [
                                "Cybersecurity isn't just for big corporations; it directly impacts individuals daily. From online banking and shopping to social media and email, our personal information is constantly exposed to potential threats.",
                                "A lapse in cybersecurity can lead to identity theft, financial fraud, loss of personal memories (photos, documents), and even damage to one's reputation."
                            ],
                            bullets: [
                                "Protects personal finances and bank accounts.",
                                "Prevents identity theft and fraud.",
                                "Safeguards sensitive communications and personal photos.",
                                "Ensures trust in online services and e-commerce."
                            ],
                            tip: "Just as you wouldn't leave your physical wallet unattended, be equally vigilant about your digital information and online activities."
                        },
                        questions: [
                            {
                                question: "Which personal activity heavily relies on cybersecurity?",
                                options: ["Cooking dinner", "Online banking", "Reading a physical book", "Going for a walk"],
                                correctAnswer: 1
                            },
                            {
                                question: "What is a common consequence of poor personal cybersecurity?",
                                options: ["Winning the lottery", "Identity theft", "Improved internet speed", "New job offers"],
                                correctAnswer: 1
                            }
                        ]
                    }
                ]
            },
            {
                topicName: "Key Concepts and Terminology",
                subtopics: [
                    {
                        subtopicName: "The CIA Triad: Confidentiality, Integrity, Availability",
                        details: {
                            paragraphs: [
                                "The CIA Triad is a foundational model in information security, guiding policies for information security within an organization. It represents the three core principles that information security aims to achieve.",
                                "Understanding these principles helps in designing secure systems and understanding the goals of security measures."
                            ],
                            bullets: [
                                "Confidentiality: Preventing unauthorized access to information. (e.g., encryption, access controls).",
                                "Integrity: Maintaining the accuracy, completeness, and consistency of data. (e.g., hashing, digital signatures).",
                                "Availability: Ensuring that authorized users can access information and systems when needed. (e.g., backups, redundant systems)."
                            ],
                            tip: "Remember CIA as 'Confidential, Intact, Accessible' – it's what good security aims for."
                        },
                        questions: [
                            {
                                question: "Which principle of the CIA Triad focuses on preventing unauthorized data disclosure?",
                                options: ["Integrity", "Availability", "Confidentiality", "Authenticity"],
                                correctAnswer: 2
                            },
                            {
                                question: "If a system is brought down by a denial-of-service attack, which CIA principle is primarily violated?",
                                options: ["Confidentiality", "Integrity", "Availability", "Non-repudiation"],
                                correctAnswer: 2
                            }
                        ]
                    },
                    {
                        subtopicName: "Threat, Vulnerability, and Risk",
                        details: {
                            paragraphs: [
                                "These three terms are often used interchangeably, but they have distinct meanings in cybersecurity and are crucial for assessing security posture.",
                                "Understanding their relationship helps in identifying weaknesses and prioritizing security efforts."
                            ],
                            bullets: [
                                "Threat: A potential danger that could exploit a vulnerability to breach security and cause harm. (e.g., a malware, a malicious hacker).",
                                "Vulnerability: A weakness or gap in a system's security defenses that can be exploited by a threat. (e.g., unpatched software, weak password, misconfiguration).",
                                "Risk: The potential for loss, damage, or destruction of an asset as a result of a threat exploiting a vulnerability. (Risk = Threat × Vulnerability)."
                            ],
                            tip: "A 'Threat' is the bad guy, a 'Vulnerability' is an unlocked window, and 'Risk' is the chance of the bad guy getting in through that window."
                        },
                        questions: [
                            {
                                question: "What is a 'vulnerability' in cybersecurity terms?",
                                options: ["A type of cyberattack", "A potential danger that could exploit a weakness", "A weakness in a system's defenses", "A security guard"],
                                correctAnswer: 2
                            },
                            {
                                question: "If a new virus (threat) targets unpatched software (vulnerability), what is the resulting exposure called?",
                                options: ["Opportunity", "Benefit", "Risk", "Advantage"],
                                correctAnswer: 2
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        chapterName: "Module 2: Common Cyber Threats and Attacks",
        topics: [
            {
                topicName: "Malware and Viruses",
                subtopics: [
                    {
                        subtopicName: "Understanding Viruses, Worms, and Trojans",
                        details: {
                            paragraphs: [
                                "Malware (malicious software) is a broad term for any software designed to harm or exploit a computer system. Viruses, worms, and Trojans are some of the most common types.",
                                "While they all cause harm, they differ in how they spread and operate."
                            ],
                            bullets: [
                                "Virus: Attaches to legitimate programs and requires user action (e.g., opening a file) to execute and spread.",
                                "Worm: Self-replicating malware that spreads autonomously across networks without user interaction.",
                                "Trojan Horse: Masquerades as legitimate software but contains hidden malicious functions. Does not self-replicate."
                            ],
                            tip: "If it 'infects' files, it's likely a virus. If it 'crawls' networks alone, it's a worm. If it's a 'gift' with a nasty surprise, it's a Trojan."
                        },
                        questions: [
                            {
                                question: "Which type of malware self-replicates across networks without user interaction?",
                                options: ["Trojan Horse", "Virus", "Worm", "Spyware"],
                                correctAnswer: 2
                            },
                            {
                                question: "A malicious program disguised as a useful utility is known as a:",
                                options: ["Virus", "Worm", "Trojan Horse", "Firewall"],
                                correctAnswer: 2
                            }
                        ]
                    },
                    {
                        subtopicName: "Ransomware and Spyware",
                        details: {
                            paragraphs: [
                                "Ransomware and spyware are two other significant categories of malware with distinct destructive goals. Ransomware aims to extort money, while spyware aims to steal information.",
                                "Both can have devastating consequences for individuals and organizations."
                            ],
                            bullets: [
                                "Ransomware: Encrypts a victim's files or locks their system, demanding a ransom (usually in cryptocurrency) for decryption or access restoration.",
                                "Spyware: Secretly monitors and collects information about a user's activity (e.g., browsing habits, keystrokes, personal data) without their knowledge or consent."
                            ],
                            tip: "Ransomware holds your data hostage; spyware watches your every move in secret."
                        },
                        questions: [
                            {
                                question: "What is the primary goal of ransomware?",
                                options: ["To speed up your computer", "To encrypt your files and demand payment", "To steal your login credentials directly", "To display pop-up ads"],
                                correctAnswer: 1
                            },
                            {
                                question: "Which malware secretly collects information about user activity?",
                                options: ["Ransomware", "Adware", "Spyware", "Rootkit"],
                                correctAnswer: 2
                            }
                        ]
                    }
                ]
            },
            {
                topicName: "Phishing and Social Engineering",
                subtopics: [
                    {
                        subtopicName: "Understanding Phishing Attacks",
                        details: {
                            paragraphs: [
                                "Phishing is a type of social engineering where attackers attempt to trick individuals into revealing sensitive information (like usernames, passwords, credit card details) or installing malware, often by impersonating a trustworthy entity.",
                                "These attacks typically arrive via email, text message (smishing), or phone call (vishing)."
                            ],
                            bullets: [
                                "Uses deceptive emails, messages, or websites.",
                                "Mimics legitimate organizations (banks, social media, government agencies).",
                                "Often creates a sense of urgency, fear, or curiosity.",
                                "Aims to trick users into clicking malicious links or downloading infected attachments."
                            ],
                            tip: "Always scrutinize the sender's email address, look for typos, and be wary of urgent or too-good-to-be-true offers."
                        },
                        questions: [
                            {
                                question: "What is the main objective of a phishing attack?",
                                options: ["To offer free software", "To trick users into revealing sensitive information", "To improve website performance", "To send out newsletters"],
                                correctAnswer: 1
                            },
                            {
                                question: "Which of the following is a common red flag in a phishing email?",
                                options: ["Perfect grammar and spelling", "A generic greeting like 'Dear Customer'", "Official company logo", "Your correct name in the salutation"],
                                correctAnswer: 1
                            }
                        ]
                    },
                    {
                        subtopicName: "Other Social Engineering Techniques",
                        details: {
                            paragraphs: [
                                "Social engineering goes beyond phishing and involves manipulating people to perform actions or divulge confidential information. It exploits human psychology rather than technical vulnerabilities.",
                                "Attackers use various psychological tricks, such as pretense, intimidation, or appealing to helpfulness."
                            ],
                            bullets: [
                                "Pretexting: Creating a fabricated scenario to trick a victim into giving up information (e.g., impersonating IT support).",
                                "Baiting: Offering something appealing (e.g., free movie download, USB drive) to lure victims into a trap.",
                                "Tailgating/Piggybacking: Gaining unauthorized access by following an authorized person into a restricted area.",
                                "Quid Pro Quo: Promising a benefit in exchange for information (e.g., 'help me with this survey and get a gift card')."
                            ],
                            tip: "If someone is pressuring you for information or access, especially if they are strangers, be suspicious. Verify their identity through official channels."
                        },
                        questions: [
                            {
                                question: "What is 'pretexting' in social engineering?",
                                options: ["Using malware to steal data", "Creating a false scenario to obtain information", "Blocking network traffic", "Encrypting files for ransom"],
                                correctAnswer: 1
                            },
                            {
                                question: "Which social engineering technique involves offering something enticing to lure a victim into a trap?",
                                options: ["Phishing", "Pretexting", "Baiting", "Vishing"],
                                correctAnswer: 2
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        chapterName: "Module 3: Cybersecurity Defenses and Best Practices",
        topics: [
            {
                topicName: "Personal Device Security",
                subtopics: [
                    {
                        subtopicName: "Strong Passwords and Multi-Factor Authentication (MFA)",
                        details: {
                            paragraphs: [
                                "Passwords are the first line of defense for most online accounts. A strong, unique password is crucial, but even the best password can be compromised. That's where Multi-Factor Authentication (MFA) comes in.",
                                "MFA adds an extra layer of security beyond just a password, significantly reducing the risk of unauthorized access."
                            ],
                            bullets: [
                                "Strong Passwords: Use a mix of uppercase, lowercase, numbers, and symbols. Aim for at least 12-16 characters. Avoid personal information or common words.",
                                "Unique Passwords: Never reuse passwords across different accounts.",
                                "Password Manager: Use a reputable password manager to securely store and generate complex, unique passwords.",
                                "Multi-Factor Authentication (MFA): Requires two or more verification factors (e.g., something you know like a password, something you have like a phone, something you are like a fingerprint)."
                            ],
                            tip: "Enable MFA on every account that offers it – it's one of the easiest and most effective ways to boost your security!"
                        },
                        questions: [
                            {
                                question: "Which of these is considered a strong password?",
                                options: ["Password123", "YourName123!", "Q@f9$Lm#29!", "12345678"],
                                correctAnswer: 2
                            },
                            {
                                question: "What does Multi-Factor Authentication (MFA) provide?",
                                options: ["A faster login process", "An additional layer of security beyond a password", "An alternative to having a password", "A way to reset your password instantly"],
                                correctAnswer: 1
                            }
                        ]
                    },
                    {
                        subtopicName: "Software Updates and Antivirus Protection",
                        details: {
                            paragraphs: [
                                "Keeping your software, operating systems, and applications up-to-date is fundamental to cybersecurity. Updates often include critical security patches that fix newly discovered vulnerabilities.",
                                "Antivirus software acts as a guardian, detecting, preventing, and removing malicious software from your devices."
                            ],
                            bullets: [
                                "Regular Updates: Enable automatic updates for your operating system (Windows, macOS, iOS, Android) and all installed applications.",
                                "Antivirus Software: Install reputable antivirus/anti-malware software on all your devices (computers, smartphones).",
                                "Regular Scans: Perform regular full system scans with your antivirus software.",
                                "Firewall: Ensure your personal firewall is enabled and properly configured to control network traffic."
                            ],
                            tip: "Treat software updates like getting a vaccine for your devices – they protect against known threats and keep you safer."
                        },
                        questions: [
                            {
                                question: "Why is it important to keep your software updated?",
                                options: ["To make your computer slower", "To fix newly discovered security vulnerabilities", "To change your desktop background", "To get new emojis"],
                                correctAnswer: 1
                            },
                            {
                                question: "What is the primary function of antivirus software?",
                                options: ["To browse the internet", "To detect and remove malicious software", "To write documents", "To manage your files"],
                                correctAnswer: 1
                            }
                        ]
                    }
                ]
            },
            {
                topicName: "Network Security and Data Protection",
                subtopics: [
                    {
                        subtopicName: "Secure Wi-Fi and VPNs",
                        details: {
                            paragraphs: [
                                "Your Wi-Fi network is a common entry point for attackers. Securing your home network is just as important as securing your devices. Public Wi-Fi networks pose even greater risks.",
                                "Virtual Private Networks (VPNs) offer a way to create a secure, encrypted connection over a less secure network, protecting your online activities and data."
                            ],
                            bullets: [
                                "Home Wi-Fi Security: Change default router passwords, use WPA2/WPA3 encryption, create a strong, unique Wi-Fi password.",
                                "Public Wi-Fi Risks: Avoid sensitive activities (banking, shopping) on unsecured public Wi-Fi. Assume data can be intercepted.",
                                "VPN Benefits: Encrypts your internet traffic, hides your IP address, allows secure browsing on public Wi-Fi, and bypasses geo-restrictions."
                            ],
                            tip: "Think of a VPN as a secret tunnel for your internet traffic, keeping it private from prying eyes, especially on public networks."
                        },
                        questions: [
                            {
                                question: "What is a major risk when using unsecured public Wi-Fi?",
                                options: ["Faster internet speed", "Your data being intercepted by others", "No risk at all", "Better movie streaming"],
                                correctAnswer: 1
                            },
                            {
                                question: "What does a VPN primarily do for your internet traffic?",
                                options: ["Makes it unreadable to others", "Makes it visible to everyone", "Slows it down significantly", "Sends it directly to hackers"],
                                correctAnswer: 0
                            }
                        ]
                    },
                    {
                        subtopicName: "Data Backups and Encryption",
                        details: {
                            paragraphs: [
                                "Even with the best defenses, data loss can occur due to hardware failure, accidental deletion, or cyberattacks like ransomware. Regular data backups are your last line of defense against permanent loss.",
                                "Encryption transforms data into a coded format, making it unreadable to unauthorized individuals, thereby protecting confidentiality."
                            ],
                            bullets: [
                                "Regular Backups: Implement a '3-2-1' backup strategy (3 copies of data, 2 different media types, 1 offsite copy).",
                                "Cloud Backups: Utilize reputable cloud services (e.g., Google Drive, Dropbox, OneDrive) for offsite backups, ensuring they are secure.",
                                "External Drives: Use external hard drives for local backups.",
                                "Encryption: Use full-disk encryption for laptops and smartphones. Encrypt sensitive files before sharing or storing them in the cloud."
                            ],
                            tip: "Backups are your 'undo' button for data disasters. Encryption is like putting your secrets in a locked box even if someone finds them."
                        },
                        questions: [
                            {
                                question: "Why are regular data backups important?",
                                options: ["To use up storage space", "To prevent permanent data loss from various events", "To make your computer run faster", "To share files easily with friends"],
                                correctAnswer: 1
                            },
                            {
                                question: "What is the main purpose of data encryption?",
                                options: ["To organize your files", "To make data unreadable to unauthorized users", "To compress file sizes", "To search for files faster"],
                                correctAnswer: 1
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        chapterName: "Module 4: Incident Response and Emerging Trends",
        topics: [
            {
                topicName: "Responding to a Cyber Incident",
                subtopics: [
                    {
                        subtopicName: "Steps to Take After an Attack",
                        details: {
                            paragraphs: [
                                "Despite best efforts, cyber incidents can happen. Knowing how to respond quickly and effectively can minimize damage and facilitate recovery. Preparedness is key.",
                                "A rapid and structured response is crucial to contain the incident, eradicate the threat, and restore normal operations."
                            ],
                            bullets: [
                                "Isolate: Disconnect affected devices from the internet and network to prevent further spread.",
                                "Assess: Determine the scope of the breach and what data might be compromised.",
                                "Contain: Remove the threat (e.g., run antivirus, remove malware).",
                                "Eradicate: Ensure the threat is fully gone and vulnerabilities are patched.",
                                "Recover: Restore data from backups and bring systems back online securely.",
                                "Learn: Analyze what happened to prevent future incidents."
                            ],
                            tip: "Act fast, but don't panic. Following a checklist helps ensure all necessary steps are taken in a stressful situation."
                        },
                        questions: [
                            {
                                question: "What is the first immediate step to take if you suspect a cyberattack on your device?",
                                options: ["Post about it on social media", "Disconnect it from the internet/network", "Continue working as normal", "Restart it multiple times"],
                                correctAnswer: 1
                            },
                            {
                                question: "Why is it important to restore data from backups after a cyberattack?",
                                options: ["To make new files", "To recover potentially lost or corrupted data", "To invite more attacks", "To delete old information"],
                                correctAnswer: 1
                            }
                        ]
                    },
                    {
                        subtopicName: "Reporting Cybercrime and Seeking Help",
                        details: {
                            paragraphs: [
                                "Reporting cybercrime is vital for law enforcement to track criminals, investigate cases, and prevent future incidents. Many resources are available to help victims.",
                                "Knowing where to turn can provide support, guidance, and potential avenues for recovery or justice."
                            ],
                            bullets: [
                                "Local Police: For immediate threats or significant financial loss.",
                                "FBI (IC3.gov): The Internet Crime Complaint Center for reporting cybercrimes in the US.",
                                "National Cyber Security Centre (NCSC): (UK specific, similar bodies exist globally) for guidance and reporting.",
                                "Banks/Credit Card Companies: If financial accounts are compromised.",
                                "Identity Theft Resources: Organizations specializing in helping victims of identity theft.",
                                "Professional IT/Cybersecurity Help: For technical assistance in remediation."
                            ],
                            tip: "Don't be embarrassed to report; cybercrime is a professional crime. Your report helps protect others too."
                        },
                        questions: [
                            {
                                question: "Where is the primary place to report cybercrimes in the United States?",
                                options: ["The local library", "The Internet Crime Complaint Center (IC3)", "A social media platform", "A video game forum"],
                                correctAnswer: 1
                            },
                            {
                                question: "If your bank account is compromised, who should you contact immediately?",
                                options: ["Your internet service provider", "Your bank and credit card companies", "A friend", "A distant relative"],
                                correctAnswer: 1
                            }
                        ]
                    }
                ]
            },
            {
                topicName: "Emerging Threats and the Future of Cybersecurity",
                subtopics: [
                    {
                        subtopicName: "IoT Security and Artificial Intelligence",
                        details: {
                            paragraphs: [
                                "The rapid proliferation of Internet of Things (IoT) devices introduces new security challenges due to their sheer number, often weak security, and constant connectivity. Artificial Intelligence (AI) and Machine Learning (ML) are also transforming cybersecurity, both as tools for defense and as potential attack vectors.",
                                "As technology evolves, so do the methods of attack and defense, creating a continuous arms race."
                            ],
                            bullets: [
                                "IoT Security: Smart home devices, wearables, industrial sensors often have limited security features, making them vulnerable to attacks and potential entry points into home/corporate networks.",
                                "AI in Defense: AI is used for advanced threat detection, anomaly detection, automated incident response, and predicting future attacks.",
                                "AI in Attack: Attackers use AI for more sophisticated phishing, creating evasive malware, and automating reconnaissance.",
                                "Ethical AI Use: Debates around privacy, bias, and autonomous decision-making in AI-powered security."
                            ],
                            tip: "Secure your smart devices like you would your phone. Just because it's 'smart' doesn't mean it's 'safe' by default."
                        },
                        questions: [
                            {
                                question: "What is a common security concern with IoT devices?",
                                options: ["They are too expensive", "They often have weak security and are easily exploitable", "They make coffee too slowly", "They don't connect to the internet"],
                                correctAnswer: 1
                            },
                            {
                                question: "How can Artificial Intelligence (AI) be used in cybersecurity defense?",
                                options: ["To write malicious code", "To automate advanced threat detection and response", "To hack into systems", "To spread misinformation"],
                                correctAnswer: 1
                            }
                        ]
                    },
                    {
                        subtopicName: "Blockchain and Quantum Computing in Cybersecurity",
                        details: {
                            paragraphs: [
                                "Blockchain technology, known for its decentralized and immutable ledger, offers potential solutions for enhanced security, transparency, and data integrity. However, it also introduces new considerations.",
                                "Quantum computing, while still in its infancy, poses a future threat to current encryption methods, necessitating research into 'post-quantum cryptography'."
                            ],
                            bullets: [
                                "Blockchain's Role: Can secure supply chains, verify identities, manage access control, and create tamper-proof audit trails.",
                                "Quantum Computing Threat: Has the potential to break many of today's strongest cryptographic algorithms, including those used for secure communication and financial transactions.",
                                "Post-Quantum Cryptography (PQC): Development of new cryptographic algorithms that are resistant to attacks from quantum computers.",
                                "Continuous Learning: The cybersecurity landscape is constantly evolving, requiring professionals and users alike to stay informed and adapt."
                            ],
                            tip: "The future of cybersecurity is a race between stronger defenses and more sophisticated attacks. Lifelong learning is your best defense."
                        },
                        questions: [
                            {
                                question: "How can Blockchain technology potentially enhance cybersecurity?",
                                options: ["By creating centralized databases", "By providing tamper-proof audit trails and secure identities", "By increasing data volatility", "By making data easier to steal"],
                                correctAnswer: 1
                            },
                            {
                                question: "What is the primary concern that quantum computing poses to current cybersecurity?",
                                options: ["It will make computers slower", "It could break current strong encryption algorithms", "It will eliminate the need for cybersecurity", "It will only affect old computers"],
                                correctAnswer: 1
                            }
                        ]
                    }
                ]
            }
        ]
    }
];