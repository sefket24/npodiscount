export type Tag =
  | "marketing"
  | "design"
  | "fundraising"
  | "operations"
  | "communication"
  | "productivity";

export interface Tool {
  name: string;
  description: string;
  link: string;
  tags: Tag[];
  badge?: string; // e.g. "Free", "Up to 75% off"
}

export const TOOLS: Tool[] = [
  {
    name: "Google for Nonprofits",
    description:
      "Access Google Workspace, Google Ad Grants ($10k/mo in ads), YouTube Nonprofit Program, and Google Maps at no cost.",
    link: "https://www.google.com/nonprofits/",
    tags: ["marketing", "operations", "productivity"],
    badge: "Free",
  },
  {
    name: "Canva for Nonprofits",
    description:
      "Full access to Canva Pro — premium templates, brand kits, and collaboration tools — completely free for verified nonprofits.",
    link: "https://www.canva.com/canva-for-nonprofits/",
    tags: ["design", "marketing"],
    badge: "Free",
  },
  {
    name: "TechSoup",
    description:
      "Discounted and donated tech from Microsoft, Adobe, Intuit, and 100+ other vendors. The nonprofit equivalent of a tech warehouse.",
    link: "https://www.techsoup.org/",
    tags: ["operations", "productivity", "design"],
    badge: "Deep discounts",
  },
  {
    name: "Notion for Nonprofits",
    description:
      "Free Notion Plus plan for eligible nonprofits. Use it for wikis, project tracking, donor notes, SOPs, and team collaboration.",
    link: "https://www.notion.so/nonprofits",
    tags: ["operations", "productivity"],
    badge: "Free",
  },
  {
    name: "Slack for Nonprofits",
    description:
      "85% discount on Slack's paid plans. Keep your team coordinated with channels, shared files, and integrations.",
    link: "https://slack.com/intl/en-us/help/articles/204368833-Apply-for-the-Slack-for-Nonprofits-discount",
    tags: ["operations", "communication"],
    badge: "85% off",
  },
  {
    name: "Airtable for Nonprofits",
    description:
      "Up to 50% off Airtable plans via TechSoup. Build donor databases, event trackers, and grant management workflows with no code.",
    link: "https://www.techsoup.org/airtable",
    tags: ["operations", "fundraising"],
    badge: "50% off",
  },
  {
    name: "Mailchimp Nonprofit Discount",
    description:
      "15% discount on paid Mailchimp plans for verified nonprofits. Run email campaigns, newsletters, and automated donor journeys.",
    link: "https://mailchimp.com/help/nonprofit-discount/",
    tags: ["marketing", "fundraising"],
    badge: "15% off",
  },
  {
    name: "HubSpot for Nonprofits",
    description:
      "Free CRM plus up to 40% off Marketing Hub. Manage donor relationships, track outreach, and automate follow-ups.",
    link: "https://www.hubspot.com/nonprofits",
    tags: ["marketing", "fundraising", "operations"],
    badge: "40% off",
  },
  {
    name: "Asana for Nonprofits",
    description:
      "50% off Asana's paid tiers for nonprofits. Coordinate campaigns, track deliverables, and manage volunteer tasks with clarity.",
    link: "https://asana.com/nonprofits",
    tags: ["operations", "productivity"],
    badge: "50% off",
  },
  {
    name: "Salesforce Nonprofit Success Pack",
    description:
      "Free Salesforce CRM (up to 10 licenses) purpose-built for nonprofits — donor management, grant tracking, and program outcomes.",
    link: "https://www.salesforce.org/nonprofit/",
    tags: ["fundraising", "operations"],
    badge: "Free",
  },
  {
    name: "Givebutter",
    description:
      "Free fundraising platform with $0 platform fee. Launch donation pages, events, and peer-to-peer campaigns without a monthly cost.",
    link: "https://givebutter.com/",
    tags: ["fundraising"],
    badge: "Free platform",
  },
  {
    name: "Adobe Creative Cloud for Nonprofits",
    description:
      "Deeply discounted access to Photoshop, Illustrator, Premiere Pro, and the full Creative Cloud suite via TechSoup.",
    link: "https://www.adobe.com/creativecloud/buy/nonprofit.html",
    tags: ["design"],
    badge: "Up to 60% off",
  },
  {
    name: "Zoom for Nonprofits",
    description:
      "50% off Zoom Business or Business Pro for qualifying nonprofits. Host board meetings, donor calls, and virtual events.",
    link: "https://zoom.us/nonprofits",
    tags: ["communication", "operations"],
    badge: "50% off",
  },
  {
    name: "Microsoft 365 for Nonprofits",
    description:
      "Free Microsoft 365 Business Basic (email, Teams, SharePoint) for up to 10 users. Discounted premium tiers for larger teams.",
    link: "https://www.microsoft.com/en-us/nonprofits/microsoft-365",
    tags: ["operations", "productivity", "communication"],
    badge: "Free",
  },
];
