export interface FounderStory {
  name: string
  company: string
  url: string
}

export interface GalleryImage {
  image: string
  imageAlt: string
  label: string
  imageFit?: 'cover' | 'contain'
  imagePosition?: string
  externalLink?: string
}

export interface WorkItem {
  title: string
  bullets: string[]
  image: string
  imageAlt: string
  imageFit?: 'cover' | 'contain'
  imagePosition?: string
  externalLink?: string
  founderStories?: FounderStory[]
  gallery?: GalleryImage[]
}

export interface Approach {
  title: string
  description: string
}

export interface CampaignStat {
  value: string
  label: string
}

export interface Campaign {
  id: string
  title: string
  client: string
  clientUrl?: string
  role: string
  overview: string
  accent: string
  accentLight: string
  stat?: CampaignStat
  workItems: WorkItem[]
}

export const profile = {
  name: 'Yanshu Fan',
  headline: 'Marketing Portfolio',
  linkedin: 'https://www.linkedin.com/in/yanshu-fan-57261532b',
  email: 'yanshufansas@gmail.com',
  bio: 'Creative storyteller with rich multichannel media experience and strong stakeholder coordination skills. I specialize in translating complex ideas into engaging, multi-channel content that strengthens brand presence and drives engagement.',
}

export const founderStories: FounderStory[] = [
  {
    name: 'Susan Toft',
    company: 'Laundry Lady',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7465529775789608960',
  },
  {
    name: 'Edward Swete Kelly',
    company: 'Chronosoft',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7465582645800771584',
  },
  {
    name: 'Sheila Gough Kenyon',
    company: 'Starbound Space Solutions',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7465892165009805312',
  },
  {
    name: 'Will Swain',
    company: 'TerraCipher',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7467039758829993984',
  },
  {
    name: 'Tim Hill',
    company: 'Social Status',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7467070070012157952',
  },
  {
    name: 'Andrew Lawrence',
    company: 'de.iterate',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7467394586009587712',
  },
  {
    name: 'Jacob Banks',
    company: 'Sophiie AI',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7467432363963125760',
  },
  {
    name: 'Kiera Buchanan',
    company: 'Recovery Metrics',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7467756968221298691',
  },
  {
    name: 'Bridget Goldsworthy & Knox Hart',
    company: 'TAILOR',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7467794702503706624',
  },
  {
    name: 'Laurie Nicol',
    company: 'Tendl',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7468157118978777090',
  },
  {
    name: 'Jesse Costelloe',
    company: 'Rise',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7468157142852714496',
  },
]

export const tools = [
  { name: 'Canva', icon: 'icons/canva.png' },
  { name: 'Photoshop', icon: 'icons/photoshop.png' },
  { name: 'Premiere Pro', icon: 'icons/premiere-pro.png' },
  { name: 'CapCut', icon: 'icons/capcut.png' },
  { name: 'Social Pilot', icon: 'icons/social-pilot.png' },
  { name: 'Riverside', icon: 'icons/riverside.png' },
  { name: 'Mailchimp', icon: 'https://cdn.simpleicons.org/mailchimp/FFE01B' },
  { name: 'Pro Tools', icon: 'icons/pro-tools.png' },
  { name: 'Claude', icon: 'icons/claude.png' },
  { name: 'ChatGPT', icon: 'icons/chatgpt.png' },
]

export const platforms = [
  { name: 'LinkedIn', icon: 'icons/linkedin.png' },
  { name: 'Instagram', icon: 'https://cdn.simpleicons.org/instagram/E4405F' },
  { name: 'TikTok', icon: 'https://cdn.simpleicons.org/tiktok/000000' },
  { name: 'X', icon: 'https://cdn.simpleicons.org/x/000000' },
  { name: 'Eventbrite', icon: 'icons/eventbrite.png' },
  { name: 'WeChat', icon: 'https://cdn.simpleicons.org/wechat/07C160' },
  { name: 'Rednote', icon: 'https://cdn.simpleicons.org/xiaohongshu/FF2442' },
]

