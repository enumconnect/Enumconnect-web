export type TermsSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  closingParagraphs?: string[];
  contactDetails?: { label: string; value: string; href?: string }[];
};

export type TermsDocument = {
  title: string;
  effectiveDate: { dateTime: string; label: string };
  lastUpdated: { dateTime: string; label: string };
  introduction: string[];
  sections: TermsSection[];
  acknowledgement?: string;
};

const researcherSections: TermsSection[] = [
  {
    id: "about-enumconnect",
    title: "About EnumConnect",
    paragraphs: [
      "EnumConnect provides a platform that enables researchers, students, institutions, businesses, NGOs and other organisations to:",
    ],
    bullets: [
      "Create and manage research projects.",
      "Find, engage and coordinate field data collectors.",
      "Share project instructions and requirements.",
      "Assign and manage fieldwork tasks.",
      "Receive, review and manage data submissions.",
      "Track assignment progress.",
    ],
    closingParagraphs: [
      "EnumConnect provides the platform and coordination tools, but does not conduct your research, supervise your methodology, guarantee research outcomes or act as your research partner.",
    ],
  },
  {
    id: "eligibility-registration",
    title: "Eligibility and Account Registration",
    paragraphs: [
      "To use EnumConnect as a researcher, you must:",
    ],
    bullets: [
      "Meet the minimum age requirement applicable to the platform (18+).",
      "Provide accurate, complete and up-to-date registration information.",
      "Use an email address and contact details you are authorised to provide.",
    ],
    closingParagraphs: [
      "You are responsible for activities carried out through your account. You must not impersonate another person, create accounts using misleading information or allow unauthorised persons to access your account.",
      "EnumConnect may request additional information to verify your identity, affiliation, or eligibility to use certain platform features.",
    ],
  },
  {
    id: "researcher-responsibilities",
    title: "Researcher and Organisation Responsibilities",
    paragraphs: [
      "As a researcher or organisation using EnumConnect, you are responsible for your research project and the activities carried out under it.",
      "You agree to:",
    ],
    bullets: [
      "Provide accurate project descriptions, objectives and requirements.",
      "Clearly communicate assignment instructions, deadlines, locations and expected deliverables.",
      "Ensure project budgets and payment terms are reasonable and clearly stated.",
      "Select enumerators based on relevant skills, qualifications and project requirements.",
      "Provide the information and materials necessary for enumerators to complete their assignments.",
      "Communicate respectfully and professionally with enumerators.",
      "Review submitted work within a reasonable timeframe.",
      "Approve or reject submissions based on the stated project requirements.",
      "Pay for approved work in accordance with the agreed terms.",
      "Ensure your project complies with applicable laws, regulations and research standards.",
    ],
    closingParagraphs: [
      "You must not misrepresent the nature of your research, project requirements, payment arrangements or the risks associated with an assignment.",
    ],
  },
  {
    id: "creating-projects",
    title: "Creating and Managing Research Projects",
    paragraphs: [
      "When creating a project on EnumConnect, you must provide accurate and sufficient information, including where applicable:",
    ],
    bullets: [
      "Project title and description.",
      "Research objectives.",
      "Data collection methods.",
      "Fieldwork locations.",
      "Required enumerator skills and qualifications.",
      "Number of field professionals needed.",
      "Assignment instructions.",
      "Deliverables and acceptance criteria.",
      "Deadlines and timelines.",
      "Budget and payment terms.",
    ],
    closingParagraphs: [
      "You are responsible for ensuring that project information is clear enough for enumerators to understand the assignment before applying or accepting it.",
      "EnumConnect may request changes to, restrict, suspend or remove projects that violate these Terms, applicable laws, platform policies or safety requirements.",
    ],
  },
  {
    id: "enumerator-recruitment",
    title: "Enumerator Recruitment and Engagement",
    paragraphs: [
      "EnumConnect allows researchers to discover, invite, review and engage field professionals for research assignments.",
      "You are responsible for making selection decisions based on the requirements of your project and for communicating assignment expectations to selected enumerators.",
      "You agree not to discriminate unlawfully, harass, exploit, threaten or mistreat enumerators.",
      "Unless expressly stated otherwise, EnumConnect does not guarantee that every project will receive applications or that a particular enumerator will be available, selected or complete an assignment.",
      "Your engagement with an enumerator must remain within the agreed project scope, location, timeline and conditions.",
    ],
  },
  {
    id: "research-ethics",
    title: "Research Ethics and Participant Consent",
    paragraphs: [
      "You are responsible for ensuring that your research is conducted ethically and appropriately.",
      "Where applicable, you must:",
    ],
    bullets: [
      "Obtain the required institutional ethics approval or exemption before conducting research.",
      "Obtain site access permissions and other required authorisations.",
      "Provide participants with clear information about the research.",
      "Obtain informed and voluntary consent before collecting participant information.",
      "Respect participants' rights to decline or withdraw from participation where applicable.",
      "Avoid coercion, deception or misleading representations.",
      "Provide appropriate safeguards for vulnerable participants.",
      "Ensure enumerators understand ethical requirements and participant protection procedures.",
    ],
    closingParagraphs: [
      "EnumConnect does not issue research ethics approval, institutional clearance or site access permission.",
      "Uploading documents to EnumConnect or having documents reviewed on the platform does not replace approval from the relevant institution, ethics committee, authority or site owner.",
    ],
  },
  {
    id: "research-data-privacy",
    title: "Research Data and Privacy",
    paragraphs: [
      "You are responsible for the data you collect, upload, request, access or otherwise process through EnumConnect.",
      "You agree to:",
    ],
    bullets: [
      "Collect only information necessary for your stated research purposes.",
      "Inform participants about the collection and use of their information where required.",
      "Obtain a valid lawful basis for collecting and processing personal data.",
      "Protect personal data against unauthorised access, disclosure, loss or misuse.",
      "Avoid collecting unnecessary sensitive or identifying information.",
      "Use collected data only for purposes disclosed to participants and otherwise permitted by law.",
      "Store, retain, share and delete research data appropriately.",
      "Comply with applicable data protection laws, including the Nigeria Data Protection Act, 2023, where applicable.",
    ],
    closingParagraphs: [
      "You must not use EnumConnect to collect or process personal data unlawfully or to conduct research that violates participants' rights.",
      "Where your project involves sensitive personal data, you are responsible for ensuring that the collection and processing are legally permitted and that appropriate safeguards are in place.",
    ],
  },
  {
    id: "project-documents",
    title: "Project Documents and Field Authorisation",
    paragraphs: [
      "Some research projects may require supporting documents, including ethics approval or exemption letters, institutional introduction letters, site permissions, approved research instruments, participant consent forms or other authorisations.",
      "You are responsible for obtaining and providing all applicable documents before fieldwork begins.",
      "EnumConnect may review submitted documents for completeness, consistency, validity information and compliance with platform requirements. Such review does not constitute the issuance of official approval or guarantee the authenticity of every document.",
      "Where project-specific field authorisation is required, you must ensure that selected enumerators receive the necessary authorisation before conducting field activities.",
      "You must not instruct enumerators to enter restricted locations, conduct unauthorised activities or exceed the scope of their approved assignment.",
    ],
  },
  {
    id: "assignments-review",
    title: "Assignment Submissions and Review",
    paragraphs: [
      "Enumerators may submit completed assignments and research responses through EnumConnect.",
      "You are responsible for reviewing submitted work against the project instructions, requirements and agreed acceptance criteria.",
      "You agree to:",
    ],
    bullets: [
      "Review submissions within a reasonable timeframe.",
      "Provide clear reasons when rejecting work or requesting corrections.",
      "Avoid changing project requirements unfairly after an assignment has been accepted.",
      "Approve work that meets the agreed requirements.",
      "Communicate any concerns or discrepancies promptly.",
    ],
    closingParagraphs: [
      "EnumConnect may provide tools for submission tracking, review, approval, rejection or correction requests.",
      "The platform does not independently guarantee the accuracy, completeness, or reliability of every research submission. You remain responsible for evaluating the data collected for your research.",
    ],
  },
  {
    id: "payments-fees",
    title: "Payments, Fees and Refunds",
    paragraphs: [
      "All project budgets, rates, payment conditions, platform fees and applicable charges must be communicated clearly before an enumerator accepts an assignment.",
      "Payments for assignments are handled according to the project terms and the payment processes made available through EnumConnect.",
      "Where applicable:",
    ],
    bullets: [
      "Researchers are responsible for funding projects and paying agreed amounts.",
      "Submitted work will be reviewed before payment approval.",
      "Payment will be released for completed work that has been reviewed and approved in accordance with the agreed terms.",
      "Rejected work or incomplete assignments will be handled according to the project requirements and applicable dispute process.",
      "Applicable platform fees, transaction charges, refunds or reversals will be communicated through the platform.",
    ],
    closingParagraphs: [
      "You must not use payment approval to unfairly withhold payment for work that meets the agreed requirements.",
      "EnumConnect may delay, hold, reverse, or review transactions where necessary to address suspected fraud, payment errors, disputes, security concerns, legal requirements, or payment provider restrictions.",
    ],
  },
  {
    id: "cancellations-disputes",
    title: "Cancellations, Changes and Disputes",
    paragraphs: [
      "You must communicate project changes, cancellations, deadline extensions, location changes or changes to assignment requirements as soon as reasonably possible.",
      "If a dispute arises between you and an enumerator regarding an assignment, you should first attempt to resolve it through clear communication and supporting project records.",
      "EnumConnect may provide a dispute reporting or review process and may request information from both parties.",
      "EnumConnect may review relevant project records and take appropriate action under its platform policies. However, it does not guarantee that every dispute will be resolved in favour of either party or that every disputed payment will be recovered.",
    ],
  },
  {
    id: "prohibited-activities",
    title: "Prohibited Activities",
    paragraphs: ["You must not use EnumConnect to:"],
    bullets: [
      "Conduct unlawful research or activities.",
      "Collect data through coercion, threats, harassment or deception that is unlawful or unethical.",
      "Violate participant privacy or confidentiality.",
      "Request data that enumerators are not authorised to collect.",
      "Misrepresent your identity, institution, organisation or research purpose.",
      "Publish, share or release another user's personal information without appropriate authority.",
      "Circumvent platform payment processes in violation of applicable platform rules.",
      "Engage in fraudulent applications, assignments, submissions or payment activities.",
      "Discriminate unlawfully against enumerators or participants.",
      "Upload malicious software, attempt unauthorised access or interfere with platform security.",
      "Abuse, threaten, harass or intimidate other users.",
      "Use the platform in a way that exposes enumerators or participants to unreasonable or undisclosed risks.",
    ],
    closingParagraphs: [
      "EnumConnect reserves the right to investigate suspected violations and take appropriate action.",
    ],
  },
  {
    id: "ratings-reviews",
    title: "Ratings, Reviews and Feedback",
    paragraphs: [
      "Where the platform allows ratings, reviews or feedback, you agree to provide honest, relevant and fair assessments based on actual project interactions.",
      "You must not submit fake, misleading, retaliatory, abusive or manipulated reviews.",
      "EnumConnect may remove or restrict reviews that violate platform rules or applicable law.",
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property and Research Materials",
    paragraphs: [
      "You retain ownership of the research materials, project content, questionnaires, instructions and other materials you lawfully upload, subject to rights belonging to other parties.",
      "By uploading materials to EnumConnect, you grant the platform permission to host, store, reproduce, display and process those materials as reasonably necessary to operate, maintain, secure and provide the platform's services.",
      "You must ensure that you have the necessary rights and permissions to upload and share any material through EnumConnect.",
      "EnumConnect retains its rights in the platform, its branding, software, design, features and other proprietary materials. Use of the platform does not transfer ownership of these materials to you.",
    ],
  },
  {
    id: "confidentiality",
    title: "Confidentiality",
    paragraphs: [
      "You are responsible for identifying and protecting confidential research information shared with enumerators or other authorised project participants.",
      "You must not disclose confidential project information, participant information, research materials or other restricted information to unauthorised persons.",
      "You must ensure that enumerators are informed of applicable confidentiality obligations before receiving access to confidential materials.",
      "Confidentiality obligations do not apply to information that is lawfully public, independently obtained without restriction or required to be disclosed by law.",
    ],
  },
  {
    id: "platform-availability",
    title: "Platform Availability and Limitations",
    paragraphs: [
      "EnumConnect aims to provide a reliable platform for research project coordination, enumerator engagement and data submission management.",
      "However, the platform may occasionally experience interruptions, maintenance, delays, technical errors or service limitations.",
      "EnumConnect does not guarantee:",
    ],
    bullets: [
      "Continuous or uninterrupted access.",
      "That every project will attract qualified applicants.",
      "That every enumerator will complete an assignment.",
      "That every research submission will be accurate or complete.",
      "That your research will produce a particular result.",
      "That every payment, refund or transaction will be completed within a particular timeframe where third-party providers or circumstances beyond its control affect processing.",
    ],
    closingParagraphs: [
      "EnumConnect may update, modify, suspend or discontinue features where reasonably necessary.",
    ],
  },
  {
    id: "suspension-termination",
    title: "Account Suspension and Termination",
    paragraphs: [
      "EnumConnect may restrict, suspend or terminate your account or access to certain features where:",
    ],
    bullets: [
      "You violate these Terms.",
      "You provide false or misleading information.",
      "You engage in fraud, abuse or unlawful activity.",
      "You misuse research data or personal information.",
      "You create safety, security or legal risks.",
      "You fail to fulfil payment obligations.",
      "Your activities harm other users or the integrity of the platform.",
    ],
    closingParagraphs: [
      "You may stop using EnumConnect and request account closure through the available platform process.",
      "Account closure does not automatically cancel outstanding payment obligations, dispute responsibilities, confidentiality obligations or other provisions that are intended to continue after termination.",
    ],
  },
  {
    id: "limitation-liability",
    title: "Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, EnumConnect is not responsible for:",
    ],
    bullets: [
      "The research methods, findings, conclusions or decisions made by researchers.",
      "The conduct of researchers, enumerators or participants outside its reasonable control.",
      "The accuracy, completeness or validity of research data submitted by users.",
      "Losses arising from users' failure to obtain required approvals, consent or permissions.",
      "Unauthorised use of research data caused by a user's failure to protect their account, materials or access credentials.",
      "Indirect or consequential losses arising from the use of the platform.",
    ],
    closingParagraphs: [
      "Nothing in these Terms excludes liability that cannot legally be excluded or limited under applicable law.",
    ],
  },
  {
    id: "indemnity",
    title: "Indemnity",
    paragraphs: [
      "To the extent permitted by applicable law, you agree to be responsible for claims, losses, liabilities or expenses arising from your research activities, your violation of these Terms, your unlawful collection or use of data, your failure to obtain required approvals or consent, or your infringement of another person's rights.",
      "This provision does not apply to the extent a claim arises from matters for which EnumConnect is legally responsible.",
    ],
  },
  {
    id: "changes",
    title: "Changes to These Terms",
    paragraphs: [
      "EnumConnect may update these Terms from time to time to reflect changes to the platform, services, applicable laws or operational requirements.",
      "Where material changes are made, EnumConnect will take reasonable steps to notify users through the platform or other appropriate communication channels.",
      "Your continued use of EnumConnect after updated Terms take effect constitutes acceptance of the revised Terms, where permitted by law.",
    ],
  },
  {
    id: "governing-law",
    title: "Governing Law",
    paragraphs: [
      "These Terms shall be governed by the laws of the Federal Republic of Nigeria, unless applicable law requires otherwise.",
      "Any disputes arising from these Terms or your use of EnumConnect shall be handled through the applicable dispute resolution process and competent courts in Nigeria.",
    ],
  },
  {
    id: "contact-us",
    title: "Contact Us",
    paragraphs: [
      "If you have questions, concerns, complaints or requests relating to these Terms or your use of EnumConnect, contact us through:",
    ],
    contactDetails: [
      { label: "Organisation", value: "EnumConnect" },
      {
        label: "Email",
        value: "enumhubafrica@gmail.com",
        href: "mailto:enumhubafrica@gmail.com",
      },
      {
        label: "Website",
        value: "enumconnect.com",
        href: "https://enumconnect.com",
      },
      { label: "Address", value: "" },
    ],
  },
];

