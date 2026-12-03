/**
 * Master Script Data for Dealership Live Sales Cockpit
 * Saved automatically from Cockpit In-Browser Editor
 */

const SCRIPT_DATA = {
  "version": "4.5",
  "closer": {
    "tokens": {
      "monthly_apps": 50,
      "decline_rate": 50,
      "declined_units": 25,
      "avg_margin": 20000,
      "monthly_bleed": 500000,
      "annual_bleed": 6000000,
      "recovered_units": 5,
      "recovered_revenue": 70000
    },
    "blocks": [
      {
        "id": "intro-frame",
        "phase": 1,
        "phaseName": "PHASE 1: DIAGNOSIS",
        "section": "1. Introduction (0:00 - 0:45) — [Slide 1: Cover]",
        "type": "rep",
        "speaker": "Rep",
        "text": "Hey [Name], appreciate you making the time. I know how busy the floor gets, so I'll keep this strictly to 15 minutes.\n\nQuick agenda: I'll ask a few fast questions about your finance pipeline and how your team handles rejected leads, then we'll jump straight into how we've solved this for dealerships around the area. Sound fair?",
        "cue": "Wait for prospect: 'Fair enough / Sounds good.'",
        "stageNote": "Slide 1 (Cover). Relaxed, peer-to-peer tonality. Do not rush.",
        "_isCustomEdited": true
      },
      {
        "id": "clarify-why-now",
        "phase": 1,
        "phaseName": "PHASE 1: DIAGNOSIS",
        "section": "2. C — Clarify & 3 Golden Numbers (0:45 - 2:30) — [Slide 2: ROI Calculations]",
        "type": "rep",
        "speaker": "Rep",
        "text": "Awesome. I assume you're generating leads off AutoTrader, Cars.co.za, and social media, right?\n\n1. Roughly how many finance applications is your floor submitting across all banks every month?\n\n2. What percentage come back declined?\n\n3. What's the biggest killer you see on your desk—bureau arrears, DTI, or unpaids on bank statements?\n\n4. Once that decline hits Signio, what happens to those {{declined_units}} buyers right now?",
        "cue": "Prospect answers: 'Nothing really, the deal just dies / we move on to the next lead.'",
        "stageNote": "Slide 2 (ROI Calculations). Enter numbers in the left HUD calculator & Slide 2 inputs. Do NOT show recovery numbers yet.",
        "_isCustomEdited": true
      },
      {
        "id": "label-problem-bleed",
        "phase": 1,
        "phaseName": "PHASE 1: DIAGNOSIS",
        "section": "3. L — Label the Problem (2:30 - 3:30) — [Slide 2: Bleed Side]",
        "type": "rep",
        "speaker": "Rep",
        "text": "Let me play that back to you:\n\nYou're submitting {{monthly_apps}} apps a month. {{decline_rate}} get declined.\n\nThat's {{declined_units}} buyers every month who walked into your showroom, picked a car, signed paperwork, and walked out empty-handed.\n\nAt a conservative {{avg_margin}} gross per deal, your floor is losing {{monthly_bleed}} every single month to bank algorithms.\n\nHow long has the floor been bleeding that?",
        "cue": "PAUSE 2 seconds after {{monthly_bleed}}. Let the bleed number sit in silence.",
        "stageNote": "Slide 2 (Bleed KPI). Eye contact. Never apologize for their real numbers.",
        "_isCustomEdited": true
      },
      {
        "id": "overview-past-attempts",
        "phase": 1,
        "phaseName": "PHASE 1: DIAGNOSIS",
        "section": "4. O — Overview & Recovery Bridge (3:30 - 4:45) — [Slide 2: Recovery Side]",
        "type": "rep",
        "speaker": "Rep",
        "text": "1. What are you guys currently doing to solve this?\n2. Are you actively looking for a solution right now?\n3. What have you tried in the past, and why didn't it stick?\n\nMakes sense. Look at the green side: in our live pipeline, at least 50% of referred declines qualify and sign up. Even conservatively, recovering just {{recovered_units}} of those {{declined_units}} dead files a month puts {{recovered_revenue}} net profit (after our R6k fee) back on your floor.\n\nLet's jump into the deck—I'll show you why not all {{monthly_bleed}} can be saved, and exactly how we recover the portion that can.",
        "cue": "Prospect says: 'Let's see how it works.'",
        "stageNote": "Slide 2 (Recovery KPI). Bridge cleanly into Slide 3.",
        "_isCustomEdited": true
      },
      {
        "id": "vacation-origin-mission",
        "phase": 2,
        "phaseName": "PHASE 2: SELLING THE VACATION",
        "section": "5. S — Origin & 50% Fallout Bleed (4:45 - 5:45) — [Slides 3–7]",
        "type": "rep",
        "speaker": "Rep",
        "text": "[Slides 3–6] We started as Volve Media, an automotive ad agency. Our ads worked—R17 to R20 a lead, which your marketing team will tell you is rare—and we delivered cars for stores across SA.\n\n[Slide 7] Yet over 50% of those leads were still getting declined for finance. Everyone told us, 'That's just industry standard.'\n\nLook at the SA data: over 49% of South Africans are financially illiterate, which lines up 1-for-1 with your rejection rate.\n\nYou cannot advertise your way out of a credit problem. Double your ad spend tomorrow, and half your leads still get declined. I'll explain why later.",
        "cue": "Prospect nods—they know higher ad spend just feeds more Signio declines.",
        "stageNote": "Slides 3–6 (Intro & Deliveries) -> Slide 7 (50% Fallout Bleed).",
        "_isCustomEdited": true
      },
      {
        "id": "vacation-core-philosophy",
        "phase": 2,
        "phaseName": "PHASE 2: SELLING THE VACATION",
        "section": "5. S — Math, Risk & The 3 Bank Questions (5:45 - 7:00) — [Slides 8–9]",
        "type": "rep",
        "speaker": "Rep",
        "text": "[Slide 8] We used to think bank underwriting was a black box. It's not—it's pure math and risk management. Banks make R0 when they decline your buyer; they want to lend, they just need proof they'll be paid back.\n\n[Slide 9] The banks ask 3 exact questions:\n\n1. The Debt Question: Who do they owe, and are there unpaid arrears?\n2. The Bread Question: After paying everyone, is there enough room for the car installment and bread on the table for 30 days?\n3. The Conduct Question: How do they live with money day-to-day—bounced debits and overdraft, or clean 90-day statements?\n\nFail even one, and Signio kicks them out.\n\nBefore I show you how we fix them, let's look at who can actually be rescued in the first place.",
        "cue": "Prospect recognizes the 3 exact bank gates.",
        "stageNote": "Slide 8 (Math & Risk) -> Slide 9 (3 Bank Questions). Count 1, 2, 3 on your hands.",
        "_isCustomEdited": true
      },
      {
        "id": "vacation-two-buckets",
        "phase": 2,
        "phaseName": "PHASE 2: SELLING THE VACATION",
        "section": "5. S — The Two Buckets (7:00 - 7:45) — [Slide 10]",
        "type": "rep",
        "speaker": "Rep",
        "text": "Not every decline can be saved. Day one, our desk splits every file into two buckets:\n\n• Bucket 1 — Unrecoverable (Filtered Out): Formal Debt Review, active Admin Orders, active Court Judgments—legally barred from credit—plus anyone who needs longer than a 6-month process (typically earning under R10k–R11k). We don't touch them or waste your time.\n\n• Bucket 2 — Recoverable: Buyers on a 1–6 month timeline with missed payments, a dirty bank statement, or behind on a few payments. That's the only bucket we work in. Now, out of Bucket 2, there are 3 types of leads we're going to receive from your dealership—but before we look at those, how does Credit Builder Flow actually work?",
        "cue": "Prospect: 'Good, they filter out debt-review and under-threshold buyers.'",
        "stageNote": "Slide 10 (The Two Buckets). Firm boundary before jumping to Slide 11.",
        "_isCustomEdited": true
      },
      {
        "id": "vacation-cbf-mechanism",
        "phase": 2,
        "phaseName": "PHASE 2: SELLING THE VACATION",
        "section": "5. S — How CBF Clears All 3 Bank Gates (7:45 - 8:30) — [Slide 11]",
        "type": "rep",
        "speaker": "Rep",
        "text": "The secret recipe is simple: we get your declined buyer to live for 90 days as if they already qualify for financing.\n\nNow the question is: what does someone who qualifies for financing actually look like? As you already know:\n1. Zero bureau arrears — blocking accounts settled and updated.\n2. Aligned affordability math — DTI, LTV, and CTI inside bank scorecards.\n3. Three consecutive prime-grade 90-day bank statements — zero bounced debits, no overdraft living, growing balance.\n\nNow let's look at how that plays out across our 3 real-world timelines.",
        "cue": "Prospect follows the 3-gate progression cleanly.",
        "stageNote": "Slide 11 (How CBF Clears All 3 Bank Gates). Bridge straight to Slide 12.",
        "_isCustomEdited": true
      },
      {
        "id": "vacation-three-timelines",
        "phase": 2,
        "phaseName": "PHASE 2: SELLING THE VACATION",
        "section": "5. S — 3 Recovery Timelines & Proof (8:30 - 10:30) — [Slides 12–15]",
        "type": "rep",
        "speaker": "Rep",
        "text": "[Slide 12 → Slide 13: Roderick — Deep Restructure (180 Days / 6 Months)]\nFirst is Roderick—debt sitting over 80% of his salary. We spent 60 days paying down and restructuring that debt, then 90 days seasoning his bank statements to prove buffer. Most dealers overlook 6-month leads, but in our data they're the best leads: anyone willing to commit for 180 days delivers the highest approval rates and biggest credit score jumps.\n\n[Slide 14: Thabile — The Core (90 Days · 70–80% of your declines)]\nNext is Thabile—1 or 2 accounts in arrears plus dirty bank statements. Settling debt alone isn't enough; banks demand 3 consecutive clean statements. Month 1 clears the arrears, 90 days seasons the statements, then Signio approves and delivers.\n\n[Slide 15: Lehlogonolo — Quick Wins (30–45 Days · ~10% of declines)]\nFinally, Lehlogonolo—strong income, clean conduct, blocked purely by a minor DTI tweak or a small overdue account (like a R300 MTN balance) waiting on the 30-day bureau update cycle. Settle, sync, approved inside 45 days.\n\nAcross all three—Roderick, Thabile, and Lehlogonolo—your dealership never waited or chased paperwork.",
        "cue": "Prospect sees real verified SA scorecards and deliveries across all 3 horizons.",
        "stageNote": "Slide 12 (Timelines) -> Slide 13 (Roderick) -> Slide 14 (Thabile) -> Slide 15 (Lehlogonolo).",
        "_isCustomEdited": true
      },
      {
        "id": "vacation-zero-lift",
        "phase": 2,
        "phaseName": "PHASE 2: SELLING THE VACATION",
        "section": "5. S — Zero-Lift Desk Reality (10:30 - 11:15) — [Slide 16 + App Screenshot]",
        "type": "rep",
        "speaker": "Rep",
        "text": "Now, our goal is not to add extra work to your desk—your plate is already full. Our goal is actually to remove work from your plate. Here's all your F&I team does:\n\n1. Send your store's referral link on a Signio decline—10 seconds.\n2. We handle 100% of recovery off-site—arrears, DTI, and 90-day statements.\n3. We pre-calculate and structure the deal inside the CBF app [point to screenshot]—so your F&I already sees the exact passing CTI, DTI, and surplus numbers.\n4. You just plug those structured numbers into Signio and deliver the car.\n\nSend a link → take the pre-structured deal → deliver the vehicle.",
        "cue": "Prospect sees the CBF app pre-calculation screenshot—zero guesswork for F&I.",
        "stageNote": "Slide 16 (Zero-Lift Desk Reality + App Screenshot).",
        "_isCustomEdited": true
      },
      {
        "id": "vacation-commercials",
        "phase": 2,
        "phaseName": "PHASE 2: SELLING THE VACATION",
        "section": "5. S — Performance-Based Partnership (11:15 - 12:00) — [Slide 17]",
        "type": "rep",
        "speaker": "Rep",
        "text": "How we price it:\n\n• R6,000 flat fee per completed recovery deal.\n• R0 upfront. R0 monthly subscriptions. R0 platform fees.\n• 100% exclusive—your leads are locked strictly to your floor.\n\nYou only pay when the bank funds the deal and the car drives off your floor. Zero risk, zero extra F&I workload.",
        "cue": "Prospect confirms zero capital exposure.",
        "stageNote": "Slide 17 (Performance-Based Partnership). Keep pacing crisp; don't over-explain.",
        "_isCustomEdited": true
      },
      {
        "id": "close-authority-check",
        "phase": 3,
        "phaseName": "PHASE 3: RESOLUTION & CLOSE",
        "section": "6. E — Authority Check & DP Layup (12:00 - 13:00) — [Transition to Slide 18]",
        "type": "rep",
        "speaker": "Rep",
        "text": "Quick question, [Name]—is plugging in a zero-cost recovery desk something you can green-light yourself, or does it go through the Dealer Principal?\n\n[If DP stalls for time]:\nTotally fair. Usually what happens isn't sitting tonight with coffee weighing it up—it's walking out of here into trade-in appraisals, delivery fires, and next week's pack showing another batch of declines. Life makes the decision by default.",
        "cue": "Watch for smile/nod on the daily fires reality.",
        "stageNote": "Warm, conversational tonality before advancing to Slide 18.",
        "_isCustomEdited": true
      },
      {
        "id": "close-three-decisions",
        "phase": 3,
        "phaseName": "PHASE 3: RESOLUTION & CLOSE",
        "section": "6. E — The 3 Decisions on the Table (13:00 - 14:00) — [Slide 18]",
        "type": "rep",
        "speaker": "Rep",
        "text": "There are really only 3 decisions on the table today:\n\n• Decision 1 — Do nothing: Nothing changes. You keep losing the same leads and {{monthly_bleed}} every month.\n• Decision 2 — Test us, and we fall flat: We fail to recover a single deal. Because there are R0 fees and zero F&I workload, you lose R0. Exact same spot you're in today.\n• Decision 3 — It works as shown: We clear the blockers on your {{declined_units}} monthly declines, put {{recovered_units}} extra deals back on your floor, and capture {{recovered_revenue}} a month in net profit (after our R6k fee) you'd already written off.\n\nDecisions 1 and 2 have the exact same downside: zero loss. Decision 3 is the only one with upside.",
        "cue": "Deliver all 3 cleanly without pausing for permission.",
        "stageNote": "Slide 18 (3 Decisions on the Table). Hold eye contact.",
        "_isCustomEdited": true
      },
      {
        "id": "close-sandbox-pilot-lock",
        "phase": 3,
        "phaseName": "PHASE 3: RESOLUTION & CLOSE",
        "section": "7. R — The 30-Day Sandbox Pilot Lock (14:00 - 15:00) — [Slide 19: Any Questions?]",
        "type": "rep",
        "speaker": "Rep",
        "text": "We don't need a big rollout. Let's run a 30-Day Sandbox Pilot: send us 5 to 10 of last week's dead Signio declines—deals you've already written off.\n\nWe'll triage them, filter out Bucket 1, and put the recoverable buyers on track. If we don't bring back bank-ready buyers, you walk away having spent R0.\n\nCan we pull 5 of last week's declines off Signio today to kick it off?",
        "cue": "Prospect agrees to pull 5 files to test.",
        "stageNote": "Slide 19 (Any Questions?). Keep friction at absolute zero.",
        "_isCustomEdited": true
      },
      {
        "id": "vacation-exclusivity",
        "phase": 3,
        "phaseName": "PHASE 3: RESOLUTION & CLOSE",
        "section": "Backup — 100% Lead Exclusivity Guarantee — [Slide 20]",
        "type": "rep",
        "speaker": "Rep",
        "text": "[Use only if asked: 'What stops you from sending my buyer to a competitor?']\n\nLet's play it out: if we flipped one of your buyers to a competitor and you found out, you'd cut us off immediately and tell every DP in SA—we'd be blacklisted in months. Commercial suicide.\n\nContrast that with keeping every buyer locked to your floor at R6,000 a deal over 3 to 5 years—we make way more money together. Economics and our contract both lock 100% of leads strictly to your showroom.",
        "cue": "Dealer agrees flipping leads is commercial suicide.",
        "stageNote": "Slide 20 (100% Lead Exclusivity Guarantee) — open only if raised.",
        "_isCustomEdited": true
      }
    ],
    "objections": [
      {
        "id": "obj-dp-think",
        "title": "I need to think about it",
        "triggerKey": "D",
        "regexPattern": "\\b((i|we) (need|want|have) to think about it|let (me|us) think about it|(i'll|we'll) think about it|mull it over|sleep on it|get back to you|look over the weekend)\\b",
        "bulletSummary": "The Coffee vs Daily Fires Layup -> The 3 Decisions Frame",
        "repScript": "I hear you 100%. Whenever a dealer principal tells me they need to think about it, I picture them sitting with a coffee tonight weighing it up... But fires take over, life makes the decision by default, and next month another R500k bleeds out. Let's look at the only 3 actual decisions on the table: Inaction (Guaranteed bleed), Failure (Zero cost/zero risk), Success (5 extra units / R100k gross). Since downside is zero, why not choose the upside?"
      },
      {
        "id": "obj-fni-approval",
        "title": "Need DP approval",
        "triggerKey": "F",
        "regexPattern": "\\b(speak to (the )?(dp|dealer principal|owner|boss|md)|get (the )?approval|need (an? )?approval)\\b",
        "bulletSummary": "Authority Litmus Test -> Forwardable 1-Page Portal Briefing",
        "repScript": "Makes complete sense. If this were entirely your decision and [DP] had already approved the budget, would you personally want this on your desk this month?\n\nIf Yes: 'Awesome. Don't try to explain our clearance legalities while he's busy. I will send you a 3-line email with our dealership portal link (volvemedia.com). You forward it, and we do a 10-minute briefing together where I take the heat on the numbers.'"
      },
      {
        "id": "obj-fee-pushback",
        "title": "Margin is too thin",
        "triggerKey": "M",
        "regexPattern": "\\b(too expensive|cut (the )?fee|reduce (the )?fee|commission is too high)\\b",
        "bulletSummary": "80% of Something Rule (Verbal Lever)",
        "repScript": "I hear you completely. On entry-level budget units under R100k, margins can be tight. We are partners, not parasites. If you have a specific distressed unit where the standard fee squeezes the deal, your F&I just flags it with our desk prior to delivery. We adjust reasonably so the store always makes a healthy profit. Remember: 80% of something is infinitely better than 100% of a dead decline."
      },
      {
        "id": "obj-timeline",
        "title": "90 days is too long",
        "triggerKey": "T",
        "regexPattern": "\\b(90 days is too long|three months is too long|take too long|customer will walk)\\b",
        "bulletSummary": "Signio-Wide Decline Lock",
        "repScript": "That would be true if the customer was financeable today. But remember: they were turned down on Signio across all 4 major banks. They cannot buy from your competitor today either. When their credit is fixed legally by our desk, they buy from the dealership that helped them—which is you."
      },
      {
        "id": "obj-data-buyer",
        "title": "Competitor buys declines",
        "triggerKey": "C",
        "regexPattern": "\\b(buy (our )?data|sell (our )?leads|r500 per lead|cash for leads)\\b",
        "bulletSummary": "R500 Coffee Money vs R20,000 Deal Gross",
        "repScript": "If you sell 50 decline leads for R500, you make R25k once, but surrender those customers forever to a broker who finances them at another dealership. With our model, recovering just 2 of those 50 deals puts R40,000+ in vehicle gross into your account while keeping your customer. Would you rather make R500 in coffee money, or R20,000 keeping your buyer?"
      }
    ]
  },
  "coldcall": {
    "blocks": [
      {
        "id": "cc-switchboard",
        "phase": 1,
        "phaseName": "STAGE 1: GATEKEEPER / RECEPTIONIST",
        "section": "",
        "type": "dialogue",
        "speaker": "Thompson & Receptionist",
        "text": "Thompson: \"good Afternoon How are you?\"\nReceptionist: \"Good thanks, and you?\" or (Im alright.)\nThompson: \"Good, thanks./Glad to hear\nYou're speaking to Thompson here. I need a little bit of assistance from you, please.\"\n\nReceptionist: \"How can I assist you?\"\nThompson: \"Can you Please connect me to the FNI desk,?\"\nReceptionist: \"What is it regarding?\"\n[Pop up Card 'S' on keyboard: \"What is this regarding?\"]",
        "cue": "If screened with 'What is it regarding?': Hit [S] on keyboard for Card. Once patched through: Advance to Stage 2.",
        "stageNote": "Senior, calm, peer familiarity. Never pitch the gatekeeper.",
        "_isCustomEdited": true
      },
      {
        "id": "cc-formality",
        "phase": 2,
        "phaseName": "STAGE 2: OPENING FORMALITY",
        "section": "\n\n",
        "type": "rep",
        "speaker": "Rep",
        "text": " Good Morning, [Name] ↘\n\nyou speaking to Thompson , with Credit Builder Flow ↘\n\nHow are you? ↘",
        "cue": "[TOTAL SILENCE] Do NOT pitch yet. Wait for prospect: 'Good thanks / Fine, and you?'",
        "stageNote": "3-Beat Cadence. 0.5s pause between lines. Downward pitch on 'you'. Never roll words together.",
        "_isCustomEdited": true
      },
      {
        "id": "cc-value-statement",
        "phase": 3,
        "phaseName": "STAGE 3: THE VALUE STATEMENT",
        "section": "",
        "type": "rep",
        "speaker": "Rep",
        "text": "I'm good, thank you.\n\nI needed to reach out to you because we are working with the F&I departments in dealerships to help recover the vehicle sales they lose to bank declines.\nInstead of letting those turned-down buyers walk out dead,\n\nwhat we do is take those dead turn-downs, fix what caused them to get rejected by the banks, and send that buyer right back to you, the F&I, so you can deliver the car—without any additional work for your team.",
        "cue": "Prospect listens actively. Do not pause—seamlessly deliver the Ask in the same breath.",
        "stageNote": "Dealer native dialect: 'recover vehicle sales', 'dead turn-downs', 'right back to you, the F&I'. Zero threat to their commission.",
        "_isCustomEdited": true
      },
      {
        "id": "cc-the-ask",
        "phase": 4,
        "phaseName": "STAGE 4: THE ASK",
        "section": "",
        "type": "rep",
        "speaker": "Rep",
        "text": "And I know I called you out of the blue—so instead of me trying to explain the whole process over the phone while you're busy, I have a short 10-minute presentation ready to show you exactly how we can be of service to your dealership.\n\nAll I need from you is the time.\n\nWould Thursday morning or Friday work better for you?",
        "cue": "Assumptive day/time choice. Listen for day preference or objection.",
        "stageNote": "Preempts 'how do you do that?' by explicitly offering the 10-minute presentation. Binary day close.",
        "_isCustomEdited": true
      },
      {
        "id": "cc-email-close",
        "phase": 5,
        "phaseName": "STAGE 5: MEETING LOCK & KEA HAND-OFF",
        "section": "",
        "type": "rep",
        "speaker": "Rep",
        "text": "100%, that’s locked in for [Day] at [09:30 / 10:00 AM].\n(If they only gave a day: \"Does 09:30 or 10:00 AM suit your floor better?\")\n\nAnd sorry, just so I get it right—how do you spell your first name?\n\n(Prospect confirms name)\n\nAwesome, [Name]. What’s your best direct email address so I can get your calendar invite through?\n\n(Prospect provides email)\n\nLet me spell that back so I don't miss a character: [spell email back], correct?\n\n(Prospect confirms)\n\nPerfect. And what is your direct cell or WhatsApp number?\n\nThe reason I ask is that dealership email firewalls often filter external calendar links into spam—and the last thing we want is you losing your spot to a different dealership because the invite got missed. We just send a quick WhatsApp confirmation and the 1-click link 5 minutes before so your slot stays locked.\n\n(Prospect provides / confirms cell or WhatsApp)\n\nSpot on. I’m handing your file over to Kea, our Partnership Manager. He’s going to send the invite and a 2-minute overview directly to your inbox right now.\n\nPlease just hit 'Accept' on the invite when it pops up so you don't lose that slot on Kea's calendar.\n\nThanks for your time, [Name], Kea will be in touch shortly. Have a productive day on the floor!",
        "cue": "Lock exact time -> Spell first name -> Spell back email -> Confirm direct cell/WA -> Request 'Accept' click.",
        "stageNote": "Exact time -> Spell name -> Email + spell-back -> WhatsApp scarcity lock -> Kea invite + Accept click.",
        "_isCustomEdited": true
      }
    ],
    "objections": [
      {
        "id": "obj-cc-screen",
        "title": "What is this regarding?",
        "triggerKey": "S",
        "regexPattern": "\\b(regarding what|in connection with|what is (this|it) about|why are you calling)\\b",
        "bulletSummary": "Declined Finance Resubmission Extension Check",
        "repScript": "It's regarding the recovery protocol for bank-declined leads.\n\nIs that still handled by the lead F&i? "
      },
      {
        "id": "obj-cc-email",
        "title": "Send me an email",
        "triggerKey": "E",
        "regexPattern": "\\b(send (me )?(an )?email|email me|send (me )?(a )?brochure|send (it )?on email|mail me)\\b",
        "bulletSummary": "Kea Partnership Manager Hand-Off -> Case Study & Provisional Slot Anchor",
        "repScript": "100%, I’ll have that sent through right now with a case study showing the recovery numbers as well.\n\nI’ll have Kea, our Partnership Manager, send it directly to your inbox and put down [Thursday morning] as a provisional slot. Once you’ve had a quick look, you can just hit reply to Kea and let him know if that time suits you or if another slot works better.\n\nDoes that work for you as well?\n\n(Prospect agrees: 'Yes, that's fine')\n\nAwesome. What’s the best direct email address for Kea to send that to?\n\n(Prospect provides email)\n\nGot it. And is this line your direct cell just in case the brief drops into your spam folder?\n\nPerfect. Kea will pop that through to you shortly. Have a great day!"
      },
      {
        "id": "obj-cc-virtual",
        "title": "Are you coming here?",
        "triggerKey": "V",
        "regexPattern": "\\b(are you coming|come (to |in )?person|visit (us|the dealership)|where are you based|are you in)\\b",
        "bulletSummary": "Saves Time & Energy -> Protects Showroom Walk-Ins",
        "repScript": "No, not at all—we do a quick online meeting.\n\n\nthat way,It saves both of us time and energy—and that way, if a client walks into your office you able to attend to them as effectly as possible,\n\n\nDoes Thursday around 10:30 work?"
      },
      {
        "id": "obj-cc-nodeclines",
        "title": "F&I (PRIVATE)\n",
        "triggerKey": "X",
        "regexPattern": "\\b(we (don't|do not) (get|have) declines|we are fine|not an issue|our approvals are (fine|good)|all (our )?deals approve)\\b",
        "bulletSummary": "5-Second High-Status Disqualification",
        "repScript": "Prospect: \"We don't do in-house finance, we use a private F&I company.\"\n\n\n\n\nYou:\n\n\"100%, that makes complete sense—and that’s actually why dealerships in your position work with us.\n\n\n\n\nWhen your private F&I gets a bank decline, they have to drop that file and move on to the next easy deal. They don't have the process to rehabilitate that buyer—which means your dealership loses the vehicle sale.\n\n\n\n\nWe don't replace your external F&I at all. We take those dead declines off their desk, fix what blocked them, and send the approved buyer right back to your private F&I so you can deliver the car.\n\n\n\n\nAre you open to seeing how we plug into your external F&I for 15 minutes this Thursday?\""
      },
      {
        "id": "obj-cc-how",
        "title": " HOW ? ",
        "triggerKey": "H",
        "regexPattern": "\\b(how (do|would) you (do that|do it|work)|how does (it|that) work|what (do|would) you (actually )?do)\\b",
        "bulletSummary": "\n",
        "repScript": "\"Good question—it’s pretty straightforward.\n\nWhat we do first is identify exactly what caused the finance decline, and help the buyer settle or resolve that blocker. Once that's cleared, we make sure the deal actually passes affordability on paper.\n\nFrom there, we send them straight back to your floor so you can run the application.\n\nThis entire process is handled off-site without pulling your dealership into the legwork—saving your team time and resources while keeping your store completely protected.\n\nThe meeting I’m looking to book is just to show you how this works in more depth. Does Thursday or Friday work for you?\""
      },
      {
        "id": "obj-cc-privatefni",
        "title": "We use a private F&I",
        "triggerKey": "F",
        "regexPattern": "\\b(private f(&|and)?i|external f(&|and)?i|outsource(d)? f(&|and)?i|third(-|\\s)?party f(&|and)?i|don('?t| do not) (do|have) in-house|no in-house finance|outside f(&|and)?i)\\b",
        "bulletSummary": "Don't Replace External F&I -> Rehabilitate Dead Declines -> Return Approved Buyer",
        "repScript": "100%, that makes complete sense—and that’s actually why dealerships in your position work with us.\n\nWhen your private F&I gets a bank decline, they have to drop that file and move on to the next easy deal. They don't have the process to rehabilitate that buyer—which means your dealership loses the vehicle sale.\n\nWe don't replace your external F&I at all. We take those dead declines off their desk, fix what blocked them, and send the approved buyer right back to your private F&I so you can deliver the car.\n\nAre you open to seeing how we plug into your external F&I for 15 minutes this Thursday?"
      },
      {
        "id": "obj-coldcall-1791879494893",
        "triggerKey": "?",
        "label": "New Card",
        "title": "NO THANK YOU. ",
        "bulletSummary": "Summary of how to counter this objection...",
        "repScript": "its rare i hear hear someone not interested in increasing the revenue for the dealership,\n\nCan i ask why Kendall. tone is important here. "
      },
      {
        "id": "obj-cc-grouppolicy",
        "title": "Group policy handles this",
        "triggerKey": "G",
        "regexPattern": "\\b(group policy|approved vendor|morgan group|motus|bidvest|head office|procurement|only approved)\\b",
        "bulletSummary": "Branch Champion -> Head Office Buy-In -> 10-Min Opinion",
        "repScript": "100%, [Name], and we definitely will speak to Head Office—since they make the final call.\n\nThe reason I’m calling you first is because when we go to Head Office, the first thing they ask is: 'Do our branch managers actually want this on their floor?'\n\nWe’re speaking to the other Dealer Principals in the area as well. If all of you agree that this solves a real headache on the floor, it makes it ten times easier for Head Office to say yes. You aren't signing anything or going behind the group's back—all I'm requesting is a 10-minute call for your honest opinion on whether this makes sense for your specific branch. Then if you're on board, your branch gets the pilot first once Head Office signs off.\n\nDoes Thursday at 09:30 or 10:00 AM work better for a quick 10-minute look?\n\nFallback: \"Fair enough, [Name]. Let me ask you: if I get on a meeting with one of the other dealerships in your group first and that DP gives it the thumbs up, would you then be open to jumping on a call with us?\""
      },
      {
        "id": "obj-cc-transunion",
        "title": "Clients handle TransUnion",
        "triggerKey": "T",
        "regexPattern": "\\b(transunion|sort (it )?out themselves|client('s)? problem|we don't intervene|credit bureau themselves)\\b",
        "bulletSummary": "Walked Gross vs TU Score -> Tier-1 Return in 60 Days",
        "repScript": "100%—and no F&I should be acting as a debt counselor. But when a buyer walks out to \"sort out TransUnion,\" 9 times out of 10 they vanish or go Rent-to-Own, which costs you the entire sale.\n\n\nWe have a process that actually gets them back to your showroom after they fix the specific blocker, so I'm looking to book a meeting to show you exactly how we do that.\n\n\n\n\nDoes Thursday or Friday work for you?"
      },
      {
        "id": "obj-cc-popia",
        "title": "POPIA",
        "triggerKey": "P",
        "regexPattern": "\\b(popia|popi act|privacy|rogue|scam|burnt our fingers|personal information|data protection|third party)\\b",
        "bulletSummary": "Customer Consent & F&I Rejection Form Shield",
        "repScript": "I'm happy you care about your customers—we actually don't contact leads without their consent. The way we get a hold of them in the first place is through a form they fill out on their own, which your F&I sends after informing them they got rejected for financing. That completely protects the dealership and ensures you don't share any personal data. That's actually one of the parts we were going to walk through in our meeting—what time did you prefer?"
      },
      {
        "id": "obj-cc-notime-short",
        "title": "Anytime / No Specific Time (Short)",
        "triggerKey": "A",
        "regexPattern": "\\b(call (me )?anytime|anytime (is fine|works)|no specific time|whenever you('re| are) free|just (give me a )?ring)\\b",
        "bulletSummary": "Acknowledge Walk-Ins -> Competitor Spot Risk -> Quietest Window Re-Ask (09:30 / 10:00 AM)",
        "repScript": "100%—I understand walk-ins are part of the business, and every sharp floor we work with operates the same way.\n\nThe only reason I ask for an exact time is that we only partner with limited dealerships in your area. Without a time locked on Kea's calendar, that slot stays open and another dealership down the road can grab your spot.\n\nIf a walk-in pulls you away, we can shift it in two seconds on WhatsApp—so it's better to lock the quietest window on your floor now. Does [Day] at 09:30 or 10:00 AM usually have the least traffic?"
      },
      {
        "id": "obj-cc-notime-long",
        "title": "Anytime / No Specific Time (Long)",
        "triggerKey": "L",
        "regexPattern": "\\b(depends on (the )?(floor|traffic)|hard to give a time|play it by ear|walk-ins come first|not sure what time|can't commit to a time)\\b",
        "bulletSummary": "Acknowledge -> Associate Live Floor -> Competitor Territory Loss + Zero-Trap Walk-In Shield -> Re-Ask (09:30 / 10:00 AM)",
        "repScript": "100%—I completely understand that walk-ins are part of the business, and you have to put live buyers on the floor first.\n\nEvery Dealer Principal and F&I we work with deals with that exact same unpredictability during the day.\n\nThe reason we don't leave it at \"call anytime\" is two things:\nFirst, we only onboard a capped number of dealerships in your area so we aren't feeding rehabilitated buyers to two competitors on the same street. If there isn't a specific time locked in, Kea's calendar leaves that slot open and another dealership in your area can take your spot.\nSecond, locking a time doesn't trap you—if a customer walks into your office five minutes before, we just shift it on WhatsApp. It's simply better to pencil in the window where you normally see the least floor traffic so your dealership's spot stays reserved.\n\nLooking at [Day], when is the floor usually quietest—does 09:30 or 10:00 AM work better?"
      }
    ]
  },
  "coldcall_followup": {
    "blocks": [
      {
        "id": "cc-fu-assumption",
        "phase": 1,
        "phaseName": "STAGE 1: THE ASSUMPTION FRAME & DISARM",
        "section": "Ghost Recovery Touchpoint",
        "type": "rep",
        "speaker": "Rep",
        "text": "Hey [Name], Kea here from Credit Builder Flow, how are you?\n\nGlad to hear it, thanks. Look, we had a meeting scheduled for last week, and I’m assuming a client walked onto the showroom floor right as we were supposed to jump on, so you couldn't make it?",
        "cue": "Assume life and showroom fires got in the way. Zero guilt or blame. Listen for tone.",
        "stageNote": "Calm, friendly, non-needy tonality. Never sound offended or accusatory.",
        "_isCustomEdited": true
      },
      {
        "id": "cc-fu-priority",
        "phase": 2,
        "phaseName": "STAGE 2: THE PRIORITY CHECK & THE WAY OUT",
        "section": "Funnel Position & Reality Check",
        "type": "rep",
        "speaker": "Rep",
        "text": "I completely understand—customers always come first. Look, the only reason I’m reaching out to you today is because we can only onboard a limited number of dealerships per quarter. Because we already had that meeting booked in, I didn't want to just release your spot to another dealership without speaking to you first.\nSo I just need to know right now: is recovering lost revenue for the dealership still a priority for the dealership right now?",
        "cue": "\"Glad to hear it, thanks.\n\n\nLook, we spoke last week and you asked me to send over that breakdown on how we recover your declined finance applications. Since I didn't hear back, I’m assuming your dealership’s firewall probably ate the email or threw it into your spam folder?\"",
        "stageNote": "Give them an explicit way out. If they want to say no, let them say no cleanly.",
        "_isCustomEdited": true
      },
      {
        "id": "cc-fu-fork",
        "phase": 3,
        "phaseName": "STAGE 3: THE FORK IN THE ROAD",
        "section": "Next Course of Action",
        "type": "dialogue",
        "speaker": "3-Way Action Fork",
        "text": "Okay, great. Since I'm holding this spot open for you, let’s get it moved to tomorrow, Thursday. Does [Time A, e.g., 10:00 AM] or [Time B, e.g., 2:00 PM] work better on your side?\"(They pick a time)\nYou: \"Perfect. Look, to make sure our system officially reserves your spot and doesn't release it, I’m sending the updated meeting link to your email right now while we're on the line. Can you quickly open that up and click 'Accept' for me so I know for a fact your spot is locked in?",
        "cue": "Yeah, dealership spam filters are notorious for blocking external files.\n\n\n\n\nLook, instead of us going back and forth with emails getting lost in spam, this is why we have meetings\n\nit’s honestly going to be much faster for both of us to just jump on a quick 10-minute screen-share tomorrow.\n\nI can show you the exact workflow right in front of you, and you can decide right there on the call whether it’s worth it for your floor or not.\n\n\n\n\nDo you have a quick 10 minutes tomorrow, Thursday, at 10:00 AM or 2:00 PM",
        "stageNote": "Direct course of action. Either re-lock or cleanly archive.",
        "_isCustomEdited": true
      },
      {
        "id": "cc-fu-relock",
        "phase": 4,
        "phaseName": "STAGE 4: RE-LOCK & PROTOCOL CLOSE",
        "section": "Calendar & WhatsApp Confirmation",
        "type": "rep",
        "speaker": "Rep",
        "text": "Locked in for [Day] at [Time].\n\nKea will update the calendar invite right now. Please do me a favor and hit 'Accept' as soon as you see it so the slot stays reserved.\n\nAnd we'll ping the 1-click link to your WhatsApp 5 minutes before so you don't have to hunt for it on the floor. Speak then, [Name]!",
        "cue": "Sharp. Let me just confirm your email address so the calendar invite doesn't get blocked—is it [read out email]?\n\nOkay, I’m sending that meeting link over right now while we're on the line. Can you quickly open that up and click 'Accept' for me so I know for a fact it bypassed your spam filter and your spot is locked in?\"",
        "stageNote": "Firm commitment. WhatsApp 5-minute link reminder.",
        "_isCustomEdited": true
      }
    ],
    "objections": [
      {
        "id": "obj-fu-notime",
        "title": "Haven't looked at email yet",
        "triggerKey": "H",
        "regexPattern": "\\b(haven't (had )?(time|looked|read)|busy|not yet|didn't get around)\\b",
        "bulletSummary": "Zero Homework Frame -> 10-Minute Screen-Share Shortcut",
        "repScript": "100%, I didn't expect you to do homework between customer deliveries! That's actually why I called—it's much faster for me to just show you the 3-minute workflow on screen this Thursday rather than you reading through PDFs. Would morning or afternoon suit your floor?"
      },
      {
        "id": "obj-fu-resend",
        "title": "Send it again / Didn't get it",
        "triggerKey": "S",
        "regexPattern": "\\b(resend|send (it )?again|didn't (get|receive)|lost the email)\\b",
        "bulletSummary": "Firewall Spam Check -> WhatsApp 1-Click Ping",
        "repScript": "No problem at all—dealership firewalls often filter external links. Let me confirm the spelling of your email: [spell back]. And what's your direct cell? I'll have Kea WhatsApp the 1-click video right now so you have it in your pocket."
      },
      {
        "id": "obj-fu-notinterested",
        "title": "Looked at it, not interested",
        "triggerKey": "N",
        "regexPattern": "\\b(not interested|not for us|we're good|don't need it)\\b",
        "bulletSummary": "Curiosity Pivot -> 100% Approval vs Internal Process Check",
        "repScript": "Understood, [Name]—just so I don't bug you again in the future: is that because your banks are approving 100% of your applications right now, or because your floor already has an internal desk recovering the turn-downs?"
      },
      {
        "id": "obj-fu-delivery",
        "title": "In the middle of delivery",
        "triggerKey": "D",
        "regexPattern": "\\b(with a (client|customer)|delivery|signing|handover|busy on floor)\\b",
        "bulletSummary": "Floor Priority Exit -> Callback Lock",
        "repScript": "Go deliver that car! What time should I ring your desk back—2:00 PM or first thing tomorrow?"
      },
      {
        "id": "obj-coldcall-1792564533106",
        "triggerKey": "?",
        "label": "New Card",
        "title": "PUSHBACK TO A MEETING.",
        "bulletSummary": "THEY PUsh Back to an a meeting still want an email.\n\n",
        "repScript": "You: \"No problem at all. Just so it doesn't disappear into the spam folder again—are you currently sitting at your desk right now?\"\n(If Yes): \"Awesome, let me just confirm I have the spelling right: is it [read out email]? I’ve just hit send on a fresh copy right now. Can you quickly check your inbox or spam folder while I'm on the line just so we know for a fact it came through?\"\nill send it right now. Have a look through that today when you get two minutes. Instead of me calling you again, just reply directly to that email to let me know whether or not you want to jump on a quick call. If I don't hear back by Friday, I'll assume it's not a priority for this quarter and take you off my call list. Fair enough?"
      },
      {
        "id": "obj-coldcall-1792564941195",
        "triggerKey": "?",
        "label": "New Card",
        "title": "NOT A PRIOTY NOW ",
        "bulletSummary": "Summary of how to counter this objection...",
        "repScript": "No problem at all, I appreciate you being upfront with me. Like I said, I know how busy the floor gets.\nWhat I’ll do is release your spot for now, and I'll make a note on your file for when our next intake opens up next month [or next quarter]. Are you okay with me reaching back out to you then to see if anything has changed on your side\nAwesome, I'll check in with you then. Have a great rest of your week, [Name]."
      }
    ]
  },
  "cbf_closer": {
    "blocks": [
      {
        "id": "cbf-closer-c-clarify",
        "phase": 1,
        "phaseName": "C — CLARIFY",
        "section": "C — Clarify: Screen Sync & Denial Removal (Mins 0–2)",
        "type": "rep",
        "speaker": "CBF Closer",
        "text": "Hi [Prospect Name], this is [Rep Name] from Credit Boost Finance. How are you doing today?\n\n[PAUSE — wait for them to respond]\n\nAwesome. I've got your audit file open in front of me right now. Are you near your phone where you can open the secure link I sent you on WhatsApp?\n\n[Wait for confirmation: 'Yes, I have it open']\n\nPerfect. In three seconds, I'm going to unlock your screen so you can see exactly what the banks saw when they turned down your car application. Tell me as soon as your screen updates.\n\n[Wait for prospect: 'Yes, I see it!']\n\nGreat. Keep that screen open in front of you. What you're looking at right now is the exact reason the bank couldn't approve your finance. Let's walk through it together.",
        "cue": "Prospect confirms their screen is updated with the audit report. Do not proceed until they are looking at their own numbers.",
        "stageNote": "Specialist advisor tonality. Eliminate denial by anchoring their eyes on their real data."
      },
      {
        "id": "cbf-closer-l-label",
        "phase": 2,
        "phaseName": "L — LABEL",
        "section": "L — Label: Exposing the 3 Red Flags (Mins 2–5)",
        "type": "rep",
        "speaker": "CBF Closer",
        "text": "When the bank's system looked at your application, it flagged three specific red flags.\n\nLook at the first red box at the top of your screen. That’s your Overdue Accounts. The bank saw [X accounts] where payments were missed or fell behind. Even if you made payments later, the bank’s computer sees an open overdue flag and automatically tags your profile as high risk.\n\nNow look at the second box below it. That's your Bank Statement Record. The computer scans your last 90 days for two things: debit orders that didn't go through, and small quick-cash loans. When a bank sees debit orders bouncing or money going to payday lenders, their system automatically flags it as cash-flow stress.\n\nAnd the third box at the bottom is your Debt-to-Income Balance. Right now, the total amount you owe on your cards and store accounts is eating up too much of your monthly salary. Even though you earn enough money to pay for the car, on paper the bank calculates that adding a car instalment and insurance leaves you with almost zero safety buffer.",
        "cue": "Listen for recognition: 'Yes, that makes sense.' If the prospect launches into a long backstory, execute the 10-Second Compassionate Reset: 'I completely understand life happens, but the bank's computer doesn't read stories—it only reads the numbers.'",
        "stageNote": "Strictly diagnostic ('What' & 'Why'). Never prescribe 'How' yet. Speak in plain human language."
      },
      {
        "id": "cbf-closer-o-overview",
        "phase": 3,
        "phaseName": "O — OVERVIEW",
        "section": "O — Overview: The 2 Fatal DIY Mistakes (Mins 5–6)",
        "type": "rep",
        "speaker": "CBF Closer",
        "text": "Now, most people in your shoes make one of two big mistakes right now:\n\nFirst, they run to two or three other car dealerships hoping another bank will say yes. But every time a dealership submits your name, the banks pull your credit record again. When the system sees four or five declines in one month, your score drops further and the banks lock your profile for six months.\n\nThe second mistake is people try to guess what to pay off. They take their hard-earned cash, pay off an old account, but they don't get the legal clearance letter sent to the credit bureaus. Six months later, the bureau still shows the red flag, and the bank declines them again.\n\nIf you try to fix this by guessing, you burn money and end up stuck without a car for another year.",
        "cue": "Prospect acknowledges: 'I was thinking of going to another dealer' or 'That makes sense.'",
        "stageNote": "Firm, preventative tone. Stop inquiry suicide and unstructured debt payoff."
      },
      {
        "id": "cbf-closer-s-verifygate",
        "phase": 4,
        "phaseName": "S — SELL THE VACATION",
        "section": "S — Sell the Vacation: The Verify Gate & Audit Grant (Mins 6–7)",
        "type": "rep",
        "speaker": "CBF Closer",
        "text": "Now, here is the good news:\n\nOur underwriting team ran your numbers through our system, and your profile is 100% fixable within 90 to 120 days.\n\nBecause your file meets all our legal criteria, you officially qualify for our 100% Money-Back Guarantee Recovery Program.\n\nThat means we take your file directly to the credit bureaus, clear these exact three red flags, and rebuild your profile so that when [Dealership Name] re-submits your application, the bank's system gives an automatic green approval.\n\nLet me show you exactly how the recovery program works and how we protect your money...",
        "cue": "ZERO PAUSE. Pivot directly into the 90-day destination without hanging up or pausing.",
        "stageNote": "High-value scarcity grant. Confirm qualification before laying out the roadmap."
      },
      {
        "id": "cbf-closer-s-roadmap",
        "phase": 4,
        "phaseName": "S — SELL THE VACATION",
        "section": "S — Sell the Vacation: 90–120 Day Destination & SPOA Shield (Mins 7–9)",
        "type": "rep",
        "speaker": "CBF Closer",
        "text": "To get you approved, we don't just give you advice and leave you to do the work. We execute a 10-step recovery roadmap for you.\n\nFirst, we act under a digital Special Power of Attorney. That means our legal compliance team deals directly with the credit bureaus and credit providers on your behalf. You don't have to spend hours on hold or argue with call centers.\n\nSecond, we dispute outdated and unlawful listings, negotiate paid-up clearance certificates, and restructure your profile so the bank's approval algorithm sees you as a prime, low-risk buyer.\n\nAnd third, the moment your file turns green, we notify [Dealership Name] so they can pull your approved car straight onto the delivery floor.",
        "cue": "Prospect responds: 'That would be a huge relief / How do we start?'",
        "stageNote": "Sell the destination and hands-free legal shield. Position SPOA as protection."
      },
      {
        "id": "cbf-closer-e-risktax",
        "phase": 5,
        "phaseName": "E — EXPLAIN AWAY CONCERNS",
        "section": "E — Explain Concerns: 72-Month Subprime Risk Tax Math (Mins 9–11)",
        "type": "rep",
        "speaker": "CBF Closer",
        "text": "Now, look at the interest numbers on your screen for that {{vehicle_price}} vehicle.\n\nRight now, with red flags on your credit, the only places that would even consider you are subprime lenders or rent-to-own schemes charging around {{subprime_rate}} interest.\n\nAt {{subprime_rate}}, you are throwing away {{risk_tax_monthly}} every single month just in interest penalties. That is {{risk_tax_annual}} a year—and over 72 months, that is {{risk_tax_total}} in pure Risk Tax stolen from your family.\n\nOnce we clear your record and get you back to prime bank rates around {{prime_rate}}, you save that entire {{risk_tax_monthly}} every month.\n\nSo fixing your credit isn't an expense—it literally puts {{risk_tax_annual}} back in your bank account every year.",
        "cue": "Prospect reacts to the numbers: 'That is crazy / I didn't realize it was that much.'",
        "stageNote": "Anchors the live Risk Tax calculator numbers. Contrast R499/R799 fee against R24,000/yr lost interest."
      },
      {
        "id": "cbf-closer-e-guarantee",
        "phase": 5,
        "phaseName": "E — EXPLAIN AWAY CONCERNS",
        "section": "E — Explain Concerns: 100% Guarantee & 4 Golden Rules (Mins 11–13)",
        "type": "rep",
        "speaker": "CBF Closer",
        "text": "Because we know our system works, we take on 100% of the risk.\n\nWe give you a written 100% Money-Back Guarantee. If we don't improve your profile and get you bank-ready within our agreed timeline, you get every single cent of your money back. No arguments.\n\nAll we ask is that you follow four simple golden rules while we do the heavy lifting:\n1. Don't apply for any new credit or store cards while we work.\n2. Pay your existing current accounts on time every month.\n3. Don't gamble or bounce debit orders on your bank account.\n4. Respond when our legal team requests a quick signature or clearance proof.\n\nAs long as you do your part, we guarantee the result.",
        "cue": "Prospect agrees: 'I can definitely do that / That sounds fair.'",
        "stageNote": "Frame guarantee as a partnership. 4 rules protect our underwriting integrity."
      },
      {
        "id": "cbf-closer-r-activation",
        "phase": 6,
        "phaseName": "R — REINFORCE DECISION",
        "section": "R — Reinforce Decision: PayFast Activation & Digital SPOA Lock (Mins 13–15)",
        "type": "rep",
        "speaker": "CBF Closer",
        "text": "Awesome. To activate your file and start your legal bureau filings today, there is a one-time activation fee of R499 [or R799 for Tier 2].\n\nI've just popped the secure PayFast link onto your WhatsApp. You can do an instant EFT or card payment safely right now while I'm on the line.\n\nAs soon as that processes, the digital Special Power of Attorney will open up for you to sign with your finger in 10 seconds.\n\nOnce that's signed, our legal team opens your case within 24 hours, and I'll send an official update to the sales team at [Dealership Name] to reserve that vehicle spot for you.\n\nGo ahead and tap that link on your screen now—I'll wait right here while it confirms.",
        "cue": "Stay on the line while PayFast checkout and digital SPOA signature complete.",
        "stageNote": "Calm, matter-of-fact tonality. Never hang up before payment and SPOA signature confirm."
      }
    ],
    "objections": [
      {
        "id": "obj-cbf-fee",
        "title": "Why is there an activation fee today?",
        "triggerKey": "A",
        "regexPattern": "\\b(activation fee|pay today|why pay now|r499|r799|upfront|free service)\\b",
        "bulletSummary": "R499/R799 Activation vs R24,000 Annual Risk Tax Bleed",
        "repScript": "The R499 activation fee covers your forensic legal audits and covers the costs of our compliance team filing direct legal disputes with the bureaus under your Power of Attorney. Remember, waiting or going to a subprime lender burns over R1,500 every single month in penalty interest. Paying R499 once protects you under our 100% Money-Back Guarantee and saves you over R18,000 a year."
      },
      {
        "id": "obj-cbf-guarantee",
        "title": "Can you guarantee I get approved?",
        "triggerKey": "G",
        "regexPattern": "\\b(guarantee|guaranteed|promise|100%|sure|definitely|certain)\\b",
        "bulletSummary": "100% Money-Back Guarantee on Algorithmic Bank Readiness",
        "repScript": "No legitimate service can illegally guarantee what a bank will decide, because the banks make the final lending call. What we DO guarantee is your result with our 100% Money-Back Guarantee: if our legal team does not clean your red flags and bring your file into green bank-ready status within 90 to 120 days, we refund every single cent you paid us."
      },
      {
        "id": "obj-cbf-dealer",
        "title": "Can't I just try another dealership?",
        "triggerKey": "D",
        "regexPattern": "\\b(another dealership|other dealer|try somewhere else|another lot|apply elsewhere)\\b",
        "bulletSummary": "Signio Inquiry Lock — Multiple Declines Freeze Profile for 6 Months",
        "repScript": "That is the quickest way to get locked out of vehicle finance for six months. In South Africa, all major dealerships submit applications through the same banking systems. When the banks see 3 or 4 declines in a couple of weeks, their algorithm flags you for credit seeking and locks your profile. Fixing the data with us first ensures your next application is an automatic approval."
      },
      {
        "id": "obj-cbf-blacklisted",
        "title": "I'm blacklisted / bad credit",
        "triggerKey": "B",
        "regexPattern": "\\b(blacklisted|bad credit|adverse|default|judgment|arrears|low score)\\b",
        "bulletSummary": "Adverse Listing Rehabilitation vs Permanent Brand",
        "repScript": "That is exactly why [Dealership Name] referred you to Credit Boost Finance! Over 80% of our clients were declined for adverse listings or defaults. Being 'blacklisted' just means there is negative data sitting on your bureau file. Under the National Credit Act, you have the legal right to dispute outdated listings, settle accounts with formal clearance certificates, and clear your record."
      },
      {
        "id": "obj-cbf-scam",
        "title": "Burnt before / tried other agencies",
        "triggerKey": "S",
        "regexPattern": "\\b(scam|scammed|burnt|fraud|tried before|other company|agencies|fly by night)\\b",
        "bulletSummary": "Direct Dealership Referral Partner & Written Money-Back Guarantee",
        "repScript": "I completely understand why you're cautious—there are fly-by-night operators who take people's money and disappear. That is why [Dealership Name] directly partners with us and referred you to our deal desk. It's also why we back our work with a written 100% Money-Back Guarantee and an official digital Power of Attorney registered with our legal team."
      },
      {
        "id": "obj-cbf-timeline",
        "title": "How long will this take?",
        "triggerKey": "T",
        "regexPattern": "\\b(how long|time|timeline|urgent|need car now|today|fast|waiting)\\b",
        "bulletSummary": "90–120 Days Legal Resolution vs Years of Rejections",
        "repScript": "By law, the credit bureaus have 20 business days to respond to formal legal disputes. Most of our clients have their first major red flags cleared within 60 days, and reach full bank-ready status within 90 to 120 days. We start drafting your dispute notices within 24 hours of receiving your signed SPOA."
      }
    ],
    "failBranches": [
      {
        "id": "fail-cbf-unsalvageable",
        "title": "Path B: Unsalvageable (>12 Mos)",
        "triggerKey": "K3",
        "bulletSummary": "Severe Arrears & DTI > 12 Mos — Compassionate exit & Co-buyer pivot back to dealer",
        "repScript": "Look [Prospect Name], our underwriting team finished reviewing your full audit, and I want to be 100% transparent with you so we never waste your money. Because we offer a 100% Money-Back Guarantee, we only take on clients we know we can get bank-ready within 90 to 120 days.\n\nWith your current arrears and salary balance, clearing this profile solo would take between 12 and 18 months of aggressive repayments. Charging you our fee wouldn't be fair to you.\n\nWhat we ARE doing is giving you free access to our Safe Spend Budget Reset guide so you can start clearing those accounts yourself. And if you have a spouse, partner, or family member who earns R11,000+ with clean credit, let us know and we can submit them as a co-buyer directly to [Dealership Name] to get the car today."
      },
      {
        "id": "fail-cbf-debtreview",
        "title": "Active Debt Review / Admin",
        "triggerKey": "K2",
        "bulletSummary": "Statutory Legal Lock on ID — Banks are legally barred from granting vehicle finance under NCA",
        "repScript": "I see. Look [Prospect Name], I need to be completely honest with you: under the National Credit Act, as long as you have an active Debt Review or Administration notice attached to your ID number, no registered bank or vehicle finance institution in South Africa is legally allowed to approve financing for you.\n\nAny company promising they can get you car finance while under debt review is misleading you. The only way to buy a vehicle is to first receive a formal clearance certificate from your debt counsellor. For now, we cannot take on your file, but we recommend you focus on completing that clearance before applying again."
      },
      {
        "id": "fail-cbf-income",
        "title": "Income Under R11,000 Net",
        "triggerKey": "K1",
        "bulletSummary": "NCA Bank Affordability Rule — Cannot legally approve solo. Pivot to co-buyer or cheaper car.",
        "repScript": "Look, [Prospect Name], I want to be 100% straight with you so we don't waste your time. The banks have very strict affordability rules. When they calculate your risk, they look at basic living costs like rent and groceries. Once you add a car payment and insurance on top of that, if you take home under R11,000, the bank's system legally flags it as too high risk and automatically declines it.\n\nRight now, our program wouldn't be able to get you approved on your own with that take-home pay. Your best option right now is to either look at a much cheaper car, or speak to [Dealership Name] about putting a co-buyer on the application with you who earns a bit more."
      },
      {
        "id": "fail-cbf-grossdiscrepancy",
        "title": "Gross vs. Net Discrepancy",
        "triggerKey": "K4",
        "bulletSummary": "Net pay into bank is less than reported on form — Banks read single-account net deposit.",
        "repScript": "I see what happened. On the form you put down R[X], but your bank statement shows that after deductions, medical aid, and tax, your actual take-home deposit is lower. The bank's credit algorithm only reads the single net deposit hitting your account, not your gross salary. Because of that, the bank's affordability calculation drops below their lending threshold. Let's look at having a co-buyer join your application to bridge that gap."
      }
    ]
  },
  "cbf_screening": {
    "blocks": [
      {
        "id": "cbf-scr-greeting",
        "phase": 1,
        "phaseName": "STAGE 1: GREETING & ATTRIBUTION HOOK",
        "section": "Screening · Beat 1: The Attribution Hook (First 15 Seconds)",
        "type": "rep",
        "speaker": "CBF Rep",
        "text": "Hi [Prospect Name], this is [Rep Name] from Credit Boost Finance. How are you doing today?\n\n[PAUSE — wait for them to respond: 'I'm good, and you?']\n\nI'm good, thanks! I'm calling because I see you filled out a form with us after getting turned down for financing on a vehicle at [Dealership Name]. I'm reaching out to see if we can help you get that car approved.",
        "cue": "Wait for prospect confirmation before proceeding.",
        "stageNote": "Warm, clear attribution. Let them know we called because of their dealership application."
      },
      {
        "id": "cbf-scr-filter",
        "phase": 2,
        "phaseName": "STAGE 2: COMPLIANCE & HONESTY FILTER",
        "section": "Screening · Beat 2: The Honesty & Compliance Sieve (15 to 60 Seconds)",
        "type": "rep",
        "speaker": "CBF Rep",
        "text": "Just before we start, please note that this call is recorded for quality and assurance purposes.\n\nI just want to verify some of the information you sent through on the form to make sure our numbers are right.\n\nOn the form, you put down that you take home around R[X] a month. Is that the exact amount that hits your bank account after all deductions and tax, or is that before tax?\n\n[IF BEFORE TAX OR UNDER R11,000 NET: Trigger Fail Branch K1 — Income Under R11k]\n\n[IF R11,000+ NET:]\nAnd are you currently under Debt Review, administration, or anything like that where a court or debt counsellor handles your accounts?\n\n[IF YES: Trigger Fail Branch K2 — Active Debt Review]",
        "cue": "Verify exact net take-home deposit into bank. If <R11k or Debt Review, deploy Fail Branch K1 or K2 immediately.",
        "stageNote": "Hard sieve. Do not send upload link or waste tokens if they fail net income or debt review."
      },
      {
        "id": "cbf-scr-clarity",
        "phase": 3,
        "phaseName": "STAGE 3: DEALERSHIP VS. BANK CLARITY",
        "section": "Screening · Beat 3: De-escalating Anxiety (60 to 120 Seconds)",
        "type": "rep",
        "speaker": "CBF Rep",
        "text": "Now, I want you to understand one thing: it wasn't [Dealership Name] that turned you down. The dealership wanted to hand you the keys today! It was the bank that declined your finance.\n\nTo fix this, we need to look at exactly what the banks saw when they ran your application.\n\nThe banks look at two main things:\nFirst, your credit report. They want to see: do you owe anyone else money, and how do you pay that person back? Are you paying on time, or are there late payments?\n\nSecond, your 3-month bank statement. They want to see: how do you manage your money day-to-day? Are debit orders bouncing, or do you have too many small loans eating up your cash?\n\nWe don't care where you buy your groceries or what you spend on the weekends—we only look at the numbers the bank's system is using against you.",
        "cue": "Prospect relieves tension: 'Okay, I understand.'",
        "stageNote": "Protect dealership relationship. Reframe statements away from grocery/lifestyle judgment."
      },
      {
        "id": "cbf-scr-instructions",
        "phase": 4,
        "phaseName": "STAGE 4: FREE AUDIT & EXPERIAN REPORT INSTRUCTIONS",
        "section": "Screening · Beat 4: 60-Minute Upload Commitment (120 to 180 Seconds)",
        "type": "rep",
        "speaker": "CBF Rep",
        "text": "So what we're going to do is give you a free audit. We'll run your documents through the same system the banks use so we can pinpoint the exact reasons you got declined, and see if you qualify for our 90-day recovery program.\n\nTo do that, we just need two things from you:\n1. Your latest 3 months' bank statements in PDF format from your banking app.\n2. Your free credit report from Experian. If you haven't downloaded it before, it's very easy: you just go to experian.co.za on your phone, sign up for free, and download your report. It takes less than 2 minutes.\n\nAre you near your phone right now? Great—I'm sending you a WhatsApp message right now with the secure link where you can upload those two PDFs, along with a quick guide on getting that Experian report.\n\nCan you drop those two PDFs into that link within the next 60 minutes so our underwriting team can run your free audit today?",
        "cue": "Prospect commits: 'Yes, I will upload them within 60 minutes.'",
        "stageNote": "Hard 60-minute deadline commitment. Only send WhatsApp link if they passed Beats 1 & 2."
      }
    ],
    "objections": [
      {
        "id": "obj-scr-statements",
        "title": "Why do you need my bank statements?",
        "triggerKey": "B",
        "regexPattern": "\\b(bank statement|privacy|why statements|sensitive|personal account)\\b",
        "bulletSummary": "Cash-Flow & Debit Order Scan — We Don't Care About Groceries",
        "repScript": "I completely understand your caution. The reason the banks declined your vehicle finance is almost always hidden in the bank statements—like debit orders bouncing or micro-loans draining cash. We don't care where you buy groceries or how you spend your weekends; our system only scans the raw risk numbers the banks used against you so we know how to fix them."
      },
      {
        "id": "obj-scr-scam",
        "title": "Who is Credit Boost Finance? Is this a scam?",
        "triggerKey": "S",
        "regexPattern": "\\b(who are you|scam|is this legit|fraud|dealer partner)\\b",
        "bulletSummary": "Official Pre-Underwriting Partner for [Dealership Name]",
        "repScript": "We are Credit Boost Finance—we are the dedicated pre-underwriting vehicle recovery desk that works directly with [Dealership Name]. When a buyer gets turned down by the banks, the dealership sends their file to us so we can audit the profile, clear the credit red flags, and get the deal re-submitted for full bank approval."
      },
      {
        "id": "obj-scr-busy",
        "title": "I'm busy / at work right now",
        "triggerKey": "T",
        "regexPattern": "\\b(busy|at work|driving|call later|no time)\\b",
        "bulletSummary": "60-Second WhatsApp Drop — Reserve Free Audit Spot",
        "repScript": "No problem at all, I know you're busy! I’m popping the secure link onto your WhatsApp right now. All you need to do is download your free Experian report and 3 months' bank statements from your banking app, and drop them in the link today so our underwriting desk can run your free audit before our intake closes."
      },
      {
        "id": "obj-scr-dealer",
        "title": "Didn't the dealership already decline me?",
        "triggerKey": "D",
        "regexPattern": "\\b(dealer declined|turned down already|already rejected)\\b",
        "bulletSummary": "The Bank Declined, Not The Dealership",
        "repScript": "The dealership actually wanted to hand you the keys! It was the bank's automated algorithm that declined your finance. That's why the dealership sent your details to us—we fix the exact data points the bank rejected so you can go back to [Dealership Name] and drive off in your car."
      }
    ],
    "failBranches": [
      {
        "id": "fail-scr-income",
        "title": "Income Under R11,000 Net Knockout",
        "triggerKey": "K1",
        "bulletSummary": "NCA Bank Affordability Rule — Cannot legally approve solo. Pivot to co-buyer or cheaper car.",
        "repScript": "Look, [Prospect Name], I want to be 100% straight with you so we don't waste your time. The banks have very strict affordability rules. When they calculate your risk, they look at basic living costs like rent and groceries. Once you add a car payment and insurance on top of that, if you take home under R11,000, the bank's system legally flags it as too high risk and automatically declines it.\n\nRight now, our program wouldn't be able to get you approved on your own with that take-home pay. Your best option right now is to either look at a much cheaper car, or speak to [Dealership Name] about putting a co-buyer on the application with you who earns a bit more."
      },
      {
        "id": "fail-scr-debtreview",
        "title": "Active Debt Review Knockout",
        "triggerKey": "K2",
        "bulletSummary": "Statutory Legal Lock on ID — Banks are legally barred from granting vehicle finance under NCA",
        "repScript": "I see. Look [Prospect Name], I need to be completely honest with you: under the National Credit Act, as long as you have an active Debt Review or Administration notice attached to your ID number, no registered bank or vehicle finance institution in South Africa is legally allowed to approve financing for you.\n\nAny company promising they can get you car finance while under debt review is misleading you. The only way to buy a vehicle is to first receive a formal clearance certificate from your debt counsellor. For now, we cannot take on your file, but we recommend you focus on completing that clearance before applying again."
      }
    ]
  },
  "cbf_offramp": {
    "blocks": [
      {
        "id": "cbf-offramp-diagnosis",
        "phase": 1,
        "phaseName": "STAGE 1: THE HONEST NCA AFFORDABILITY DIAGNOSIS",
        "section": "Off-Ramp · Beat 1: Protecting Their Money (0 to 30 Seconds)",
        "type": "rep",
        "speaker": "CBF Rep",
        "text": "Look [Prospect Name], I want to be 100% straight with you so we don't waste your time or your hard-earned money.\n\nUnder South African credit regulations and bank lending rules, when the banks look at basic living costs plus a car instalment and insurance, your current numbers legally trigger an automatic decline.\n\nBecause we only take on clients under our 100% Money-Back Guarantee when we know we can get them bank-approved in 90 to 120 days, taking your money today would not be fair to you.",
        "cue": "Prospect appreciates the honesty: 'Thank you for being upfront.'",
        "stageNote": "Zero sales pitch. High integrity positioning. Protects company reputation."
      },
      {
        "id": "cbf-offramp-cobuyer",
        "phase": 2,
        "phaseName": "STAGE 2: FREE BUDGET RESET & CO-BUYER PIVOT",
        "section": "Off-Ramp · Beat 2: Safe Spend Guide & Dealership Co-Buyer (30 to 60 Seconds)",
        "type": "rep",
        "speaker": "CBF Rep",
        "text": "Here is the best way for you to move forward right now:\n\nFirst, we are going to unlock our free Safe Spend Budget Reset guide on your profile. It shows you step-by-step how to pay down those small accounts and boost your score over the next 6 to 12 months for free.\n\nSecond, if you need that vehicle immediately, the fastest solution is to speak to the team at [Dealership Name] about adding a co-buyer—like a spouse, partner, or family member who earns R11,000+ with clean credit—to the application.\n\nI will make a note on your file for [Dealership Name] so they know the situation. We really appreciate your time, [Prospect Name], and wish you the best of luck!",
        "cue": "Polite close. End call. Do NOT send any paid program or activation links.",
        "stageNote": "Graceful exit. Pushes co-buyer deal back to partner dealership F&I."
      }
    ],
    "objections": [
      {
        "id": "obj-off-why",
        "title": "Why can't you help me if I pay you?",
        "triggerKey": "W",
        "regexPattern": "\\b(why can't you help|take my money|i will pay|let me try)\\b",
        "bulletSummary": "100% Money-Back Guarantee Integrity",
        "repScript": "Because we offer a 100% Money-Back Guarantee, we only accept clients when our data proves we can get them bank-approved within 90 to 120 days. If your current debt-to-income or arrears requires 12 to 18 months, taking your money would be unethical. We'd rather give you our free budget guide and help you do it at zero cost."
      },
      {
        "id": "obj-off-dealer",
        "title": "Will the dealership hold the car for me?",
        "triggerKey": "D",
        "regexPattern": "\\b(hold the car|keep the car|reserve car|dealership hold)\\b",
        "bulletSummary": "Co-Buyer is the Only Immediate Hold Mechanism",
        "repScript": "Dealerships cannot hold floor stock without an approved finance application. The fastest way to reserve that exact car is to put a qualified co-buyer—like a spouse or partner—on the contract today. I will notify [Dealership Name]'s sales team so they can explore that co-buyer option with you immediately."
      }
    ],
    "failBranches": []
  },
  "cbfleads": {
    "blocks": [
      {
        "id": "cbf-closer-c-clarify",
        "phase": 1,
        "phaseName": "C — CLARIFY",
        "section": "C — Clarify: Screen Sync & Denial Removal (Mins 0–2)",
        "type": "rep",
        "speaker": "CBF Closer",
        "text": "Hi [Prospect Name], this is [Rep Name] from Credit Boost Finance. How are you doing today?\n\n[PAUSE — wait for them to respond]\n\nAwesome. I've got your audit file open in front of me right now. Are you near your phone where you can open the secure link I sent you on WhatsApp?\n\n[Wait for confirmation: 'Yes, I have it open']\n\nPerfect. In three seconds, I'm going to unlock your screen so you can see exactly what the banks saw when they turned down your car application. Tell me as soon as your screen updates.\n\n[Wait for prospect: 'Yes, I see it!']\n\nGreat. Keep that screen open in front of you. What you're looking at right now is the exact reason the bank couldn't approve your finance. Let's walk through it together.",
        "cue": "Prospect confirms their screen is updated with the audit report. Do not proceed until they are looking at their own numbers.",
        "stageNote": "Specialist advisor tonality. Eliminate denial by anchoring their eyes on their real data."
      },
      {
        "id": "cbf-closer-l-label",
        "phase": 2,
        "phaseName": "L — LABEL",
        "section": "L — Label: Exposing the 3 Red Flags (Mins 2–5)",
        "type": "rep",
        "speaker": "CBF Closer",
        "text": "When the bank's system looked at your application, it flagged three specific red flags.\n\nLook at the first red box at the top of your screen. That’s your Overdue Accounts. The bank saw [X accounts] where payments were missed or fell behind. Even if you made payments later, the bank’s computer sees an open overdue flag and automatically tags your profile as high risk.\n\nNow look at the second box below it. That's your Bank Statement Record. The computer scans your last 90 days for two things: debit orders that didn't go through, and small quick-cash loans. When a bank sees debit orders bouncing or money going to payday lenders, their system automatically flags it as cash-flow stress.\n\nAnd the third box at the bottom is your Debt-to-Income Balance. Right now, the total amount you owe on your cards and store accounts is eating up too much of your monthly salary. Even though you earn enough money to pay for the car, on paper the bank calculates that adding a car instalment and insurance leaves you with almost zero safety buffer.",
        "cue": "Listen for recognition: 'Yes, that makes sense.' If the prospect launches into a long backstory, execute the 10-Second Compassionate Reset: 'I completely understand life happens, but the bank's computer doesn't read stories—it only reads the numbers.'",
        "stageNote": "Strictly diagnostic ('What' & 'Why'). Never prescribe 'How' yet. Speak in plain human language."
      },
      {
        "id": "cbf-closer-o-overview",
        "phase": 3,
        "phaseName": "O — OVERVIEW",
        "section": "O — Overview: The 2 Fatal DIY Mistakes (Mins 5–6)",
        "type": "rep",
        "speaker": "CBF Closer",
        "text": "Now, most people in your shoes make one of two big mistakes right now:\n\nFirst, they run to two or three other car dealerships hoping another bank will say yes. But every time a dealership submits your name, the banks pull your credit record again. When the system sees four or five declines in one month, your score drops further and the banks lock your profile for six months.\n\nThe second mistake is people try to guess what to pay off. They take their hard-earned cash, pay off an old account, but they don't get the legal clearance letter sent to the credit bureaus. Six months later, the bureau still shows the red flag, and the bank declines them again.\n\nIf you try to fix this by guessing, you burn money and end up stuck without a car for another year.",
        "cue": "Prospect acknowledges: 'I was thinking of going to another dealer' or 'That makes sense.'",
        "stageNote": "Firm, preventative tone. Stop inquiry suicide and unstructured debt payoff."
      },
      {
        "id": "cbf-closer-s-verifygate",
        "phase": 4,
        "phaseName": "S — SELL THE VACATION",
        "section": "S — Sell the Vacation: The Verify Gate & Audit Grant (Mins 6–7)",
        "type": "rep",
        "speaker": "CBF Closer",
        "text": "Now, here is the good news:\n\nOur underwriting team ran your numbers through our system, and your profile is 100% fixable within 90 to 120 days.\n\nBecause your file meets all our legal criteria, you officially qualify for our 100% Money-Back Guarantee Recovery Program.\n\nThat means we take your file directly to the credit bureaus, clear these exact three red flags, and rebuild your profile so that when [Dealership Name] re-submits your application, the bank's system gives an automatic green approval.\n\nLet me show you exactly how the recovery program works and how we protect your money...",
        "cue": "ZERO PAUSE. Pivot directly into the 90-day destination without hanging up or pausing.",
        "stageNote": "High-value scarcity grant. Confirm qualification before laying out the roadmap."
      },
      {
        "id": "cbf-closer-s-roadmap",
        "phase": 4,
        "phaseName": "S — SELL THE VACATION",
        "section": "S — Sell the Vacation: 90–120 Day Destination & SPOA Shield (Mins 7–9)",
        "type": "rep",
        "speaker": "CBF Closer",
        "text": "To get you approved, we don't just give you advice and leave you to do the work. We execute a 10-step recovery roadmap for you.\n\nFirst, we act under a digital Special Power of Attorney. That means our legal compliance team deals directly with the credit bureaus and credit providers on your behalf. You don't have to spend hours on hold or argue with call centers.\n\nSecond, we dispute outdated and unlawful listings, negotiate paid-up clearance certificates, and restructure your profile so the bank's approval algorithm sees you as a prime, low-risk buyer.\n\nAnd third, the moment your file turns green, we notify [Dealership Name] so they can pull your approved car straight onto the delivery floor.",
        "cue": "Prospect responds: 'That would be a huge relief / How do we start?'",
        "stageNote": "Sell the destination and hands-free legal shield. Position SPOA as protection."
      },
      {
        "id": "cbf-closer-e-risktax",
        "phase": 5,
        "phaseName": "E — EXPLAIN AWAY CONCERNS",
        "section": "E — Explain Concerns: 72-Month Subprime Risk Tax Math (Mins 9–11)",
        "type": "rep",
        "speaker": "CBF Closer",
        "text": "Now, look at the interest numbers on your screen for that {{vehicle_price}} vehicle.\n\nRight now, with red flags on your credit, the only places that would even consider you are subprime lenders or rent-to-own schemes charging around {{subprime_rate}} interest.\n\nAt {{subprime_rate}}, you are throwing away {{risk_tax_monthly}} every single month just in interest penalties. That is {{risk_tax_annual}} a year—and over 72 months, that is {{risk_tax_total}} in pure Risk Tax stolen from your family.\n\nOnce we clear your record and get you back to prime bank rates around {{prime_rate}}, you save that entire {{risk_tax_monthly}} every month.\n\nSo fixing your credit isn't an expense—it literally puts {{risk_tax_annual}} back in your bank account every year.",
        "cue": "Prospect reacts to the numbers: 'That is crazy / I didn't realize it was that much.'",
        "stageNote": "Anchors the live Risk Tax calculator numbers. Contrast R499/R799 fee against R24,000/yr lost interest."
      },
      {
        "id": "cbf-closer-e-guarantee",
        "phase": 5,
        "phaseName": "E — EXPLAIN AWAY CONCERNS",
        "section": "E — Explain Concerns: 100% Guarantee & 4 Golden Rules (Mins 11–13)",
        "type": "rep",
        "speaker": "CBF Closer",
        "text": "Because we know our system works, we take on 100% of the risk.\n\nWe give you a written 100% Money-Back Guarantee. If we don't improve your profile and get you bank-ready within our agreed timeline, you get every single cent of your money back. No arguments.\n\nAll we ask is that you follow four simple golden rules while we do the heavy lifting:\n1. Don't apply for any new credit or store cards while we work.\n2. Pay your existing current accounts on time every month.\n3. Don't gamble or bounce debit orders on your bank account.\n4. Respond when our legal team requests a quick signature or clearance proof.\n\nAs long as you do your part, we guarantee the result.",
        "cue": "Prospect agrees: 'I can definitely do that / That sounds fair.'",
        "stageNote": "Frame guarantee as a partnership. 4 rules protect our underwriting integrity."
      },
      {
        "id": "cbf-closer-r-activation",
        "phase": 6,
        "phaseName": "R — REINFORCE DECISION",
        "section": "R — Reinforce Decision: PayFast Activation & Digital SPOA Lock (Mins 13–15)",
        "type": "rep",
        "speaker": "CBF Closer",
        "text": "Awesome. To activate your file and start your legal bureau filings today, there is a one-time activation fee of R499 [or R799 for Tier 2].\n\nI've just popped the secure PayFast link onto your WhatsApp. You can do an instant EFT or card payment safely right now while I'm on the line.\n\nAs soon as that processes, the digital Special Power of Attorney will open up for you to sign with your finger in 10 seconds.\n\nOnce that's signed, our legal team opens your case within 24 hours, and I'll send an official update to the sales team at [Dealership Name] to reserve that vehicle spot for you.\n\nGo ahead and tap that link on your screen now—I'll wait right here while it confirms.",
        "cue": "Stay on the line while PayFast checkout and digital SPOA signature complete.",
        "stageNote": "Calm, matter-of-fact tonality. Never hang up before payment and SPOA signature confirm."
      }
    ],
    "objections": [
      {
        "id": "obj-cbf-fee",
        "title": "Why is there an activation fee today?",
        "triggerKey": "A",
        "regexPattern": "\\b(activation fee|pay today|why pay now|r499|r799|upfront|free service)\\b",
        "bulletSummary": "R499/R799 Activation vs R24,000 Annual Risk Tax Bleed",
        "repScript": "The R499 activation fee covers your forensic legal audits and covers the costs of our compliance team filing direct legal disputes with the bureaus under your Power of Attorney. Remember, waiting or going to a subprime lender burns over R1,500 every single month in penalty interest. Paying R499 once protects you under our 100% Money-Back Guarantee and saves you over R18,000 a year."
      },
      {
        "id": "obj-cbf-guarantee",
        "title": "Can you guarantee I get approved?",
        "triggerKey": "G",
        "regexPattern": "\\b(guarantee|guaranteed|promise|100%|sure|definitely|certain)\\b",
        "bulletSummary": "100% Money-Back Guarantee on Algorithmic Bank Readiness",
        "repScript": "No legitimate service can illegally guarantee what a bank will decide, because the banks make the final lending call. What we DO guarantee is your result with our 100% Money-Back Guarantee: if our legal team does not clean your red flags and bring your file into green bank-ready status within 90 to 120 days, we refund every single cent you paid us."
      },
      {
        "id": "obj-cbf-dealer",
        "title": "Can't I just try another dealership?",
        "triggerKey": "D",
        "regexPattern": "\\b(another dealership|other dealer|try somewhere else|another lot|apply elsewhere)\\b",
        "bulletSummary": "Signio Inquiry Lock — Multiple Declines Freeze Profile for 6 Months",
        "repScript": "That is the quickest way to get locked out of vehicle finance for six months. In South Africa, all major dealerships submit applications through the same banking systems. When the banks see 3 or 4 declines in a couple of weeks, their algorithm flags you for credit seeking and locks your profile. Fixing the data with us first ensures your next application is an automatic approval."
      },
      {
        "id": "obj-cbf-blacklisted",
        "title": "I'm blacklisted / bad credit",
        "triggerKey": "B",
        "regexPattern": "\\b(blacklisted|bad credit|adverse|default|judgment|arrears|low score)\\b",
        "bulletSummary": "Adverse Listing Rehabilitation vs Permanent Brand",
        "repScript": "That is exactly why [Dealership Name] referred you to Credit Boost Finance! Over 80% of our clients were declined for adverse listings or defaults. Being 'blacklisted' just means there is negative data sitting on your bureau file. Under the National Credit Act, you have the legal right to dispute outdated listings, settle accounts with formal clearance certificates, and clear your record."
      },
      {
        "id": "obj-cbf-scam",
        "title": "Burnt before / tried other agencies",
        "triggerKey": "S",
        "regexPattern": "\\b(scam|scammed|burnt|fraud|tried before|other company|agencies|fly by night)\\b",
        "bulletSummary": "Direct Dealership Referral Partner & Written Money-Back Guarantee",
        "repScript": "I completely understand why you're cautious—there are fly-by-night operators who take people's money and disappear. That is why [Dealership Name] directly partners with us and referred you to our deal desk. It's also why we back our work with a written 100% Money-Back Guarantee and an official digital Power of Attorney registered with our legal team."
      },
      {
        "id": "obj-cbf-timeline",
        "title": "How long will this take?",
        "triggerKey": "T",
        "regexPattern": "\\b(how long|time|timeline|urgent|need car now|today|fast|waiting)\\b",
        "bulletSummary": "90–120 Days Legal Resolution vs Years of Rejections",
        "repScript": "By law, the credit bureaus have 20 business days to respond to formal legal disputes. Most of our clients have their first major red flags cleared within 60 days, and reach full bank-ready status within 90 to 120 days. We start drafting your dispute notices within 24 hours of receiving your signed SPOA."
      }
    ],
    "failBranches": [
      {
        "id": "fail-cbf-unsalvageable",
        "title": "Path B: Unsalvageable (>12 Mos)",
        "triggerKey": "K3",
        "bulletSummary": "Severe Arrears & DTI > 12 Mos — Compassionate exit & Co-buyer pivot back to dealer",
        "repScript": "Look [Prospect Name], our underwriting team finished reviewing your full audit, and I want to be 100% transparent with you so we never waste your money. Because we offer a 100% Money-Back Guarantee, we only take on clients we know we can get bank-ready within 90 to 120 days.\n\nWith your current arrears and salary balance, clearing this profile solo would take between 12 and 18 months of aggressive repayments. Charging you our fee wouldn't be fair to you.\n\nWhat we ARE doing is giving you free access to our Safe Spend Budget Reset guide so you can start clearing those accounts yourself. And if you have a spouse, partner, or family member who earns R11,000+ with clean credit, let us know and we can submit them as a co-buyer directly to [Dealership Name] to get the car today."
      },
      {
        "id": "fail-cbf-debtreview",
        "title": "Active Debt Review / Admin",
        "triggerKey": "K2",
        "bulletSummary": "Statutory Legal Lock on ID — Banks are legally barred from granting vehicle finance under NCA",
        "repScript": "I see. Look [Prospect Name], I need to be completely honest with you: under the National Credit Act, as long as you have an active Debt Review or Administration notice attached to your ID number, no registered bank or vehicle finance institution in South Africa is legally allowed to approve financing for you.\n\nAny company promising they can get you car finance while under debt review is misleading you. The only way to buy a vehicle is to first receive a formal clearance certificate from your debt counsellor. For now, we cannot take on your file, but we recommend you focus on completing that clearance before applying again."
      },
      {
        "id": "fail-cbf-income",
        "title": "Income Under R11,000 Net",
        "triggerKey": "K1",
        "bulletSummary": "NCA Bank Affordability Rule — Cannot legally approve solo. Pivot to co-buyer or cheaper car.",
        "repScript": "Look, [Prospect Name], I want to be 100% straight with you so we don't waste your time. The banks have very strict affordability rules. When they calculate your risk, they look at basic living costs like rent and groceries. Once you add a car payment and insurance on top of that, if you take home under R11,000, the bank's system legally flags it as too high risk and automatically declines it.\n\nRight now, our program wouldn't be able to get you approved on your own with that take-home pay. Your best option right now is to either look at a much cheaper car, or speak to [Dealership Name] about putting a co-buyer on the application with you who earns a bit more."
      },
      {
        "id": "fail-cbf-grossdiscrepancy",
        "title": "Gross vs. Net Discrepancy",
        "triggerKey": "K4",
        "bulletSummary": "Net pay into bank is less than reported on form — Banks read single-account net deposit.",
        "repScript": "I see what happened. On the form you put down R[X], but your bank statement shows that after deductions, medical aid, and tax, your actual take-home deposit is lower. The bank's credit algorithm only reads the single net deposit hitting your account, not your gross salary. Because of that, the bank's affordability calculation drops below their lending threshold. Let's look at having a co-buyer join your application to bridge that gap."
      }
    ]
  },
  "precall": {
    "title": "PRE-SESSION MENTAL RITUAL // COLD CALL OPERATOR",
    "subtitle": "Trading psychology applied to cold outreach: Detach from the outcome. Execute the system.",
    "identity": {
      "headline": "1. THE OPERATOR IDENTITY (THE MISSION)",
      "coreTruth": "You are not a telemarketer begging for minutes. You are an institutional Deal Desk partner rescuing R500,000/month in gross profit bleed for car dealerships.",
      "zeroStakes": "The Zero-Stakes Reframe: You have already lost the sale before you pick up the phone. You cannot lose what you do not have. Every conversation is house money."
    },
    "bellCurve": {
      "headline": "2. THE STATISTICAL BELL CURVE (WHAT YOU WILL ENCOUNTER)",
      "tiers": [
        {
          "name": "The Noise",
          "percent": "30%",
          "color": "#94A3B8",
          "behavior": "Dead numbers, carrier disconnects, voicemails, gatekeeper holds.",
          "mindset": "Pure operational friction. Log 'N/A' and advance immediately. Zero emotion."
        },
        {
          "name": "The Mismatch",
          "percent": "20%",
          "color": "#F59E0B",
          "behavior": "Cash-only dealerships, B2B trade wholesalers, buy-only desks.",
          "mindset": "Fast disqualification in <15 seconds. Wish them well and save your energy."
        },
        {
          "name": "The Cynics",
          "percent": "15%",
          "color": "#EF4444",
          "behavior": "Instant hangups, aggressive brush-offs, sarcastic mockery (e.g. AB).",
          "mindset": "Not personal. They suffer cold-call fatigue. Smile, don't argue, advance."
        },
        {
          "name": "The Battlefield",
          "percent": "25%",
          "color": "#38BDF8",
          "behavior": "Scepticism, 'Send me an email', 'We use private F&I', 'Why?'.",
          "mindset": "Hold the tension. This is where skill earns the meeting. Don't rush to exit."
        },
        {
          "name": "The Golden 10",
          "percent": "10%",
          "color": "#10B981",
          "behavior": "Open, bleeding margin, ready to lock a time (e.g. Yugen, Nerissa).",
          "mindset": "The reward. Your only job is sifting through the list with rhythm to find them."
        }
      ],
      "traderLaw": "Law of Large Numbers: A trader never gets emotional when a stop-loss triggers. A rude prospect is just the transaction fee required to cash the next 10% winner."
    },
    "improvements": {
      "headline": "3. WEEK 1 HARD-LEARNED UPGRADES (THE NON-NEGOTIABLES)",
      "rules": [
        {
          "rule": "MALE VOICE = IMMEDIATE DECISION MAKER ASSUMPTION",
          "desc": "9/10 independent dealers answering a cell/direct line are the DP or F&I. Never ask 'Can I speak to F&I?'—skip Stage 1 and pitch immediately."
        },
        {
          "rule": "LOCK THE CLOCK-TIME (NO FLOATING WINDOWS)",
          "desc": "Never settle for 'Thursday morning'. Offer two exact clock times: 'Does Thursday at 10:00 AM or Friday at 2:30 PM suit you better?'"
        },
        {
          "rule": "INSTITUTIONAL BRANDING AUTHORITY",
          "desc": "Speak with crisp authority: 'Credit Builder Flow's deal desk', never stumble or say 'Credible'."
        },
        {
          "rule": "DON'T SURRENDER TO 'SEND AN EMAIL'",
          "desc": "Bridge the ask: '100%, I’ll send the breakdown right now and hold Thursday at 10:00 AM so we can review it together. Does that work?'"
        },
        {
          "rule": "PRIVATE F&I IS A COMMISSION TARGET",
          "desc": "Off-site F&Is want extra approvals. Don't hang up—ask for their off-site broker's name and direct contact line."
        }
      ]
    },
    "somatic": {
      "headline": "4. PHYSIOLOGICAL GROUNDING & VOCAL CADENCE",
      "boxBreathing": "4-4-4-4 Box Breathing: Inhale 4s • Hold 4s • Exhale 4s • Hold 4s. Drops cortisol, resets working memory.",
      "vocalPitch": "Drop vocal tone ↘ half an octave. Downward inflection on names and greetings. Never roll words together.",
      "tension": "Hold the Tension: Silence is not danger; tension is where decisions are made. Resist the urge to rush to exit."
    }
  },
  "tokens": {
    "monthlyApps": 50,
    "declineRate": 50,
    "declinedUnits": 25,
    "avgMargin": 20000,
    "recoveredUnits": 5,
    "monthlyBleed": 500000,
    "annualBleed": 6000000,
    "recoveredRevenue": 70000
  },
  "blocks": [
    {
      "id": "intro-frame",
      "phase": 1,
      "phaseName": "PHASE 1: DIAGNOSIS",
      "section": "1. Introduction (0:00 - 0:45) — [Slide 1: Cover]",
      "type": "rep",
      "speaker": "Rep",
      "text": "Hey [Name], appreciate you making the time. I know how busy the floor gets, so I'll keep this strictly to 15 minutes.\n\nQuick agenda: I'll ask a few fast questions about your finance pipeline and how your team handles rejected leads, then we'll jump straight into how we've solved this for dealerships around the area. Sound fair?",
      "cue": "Wait for prospect: 'Fair enough / Sounds good.'",
      "stageNote": "Slide 1 (Cover). Relaxed, peer-to-peer tonality. Do not rush.",
      "_isCustomEdited": true
    },
    {
      "id": "clarify-why-now",
      "phase": 1,
      "phaseName": "PHASE 1: DIAGNOSIS",
      "section": "2. C — Clarify & 3 Golden Numbers (0:45 - 2:30) — [Slide 2: ROI Calculations]",
      "type": "rep",
      "speaker": "Rep",
      "text": "Awesome. I assume you're generating leads off AutoTrader, Cars.co.za, and social media, right?\n\n1. Roughly how many finance applications is your floor submitting across all banks every month?\n\n2. What percentage come back declined?\n\n3. What's the biggest killer you see on your desk—bureau arrears, DTI, or unpaids on bank statements?\n\n4. Once that decline hits Signio, what happens to those {{declined_units}} buyers right now?",
      "cue": "Prospect answers: 'Nothing really, the deal just dies / we move on to the next lead.'",
      "stageNote": "Slide 2 (ROI Calculations). Enter numbers in the left HUD calculator & Slide 2 inputs. Do NOT show recovery numbers yet.",
      "_isCustomEdited": true
    },
    {
      "id": "label-problem-bleed",
      "phase": 1,
      "phaseName": "PHASE 1: DIAGNOSIS",
      "section": "3. L — Label the Problem (2:30 - 3:30) — [Slide 2: Bleed Side]",
      "type": "rep",
      "speaker": "Rep",
      "text": "Let me play that back to you:\n\nYou're submitting {{monthly_apps}} apps a month. {{decline_rate}} get declined.\n\nThat's {{declined_units}} buyers every month who walked into your showroom, picked a car, signed paperwork, and walked out empty-handed.\n\nAt a conservative {{avg_margin}} gross per deal, your floor is losing {{monthly_bleed}} every single month to bank algorithms.\n\nHow long has the floor been bleeding that?",
      "cue": "PAUSE 2 seconds after {{monthly_bleed}}. Let the bleed number sit in silence.",
      "stageNote": "Slide 2 (Bleed KPI). Eye contact. Never apologize for their real numbers.",
      "_isCustomEdited": true
    },
    {
      "id": "overview-past-attempts",
      "phase": 1,
      "phaseName": "PHASE 1: DIAGNOSIS",
      "section": "4. O — Overview & Recovery Bridge (3:30 - 4:45) — [Slide 2: Recovery Side]",
      "type": "rep",
      "speaker": "Rep",
      "text": "1. What are you guys currently doing to solve this?\n2. Are you actively looking for a solution right now?\n3. What have you tried in the past, and why didn't it stick?\n\nMakes sense. Look at the green side: in our live pipeline, at least 50% of referred declines qualify and sign up. Even conservatively, recovering just {{recovered_units}} of those {{declined_units}} dead files a month puts {{recovered_revenue}} net profit (after our R6k fee) back on your floor.\n\nLet's jump into the deck—I'll show you why not all {{monthly_bleed}} can be saved, and exactly how we recover the portion that can.",
      "cue": "Prospect says: 'Let's see how it works.'",
      "stageNote": "Slide 2 (Recovery KPI). Bridge cleanly into Slide 3.",
      "_isCustomEdited": true
    },
    {
      "id": "vacation-origin-mission",
      "phase": 2,
      "phaseName": "PHASE 2: SELLING THE VACATION",
      "section": "5. S — Origin & 50% Fallout Bleed (4:45 - 5:45) — [Slides 3–7]",
      "type": "rep",
      "speaker": "Rep",
      "text": "[Slides 3–6] We started as Volve Media, an automotive ad agency. Our ads worked—R17 to R20 a lead, which your marketing team will tell you is rare—and we delivered cars for stores across SA.\n\n[Slide 7] Yet over 50% of those leads were still getting declined for finance. Everyone told us, 'That's just industry standard.'\n\nLook at the SA data: over 49% of South Africans are financially illiterate, which lines up 1-for-1 with your rejection rate.\n\nYou cannot advertise your way out of a credit problem. Double your ad spend tomorrow, and half your leads still get declined. I'll explain why later.",
      "cue": "Prospect nods—they know higher ad spend just feeds more Signio declines.",
      "stageNote": "Slides 3–6 (Intro & Deliveries) -> Slide 7 (50% Fallout Bleed).",
      "_isCustomEdited": true
    },
    {
      "id": "vacation-core-philosophy",
      "phase": 2,
      "phaseName": "PHASE 2: SELLING THE VACATION",
      "section": "5. S — Math, Risk & The 3 Bank Questions (5:45 - 7:00) — [Slides 8–9]",
      "type": "rep",
      "speaker": "Rep",
      "text": "[Slide 8] We used to think bank underwriting was a black box. It's not—it's pure math and risk management. Banks make R0 when they decline your buyer; they want to lend, they just need proof they'll be paid back.\n\n[Slide 9] The banks ask 3 exact questions:\n\n1. The Debt Question: Who do they owe, and are there unpaid arrears?\n2. The Bread Question: After paying everyone, is there enough room for the car installment and bread on the table for 30 days?\n3. The Conduct Question: How do they live with money day-to-day—bounced debits and overdraft, or clean 90-day statements?\n\nFail even one, and Signio kicks them out.\n\nBefore I show you how we fix them, let's look at who can actually be rescued in the first place.",
      "cue": "Prospect recognizes the 3 exact bank gates.",
      "stageNote": "Slide 8 (Math & Risk) -> Slide 9 (3 Bank Questions). Count 1, 2, 3 on your hands.",
      "_isCustomEdited": true
    },
    {
      "id": "vacation-two-buckets",
      "phase": 2,
      "phaseName": "PHASE 2: SELLING THE VACATION",
      "section": "5. S — The Two Buckets (7:00 - 7:45) — [Slide 10]",
      "type": "rep",
      "speaker": "Rep",
      "text": "Not every decline can be saved. Day one, our desk splits every file into two buckets:\n\n• Bucket 1 — Unrecoverable (Filtered Out): Formal Debt Review, active Admin Orders, active Court Judgments—legally barred from credit—plus anyone who needs longer than a 6-month process (typically earning under R10k–R11k). We don't touch them or waste your time.\n\n• Bucket 2 — Recoverable: Buyers on a 1–6 month timeline with missed payments, a dirty bank statement, or behind on a few payments. That's the only bucket we work in. Now, out of Bucket 2, there are 3 types of leads we're going to receive from your dealership—but before we look at those, how does Credit Builder Flow actually work?",
      "cue": "Prospect: 'Good, they filter out debt-review and under-threshold buyers.'",
      "stageNote": "Slide 10 (The Two Buckets). Firm boundary before jumping to Slide 11.",
      "_isCustomEdited": true
    },
    {
      "id": "vacation-cbf-mechanism",
      "phase": 2,
      "phaseName": "PHASE 2: SELLING THE VACATION",
      "section": "5. S — How CBF Clears All 3 Bank Gates (7:45 - 8:30) — [Slide 11]",
      "type": "rep",
      "speaker": "Rep",
      "text": "The secret recipe is simple: we get your declined buyer to live for 90 days as if they already qualify for financing.\n\nNow the question is: what does someone who qualifies for financing actually look like? As you already know:\n1. Zero bureau arrears — blocking accounts settled and updated.\n2. Aligned affordability math — DTI, LTV, and CTI inside bank scorecards.\n3. Three consecutive prime-grade 90-day bank statements — zero bounced debits, no overdraft living, growing balance.\n\nNow let's look at how that plays out across our 3 real-world timelines.",
      "cue": "Prospect follows the 3-gate progression cleanly.",
      "stageNote": "Slide 11 (How CBF Clears All 3 Bank Gates). Bridge straight to Slide 12.",
      "_isCustomEdited": true
    },
    {
      "id": "vacation-three-timelines",
      "phase": 2,
      "phaseName": "PHASE 2: SELLING THE VACATION",
      "section": "5. S — 3 Recovery Timelines & Proof (8:30 - 10:30) — [Slides 12–15]",
      "type": "rep",
      "speaker": "Rep",
      "text": "[Slide 12 → Slide 13: Roderick — Deep Restructure (180 Days / 6 Months)]\nFirst is Roderick—debt sitting over 80% of his salary. We spent 60 days paying down and restructuring that debt, then 90 days seasoning his bank statements to prove buffer. Most dealers overlook 6-month leads, but in our data they're the best leads: anyone willing to commit for 180 days delivers the highest approval rates and biggest credit score jumps.\n\n[Slide 14: Thabile — The Core (90 Days · 70–80% of your declines)]\nNext is Thabile—1 or 2 accounts in arrears plus dirty bank statements. Settling debt alone isn't enough; banks demand 3 consecutive clean statements. Month 1 clears the arrears, 90 days seasons the statements, then Signio approves and delivers.\n\n[Slide 15: Lehlogonolo — Quick Wins (30–45 Days · ~10% of declines)]\nFinally, Lehlogonolo—strong income, clean conduct, blocked purely by a minor DTI tweak or a small overdue account (like a R300 MTN balance) waiting on the 30-day bureau update cycle. Settle, sync, approved inside 45 days.\n\nAcross all three—Roderick, Thabile, and Lehlogonolo—your dealership never waited or chased paperwork.",
      "cue": "Prospect sees real verified SA scorecards and deliveries across all 3 horizons.",
      "stageNote": "Slide 12 (Timelines) -> Slide 13 (Roderick) -> Slide 14 (Thabile) -> Slide 15 (Lehlogonolo).",
      "_isCustomEdited": true
    },
    {
      "id": "vacation-zero-lift",
      "phase": 2,
      "phaseName": "PHASE 2: SELLING THE VACATION",
      "section": "5. S — Zero-Lift Desk Reality (10:30 - 11:15) — [Slide 16 + App Screenshot]",
      "type": "rep",
      "speaker": "Rep",
      "text": "Now, our goal is not to add extra work to your desk—your plate is already full. Our goal is actually to remove work from your plate. Here's all your F&I team does:\n\n1. Send your store's referral link on a Signio decline—10 seconds.\n2. We handle 100% of recovery off-site—arrears, DTI, and 90-day statements.\n3. We pre-calculate and structure the deal inside the CBF app [point to screenshot]—so your F&I already sees the exact passing CTI, DTI, and surplus numbers.\n4. You just plug those structured numbers into Signio and deliver the car.\n\nSend a link → take the pre-structured deal → deliver the vehicle.",
      "cue": "Prospect sees the CBF app pre-calculation screenshot—zero guesswork for F&I.",
      "stageNote": "Slide 16 (Zero-Lift Desk Reality + App Screenshot).",
      "_isCustomEdited": true
    },
    {
      "id": "vacation-commercials",
      "phase": 2,
      "phaseName": "PHASE 2: SELLING THE VACATION",
      "section": "5. S — Performance-Based Partnership (11:15 - 12:00) — [Slide 17]",
      "type": "rep",
      "speaker": "Rep",
      "text": "How we price it:\n\n• R6,000 flat fee per completed recovery deal.\n• R0 upfront. R0 monthly subscriptions. R0 platform fees.\n• 100% exclusive—your leads are locked strictly to your floor.\n\nYou only pay when the bank funds the deal and the car drives off your floor. Zero risk, zero extra F&I workload.",
      "cue": "Prospect confirms zero capital exposure.",
      "stageNote": "Slide 17 (Performance-Based Partnership). Keep pacing crisp; don't over-explain.",
      "_isCustomEdited": true
    },
    {
      "id": "close-authority-check",
      "phase": 3,
      "phaseName": "PHASE 3: RESOLUTION & CLOSE",
      "section": "6. E — Authority Check & DP Layup (12:00 - 13:00) — [Transition to Slide 18]",
      "type": "rep",
      "speaker": "Rep",
      "text": "Quick question, [Name]—is plugging in a zero-cost recovery desk something you can green-light yourself, or does it go through the Dealer Principal?\n\n[If DP stalls for time]:\nTotally fair. Usually what happens isn't sitting tonight with coffee weighing it up—it's walking out of here into trade-in appraisals, delivery fires, and next week's pack showing another batch of declines. Life makes the decision by default.",
      "cue": "Watch for smile/nod on the daily fires reality.",
      "stageNote": "Warm, conversational tonality before advancing to Slide 18.",
      "_isCustomEdited": true
    },
    {
      "id": "close-three-decisions",
      "phase": 3,
      "phaseName": "PHASE 3: RESOLUTION & CLOSE",
      "section": "6. E — The 3 Decisions on the Table (13:00 - 14:00) — [Slide 18]",
      "type": "rep",
      "speaker": "Rep",
      "text": "There are really only 3 decisions on the table today:\n\n• Decision 1 — Do nothing: Nothing changes. You keep losing the same leads and {{monthly_bleed}} every month.\n• Decision 2 — Test us, and we fall flat: We fail to recover a single deal. Because there are R0 fees and zero F&I workload, you lose R0. Exact same spot you're in today.\n• Decision 3 — It works as shown: We clear the blockers on your {{declined_units}} monthly declines, put {{recovered_units}} extra deals back on your floor, and capture {{recovered_revenue}} a month in net profit (after our R6k fee) you'd already written off.\n\nDecisions 1 and 2 have the exact same downside: zero loss. Decision 3 is the only one with upside.",
      "cue": "Deliver all 3 cleanly without pausing for permission.",
      "stageNote": "Slide 18 (3 Decisions on the Table). Hold eye contact.",
      "_isCustomEdited": true
    },
    {
      "id": "close-sandbox-pilot-lock",
      "phase": 3,
      "phaseName": "PHASE 3: RESOLUTION & CLOSE",
      "section": "7. R — The 30-Day Sandbox Pilot Lock (14:00 - 15:00) — [Slide 19: Any Questions?]",
      "type": "rep",
      "speaker": "Rep",
      "text": "We don't need a big rollout. Let's run a 30-Day Sandbox Pilot: send us 5 to 10 of last week's dead Signio declines—deals you've already written off.\n\nWe'll triage them, filter out Bucket 1, and put the recoverable buyers on track. If we don't bring back bank-ready buyers, you walk away having spent R0.\n\nCan we pull 5 of last week's declines off Signio today to kick it off?",
      "cue": "Prospect agrees to pull 5 files to test.",
      "stageNote": "Slide 19 (Any Questions?). Keep friction at absolute zero.",
      "_isCustomEdited": true
    },
    {
      "id": "vacation-exclusivity",
      "phase": 3,
      "phaseName": "PHASE 3: RESOLUTION & CLOSE",
      "section": "Backup — 100% Lead Exclusivity Guarantee — [Slide 20]",
      "type": "rep",
      "speaker": "Rep",
      "text": "[Use only if asked: 'What stops you from sending my buyer to a competitor?']\n\nLet's play it out: if we flipped one of your buyers to a competitor and you found out, you'd cut us off immediately and tell every DP in SA—we'd be blacklisted in months. Commercial suicide.\n\nContrast that with keeping every buyer locked to your floor at R6,000 a deal over 3 to 5 years—we make way more money together. Economics and our contract both lock 100% of leads strictly to your showroom.",
      "cue": "Dealer agrees flipping leads is commercial suicide.",
      "stageNote": "Slide 20 (100% Lead Exclusivity Guarantee) — open only if raised.",
      "_isCustomEdited": true
    }
  ],
  "objections": [
    {
      "id": "obj-dp-think",
      "title": "I need to think about it",
      "triggerKey": "D",
      "regexPattern": "\\b((i|we) (need|want|have) to think about it|let (me|us) think about it|(i'll|we'll) think about it|mull it over|sleep on it|get back to you|look over the weekend)\\b",
      "bulletSummary": "The Coffee vs Daily Fires Layup -> The 3 Decisions Frame",
      "repScript": "I hear you 100%. Whenever a dealer principal tells me they need to think about it, I picture them sitting with a coffee tonight weighing it up... But fires take over, life makes the decision by default, and next month another R500k bleeds out. Let's look at the only 3 actual decisions on the table: Inaction (Guaranteed bleed), Failure (Zero cost/zero risk), Success (5 extra units / R100k gross). Since downside is zero, why not choose the upside?"
    },
    {
      "id": "obj-fni-approval",
      "title": "Need DP approval",
      "triggerKey": "F",
      "regexPattern": "\\b(speak to (the )?(dp|dealer principal|owner|boss|md)|get (the )?approval|need (an? )?approval)\\b",
      "bulletSummary": "Authority Litmus Test -> Forwardable 1-Page Portal Briefing",
      "repScript": "Makes complete sense. If this were entirely your decision and [DP] had already approved the budget, would you personally want this on your desk this month?\n\nIf Yes: 'Awesome. Don't try to explain our clearance legalities while he's busy. I will send you a 3-line email with our dealership portal link (volvemedia.com). You forward it, and we do a 10-minute briefing together where I take the heat on the numbers.'"
    },
    {
      "id": "obj-fee-pushback",
      "title": "Margin is too thin",
      "triggerKey": "M",
      "regexPattern": "\\b(too expensive|cut (the )?fee|reduce (the )?fee|commission is too high)\\b",
      "bulletSummary": "80% of Something Rule (Verbal Lever)",
      "repScript": "I hear you completely. On entry-level budget units under R100k, margins can be tight. We are partners, not parasites. If you have a specific distressed unit where the standard fee squeezes the deal, your F&I just flags it with our desk prior to delivery. We adjust reasonably so the store always makes a healthy profit. Remember: 80% of something is infinitely better than 100% of a dead decline."
    },
    {
      "id": "obj-timeline",
      "title": "90 days is too long",
      "triggerKey": "T",
      "regexPattern": "\\b(90 days is too long|three months is too long|take too long|customer will walk)\\b",
      "bulletSummary": "Signio-Wide Decline Lock",
      "repScript": "That would be true if the customer was financeable today. But remember: they were turned down on Signio across all 4 major banks. They cannot buy from your competitor today either. When their credit is fixed legally by our desk, they buy from the dealership that helped them—which is you."
    },
    {
      "id": "obj-data-buyer",
      "title": "Competitor buys declines",
      "triggerKey": "C",
      "regexPattern": "\\b(buy (our )?data|sell (our )?leads|r500 per lead|cash for leads)\\b",
      "bulletSummary": "R500 Coffee Money vs R20,000 Deal Gross",
      "repScript": "If you sell 50 decline leads for R500, you make R25k once, but surrender those customers forever to a broker who finances them at another dealership. With our model, recovering just 2 of those 50 deals puts R40,000+ in vehicle gross into your account while keeping your customer. Would you rather make R500 in coffee money, or R20,000 keeping your buyer?"
    }
  ]
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = SCRIPT_DATA;
}