export const approaches: Approach[] = [
  {
    title: 'Curiosity & Learning',
    description:
      'Constantly exploring new tools and ideas to stay adaptable.',
  },
  {
    title: 'Audience Empathy',
    description:
      'Every campaign starts with understanding people, not just metrics.',
  },
  {
    title: 'Craftsmanship',
    description:
      'Clear communication, thoughtful design, and attention to detail.',
  },
  {
    title: 'Collaboration',
    description:
      'The best ideas always come from working closely with people.',
  },
]

export const campaigns: Campaign[] = [
  {
    id: 'tribe',
    title: 'Global Growth Program Campaign',
    client: 'Tribe Global Ventures',
    clientUrl: 'https://tribeglobal.vc/',
    role: 'Marketing Intern',
    overview:
      'Promoted Tribe\'s Global Expansion Mission through multi-channel communications, including EDM, LinkedIn, founder storytelling, and offline event content.',
    accent: '#E85D4C',
    accentLight: '#FFF0ED',
    stat: {
      value: '494%',
      label: 'Increase in post impressions',
    },
    workItems: [
      {
        title: 'Program Brochure & EDMs',
        bullets: [
          'Researched target audience insights to inform content and design.',
          'Developed program brochure and EDMs from event logistics and website content.',
          'Adapted copy, layout, and visuals for diverse audiences and partners.',
        ],
        image: 'images/tribe-program-brochure.png',
        imageAlt: 'Tribe Global Ventures program brochure',
        imageFit: 'cover',
        imagePosition: 'center top',
        gallery: [
          {
            image: 'images/tribe-program-brochure.png',
            imageAlt: 'Tribe Global Ventures program brochure',
            label: 'Brochure',
            imageFit: 'cover',
            imagePosition: 'center top',
            externalLink:
              'https://drive.google.com/file/d/1rhKJRlRULDG6BXX5nCSqgd1X7NIwDohJ/view?usp=drive_link',
          },
          {
            image: 'images/tribe-edm.png',
            imageAlt: 'Tribe Global Ventures EDM design',
            label: 'EDM',
            imageFit: 'cover',
            imagePosition: 'center top',
          },
        ],
      },
      {
        title: 'Founder Feature Content',
        bullets: [
          'Researched founders across multiple public sources to identify compelling narratives.',
          'Translated complex information into LinkedIn founder feature content for portfolio company partnerships.',
          'Combined portrait photography with brand-aligned graphic design to support social storytelling across Tribe\'s venture ecosystem.',
        ],
        image: 'images/tribe-founder-feature.png',
        imageAlt: 'Tribe founder feature LinkedIn content',
        imageFit: 'cover',
        imagePosition: 'center center',
        founderStories,
      },
      {
        title: 'On-site Event Photography & Videography',
        bullets: [
          'Edited promotional videos using existing event footage.',
          'Captured A-roll and B-roll footage for marketing assets.',
          'Produced event photography and social media content.',
        ],
        image: 'images/tribe-onsite-event.png',
        imageAlt: 'Tribe Global Accelerator on-site event photography',
        imageFit: 'cover',
        imagePosition: 'center top',
      },
      {
        title: 'Testimonial Collateral',
        bullets: [
          'Curated testimonials to strengthen campaign messaging.',
          'Repurposed testimonials for pre- and post-event promotion.',
          'Turned testimonials into shareable visual assets.',
        ],
        image: 'images/tribe-testimonial.png',
        imageAlt: 'Tribe UK Mission testimonials design',
        imageFit: 'cover',
        imagePosition: 'center center',
      },
    ],
  },
  {
    id: 'nongfu',
    title: 'Seeking Source Campaign',
    client: 'Nongfu Spring',
    clientUrl: 'https://www.nongfuspring.com/en/',
    role: 'Brand Assistant',
    overview:
      'An integrated brand campaign for bottled water to increase awareness of water sources and reinforce consumer trust. The campaign involved TVCs, elevator media, influencer collaborations, celebrity collaborations, and on-site events.',
    accent: '#C8102E',
    accentLight: '#FFF5F5',
    stat: {
      value: '2M+',
      label: 'Measurable impressions generated',
    },
    workItems: [
      {
        title: 'TV Commercial (TVC)',
        bullets: [
          'Coordinated production agency selection and communications.',
          'Contributed to script development and revisions.',
          'Coordinated cross-functional support for on-location filming.',
        ],
        image: 'images/nongfu-tvc.png',
        imageAlt: 'Nongfu Spring TV commercial — Changbai Spring natural mineral water',
        imageFit: 'cover',
        imagePosition: 'center 40%',
        externalLink:
          'https://drive.google.com/file/d/1VT2xfjG9HC1HF77q7UC9YXD1-IZRngc5/view?usp=drive_link',
      },
      {
        title: 'Influencer Marketing',
        bullets: [
          'Selected and managed influencer partnerships.',
          'Co-collaborated on draft and campaign messaging.',
          'Reviewed and approved content before publication.',
        ],
        image: 'images/nongfu-influencer.png',
        imageAlt: 'Nongfu Spring influencer marketing — Respect Nature campaign',
        imageFit: 'cover',
        imagePosition: 'center top',
        externalLink:
          'https://www.douyin.com/user/MS4wLjABAAAAp92uu_j4PbJqSq7IC2ChVIEPoep6Ul4BTtTCq0L_JRo?from_tab_name=main&modal_id=7363220578645462322',
      },
      {
        title: 'Sports Celebrity Endorsements',
        bullets: [
          'Coordinated offline livestreams with agencies and internal teams.',
          'Supported cross-department campaign execution.',
          'Produced promotional videos and social media clips.',
        ],
        image: 'images/nongfu-celebrity.png',
        imageAlt: 'Nongfu Spring sports celebrity endorsement with national athletes',
        imageFit: 'cover',
        imagePosition: 'center 35%',
      },
      {
        title: 'On-site Events',
        bullets: [
          'Contributed to event theme and format development.',
          'Coordinated PR, execution agencies, media, participants and influencers.',
          'Supported end-to-end event execution.',
        ],
        image: 'images/nongfu-onsite-event.png',
        imageAlt: 'Nongfu Spring on-site brand activation event on water',
        imageFit: 'cover',
        imagePosition: 'center 30%',
      },
    ],
  },
  {
    id: 'parallelu',
    title: '"Find Your Body Wisdom" Campaign',
    client: 'ParallelU',
    role: 'Social Media Coordinator',
    overview:
      'An integrated brand campaign for brand identity and on-site events in mental health. The campaign involved podcast production, social media content, participant story features, and on-site events.',
    accent: '#D4845C',
    accentLight: '#FFF8F3',
    stat: {
      value: '150+',
      label: 'Offline event attendees driven',
    },
    workItems: [
      {
        title: 'Podcast Production',
        bullets: [
          'Edited full podcast episodes and drafted show notes.',
          'Edited podcast video into short clips to drive audience reach.',
        ],
        image: 'images/parallelu-podcast.png',
        imageAlt: 'Humble Being podcast episode on Xiaoyuzhou',
        imageFit: 'cover',
        imagePosition: 'center top',
      },
      {
        title: 'Social Media & Community',
        bullets: [
          'Designed campaign assets across digital channels.',
          'Supported community engagement through interactive activities and giveaways.',
          'Produced Season 3 — Her Body, Her Wisdom launch collateral.',
        ],
        image: 'images/parallelu-social-media.png',
        imageAlt: 'ParallelU Humble Being social media campaign collateral',
        imageFit: 'cover',
        imagePosition: 'center top',
      },
      {
        title: 'Participant Storytelling',
        bullets: [
          'Identified compelling participant stories aligned with the campaign.',
          'Conducted interviews and filmed short documentary-style videos.',
          'Produced authentic content to strengthen audience connection with the campaign.',
        ],
        image: 'images/parallelu-storytelling.png',
        imageAlt: 'ParallelU participant feature documentary storytelling',
        imageFit: 'cover',
        imagePosition: 'center 45%',
      },
      {
        title: 'On-site Events',
        bullets: [
          'Coordinated participant scheduling and event logistics.',
          'Supported event execution and attendee experiences.',
          'Shot and edited videos and photos.',
        ],
        image: 'images/parallelu-onsite-event.jpg',
        imageAlt: 'ParallelU on-site wellness event in forest setting',
        imageFit: 'cover',
        imagePosition: 'center 40%',
      },
    ],
  },
]
