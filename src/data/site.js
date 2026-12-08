// All publicly visible content of https://incloud-data.com/, captured December 2026.

export const SITE_NAME = 'InCloud Digital & Data';
export const SITE_URL = 'https://incloud-data.com';
export const ENQUIRIES_EMAIL = 'enquiries@incloud-data.com';

export const navigation = [
  {
    label: 'About us',
    to: '/',
    children: [{ label: 'About the Group', to: '/group/' }],
  },
  { label: 'Services', to: '/services/' },
  { label: 'Products', to: '/products/' },
  { label: 'Contact us', to: '/contact-us-2/' },
  { label: 'Our Partners', to: '/our-partners/' },
  { label: 'Partner Portal', to: '/partner-portal/' },
];

export const pages = {
  home: {
    path: '/',
    title: 'InCloud Digital & Data',
    hero: {
      image: 'heroHome',
      overlay: 'rgba(56, 54, 115, 0.56)',
      subtitle: 'Our Distribution Arm',
      words: ['Adding real value to the sale.', 'Software sales a specialty.'],
    },
    heading: { title: 'About InCloud Digital & Data', subtitle: 'The four key points' },
    features: [
      {
        image: 'featLahore',
        alt: 'Lahore Pinned',
        title: 'Lahore Based',
        text: 'Based in Lahore, Pakistan, we are able to provide more than just professional services to medium and large corporates. Rather than giving you a formal written proposal and an invoice, we can also get our hands dirty implementing the recommended work.',
      },
      {
        image: 'featDubai',
        alt: 'DUBAI',
        title: 'Distribution & Sales',
        text: 'In addition to our software, we have also been appointed to distribute unique military grade Artificially Intelligent products that are not easily sourced from this part of the world. All of these brands have been tested by us and can also be supported by us.',
      },
      {
        image: 'featMask',
        alt: 'MASK',
        title: 'We\'ll be "You"',
        text: "Where we are involved in a project that goes beyond the expertise of our partner, we are very happy to join your team, present on your behalf and even carry one of your business cards. Where the sale is simple, of course we don't need to be involved at all.",
      },
      {
        image: 'featSupport',
        alt: 'support',
        title: 'In-House Support',
        text: 'Everything we sell, we can support without having to always refer back to the manufacturer. In the case of our own software no one else can support you better. All we require is for you to raise a ticket and for us to have remote access. We try to avoid on-site visits.',
      },
    ],
  },

  group: {
    path: '/group/',
    title: 'Group - InCloud Digital & Data',
    hero: {
      image: 'heroGroup',
      overlay: 'rgba(52, 52, 60, 0.5)',
      subtitle: 'Our Companies',
      words: ['Different companies, different channels', 'Different products, different verticals'],
    },
    companies: [
      {
        image: 'groupVurella',
        alt: 'V1',
        name: 'VURELLA LTD.',
        tagline: 'Telephony & Video',
        text: 'Enhancing the features and functions of a telephone system\nGeneral CCTV and more specialized surveillance',
        url: 'http://www.vurella.com',
      },
      {
        image: 'groupGhost',
        alt: 'gHOST lOGO',
        name: 'GHOST DIGITAL & DATA LTD.',
        tagline: 'Legal & Law Firms',
        text: 'The best software design in the world creates beautiful interfaces on the surface whilst hiding a powerful and complex software engine deep down and hidden from sight. We know this because the managing partners of the business are ex- large advertising and design agency people, where the most difficult creative challenge is to find a simple and elegant solution to an extremely complex problem.',
        url: 'http://www.ghost-digital.com',
      },
      {
        image: 'groupGdd',
        alt: 'GD&D-logo1 copy resized v2',
        name: 'GD&D LTD.',
        tagline: 'Advertising, Marketing & related Software Development',
        text: 'See how traditional and web marketing come together.\nLook at some of the prestigious clients we work for.\nSee how bespoke software fits into the communications brief.',
        url: 'https://gddltd.com/',
      },
    ],
  },

  services: {
    path: '/services/',
    title: 'Services - InCloud Digital & Data',
    hero: {
      image: 'heroServices',
      overlay: 'rgba(52, 52, 60, 0.5)',
      subtitle: 'Professional Services',
      words: ["A century's worth of knowledge.", 'Consulting. Advertising. Marketing.'],
    },
    heading: { title: 'What we apply our brains to', subtitle: 'Professional Services' },
    items: [
      {
        image: 'svcBespoke',
        alt: 'V&A',
        title: 'Bespoke Work & Team rental',
        paragraphs: [
          'If you want a simple 5 page website, we are not the people to do it. Our expertise covers multi-tenant cloud based or on-premise solutions that are complex and sometimes involving advanced machine learning and customized E-commerce. We have a portfolio that includes advanced telephony on platforms like Cisco and Alcatel-Lucent. To complement this, we also specialize in video and image processing, real-time monitoring dashboards and advanced intranets.',
          'Our competencies include languages, technologies and platforms like Python, .NET, PHP, Java, Microservices, JS and frameworks such as Angular, React to advanced AI using TensorFlow & ML.Net etc.',
        ],
      },
      {
        image: 'svcSi',
        alt: 'alcatel-lucent-logo_0',
        title: 'SI & Consultancy',
        paragraphs: [
          "We work with many solution providers where we provide one or more complex components of an overall project. Examples of this are safe city and similar large scale projects where we design, project manage and sell products from our products' portfolio.",
          'More often we are called in by intermediaries to fill gaps in their expertise, in which case our job ends at a comprehensive functional document and technical specification. Occasionally we are asked to get our hands dirty and implement what we recommend. In cases like these, we would engage third party companies who both have the feet on the ground and the technical excellence to execute the work.',
        ],
      },
      {
        image: 'svcAdvertising',
        alt: 'Dentons_Logo_Purple_RGB_150',
        title: 'Advertising & Marketing',
        paragraphs: [
          "Advertising is about persuasion rather than simple communication. If you don't tap a nerve, you won't get a response. Telling someone they cant afford something maybe the only way of forcing them to buy. It is this expertise, which many designers lack that has attracted some corporate and global clients to us in order to repackage the company or sell a product.",
          'The people involved have worked at world famous ad agencies like Saatchi & Saatchi, McCann Erickson, Ogilvy & Mather and Leo Burnett and can now bring their expertise to Pakistan and the Middle East at a fraction of the price of the companies above. Why not ask to see our portfolio of clients and work?',
        ],
      },
    ],
  },

  products: {
    path: '/products/',
    title: 'Products - InCloud Digital & Data',
    hero: {
      image: 'heroProducts',
      overlay: 'rgba(56, 54, 115, 0.56)',
      subtitle: 'Products',
      words: ['Home grown and third party software.', 'Telephony, Video and Compliance.'],
    },
    heading: {
      title: 'Product Portfolio',
      subtitle: [
        'Here is a collection of our own brands and other third party complementary products.',
        'For more information, please use the contact us page giving details of which products and what markets you are interested in.',
      ],
    },
    items: [
      { image: 'prodRecord', alt: 'vRECORD New Resized', title: 'Telephone Voice Recording', text: "Whether it's on-prem, multi-site or hosted in the cloud, our state of the art recorder will record telephone calls for any size of company using any type of trunk.", href: '/Products/RECORD.pdf' },
      { image: 'prodBoard', alt: 'vBOARD New Resized', title: 'Call Center Wallboard', text: 'This is a product which is both browser or desktop based, that shows the performance statistics of a call center or a selection of departments.', href: '/Products/BOARD.pdf' },
      { image: 'prodAcd', alt: 'vACD New Resized', title: 'Skills Based Call Routing', text: 'When you press 1 for a department, who gets the call? Our ACD product caters for all business scenarios from the longest waiting to the highest skilled agent.', href: '/Products/ACD.pdf' },
      { image: 'prodSupervisor', alt: 'vSupervisor Resized', title: 'Reports and Call Logging', text: "From general telephony to agent performance the supervisor dashboard allows you to see at a glance what's happening or schedule reports regularly.", href: '/Products/SUPERVISOR.pdf' },
      { image: 'prodArms', alt: 'vARMS New Resized', title: 'Access Control System', text: 'Built for Asia and the Middle East, the Auto Registration and Management System can run a safe city, gated areas or anywhere where there is a barrier.', href: '/Products/ARMS.pdf' },
      { image: 'prodCam', alt: 'vCAM New Resized', title: 'IP CCTV', text: 'From small business surveillance to large military installations, we have modules that cater for every situation from motion detection to facial recognition.', href: '/Products/CAM.pdf' },
      // On the live site this button has no link (a popup was planned but never wired up).
      { image: 'prodMitigate', alt: 'mitigateprologo', title: 'Risk Management Software', text: 'This system allows you to score and re-score risks by implementing controls and has algorithms to correlate severity with financial exposure.', href: null },
      { image: 'prodElephant', alt: 'elephantlogo', title: 'Training Management System', text: 'Whether it is compliance training or your own industry training, you can buy our courses or write your own. We keep stats for the company and individuals.', href: '/Products/Migrate-Presentation.pdf' },
      { image: 'prodSps', alt: 'SPSLogo', title: 'Strategic Planning Software', text: 'Every company with a long-term vision can achieve this better using the SPS software. It creates projects and tasks and manages people.', href: 'https://incloud-data.com/DAC6', external: true },
    ],
  },

  contact: {
    path: '/contact-us-2/',
    title: 'Contact us - InCloud Digital & Data',
    hero: {
      image: 'heroContact',
      overlay: 'rgba(52, 52, 60, 0.5)',
      subtitle: 'What would you like?',
      words: ['Products or Services', 'Consultancy or Systems Integration', 'Advertising or Marketing'],
    },
  },

  partners: {
    path: '/our-partners/',
    title: 'Our Partners - InCloud Digital & Data',
    slides: [
      { image: 'slideVurella', url: 'http://www.vurella.com', name: 'Vurella' },
      { image: 'slideOthrys', url: 'https://www.othrys.uk/', name: 'Othrys' },
      { image: 'slideAlcatel', url: 'https://www.al-enterprise.com/en', name: 'Alcatel-Lucent Enterprise' },
      { image: 'slideNuvola', url: 'https://nuvoladistribution.com/', name: 'Nuvola Distribution' },
      { image: 'slideGhost', url: 'https://www.ghost-digital.com/', name: 'Ghost Digital & Data' },
      { image: 'slideMegaCom', url: 'http://www.mega-in.com/mcpl/', name: 'MegaCom' },
      { image: 'slideKinetic', url: 'http://www.kinetic6.co.uk/', name: 'Kinetic6' },
      { image: 'slidePatriot', url: 'http://patriot1tech.com/', name: 'Patriot One Technologies' },
    ],
  },

  partnerPortal: {
    path: '/partner-portal/',
    title: 'Partner Portal - InCloud Digital & Data',
    hero: {
      image: 'heroPartnerPortal',
      overlay: 'rgba(52, 52, 60, 0.5)',
      subtitle: 'Preferred Partners',
      words: ['Restricted access.', 'Not available to end-users.'],
    },
    message: 'Coming Soon...',
  },
};

