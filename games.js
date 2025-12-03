const categories = {
  housing: {
    label: "Housing",
    description: "Your tenancy rights, deposit protection, and emergency housing moves explained step by step.",
    cardImage: "https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=900&q=80",
    scenarios: [
      {
        id: "illegal-eviction",
        name: "Illegal Eviction Response",
        tagline: "Landlord locks you out days before exams without notice.",
        image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=900&q=80",
        badge: "Housing",
        description: "You're in a fixed-term tenancy and your landlord changed the locks, claiming they 'need the room back'. Your belongings are still inside.",
        steps: [
          {
            title: "Locked out at midnight",
            prompt: "You find new locks on the door. What is your first legal move?",
            options: [
              {
                text: "Call 101, log an illegal eviction under the Protection from Eviction Act 1977, and contact the council's Tenancy Relations Officer immediately.",
                explanation: "Police log numbers and council tenancy officers create evidence the eviction was illegal and can force the landlord to let you back in.",
                correct: true
              },
              {
                text: "Break a window to retrieve your stuff and pay for repairs later.",
                explanation: "That could count as criminal damage and may undermine any injunction you later request.",
                correct: false
              },
              {
                text: "Book a hotel and wait a week to see if things calm down.",
                explanation: "Doing nothing weakens your claim and lets the landlord argue you left voluntarily.",
                correct: false
              }
            ],
            xp: 40,
            failDetail: "Because you didn't report the illegal eviction immediately, the landlord can claim you 'moved out voluntarily'."
          },
          {
            title: "Keeping a roof over your head",
            prompt: "The landlord still refuses to hand back the keys the next day. How do you secure a legal order quickly?",
            options: [
              {
                text: "Apply to the county court using form N244 for an emergency injunction forcing the landlord to let you back in.",
                explanation: "Courts issue same-day injunctions where a tenancy still exists. Bring your tenancy agreement, police log number and any witness statements.",
                correct: true
              },
              {
                text: "Offer an extra cash 'holding fee' so the landlord changes their mind.",
                explanation: "Paying extra will not fix an illegal eviction and could be seen as accepting a new arrangement.",
                correct: false
              },
              {
                text: "Accept defeat and move back home, hoping for deposit return later.",
                explanation: "Walking away means no injunction, no compensation and no guarantee you'll see your belongings again.",
                correct: false
              }
            ],
            xp: 35,
            failDetail: "Without an injunction the landlord may re-let the property before you collect evidence."
          },
          {
            title: "Claiming damages after re-entry",
            prompt: "Back inside, you want compensation for hotel costs and stress. What strengthens your claim?",
            options: [
              {
                text: "Send a letter before action summarising losses, referencing the Protection from Eviction Act 1977, and warning you'll sue for damages if the landlord doesn't settle.",
                explanation: "A formal letter referencing the Act and your recorded losses prepares the ground for a county court claim, as suggested in GOV.UK harassment guidance.",
                correct: true
              },
              {
                text: "Deduct the hotel bill from future rent without warning.",
                explanation: "Unilaterally withholding rent can breach your tenancy and give the landlord new eviction grounds.",
                correct: false
              },
              {
                text: "Ask friends on social media to pay the bill instead.",
                explanation: "Crowdfunding doesn't create legal accountability for the landlord's actions.",
                correct: false
              }
            ],
            xp: 30,
            failDetail: "Without a formal damages request, you have no paper trail to recover the money you spent on emergency accommodation."
          }
        ],
        successImage: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80",
        failScreen: {
          title: "Oops! You failed! You're homeless now. :(",
          detail: "Because you didn't assert your tenancy rights, the landlord removed your belongings and re-let the room.",
          image: "https://images.unsplash.com/photo-1523737000522-87c15d8efcc4?q=80&w=2942&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        sources: [
          {
            label: "GOV.UK – Harassment and illegal evictions",
            url: "https://www.gov.uk/private-renting-evictions/harassment-and-illegal-evictions"
          },
          {
            label: "Shelter England – Emergency injunctions (Form N244)",
            url: "https://england.shelter.org.uk/housing_advice/eviction/illegal_eviction_injunctions_and_compensation"
          }
        ]
      },
      {
        id: "deposit-dispute",
        name: "Deposit Protection Showdown",
        tagline: "Your landlord withholds £700 for 'mysterious stains'.",
        image: "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=900&q=80",
        badge: "Housing",
        description: "You've left your flat spotless but the landlord refuses to release the DPS-protected deposit, offering no inventory or invoice.",
        steps: [
          {
            title: "Demanding evidence",
            prompt: "What's the best first step before escalating?",
            options: [
              {
                text: "Request the signed check-in and check-out inventory plus dated invoices in writing, giving the landlord 7 days to respond.",
                explanation: "Deposit protection rules require landlords to justify deductions with evidence. Written requests create a record for ADR.",
                correct: true
              },
              {
                text: "Threaten to bad-mouth the landlord on social media until they pay.",
                explanation: "Public rants don't give the deposit scheme any legal evidence and could escalate the dispute.",
                correct: false
              },
              {
                text: "Accept half the money now so you can move on quickly.",
                explanation: "Accepting a partial offer ends the dispute and you can't reopen it with the scheme.",
                correct: false
              }
            ],
            xp: 30,
            failDetail: "Without a written evidence request the ADR adjudicator may think the deductions were never challenged."
          },
          {
            title: "Escalating the dispute",
            prompt: "Seven days pass without documents. What's your next legal action?",
            options: [
              {
                text: "Start the tenancy deposit scheme's Alternative Dispute Resolution (ADR) process before the 3-month deadline expires.",
                explanation: "ADR is free, binding, and requires landlords to upload proof. Missing the deadline means you'd need a separate county court claim.",
                correct: true
              },
              {
                text: "Pay the £700 to avoid court while reminding them you're still friends.",
                explanation: "Paying ends the dispute and leaves the landlord unchallenged.",
                correct: false
              },
              {
                text: "File a small claim immediately without referencing the deposit scheme.",
                explanation: "Courts usually expect you to use the government-backed ADR first when the deposit is protected.",
                correct: false
              }
            ],
            xp: 35,
            failDetail: "Missing ADR deadlines forfeits the easiest route to get your deposit back."
          },
          {
            title: "Landlord ignores ADR decision",
            prompt: "The scheme awards the deposit to you but the landlord still refuses. What keeps enforcement simple?",
            options: [
              {
                text: "Ask the deposit scheme to release the funds directly and keep all evidence in case you need a county court judgment for any balance.",
                explanation: "Once ADR ends, schemes can pay you without the landlord's approval and your paperwork supports any further claim.",
                correct: true
              },
              {
                text: "Give up since the scheme can't force the landlord to cooperate.",
                explanation: "Schemes hold the money and can pay you when they have the ruling—you don't need the landlord's permission.",
                correct: false
              },
              {
                text: "Threaten to damage the property unless they pay.",
                explanation: "Criminal damage removes your legal standing and could lead to charges.",
                correct: false
              }
            ],
            xp: 25,
            failDetail: "Without asking the scheme to release the cash, you leave hundreds of pounds sitting idle while fees continue."
          }
        ],
        successImage: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=900&q=80",
        failScreen: {
          title: "Oops! You failed! Deposit gone.",
          detail: "With no ADR claim, the landlord kept the cash and the scheme released the full amount to them.",
          image: "https://images.unsplash.com/photo-1492678795914-0a1998d7d878?auto=format&fit=crop&w=900&q=80"
        },
        sources: [
          { label: "GOV.UK – Tenancy deposit protection", url: "https://www.gov.uk/tenancy-deposit-protection" },
          { label: "Citizens Advice – Getting your deposit back", url: "https://www.citizensadvice.org.uk/housing/deposits/" }
        ]
      }
    ]
  },
  visa: {
    label: "Visa & Immigration",
    description: "Keep your Student visa compliant, deal with BRP issues, and plan extensions the right way.",
    cardImage: "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=900&q=80",
    scenarios: [
      {
        id: "lost-brp",
        name: "Lost BRP Replacement",
        tagline: "Your Biometric Residence Permit disappears after landing at Heathrow.",
        image: "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=900&q=80",
        badge: "Visa & Immigration",
        description: "You arrived for the new semester, but your BRP never came in the post. You have 15 days before your first on-campus job shift.",
        steps: [
          {
            title: "First 24 hours",
            prompt: "What action keeps you compliant with UKVI rules?",
            options: [
              {
                text: "Report the loss to the police for a crime reference and submit the BRP replacement form to the Home Office within 3 months.",
                explanation: "GOV.UK requires you to report the loss and apply for a replacement within 3 months or you face a £1,000 fine and visa cancellation.",
                correct: true
              },
              {
                text: "Wait to see if Royal Mail finds it, because replacements are expensive.",
                explanation: "Delaying beyond 3 months means your visa can be curtailed, and you'll need to apply from overseas.",
                correct: false
              },
              {
                text: "Travel to France for the weekend and re-enter with your passport only.",
                explanation: "Border Force will likely refuse entry because the BRP is proof of leave; leaving without resolving it complicates matters.",
                correct: false
              }
            ],
            xp: 30,
            failDetail: "Missing the 3-month deadline triggers visa curtailment."
          },
          {
            title: "Proving your status to employers",
            prompt: "Your campus employer needs proof of your right to work before you start. What can you provide while waiting for the replacement BRP?",
            options: [
              {
                text: "Use the 'View and Prove your immigration status' service to generate a share code for the employer.",
                explanation: "UKVI's digital status service lets you share a time-limited code proving your right to study or work even without the physical BRP.",
                correct: true
              },
              {
                text: "Show your student ID and offer to start unpaid until the BRP arrives.",
                explanation: "Right-to-work checks must be done before work starts; unpaid work still counts as work.",
                correct: false
              },
              {
                text: "Ask the employer to copy the visa vignette in your passport from last year.",
                explanation: "Expired visa stickers are not acceptable evidence and would expose the employer to a civil penalty.",
                correct: false
              }
            ],
            xp: 30,
            failDetail: "Starting work with the wrong document puts both you and the employer at risk."
          },
          {
            title: "Keeping your university informed",
            prompt: "UKVI issues a replacement timeline of 8 weeks. What should you share with your university to stay compliant?",
            options: [
              {
                text: "Send the crime reference, Home Office application receipt, and expected delivery date to your international student office.",
                explanation: "Sponsors must monitor visa issues; providing official references shows you're following GOV.UK guidance.",
                correct: true
              },
              {
                text: "Say nothing so they don't mark your record.",
                explanation: "Universities can withdraw sponsorship if they discover you hid a lost BRP.",
                correct: false
              },
              {
                text: "Ask the university to lend you a BRP copy from another student.",
                explanation: "Using someone else's documents is fraud and breaches immigration rules.",
                correct: false
              }
            ],
            xp: 25,
            failDetail: "Without notifying your sponsor, they may report non-compliance if UKVI contacts them about your missing card."
          }
        ],
        successImage: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
        failScreen: {
          title: "Oops! You failed! You're now flagged by UKVI.",
          detail: "UKVI recorded that you missed the reporting deadline and your employer withdrew the job offer.",
          image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80"
        },
        sources: [
          { label: "GOV.UK – Lost or stolen BRP", url: "https://www.gov.uk/biometric-residence-permits/lost-stolen-damaged" },
          { label: "GOV.UK – View and prove your immigration status", url: "https://www.gov.uk/view-prove-immigration-status" }
        ]
      },
      {
        id: "student-extension",
        name: "Student Visa Extension Sprint",
        tagline: "Your dissertation got a 3-month extension and your visa expires in 45 days.",
        image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80",
        badge: "Visa & Immigration",
        description: "Supervisor approved extra time, but you must keep your leave valid to continue studies and part-time work.",
        steps: [
          {
            title: "Securing a new CAS",
            prompt: "What should you do as soon as the extension is confirmed?",
            options: [
              {
                text: "Ask the university compliance team for a new Confirmation of Acceptance for Studies (CAS) and submit your visa extension before the current visa expires.",
                explanation: "You must apply before expiry with a fresh CAS showing your new course end date to stay lawfully in the UK.",
                correct: true
              },
              {
                text: "Wait until your visa expires so you have more time to gather documents.",
                explanation: "Overstaying even by a day cancels your right to be in the UK and jeopardises future visas.",
                correct: false
              },
              {
                text: "Fly home for a break and apply from abroad once you're ready.",
                explanation: "You may not be able to re-enter later without a fresh entry clearance, delaying your studies further.",
                correct: false
              }
            ],
            xp: 30,
            failDetail: "Without a new CAS and in-time application, you're considered an overstayer."
          },
          {
            title: "Funding evidence",
            prompt: "CAS issued! How do you prove you meet the Student visa financial requirement?",
            options: [
              {
                text: "Provide 28 days of bank statements (or an official sponsor letter) showing tuition plus maintenance funds, and include your IHS payment receipt.",
                explanation: "UKVI checks the 28-day maintenance rule and that tuition funds are covered or guaranteed by a sponsor.",
                correct: true
              },
              {
                text: "Upload screenshots from your banking app without official statements.",
                explanation: "Screenshots are not accepted; statements must include your name, account number, and logo.",
                correct: false
              },
              {
                text: "Rely on a promise from a family friend without written proof.",
                explanation: "Unverifiable promises don't count as maintenance funds.",
                correct: false
              }
            ],
            xp: 35,
            failDetail: "Submitting poor evidence risks refusal and losing your right to work while waiting."
          },
          {
            title: "Submitting biometrics and documents",
            prompt: "Application submitted online. What keeps processing on track?",
            options: [
              {
                text: "Upload all documents to the visa centre portal and book biometrics immediately so UKVI can begin checks.",
                explanation: "Delays in biometrics pause your application; following GOV.UK's upload guidance prevents timeouts.",
                correct: true
              },
              {
                text: "Wait for UKVI to email you if they need evidence.",
                explanation: "If you skip biometrics, the application stalls and could be treated as withdrawn.",
                correct: false
              },
              {
                text: "Send original documents by regular post without tracking.",
                explanation: "Untracked post risks loss and slows consideration.",
                correct: false
              }
            ],
            xp: 25,
            failDetail: "Ignoring biometrics means UKVI never starts assessing your extension, leaving you without proof of lawful stay."
          }
        ],
        successImage: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
        failScreen: {
          title: "Oops! You failed! Visa expired.",
          detail: "Because you waited too long, you're now an overstayer and must leave the UK to reapply.",
          image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80"
        },
        sources: [
          { label: "GOV.UK – Extend your Student visa", url: "https://www.gov.uk/student-visa/extend-your-visa" },
          { label: "University of Leeds – Extending your Student visa in the UK", url: "https://students.leeds.ac.uk/visa-information-changes/doc/extending-visa-in-uk?utm_source=chatgpt.com" }
        ]
      }
    ]
  },
  employment: {
    label: "Employment",
    description: "Protect your wages, hours, and work rights while balancing UKVI conditions.",
    cardImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    scenarios: [
      {
        id: "unpaid-wages",
        name: "Unpaid Wages from Part-time Job",
        tagline: "A restaurant manager withholds two weeks of pay.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
        badge: "Employment",
        description: "You worked 20 hours per week within your visa limit, but payday arrived with no wages or payslip.",
        steps: [
          {
            title: "Raising the issue",
            prompt: "What is the strongest legal first step?",
            options: [
              {
                text: "Send a written grievance quoting the Employment Rights Act 1996, give 7 days to pay, and state you'll start ACAS Early Conciliation if ignored.",
                explanation: "A dated letter or email creates evidence for an unlawful deduction claim and shows you tried to resolve the dispute.",
                correct: true
              },
              {
                text: "Quit immediately and hope Universal Credit covers the gap.",
                explanation: "Resigning without challenging the deduction can limit compensation and you're likely not eligible for UC.",
                correct: false
              },
              {
                text: "Post angry reviews online to pressure the company.",
                explanation: "Public reviews won't trigger payment and could expose you to defamation risk.",
                correct: false
              }
            ],
            xp: 35,
            failDetail: "Without a formal grievance you have little evidence if the case goes to tribunal."
          },
          {
            title: "No response after 7 days",
            prompt: "What keeps your case within the tribunal deadlines?",
            options: [
              {
                text: "Start ACAS Early Conciliation online, then submit an Employment Tribunal claim if there's still no payment.",
                explanation: "Early Conciliation is mandatory before filing and pauses the 3-month minus one day deadline.",
                correct: true
              },
              {
                text: "Ask co-workers to strike until you're paid.",
                explanation: "Organising industrial action without a ballot can lead to dismissal for misconduct.",
                correct: false
              },
              {
                text: "Wait six months so more wages are owed before complaining.",
                explanation: "You only get three months minus one day to bring an unlawful deduction claim.",
                correct: false
              }
            ],
            xp: 40,
            failDetail: "Missing the tribunal deadline bars your claim."
          },
          {
            title: "Preparing for tribunal",
            prompt: "The employer still won't pay after ACAS ends. What strengthens your unlawful deduction claim?",
            options: [
              {
                text: "Compile rota records, payslips, bank statements and the grievance trail before lodging the ET1 form.",
                explanation: "Document bundles help tribunals assess loss quickly and prove you pursued ACAS first.",
                correct: true
              },
              {
                text: "Delete the grievance emails so the employer can't use them against you.",
                explanation: "Destroying evidence can undermine your credibility and harm the case.",
                correct: false
              },
              {
                text: "Ask ACAS to reopen conciliation indefinitely instead of filing.",
                explanation: "ACAS can't keep the limitation clock stopped forever; you must file before the paused deadline expires.",
                correct: false
              }
            ],
            xp: 30,
            failDetail: "Arriving at tribunal without evidence makes it difficult to win even if the employer never paid."
          }
        ],
        successImage: "https://images.unsplash.com/photo-1518081461904-9be9d92d1e7e?auto=format&fit=crop&w=900&q=80",
        failScreen: {
          title: "Oops! You failed! Your wages vanished.",
          detail: "Because you missed tribunal time limits, the employer keeps the cash and there's no official record of the underpayment.",
          image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80"
        },
        sources: [
          { label: "ACAS – Unpaid wages and unlawful deductions", url: "https://www.acas.org.uk/pay" },
          { label: "Employment Rights Act 1996 overview", url: "https://www.legislation.gov.uk/ukpga/1996/18/contents" }
        ]
      },
      {
        id: "work-hours-pressure",
        name: "Visa Hours vs Employer Pressure",
        tagline: "Your manager rota'd 28 hours a week during term time.",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
        badge: "Employment",
        description: "You're on a Student visa limited to 20 hours in term time, but the employer threatens to cut you unless you take more shifts.",
        steps: [
          {
            title: "Reacting to the rota",
            prompt: "How do you respond to the manager's request?",
            options: [
              {
                text: "Explain in writing that Student visa rules cap you at 20 hours, attach an official visa guidance link, and suggest reallocating shifts.",
                explanation: "Written evidence shows you warned them about the legal limit and protects you if UKVI audits the business.",
                correct: true
              },
              {
                text: "Take all the shifts, hoping UKVI never notices.",
                explanation: "Exceeding 20 hours is a breach that can lead to visa curtailment and employer penalties.",
                correct: false
              },
              {
                text: "Ask a friend to clock in for you so it looks like fewer hours.",
                explanation: "Time-sheet fraud could get you dismissed for gross misconduct and still break visa rules.",
                correct: false
              }
            ],
            xp: 30,
            failDetail: "There is now no written proof you tried to stay within visa limits."
          },
          {
            title: "Manager doubles down",
            prompt: "They refuse to change the rota and threaten dismissal. What's your next move?",
            options: [
              {
                text: "Escalate to HR and your university compliance team, providing the rota so they can remind the employer of civil penalty risks.",
                explanation: "HR or your sponsor can warn the employer that pushing students over 20 hours risks Home Office fines.",
                correct: true
              },
              {
                text: "Stop turning up without telling anyone.",
                explanation: "Walking out with no explanation looks like misconduct and doesn't fix the compliance issue.",
                correct: false
              },
              {
                text: "Offer to work 28 hours but ask to be paid cash so there's no record.",
                explanation: "Cash-in-hand breaches the right-to-work rules and is easily discovered during audits.",
                correct: false
              }
            ],
            xp: 35,
            failDetail: "Without escalation, the employer keeps assigning unlawful shifts and you risk your visa."
          },
          {
            title: "Protecting yourself if audited",
            prompt: "HR is investigating. How do you document compliance?",
            options: [
              {
                text: "Keep copies of the rota, your written objections, and any HR responses in case UKVI or the university asks for proof.",
                explanation: "Paper trails show you refused to breach the 20-hour limit and help your sponsor defend you.",
                correct: true
              },
              {
                text: "Agree verbally to work overtime but insist HR pretend you didn't.",
                explanation: "Verbal arrangements still count as breaches and leave you exposed.",
                correct: false
              },
              {
                text: "Stop attending shifts without warning.",
                explanation: "No-shows can be classed as misconduct and harm references.",
                correct: false
              }
            ],
            xp: 25,
            failDetail: "Without documentation, you can't prove you challenged unlawful hours if UKVI queries your record."
          }
        ],
        successImage: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=900&q=80",
        failScreen: {
          title: "Oops! You failed! Compliance alert triggered.",
          detail: "UKVI auditing the employer could now trace the overtime to you with no evidence you challenged it.",
          image: "https://images.unsplash.com/photo-1448932223592-d1fc686e76ea?auto=format&fit=crop&w=900&q=80"
        },
        sources: [
          { label: "UKCISA – Student advice on working in the UK", url: "https://www.ukcisa.org.uk/student-advice/working/working-in-the-uk/?q=work+&ExactMatch=False" },
          { label: "GOV.UK – Student visa work conditions", url: "https://www.gov.uk/student-visa" }
        ]
      }
    ]
  },
  healthcare: {
    label: "Healthcare",
    description: "Access NHS GP, dental care, and repeat prescriptions without breaking the rules.",
    cardImage: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=900&q=80",
    scenarios: [
      {
        id: "gp-refusal",
        name: "GP Registration Refusal",
        tagline: "Reception says your visa doesn't count.",
        image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=900&q=80",
        badge: "Healthcare",
        description: "You moved cities for uni and try to register with a local GP. Reception refuses because you 'lack permanent residence'.",
        steps: [
          {
            title: "Challenging the refusal",
            prompt: "What should you do at the reception desk?",
            options: [
              {
                text: "Politely cite NHS guidance that everyone in England can register regardless of immigration status and ask to speak to the practice manager.",
                explanation: "NHS England policy says you do not need proof of address or immigration status. Asking for the policy forces the surgery to follow the rules.",
                correct: true
              },
              {
                text: "Show your BRP and offer to pay a 'registration fee'.",
                explanation: "GP registration is free; offering money suggests you are a private patient and won't fix the refusal.",
                correct: false
              },
              {
                text: "Give up and visit A&E for routine prescriptions.",
                explanation: "A&E is for emergencies only and won't issue repeat medication for chronic conditions.",
                correct: false
              }
            ],
            xp: 25,
            failDetail: "Leaving without challenging means you stay unregistered and risk running out of medication."
          },
          {
            title: "Still no progress",
            prompt: "The manager delays for another week. What escalation keeps treatment accessible?",
            options: [
              {
                text: "Contact NHS England’s Customer Contact Centre or your Integrated Care Board to request immediate temporary registration.",
                explanation: "NHS England can direct practices to register you or assign you elsewhere the same day, especially for repeat prescriptions.",
                correct: true
              },
              {
                text: "Import medication from your home country in personal parcels.",
                explanation: "This breaches medicines import rules and risks seizure by Border Force.",
                correct: false
              },
              {
                text: "Travel home for treatment each semester.",
                explanation: "Leaving the UK repeatedly for routine care is costly and unnecessary.",
                correct: false
              }
            ],
            xp: 30,
            failDetail: "Without escalation, you could lose access to essential medication."
          },
          {
            title: "Managing medication while waiting",
            prompt: "NHS England is processing your transfer and you’re nearly out of repeat prescriptions. What's allowed?",
            options: [
              {
                text: "Request an emergency prescription from NHS 111 or a walk-in centre while explaining your registration status.",
                explanation: "NHS guidance allows temporary prescriptions when registration is in progress.",
                correct: true
              },
              {
                text: "Import a six-month supply of your medicine from abroad in personal parcels.",
                explanation: "This can breach medicines import rules and risk seizure.",
                correct: false
              },
              {
                text: "Ration the medication by halving doses until a doctor sees you.",
                explanation: "Altering doses without medical advice is unsafe and not recommended by NHS guides.",
                correct: false
              }
            ],
            xp: 20,
            failDetail: "Skipping the emergency prescription option could leave you without vital medication and worsen your condition."
          }
        ],
        successImage: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80",
        failScreen: {
          title: "Oops! You failed! Your medication ran out.",
          detail: "You never contacted NHS England, so the GP list stayed closed and you ended up in urgent care with no repeat prescription.",
          image: "https://images.unsplash.com/photo-1504813184591-01572f98c85f?auto=format&fit=crop&w=900&q=80"
        },
        sources: [
          { label: "NHS England – How to register with a GP", url: "https://www.nhs.uk/nhs-services/gps/how-to-register-with-a-gp-surgery/" },
          {
            label: "Doctors of the World – Guide to NHS access for migrants",
            url: "https://www.doctorsoftheworld.org.uk/wp-content/uploads/2018/11/A_Short_Guide_to_Access_to_NHS_Health_Care_for_Migrants_JCWI_DOTW.pdf"
          }
        ]
      },
      {
        id: "dental-crisis",
        name: "Dental Pain Emergency Route",
        tagline: "No NHS dentist will see you and you can't sleep from the pain.",
        image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=900&q=80",
        badge: "Healthcare",
        description: "You've never registered with an NHS dentist and suddenly have severe toothache before exams.",
        steps: [
          {
            title: "Getting an appointment",
            prompt: "Which option gets you urgent NHS treatment fastest?",
            options: [
              {
                text: "Call NHS 111 or the local NHS dental helpline to book an urgent treatment slot.",
                explanation: "NHS 111 can refer you to urgent dental hubs even if no practice is taking new routine patients.",
                correct: true
              },
              {
                text: "Go to A&E for a routine dental filling.",
                explanation: "A&E only treats life-threatening emergencies; you'll be turned away for dental pain alone.",
                correct: false
              },
              {
                text: "Order overseas pain medication online and self-treat.",
                explanation: "Importing prescription medicines without approval breaches UK medicines law.",
                correct: false
              }
            ],
            xp: 25,
            failDetail: "Ignoring NHS 111 left you untreated and in pain during exams."
          },
          {
            title: "Managing the bill",
            prompt: "You're worried about NHS dental charges. What financial support can you access?",
            options: [
              {
                text: "Submit the HC1 form for the NHS Low Income Scheme so charges can be reduced or refunded.",
                explanation: "The NHS Low Income Scheme can cover dental, prescription, and eye test costs for students on tight budgets.",
                correct: true
              },
              {
                text: "Ask the dentist to waive the fee because you're international.",
                explanation: "Practices must charge the NHS Band fee; they can't waive it based on nationality.",
                correct: false
              },
              {
                text: "Skip the treatment and hope the pain disappears.",
                explanation: "Avoiding care risks infection and larger future bills.",
                correct: false
              }
            ],
            xp: 30,
            failDetail: "Without the HC1 application you paid the full Band 3 charge upfront."
          },
          {
            title: "After the emergency visit",
            prompt: "You secured urgent treatment. How do you prevent repeat crises?",
            options: [
              {
                text: "Ask to be added to the practice waiting list and check NHS website alerts weekly for openings.",
                explanation: "Staying on local lists and monitoring NHS updates increases your chance of securing routine care.",
                correct: true
              },
              {
                text: "Ignore follow-up because urgent care will always see you immediately.",
                explanation: "Urgent hubs are for emergencies only; relying on them long-term isn't sustainable.",
                correct: false
              },
              {
                text: "Self-prescribe antibiotics purchased online when pain returns.",
                explanation: "Self-medicating without a dentist is risky and can breach UK medicines law.",
                correct: false
              }
            ],
            xp: 20,
            failDetail: "Without joining a routine list you’re likely to face more emergencies and higher costs."
          }
        ],
        successImage: "https://images.unsplash.com/photo-1503437313881-503a91226402?auto=format&fit=crop&w=900&q=80",
        failScreen: {
          title: "Oops! You failed! Pain took over.",
          detail: "Because you never called NHS 111 or applied for help, the infection spread and you missed revision week.",
          image: "https://images.unsplash.com/photo-1460672985063-6764ac8b9c74?auto=format&fit=crop&w=900&q=80"
        },
        sources: [
          { label: "NHS 111 – Dental help", url: "https://www.nhs.uk/nhs-services/dentists/how-to-find-an-nhs-dentist/" },
          { label: "NHS Business Services Authority – HC1 Low Income Scheme", url: "https://www.nhsbsa.nhs.uk/nhs-low-income-scheme" }
        ]
      }
    ]
  }
};

