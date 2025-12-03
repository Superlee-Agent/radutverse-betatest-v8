import { TourConfig } from "@/components/tour/TourGuide";

export const IP_ASSISTANT_TOUR: TourConfig = {
  storageKey: "tour-ip-assistant",
  steps: [
    {
      id: "welcome",
      title: "Welcome to IP Assistant",
      description:
        "This tool helps you register, license, and manage your intellectual properties. Let's start by exploring the key features.",
      position: "center",
      highlightElement: false,
    },
    {
      id: "file-input",
      selector: "[data-file-input-btn]",
      title: "Upload Your Work",
      description:
        "Click here to upload images, documents, or other files you want to protect and register as intellectual property.",
      position: "bottom",
    },
    {
      id: "chat-input",
      selector: "[data-chat-input]",
      title: "Type Your Request",
      description:
        "Type commands like 'register', 'remix', or ask questions about your IP. The assistant will guide you through the process.",
      position: "top",
    },
    {
      id: "sidebar",
      selector: "[data-nav-item='ip-imagine']",
      title: "Navigation Menu",
      description:
        "Use the sidebar to navigate between different tools: IP Assistant, IP Imagine, Portfolio, History, and Settings.",
      position: "right",
    },
  ],
};

export const IP_IMAGINE_TOUR: TourConfig = {
  storageKey: "tour-ip-imagine",
  steps: [
    {
      id: "welcome",
      title: "Welcome to IP Imagine",
      description:
        "Create, generate, and remix intellectual properties with AI. Let's get started!",
      position: "center",
      highlightElement: false,
    },
    {
      id: "file-input",
      selector: "[data-imagine-file-input]",
      title: "Upload Base Image",
      description:
        "Upload or drag an image here to use as the base for remixing or as a reference for generation.",
      position: "bottom",
    },
    {
      id: "chat-input",
      selector: "[data-imagine-chat-input]",
      title: "Describe Your Creation",
      description:
        "Write a detailed description of what you want to create or how you want to remix your image.",
      position: "top",
    },
    {
      id: "generate-button",
      selector: "[data-imagine-generate-btn]",
      title: "Generate Creation",
      description:
        "Click this button to generate your IP creation based on your description.",
      position: "left",
    },
  ],
};

export const IP_IMAGINE_RESULT_TOUR: TourConfig = {
  storageKey: "tour-ip-imagine-result",
  steps: [
    {
      id: "welcome",
      title: "Your Creation Result",
      description:
        "Here's your generated creation. You can upscale it, register it, or create variations.",
      position: "center",
      highlightElement: false,
    },
    {
      id: "result-image",
      selector: "[data-result-image]",
      title: "Your Generated Image",
      description:
        "This is your AI-generated creation. You can perform various actions on it.",
      position: "bottom",
    },
    {
      id: "upscale-button",
      selector: "[data-upscale-btn]",
      title: "Upscale Image",
      description:
        "Enhance the quality and resolution of your created image for better clarity.",
      position: "left",
    },
    {
      id: "register-button",
      selector: "[data-register-btn]",
      title: "Register Creation",
      description:
        "Register your creation as intellectual property to protect your rights.",
      position: "left",
    },
  ],
};

export const MY_PORTFOLIO_TOUR: TourConfig = {
  storageKey: "tour-my-portfolio",
  steps: [
    {
      id: "welcome",
      title: "Welcome to My Portfolio",
      description:
        "View and manage all your registered intellectual properties in one place.",
      position: "center",
      highlightElement: false,
    },
    {
      id: "balance",
      selector: "[data-portfolio-balance]",
      title: "Your Balance",
      description:
        "This shows your account balance and token holdings from IP registrations.",
      position: "bottom",
    },
    {
      id: "assets-grid",
      selector: "[data-assets-grid]",
      title: "Your IP Assets",
      description:
        "Browse all your registered intellectual properties. Click on any asset to view details.",
      position: "top",
    },
  ],
};

export const HISTORY_TOUR: TourConfig = {
  storageKey: "tour-history",
  steps: [
    {
      id: "welcome",
      title: "Welcome to History",
      description:
        "View all your past conversations and IP transactions in one organized place.",
      position: "center",
      highlightElement: false,
    },
    {
      id: "search",
      selector: "[data-history-search]",
      title: "Search Conversations",
      description: "Use the search bar to find specific conversations or IPs.",
      position: "bottom",
    },
    {
      id: "sessions",
      selector: "[data-history-sessions]",
      title: "Your Sessions",
      description:
        "Click on any session to view the conversation history and details.",
      position: "right",
    },
  ],
};

export const SETTINGS_TOUR: TourConfig = {
  storageKey: "tour-settings",
  steps: [
    {
      id: "welcome",
      title: "Welcome to Settings",
      description:
        "Manage your account preferences, connected services, and security settings.",
      position: "center",
      highlightElement: false,
    },
    {
      id: "auth-section",
      selector: "[data-settings-auth]",
      title: "Authentication",
      description:
        "View and manage your authentication methods and connected wallets.",
      position: "bottom",
    },
    {
      id: "preferences",
      selector: "[data-settings-preferences]",
      title: "User Preferences",
      description:
        "Customize your experience by adjusting your account preferences.",
      position: "top",
    },
  ],
};

export const NFT_MARKETPLACE_TOUR: TourConfig = {
  storageKey: "tour-nft-marketplace",
  steps: [
    {
      id: "welcome",
      title: "Welcome to NFT Marketplace",
      description:
        "Browse, buy, and sell NFTs created from registered intellectual properties.",
      position: "center",
      highlightElement: false,
    },
    {
      id: "browse",
      selector: "[data-marketplace-browse]",
      title: "Browse NFTs",
      description:
        "Explore available NFTs from the community. Filter by category, price, or creator.",
      position: "bottom",
    },
    {
      id: "purchase",
      selector: "[data-marketplace-purchase]",
      title: "Purchase NFTs",
      description:
        "Click on any NFT to view details and purchase if you're interested.",
      position: "top",
    },
  ],
};
