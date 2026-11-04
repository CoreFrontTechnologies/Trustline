export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  whoItIsFor: string[];
  problemAddressed: string;
  whatIsIncluded: string[];
  whatClientReceives: string[];
  outsideTheScope: string[];
  howProgressIsAssessed: string[];
  relatedServices: { title: string; slug: string }[];
}

export const servicesData: ServiceItem[] = [
  {
    id: "reputation-reviews",
    slug: "reputation-reviews",
    title: "Reputation audits and review-response frameworks",
    shortDescription: "Read how the company is described in the places you choose, and write responses that leave legitimate criticism visible.",
    heroHeadline: "Reputation audits and review-response frameworks.",
    heroSubheadline: "Read how the company is described in selected public sources, identify recurring factual gaps, and establish approved response guidelines that keep legitimate criticism visible.",
    whoItIsFor: [
      "Companies with active public reviews on customer or industry platforms.",
      "Communications teams inheriting inconsistent or uncoordinated replies across different teams.",
      "Leadership seeking an honest assessment of recurring public sentiment without sugarcoating."
    ],
    problemAddressed: "When customer feedback or public reviews appear, organizations often oscillate between defensive rebuttals, silence, or generic boilerplate. Different spokespersons answer with different versions of facts, and legitimate critique is often conflated with factual inaccuracies.",
    whatIsIncluded: [
      "Review of agreed public platforms, comment sections, and public sentiment sources.",
      "Categorization of feedback into praise, factual errors, and legitimate criticism.",
      "Identification of recurring operational or messaging gaps between claims and delivery.",
      "Standardized response guidelines tailored to specific categories of feedback.",
      "Escalation protocols for complex, high-visibility, or sensitive customer comments.",
      "Approved language for corrections, clarifications, and acknowledgment of shortcomings."
    ],
    whatClientReceives: [
      "Reputation Audit Note summarizing observed public themes and factual discrepancies.",
      "Review-Response Framework document specifying approved reply pathways.",
      "Message Core library for responding to recurring inquiries.",
      "Internal decision matrix establishing which comments warrant a public reply and who owns it."
    ],
    outsideTheScope: [
      "Deleting, hiding, or flagging legitimate negative customer reviews.",
      "Generating artificial, fake, or incentivized positive reviews or ratings.",
      "Guaranteeing star ratings, platform badge statuses, or sentiment scores.",
      "Operating live customer-support chat or ticket resolution desks."
    ],
    howProgressIsAssessed: [
      "Whether responses across agreed channels consistently match the approved factual account.",
      "Whether the organization avoids defensive escalation or unsupported denials.",
      "Whether legitimate criticism is acknowledged responsibly without attempting to obscure the record."
    ],
    relatedServices: [
      { title: "Corporate and stakeholder communications", slug: "stakeholder-communications" },
      { title: "Monitoring and message consistency", slug: "message-monitoring" },
      { title: "Issue management and response planning", slug: "issue-response" }
    ]
  },
  {
    id: "stakeholder-communications",
    slug: "stakeholder-communications",
    title: "Corporate and stakeholder communications",
    shortDescription: "Prepare the notes leadership owes employees, customers, investors, or partners from one factual core.",
    heroHeadline: "Corporate and stakeholder communications.",
    heroSubheadline: "Prepare the notes leadership owes employees, customers, investors, or partners from one approved factual core, preventing conflicting versions between audiences.",
    whoItIsFor: [
      "Founders and executive leaders preparing major company announcements.",
      "Organizations navigating structural changes, pivots, operational adjustments, or leadership transitions.",
      "Communications directors managing multi-audience briefings under tight timelines."
    ],
    problemAddressed: "Companies frequently communicate different explanations of the same strategic decision to investors, employees, and customers. Over time, these divergent narratives leak across boundaries, eroding trust and exposing avoidable contradictions.",
    whatIsIncluded: [
      "Distillation of the core factual account and rationale behind corporate developments.",
      "Audience adaptation for employees, customers, partners, and investors.",
      "Executive speaking points, briefing notes, and internal all-hands scripts.",
      "Anticipated stakeholder question lists with clear, supportable answers.",
      "Alignment review comparing internal notices with external disclosures."
    ],
    whatClientReceives: [
      "Corporate Message Core articulating verified facts, timelines, and business reasoning.",
      "Stakeholder Notification Pack (All-hands briefing, investor update note, customer FAQ).",
      "Executive Q&A Playbook covering awkward, difficult, and sensitive questions.",
      "Tone and terminology boundary sheet highlighting claims leadership will not make."
    ],
    outsideTheScope: [
      "Drafting formal financial filings, SEC disclosures, or binding legal contracts.",
      "Lobbying, government relations, or proxy-solicitation campaigns.",
      "Guaranteeing specific investor sentiment, valuation outcomes, or share price effects.",
      "Ghostwriting personal opinion pieces disconnected from verifiable company facts."
    ],
    howProgressIsAssessed: [
      "Internal and external materials share identical factual assertions.",
      "Leadership can deliver difficult updates without altering facts depending on the room.",
      "Stakeholders receive timely, truthful context rather than retrospective justifications."
    ],
    relatedServices: [
      { title: "Reputation audits and review-response frameworks", slug: "reputation-reviews" },
      { title: "Media relations and founder positioning", slug: "media-relations" },
      { title: "Employer-reputation communications", slug: "employer-communications" }
    ]
  },
  {
    id: "media-relations",
    slug: "media-relations",
    title: "Media relations and founder positioning",
    shortDescription: "Prepare a press narrative, a media list by beat, and the materials a spokesperson needs before any outreach.",
    heroHeadline: "Media relations and founder positioning.",
    heroSubheadline: "Prepare a press narrative, a media list organized by beat, and the materials a spokesperson needs before any outreach occurs.",
    whoItIsFor: [
      "Founders and technical executives preparing to address industry press.",
      "Companies with product or milestone announcements seeking disciplined, beat-specific media engagement.",
      "Teams that refuse generic mass-PR blast approaches in favor of precise, factual outreach."
    ],
    problemAddressed: "Mass-distribution press releases and exaggerated founder personas alienate knowledgeable reporters. Without rigorous factual preparation, spokespersons get caught off-guard by basic follow-up questions, turning potential conversations into liabilities.",
    whatIsIncluded: [
      "Press narrative development strictly limited to points the company can prove.",
      "Media list research and categorization organized by relevant journalist beats and coverage history.",
      "Founder positioning framework grounded in authentic expertise, not an invented celebrity persona.",
      "Spokesperson preparation sessions with challenging mock questions.",
      "Briefing sheet preparation and embargo/announcement timeline design."
    ],
    whatClientReceives: [
      "Verified Press Narrative document containing factual claims and evidentiary backing.",
      "Media Directory organized by beat, relevance, and historical coverage areas.",
      "Spokesperson Preparation Brief with expected challenging questions and factual answers.",
      "Outreach Protocol outlining disciplined contact workflows and tracking guidelines."
    ],
    outsideTheScope: [
      "Guaranteeing press coverage, placements, front-page articles, or interview broadcasts.",
      "Treating pitch activity, reporter replies, or interview requests as completed coverage.",
      "Paying for editorial placements or disguising sponsored content as organic news.",
      "Fabricating journalist relationships or claiming informal favors in major newsrooms."
    ],
    howProgressIsAssessed: [
      "Spokespersons stay comfortably within verifiable facts during discussions.",
      "Outreach is measured strictly as activity (pitches drafted, notes sent) rather than conflated with coverage.",
      "The press narrative holds up under scrutiny from skeptical trade journalists."
    ],
    relatedServices: [
      { title: "Issue management and response planning", slug: "issue-response" },
      { title: "Corporate and stakeholder communications", slug: "stakeholder-communications" },
      { title: "Monitoring and message consistency", slug: "message-monitoring" }
    ]
  },
  {
    id: "issue-response",
    slug: "issue-response",
    title: "Issue management and response planning",
    shortDescription: "Prepare who speaks, what is known, and what the company will not claim when a question is difficult.",
    heroHeadline: "Issue management and response planning.",
    heroSubheadline: "Prepare who speaks, what is known, and what the company will not claim when a question is difficult. Response work does not remove published stories.",
    whoItIsFor: [
      "Leadership teams facing emerging operational questions, product incidents, or public inquiries.",
      "Organizations preparing contingency response protocols for anticipated sector scrutiny.",
      "Executives seeking to manage public communications responsibly without hiding the record."
    ],
    problemAddressed: "In moments of public friction, companies frequently panic: making unverified promises, assigning unauthorized spokespeople, or attempting to intimidate journalists. These actions convert manageable inquiries into prolonged crises.",
    whatIsIncluded: [
      "Rapid fact-audit: separating established facts, confirmed unknowns, and unverified allegations.",
      "Spokesperson authorization: designating single-source ownership and approvers.",
      "Boundary mapping: explicit identification of claims the company will refuse to assert.",
      "Statement drafting: measured, factual statements for press, customers, and partners.",
      "Internal guidance for employees regarding public commentary and inquiries."
    ],
    whatClientReceives: [
      "Issue Briefing Note documenting verified facts, timelines, and identified gaps.",
      "Response Protocol outlining approval chains, designated owners, and holding statements.",
      "Tough-Question Q&A Guide addressing hard questions directly without evasion.",
      "Message-Consistency Checklist to verify all subsequent remarks align with agreed facts."
    ],
    outsideTheScope: [
      "Demanding or attempting the removal of legitimate investigative reporting or published stories.",
      "Silencing critics, suppressing whistleblowers, or issuing baseless legal threats.",
      "Guaranteeing that negative coverage will cease or that public interest will disappear.",
      "Fabricating retroactive timelines or concealing material public safety issues."
    ],
    howProgressIsAssessed: [
      "All public and private communications remain unified around the verified facts.",
      "No unauthorized statements or contradictory claims are introduced by staff.",
      "Legitimate criticism is acknowledged directly, preserving long-term credibility."
    ],
    relatedServices: [
      { title: "Reputation audits and review-response frameworks", slug: "reputation-reviews" },
      { title: "Media relations and founder positioning", slug: "media-relations" },
      { title: "Monitoring and message consistency", slug: "message-monitoring" }
    ]
  },
  {
    id: "employer-communications",
    slug: "employer-communications",
    title: "Employer-reputation communications",
    shortDescription: "Align what the company says as an employer with the job it can support and with its other public messages.",
    heroHeadline: "Employer-reputation communications.",
    heroSubheadline: "Align what the company says as an employer with the actual jobs it can support and with its other public messages.",
    whoItIsFor: [
      "People leaders, CHROs, and talent executives managing public workplace discussions.",
      "Founders whose recruitment promises have drifted away from day-to-day organizational realities.",
      "Companies addressing workplace review platforms or workforce restructuring notes."
    ],
    problemAddressed: "A widening gap between recruitment marketing slogans and actual employee experience leads to rapid turnover, toxic workplace reviews, and public cynicism. When employer messaging contradicts public business performance, credibility collapses.",
    whatIsIncluded: [
      "Audit of career page copy, job descriptions, and workplace review platforms.",
      "Alignment check comparing recruitment promises against verified working conditions.",
      "Development of supportable employer value narratives grounded in real practices.",
      "Framework for responding to employee review platforms (Glassdoor, Indeed, Blind).",
      "Internal transition messaging for structural changes, layoffs, or policy shifts."
    ],
    whatClientReceives: [
      "Employer Reputation Audit highlighting dissonance between public copy and real workplace feedback.",
      "Recruitment Messaging Standard establishing supportable claims for hiring managers.",
      "Workplace Review Response Playbook detailing rules for acknowledging criticism.",
      "Internal Announcement Templates for organizational changes."
    ],
    outsideTheScope: [
      "Active talent recruitment, headhunting, or candidate sourcing.",
      "Deleting or attempting to intimidate authors of negative employee reviews.",
      "Fabricating workplace awards or purchasing artificial 'Best Places to Work' rankings.",
      "Legal counsel on labor disputes, employment contracts, or severance terms."
    ],
    howProgressIsAssessed: [
      "Recruitment materials describe the work as it actually exists, reducing early turnover.",
      "Responses to former employee comments are composed, factual, and respectful of critique.",
      "Employer branding remains fully consistent with corporate financial and product communications."
    ],
    relatedServices: [
      { title: "Corporate and stakeholder communications", slug: "stakeholder-communications" },
      { title: "Reputation audits and review-response frameworks", slug: "reputation-reviews" },
      { title: "Issue management and response planning", slug: "issue-response" }
    ]
  },
  {
    id: "message-monitoring",
    slug: "message-monitoring",
    title: "Monitoring and message consistency",
    shortDescription: "Watch the sources you choose and check that new messages still match the approved account.",
    heroHeadline: "Monitoring and message consistency.",
    heroSubheadline: "Watch the sources you choose and verify that subsequent executive remarks, team responses, and public statements continue to adhere to the approved factual account.",
    whoItIsFor: [
      "Communications directors monitoring message discipline across decentralized teams.",
      "Organizations managing multi-week announcements, mergers, or ongoing regulatory reviews.",
      "Leadership wanting a clear log of messaging drift before inaccuracies compound."
    ],
    problemAddressed: "Even after a rigorous communications strategy is established, spokespersons gradually wander off-message in subsequent interviews, blog posts, or conference talks. Over weeks, inconsistent assertions re-introduce public confusion.",
    whatIsIncluded: [
      "Structured tracking across selected industry outlets, social channels, and public transcripts.",
      "Comparison of new public statements against the approved baseline Message Core.",
      "Logging of detected discrepancies, new unauthorized claims, or contradictory dates.",
      "Periodic consistency reports highlighting drift and recommending corrective guidance.",
      "Refinement of the Message Core as verified facts evolve over time."
    ],
    whatClientReceives: [
      "Message-Consistency Log documenting public statements and their adherence to approved facts.",
      "Periodic Drift Briefing outlining areas where team messaging is expanding beyond supportable claims.",
      "Updated Q&A Addenda incorporating newly resolved facts.",
      "Audit checklist for pre-clearing upcoming executive speaking opportunities."
    ],
    outsideTheScope: [
      "Claiming to monitor every single corner of the global internet or private message groups.",
      "Assigning automated, subjective 'reputation sentiment scores' or proprietary health indices.",
      "Removing negative comments, dissenting opinions, or published critiques found during monitoring.",
      "Providing automated social media surveillance or doxxing tools."
    ],
    howProgressIsAssessed: [
      "Public remarks by various corporate representatives stay within approved boundaries.",
      "Discrepancies are identified and addressed internally before external parties notice them.",
      "The organization maintains an accurate historical record of its public statements."
    ],
    relatedServices: [
      { title: "Reputation audits and review-response frameworks", slug: "reputation-reviews" },
      { title: "Media relations and founder positioning", slug: "media-relations" },
      { title: "Issue management and response planning", slug: "issue-response" }
    ]
  }
];