const state = {
  xpTotal: 0,
  currentCategoryKey: null,
  currentScenarioId: null,
  stepIndex: 0,
  sessionXp: 0,
  scenarioQueues: {}
};

const elements = {
  categoryGrid: document.getElementById("categoryGrid"),
  scenarioPanel: document.getElementById("scenarioPanel"),
  resultPanel: document.getElementById("resultPanel"),
  scenarioImage: document.getElementById("scenarioImage"),
  scenarioTag: document.getElementById("scenarioTag"),
  scenarioTitle: document.getElementById("scenarioTitle"),
  scenarioIntro: document.getElementById("scenarioIntro"),
  scenarioSessionXp: document.getElementById("scenarioSessionXp"),
  scenarioStepTitle: document.getElementById("scenarioStepTitle"),
  scenarioPrompt: document.getElementById("scenarioPrompt"),
  scenarioOptions: document.getElementById("scenarioOptions"),
  scenarioFeedback: document.getElementById("scenarioFeedback"),
  scenarioActions: document.getElementById("scenarioActions"),
  resultImage: document.getElementById("resultImage"),
  resultTitle: document.getElementById("resultTitle"),
  resultMessage: document.getElementById("resultMessage"),
  resultSources: document.getElementById("resultSources"),
  resultXpSession: document.getElementById("resultXpSession"),
  xpTotal: document.getElementById("xpTotal"),
  restartScenario: document.getElementById("restartScenario"),
  backToCategories: document.getElementById("backToCategories"),
  gameModal: document.getElementById("gameModal"),
  modalClose: document.getElementById("modalClose"),
  xpSyncNote: document.getElementById("xpSyncNote")
};