export const contact = {
  heading: 'Contact Us',
  subheading: 'General Information',
  intro:
    'Whether you need us to complete your software project or you are interested in one of the products we distribute, send us a message. From the message we can determine who is best to contact you. We aim to respond within 24 business hours.',
  shortIntro:
    'Whether you need us to complete your software project or you are interested in one of the products we distribute, send us a message.',
  offices: [
    {
      title: 'PAKISTAN OFFICE ADDRESS',
      lines: ['1st Floor, 2-A Plaza', 'Sui Northern Officers Housing Society, Phase 1,', 'Lahore, Pakistan'],
      oneLine: '1st Floor, 2-A Plaza, Sui Northern Officers Housing Society Phase 1, Lahore, Pakistan',
    },
    {
      title: 'UAE OFFICE ADDRESS',
      lines: ['IFZA PROPERTY. Building A1,', 'Dubai Digital Park, Silicon Oasis,', 'Dubai, United Arab Emirates'],
      oneLine: 'IFZA PROPERTY. Building A1, Dubai Digital Park, Silicon Oasis, Dubai, United Arab Emirates',
    },
  ],
  phones: [
    { number: '+92 42 3892 0896', label: 'Urdu Speaking Landline', country: 'PK' },
    { number: '+44 (0) 208 123 1071', label: 'English Speaking Landline', country: 'UK' },
    { number: '+971 56 217 0454', label: 'English Speaking Landline', country: 'UAE' },
  ],
  email: ENQUIRIES_EMAIL,
};

export const footer = {
  social: [
    { label: 'Facebook', href: '#' },
    { label: 'Twitter', href: '#' },
    { label: 'Dribbble', href: '#' },
    { label: 'Instagram', href: '#' },
  ],
  copyright: ['Copyright 2026 InCloud Digital & Data (Pvt.) Ltd. ©', 'All Rights Reserved'],
};