export const termsDocuments: Record<
  "researcher" | "enumerator",
  TermsDocument
> = {
  researcher: {
    title: "EnumConnect Researchers Terms of Service",
    effectiveDate: { dateTime: "2026-11-23", label: "23/11/2026" },
    lastUpdated: { dateTime: "2026-11-24", label: "24/11/2026" },
    introduction: [
      "These Researcher Terms of Service (“Terms”) govern your access to and use of EnumConnect, a research data collection and field intelligence platform that connects researchers and organisations with field professionals, helps coordinate research projects, and manages fieldwork assignments and data submissions.",

      "By creating a researcher account, posting a research project, engaging an enumerator, or using any researcher feature on EnumConnect, you agree to these Terms.",

      "If you do not agree to these Terms, please do not use the platform.",
    ],
    sections: researcherSections,
    acknowledgement:
      "By registering as a researcher or organisation and using EnumConnect, you acknowledge that you have read, understood and agreed to these Researcher Terms of Service.",
  },
  enumerator: {
    title: "EnumConnect Enumerators Terms of Service",
    effectiveDate: { dateTime: "2026-11-26", label: "26/11/2026" },
    lastUpdated: { dateTime: "2026-11-26", label: "26/11/2026" },
    introduction: [
      "These Enumerators Terms of Service (“Terms”) govern your registration, access and use of EnumConnect as an enumerator or field data collector.",
      "EnumConnect is a research data collection and field intelligence platform that connects researchers and organisations with field professionals, coordinates research assignments and manages data submissions.",
      "By creating an enumerator account, applying for a research project, accepting an assignment or using any enumerator feature on EnumConnect, you agree to these Terms.",
      "If you do not agree to these Terms, please do not use the platform.",
    ],
    sections: [
      {
        id: "about-enumconnect",
        title: "About EnumConnect",
        paragraphs: ["EnumConnect provides a platform where individuals can:"],
        bullets: [
          "Create an enumerator profile.",
          "Submit their NIN and other documents for verification.",
          "Complete required training.",
          "Discover available research and fieldwork opportunities.",
          "Apply for projects that match their skills and experience.",
          "Receive project instructions and assignment details.",
          "Submit completed research responses and fieldwork deliverables.",
        ],
      },
    ],
  },
};