function shuffle(array) {
  const clone = [...array];
  for (let i = clone.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [clone[i], clone[j]] = [clone[j], clone[i]];
  }
  return clone;
}

function initScenarioQueues() {
  Object.entries(categories).forEach(([key, category]) => {
    state.scenarioQueues[key] = shuffle(category.scenarios.map((scenario) => scenario.id));
  });
}

function getNextScenarioId(categoryKey) {
  if (!state.scenarioQueues[categoryKey] || state.scenarioQueues[categoryKey].length === 0) {
    state.scenarioQueues[categoryKey] = shuffle(categories[categoryKey].scenarios.map((scenario) => scenario.id));
  }
  return state.scenarioQueues[categoryKey].shift();
}

function renderCategoryCards() {
  elements.categoryGrid.innerHTML = "";
  Object.entries(categories).forEach(([key, category]) => {
    const previewImage = category.cardImage || category.scenarios[0].image;
    const card = document.createElement("article");
    card.className = "game-card";
    card.dataset.category = key;
    card.innerHTML = `
      <div class="category-card">
        <img src="${previewImage}" alt="${category.label} illustration" loading="lazy">
        <div class="category-card-content">
          <span class="category-card-title">${category.label}</span>
          <button class="primary-btn light" type="button">Start Quiz</button>
        </div>
      </div>
    `;
    elements.categoryGrid.appendChild(card);
  });
}

