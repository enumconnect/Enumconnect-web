export type PrivacyPolicyBullet =
  | string
  | {
      label: string;
      text: string;
    };

export type PrivacyPolicyContactDetail = {
  label: string;
  value: string;
  href?: string;
};

export type PrivacyPolicySubsection = {
  title: string;
  paragraphs?: string[];
  bullets?: PrivacyPolicyBullet[];
  paragraphsAfter?: string[];
};

export type PrivacyPolicySection = {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: PrivacyPolicyBullet[];
  closingParagraphs?: string[];
  ordered?: boolean;
  subsections?: PrivacyPolicySubsection[];
  contactDetails?: PrivacyPolicyContactDetail[];
};

export const privacyPolicy = {
  effectiveDate: "—",
  lastUpdated: "—",
  sections: [
    {
      id: "introduction",
      title: "Introduction",
      paragraphs: [
        "EnumConnect is a digital platform designed to connect academic researchers with qualified field enumerators, making it easier to recruit field professionals, coordinate research activities, collect data, manage submissions, and facilitate project payments.",
        "At EnumConnect, we recognise the importance of protecting your personal information and respecting your privacy. This Privacy Policy explains how we collect, use, store, process, disclose, and protect personal information when you access or use our website, platform, and related services.",
        "This policy applies to all individuals who interact with EnumConnect, including researchers, enumerators, research participants whose information is submitted through the platform, and visitors to our website.",
        "By using EnumConnect, you acknowledge that you have read this Privacy Policy. Where consent is the appropriate legal basis for processing your personal information, we will request it separately and explain the relevant purposes.",
        "We are committed to handling personal information in accordance with applicable data protection laws, including the Nigeria Data Protection Act (NDPA) 2023.",
      ],
    },
    {
      id: "definitions",
      title: "Definitions",
      paragraphs: ["For the purposes of this Privacy Policy:"],
      bullets: [
        {
          label: "EnumConnect:",
          text: "Refers to the digital platform and organisation responsible for its operation.",
        },
        {
          label: "Personal Data:",
          text: "Any information relating to an identified or identifiable individual.",
        },
        {
          label: "Data Subject:",
          text: "An individual whose personal data is collected or processed.",
        },
        {
          label: "Researcher:",
          text: "An individual or organisation that uses EnumConnect to create research projects and recruit enumerators.",
        },
        {
          label: "Enumerator:",
          text: "An individual registered on EnumConnect to apply for and carry out field research assignments.",
        },
        {
          label: "Research Participant:",
          text: "An individual who provides information through a survey, interview, questionnaire, or other research activity.",
        },
        {
          label: "Data Controller:",
          text: "The person or organisation that determines the purposes and means of processing personal data.",
        },
        {
          label: "Data Processor:",
          text: "A person or organisation that processes personal data on behalf of a data controller.",
        },
        {
          label: "Processing:",
          text: "Any activity involving personal data, including collection, storage, use, disclosure, modification, or deletion.",
        },
      ],
    },
    {
      id: "information-we-collect",
      title: "Information We Collect",
      paragraphs: [
        "The information we collect depends on how you interact with EnumConnect and the services you use.",
      ],
      subsections: [
        {
          title: "3.1 Information from Researchers",
          paragraphs: [
            "When researchers create accounts and use our platform, we may collect:",
          ],
          bullets: [
            "Full name.",
            "Email address.",
            "Institution or organisation.",
            "Research area or field of study.",
            "Account login information.",
            "Project titles and descriptions.",
            "Research objectives and data collection methods.",
            "Project locations and requirements.",
            "Project budgets and payment records.",
            "Uploaded research documents and supporting materials.",
            "Communications and interactions through the platform.",
          ],
        },
        {
          title: "3.2 Information from Enumerators",
          paragraphs: [
            "When enumerators register and create profiles, we may collect:",
          ],
          bullets: [
            "Full name.",
            "Email address and other contact details.",
            "National Identification Number (NIN).",
            "Passport photograph.",
            "Academic qualifications and supporting certificates.",
            "Skills and professional experience.",
            "Languages spoken.",
            "Operating locations.",
            "Availability.",
            "Verification documents and records.",
            "Applications, assignments, and work history.",
            "Ratings, reviews, and performance-related feedback.",
            "Payment and payout information.",
          ],
          paragraphsAfter: [
            "We collect this information to facilitate account management, identity verification, recruitment, assignment management, and payments.",
            "Identity documents and private contact information are not displayed publicly by default.",
          ],
        },
        {
          title: "3.3 Research Participant Information",
          paragraphs: [
            "EnumConnect allows researchers to create customised questionnaires and collect research responses through the platform.",
            "The information collected from research participants depends on the questions created by individual researchers and the nature of their research projects.",
            "Although EnumConnect primarily supports anonymous data collection, researchers may include questions requesting personal information, such as names, contact details, demographic information, or other identifying details.",
            "Some research projects may also involve sensitive personal data, depending on their subject matter.",
            "Researchers are responsible for ensuring that the information they collect is necessary, lawful, and supported by appropriate participant information, consent, ethical approvals, and other required permissions.",
            "Where personal information is submitted through EnumConnect, it may be processed and stored to facilitate research activities and provide the platform's services.",
          ],
        },
        {
          title: "3.4 Payment Information",
          paragraphs: [
            "When users make or receive payments through EnumConnect, we may collect and maintain:",
          ],
          bullets: [
            "Payment references and transaction identifiers.",
            "Payment amounts and currency.",
            "Project payment allocations.",
            "Platform fees.",
            "Payable amounts and payout records.",
            "Payment statuses.",
            "Refunds, reversals, and adjustments.",
          ],
          paragraphsAfter: [
            "Payment transactions may be processed through third-party payment providers. EnumConnect does not necessarily collect or store complete payment card or banking credentials.",
          ],
        },
        {
          title: "3.5 Technical and Usage Information",
          paragraphs: [
            "When you access EnumConnect, certain technical information may be collected, including:",
          ],
          bullets: [
            "IP address.",
            "Browser type and version.",
            "Device information.",
            "Operating system.",
            "Date and time of access.",
            "Platform usage and interaction records.",
            "Log and diagnostic information.",
          ],
          paragraphsAfter: [
            "This information may be used to maintain platform functionality, improve performance, monitor security, and troubleshoot technical issues.",
          ],
        },
      ],
    },
    {
      id: "how-we-collect-information",
      title: "How We Collect Information",
      paragraphs: [
        "We collect personal information through different channels, including:",
      ],
      bullets: [
        {
          label: "Direct registration:",
          text: "When you create an account or complete your profile.",
        },
        {
          label: "Profile verification:",
          text: "When enumerators submit identification documents, photographs, or academic qualifications.",
        },
        {
          label: "Project activities:",
          text: "When researchers create projects, upload documents, and manage assignments.",
        },
        {
          label: "Research submissions:",
          text: "When enumerators submit survey responses or other research data.",
        },
        {
          label: "Payments:",
          text: "When users initiate or receive payments through the platform.",
        },
        {
          label: "Communications:",
          text: "When you contact our support team, submit complaints, or communicate with other users through supported platform features.",
        },
        {
          label: "Automatic collection:",
          text: "When you access and interact with our website or platform.",
        },
      ],
      closingParagraphs: [
        "We may also receive information from third-party service providers when necessary to provide our services or fulfil legal obligations.",
      ],
    },
    {
      id: "how-we-use-information",
      title: "How We Use Your Information",
      paragraphs: [
        "EnumConnect uses personal information for legitimate and specified purposes, including:",
      ],
      ordered: true,
      bullets: [
        "Creating and managing user accounts.",
        "Verifying enumerator identities and qualifications.",
        "Helping researchers discover and recruit suitable enumerators.",
        "Managing project applications, invitations, and assignments.",
        "Facilitating research data collection and submissions.",
        "Allowing researchers to review submissions and request corrections.",
        "Processing and maintaining payment records.",
        "Sending notifications about applications, assignments, deadlines, payments, and other important activities.",
        "Managing complaints, disputes, and reported accounts.",
        "Maintaining platform security and preventing unauthorised access.",
        "Monitoring platform performance and improving our services.",
        "Meeting applicable legal, regulatory, and compliance requirements.",
      ],
      closingParagraphs: [
        "We will not use personal information for purposes that are incompatible with the purposes for which it was originally collected unless permitted by applicable law.",
      ],
    },
    {
      id: "legal-bases",
      title: "Legal Basis for Processing Personal Data",
      paragraphs: [
        "EnumConnect processes personal data only where there is a valid legal basis under applicable data protection laws.",
        "Depending on the nature and purpose of the processing, these legal bases may include:",
      ],
      bullets: [
        {
          label: "Consent:",
          text: "Where an individual has freely and specifically agreed to the processing of their personal information for a particular purpose.",
        },
        {
          label: "Contractual necessity:",
          text: "Where processing is necessary to provide services, manage accounts, or fulfil obligations under an agreement with a user.",
        },
        {
          label: "Legal obligation:",
          text: "Where processing is necessary to comply with applicable laws or regulatory requirements.",
        },
        {
          label: "Legitimate interests:",
          text: "Where processing is necessary for legitimate business or operational interests, provided those interests do not override the rights and freedoms of the individual.",
        },
        {
          label: "Vital interests or public interest:",
          text: "Where applicable legal conditions permit processing on these grounds.",
        },
      ],
      closingParagraphs: [
        "The applicable legal basis will depend on the specific processing activity.",
        "Where we rely on consent, you may withdraw it at any time. However, withdrawing consent does not affect the lawfulness of processing carried out before its withdrawal.",
      ],
    },
    {
      id: "sharing-information",
      title: "How We Share Your Information",
      paragraphs: [
        "EnumConnect does not sell users' personal information to third parties.",
        "However, we may share information where necessary to provide our services, fulfil contractual obligations, or comply with applicable laws.",
        "Information may be shared with the following categories of recipients:",
      ],
      subsections: [
        {
          title: "7.1 Researchers and Enumerators",
          paragraphs: [
            "Researchers and enumerators may access certain information about one another when necessary for project recruitment, assignment management, communication, and fieldwork coordination.",
            "For example, researchers may view relevant enumerator profiles, qualifications, skills, experience, and verification status when selecting candidates.",
          ],
        },
        {
          title: "7.2 Research Participants and Research Data",
          paragraphs: [
            "Research responses submitted through EnumConnect may be accessible to the researcher responsible for the relevant project and other authorised individuals involved in that research, subject to applicable permissions.",
            "Researchers are responsible for ensuring that access to participant information is appropriate and that research data is handled in accordance with privacy and ethical requirements.",
          ],
        },
        {
          title: "7.3 Payment Service Providers",
          paragraphs: [
            "We may share relevant payment information with third-party payment service providers to facilitate transactions, verify payments, process payouts, and maintain financial records.",
            "Our proposed initial payment provider is PayaStack, subject to account approval and confirmation of supported payment and payout arrangements.",
          ],
        },
        {
          title: "7.4 Technology and Service Providers",
          paragraphs: [
            "We may engage third-party providers to support services such as:",
          ],
          bullets: [
            "Website and application hosting.",
            "Database management.",
            "Authentication.",
            "File storage.",
            "Email and notifications.",
            "Payment processing.",
            "Security and technical support.",
          ],
          paragraphsAfter: [
            "These providers may process personal information on our behalf where necessary to provide their services and subject to appropriate contractual and data protection safeguards.",
          ],
        },
        {
          title: "7.5 Legal and Regulatory Authorities",
          paragraphs: [
            "We may disclose personal information where required by applicable law, a valid legal process, or a lawful request from an authorised regulatory or government authority.",
          ],
        },
        {
          title: "7.6 Business Transfers",
          paragraphs: [
            "If EnumConnect undergoes a merger, restructuring, acquisition, or transfer of business assets, personal information may be transferred as part of that transaction, subject to applicable data protection requirements.",
          ],
        },
      ],
    },
    {
      id: "data-security",
      title: "Data Security",
      paragraphs: [
        "We understand that protecting personal information is essential to maintaining the trust of our users.",
        "EnumConnect is committed to implementing appropriate technical and organisational measures to protect personal information against unauthorised access, disclosure, alteration, loss, destruction, or misuse.",
        "These measures are intended to include:",
      ],
      bullets: [
        "Access controls and role-based permissions.",
        "Secure authentication and account management.",
        "Protected storage of uploaded documents.",
        "Encryption of information in transit and, where supported, at rest.",
        "Appropriate access restrictions for private research data.",
        "Secure handling of payment-related information.",
        "Monitoring and auditing of important administrative activities.",
        "Regular review of security practices.",
      ],
      closingParagraphs: [
        "We also seek to limit the collection and disclosure of personal information to what is necessary for the relevant purposes.",
        "However, no internet-based platform or electronic storage system can be guaranteed to be completely secure.",
        "Users are encouraged to protect their login credentials and notify us promptly if they suspect unauthorised access to their accounts.",
      ],
    },
    {
      id: "data-retention",
      title: "Data Retention",
      paragraphs: [
        "EnumConnect retains personal information only for as long as necessary to fulfil the purposes for which it was collected, unless a longer retention period is required or permitted by applicable law.",
        "Retention periods may depend on:",
      ],
      bullets: [
        "The nature of the information.",
        "The purpose for which it was collected.",
        "The user's relationship with EnumConnect.",
        "Legal and regulatory requirements.",
        "Financial recordkeeping obligations.",
        "Disputes, investigations, or security concerns.",
      ],
      closingParagraphs: [
        "When personal information is no longer required, we will take appropriate steps to delete, anonymise, or securely dispose of it in accordance with applicable requirements.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies and Similar Technologies",
      paragraphs: [
        "EnumConnect may use cookies and similar technologies to support website functionality, improve user experience, maintain sessions, and understand how visitors interact with our platform.",
        "Cookies may help us:",
      ],
      bullets: [
        "Remember user preferences.",
        "Maintain login sessions.",
        "Improve website performance.",
        "Understand website usage.",
        "Support platform security.",
      ],
      closingParagraphs: [
        "Where required, we will provide appropriate information and obtain consent before using non-essential cookies.",
        "Users may manage or disable cookies through their browser settings. However, disabling certain cookies may affect the functionality of some platform features.",
      ],
    },
    {
      id: "international-transfers",
      title: "International Data Transfers",
      paragraphs: [
        "Some of our third-party technology or service providers may store or process personal information outside Nigeria.",
        "Where personal information is transferred outside Nigeria, EnumConnect will ensure that the transfer complies with applicable Nigerian data protection requirements.",
        "Appropriate safeguards will be considered to protect personal information and maintain its confidentiality and security.",
      ],
    },
    {
      id: "privacy-rights",
      title: "Your Privacy Rights",
      paragraphs: [
        "Under the Nigeria Data Protection Act 2023, individuals have certain rights concerning their personal information.",
        "Subject to applicable legal conditions and exceptions, these rights may include:",
      ],
      bullets: [
        {
          label: "Right to be informed:",
          text: "You have the right to understand how and why your personal information is being processed.",
        },
        {
          label: "Right of access:",
          text: "You may request access to personal information we hold about you.",
        },
        {
          label: "Right to rectification:",
          text: "You may request corrections to inaccurate or incomplete personal information.",
        },
        {
          label: "Right to erasure:",
          text: "You may request the deletion of your personal information where applicable.",
        },
        {
          label: "Right to restrict processing:",
          text: "You may request restrictions on certain processing activities.",
        },
        {
          label: "Right to object:",
          text: "You may object to certain types of personal data processing.",
        },
        {
          label: "Right to data portability:",
          text: "You may request your personal information in a structured, commonly used, and machine-readable format where applicable.",
        },
        {
          label: "Right to withdraw consent:",
          text: "Where processing is based on consent, you may withdraw that consent.",
        },
        {
          label: "Rights relating to automated decision-making:",
          text: "You may have rights concerning decisions made solely through automated processing where applicable under the law.",
        },
        {
          label: "Right to lodge a complaint:",
          text: "You may lodge a complaint with the Nigeria Data Protection Commission if you believe your privacy rights have been violated.",
        },
      ],
      closingParagraphs: [
        "To exercise any of these rights, contact us through the privacy contact details provided in this Policy.",
        "We may request additional information to verify your identity before responding to a request.",
        "We will handle requests within the timeframes required by applicable data protection laws.",
      ],
    },
    {
      id: "childrens-privacy",
      title: "Children's Privacy",
      paragraphs: [
        "EnumConnect is designed primarily for researchers and individuals providing field research services.",
        "We do not knowingly collect personal information from children without appropriate legal authorisation and safeguards.",
        "Where a research project involves children or other individuals who may require additional protection, the researcher is responsible for obtaining the necessary parental or legal guardian consent, ethical approvals, and institutional permissions where required.",
        "EnumConnect may restrict or suspend the processing of information relating to children where the required safeguards or permissions have not been established.",
      ],
    },
    {
      id: "research-participant-privacy",
      title: "Research Ethics and Participant Privacy",
      paragraphs: [
        "EnumConnect recognises the importance of ethical research practices and the protection of research participants.",
        "Researchers using the platform are responsible for:",
      ],
      bullets: [
        "Obtaining appropriate research ethics approval or exemption where required.",
        "Securing relevant institutional and site permissions.",
        "Providing participants with appropriate information about the research.",
        "Obtaining informed consent where required.",
        "Ensuring that participation is voluntary.",
        "Collecting only information necessary for the approved research purpose.",
        "Protecting confidential research information.",
        "Following applicable data protection and research ethics requirements.",
      ],
      closingParagraphs: [
        "EnumConnect provides tools for managing research documents, assignments, and data collection activities. However, the platform does not independently issue research ethics approvals or grant institutional permissions.",
        "An EnumConnect membership ID or project-specific field pass does not replace ethics approval, site permission, or participant consent.",
      ],
    },
    {
      id: "third-party-services",
      title: "Third-Party Websites and Services",
      paragraphs: [
        "Our platform may contain links to third-party websites, applications, or services.",
        "These third parties operate independently and may have their own privacy policies and data protection practices.",
        "EnumConnect is not responsible for the privacy practices of external websites or services that we do not control.",
        "We encourage users to review the privacy policies of third-party services before providing personal information to them.",
      ],
    },
    {
      id: "changes",
      title: "Changes to This Privacy Policy",
      paragraphs: [
        "EnumConnect may update this Privacy Policy from time to time to reflect changes in our services, business operations, technology, or applicable legal requirements.",
        "When changes are made, we will update the Last Updated date at the beginning of this document.",
        "Where required by applicable law, we will notify users of significant changes and obtain consent where necessary.",
        "We encourage users to review this Policy periodically to stay informed about how their personal information is handled.",
      ],
    },
    {
      id: "contact-us",
      title: "Contact Us",
      paragraphs: [
        "If you have questions, concerns, or requests relating to this Privacy Policy or the handling of your personal information, you may contact us through the details below.",
      ],
      contactDetails: [
        { label: "Organisation", value: "EnumConnect" },
        {
          label: "Privacy Email",
          value: "enumconnect@gmail.com",
          href: "mailto:enumconnect@gmail.com",
        },
        {
          label: "Website",
          value: "enumconnect.com",
          href: "https://enumconnect.com",
        },
        { label: "Business Address", value: "" },
        { label: "Data Protection Officer / Privacy Contact", value: "" },
      ],
    },
  ] satisfies PrivacyPolicySection[],
};