function startScenario(categoryKey, scenarioId) {
  const scenario = getScenario(categoryKey, scenarioId);
  if (!scenario) return;
  state.currentCategoryKey = categoryKey;
  state.currentScenarioId = scenarioId;
  state.stepIndex = 0;
  state.sessionXp = 0;
  elements.scenarioImage.src = scenario.image;
  elements.scenarioImage.alt = `${scenario.name} illustration`;
  elements.scenarioTag.textContent = scenario.badge || categories[categoryKey].label;
  elements.scenarioTitle.textContent = scenario.name;
  elements.scenarioIntro.textContent = scenario.description;
  elements.scenarioFeedback.className = "scenario-feedback";
  elements.scenarioFeedback.textContent = "";
  elements.scenarioActions.innerHTML = "";
  updateXpDisplays();
  showScenarioView();
  openModal();
  renderStep();
}

function getScenario(categoryKey, scenarioId) {
  const category = categories[categoryKey];
  if (!category) return null;
  return category.scenarios.find((scenario) => scenario.id === scenarioId) || null;
}

function updateXpDisplays() {
  elements.xpTotal.textContent = state.xpTotal;
  elements.scenarioSessionXp.textContent = state.sessionXp;
  elements.resultXpSession.textContent = state.sessionXp;
}

function renderStep() {
  const scenario = getScenario(state.currentCategoryKey, state.currentScenarioId);
  if (!scenario) return;
  const step = scenario.steps[state.stepIndex];
  elements.scenarioStepTitle.textContent = `Step ${state.stepIndex + 1} of ${scenario.steps.length}: ${step.title}`;
  elements.scenarioPrompt.textContent = step.prompt;
  elements.scenarioOptions.innerHTML = "";
  elements.scenarioFeedback.className = "scenario-feedback";
  elements.scenarioFeedback.textContent = "";
  elements.scenarioActions.innerHTML = "";

  step.options.forEach((option) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.type = "button";
    btn.textContent = option.text;
    btn.addEventListener("click", () => handleAnswer(option.correct, option.explanation, step, scenario));
    elements.scenarioOptions.appendChild(btn);
  });
}

function disableOptionButtons() {
  elements.scenarioOptions.querySelectorAll("button").forEach((btn) => {
    btn.disabled = true;
  });
}

function handleAnswer(isCorrect, explanation, step, scenario) {
  disableOptionButtons();
  if (isCorrect) {
    state.sessionXp += step.xp;
    state.xpTotal += step.xp;
    elements.scenarioFeedback.textContent = explanation;
    elements.scenarioFeedback.className = "scenario-feedback positive";
    updateXpDisplays();
    const continueBtn = document.createElement("button");
    continueBtn.className = "primary-btn";
    const isLastStep = state.stepIndex === scenario.steps.length - 1;
    continueBtn.textContent = isLastStep ? "See result" : "Continue story";
    continueBtn.addEventListener("click", () => {
      if (isLastStep) {
        showResult({
          success: true,
          title: "Great job! You enforced your rights.",
          detail: `You finished the ${scenario.badge.toLowerCase()} quest and gathered official advice along the way.`,
          image: scenario.successImage,
          scenarioKey: state.currentCategoryKey,
          scenarioId: scenario.id
        });
      } else {
        state.stepIndex += 1;
        renderStep();
      }
    });
    elements.scenarioActions.appendChild(continueBtn);
  } else {
    elements.scenarioFeedback.textContent = explanation;
    elements.scenarioFeedback.className = "scenario-feedback negative";
    const failBtn = document.createElement("button");
    failBtn.className = "ghost-btn";
    failBtn.textContent = "View what happened";
    failBtn.addEventListener("click", () => {
      showResult({
        success: false,
        title: scenario.failScreen.title,
        detail: step.failDetail || scenario.failScreen.detail,
        image: scenario.failScreen.image,
        scenarioKey: state.currentCategoryKey,
        scenarioId: scenario.id
      });
    });
    elements.scenarioActions.appendChild(failBtn);
  }
}

function showScenarioView() {
  elements.scenarioPanel.classList.remove("is-hidden");
  elements.resultPanel.classList.add("is-hidden");
}

function showResult({ success, title, detail, image, scenarioKey, scenarioId }) {
  const scenario = getScenario(scenarioKey, scenarioId);
  if (!scenario) return;
  elements.resultPanel.classList.remove("is-hidden");
  elements.scenarioPanel.classList.add("is-hidden");
  elements.resultImage.src = image;
  elements.resultImage.alt = success ? "Success illustration" : "Failure illustration";
  elements.resultTitle.textContent = title;
  elements.resultMessage.textContent = detail || scenario.failScreen.detail;
  elements.resultSources.innerHTML = "";
  scenario.sources.forEach((source) => {
    const li = document.createElement("li");
    li.innerHTML = `<a href="${source.url}" target="_blank" rel="noopener">${source.label}</a>`;
    elements.resultSources.appendChild(li);
  });
  updateXpDisplays();
  elements.xpSyncNote.textContent = state.sessionXp
    ? `Queued to add +${state.sessionXp} XP to your saved total as soon as account sync goes live.`
    : "No XP gained this round, but future wins will sync automatically.";
  queueXpSync(state.sessionXp);
}

function queueXpSync(amount) {
  if (!amount) return;
  console.info(
    `[XP SYNC] ${amount} XP ready to persist to the user's profile once the backend endpoint is connected.`
  );
}

function openModal() {
  elements.gameModal.classList.remove("is-hidden");
  document.body.classList.add("modal-open");
}

function closeModal() {
  elements.gameModal.classList.add("is-hidden");
  document.body.classList.remove("modal-open");
  elements.scenarioPanel.classList.add("is-hidden");
  elements.resultPanel.classList.add("is-hidden");
  elements.scenarioOptions.innerHTML = "";
  elements.scenarioActions.innerHTML = "";
  elements.scenarioFeedback.textContent = "";
  elements.scenarioFeedback.className = "scenario-feedback";
  state.currentCategoryKey = null;
  state.currentScenarioId = null;
  state.sessionXp = 0;
  state.stepIndex = 0;
  updateXpDisplays();
}

function attachEvents() {
  elements.categoryGrid.addEventListener("click", (event) => {
    const card = event.target.closest(".game-card");
    if (!card) return;
    const categoryKey = card.dataset.category;
    const scenarioId = getNextScenarioId(categoryKey);
    if (!scenarioId) return;
    startScenario(categoryKey, scenarioId);
  });

  elements.restartScenario.addEventListener("click", () => {
    if (state.currentCategoryKey && state.currentScenarioId) {
      startScenario(state.currentCategoryKey, state.currentScenarioId);
    }
  });

  elements.backToCategories.addEventListener("click", () => {
    closeModal();
    document.querySelector(".game-hero")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  elements.modalClose.addEventListener("click", closeModal);

  elements.gameModal.addEventListener("click", (event) => {
    if (event.target === elements.gameModal || event.target.classList.contains("modal-backdrop")) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !elements.gameModal.classList.contains("is-hidden")) {
      closeModal();
    }
  });
}

function initGamesPage() {
  initScenarioQueues();
  renderCategoryCards();
  attachEvents();
}

initGamesPage();
