import { VENUE_CATEGORY } from "./commonCategory.constants";

export const ROUTES = {
  VENDOR: {
    INDEX: "/vendors",
    VENUES: `/vendors/${VENUE_CATEGORY.VENUES}`,
    LOGIN: "/vendors/login",
    DETAILS: "/vendors/vendor-details",
  },
  VENDOR_PANEL: {
    INDEX: "/vendor-panel/insights",
    PERSONAL_INFO: "/vendor-panel/personal-info",
    SUBSCRIPTION: "/vendor-panel/subscription",
    REVIEWS: "/vendor-panel/reviews",
    ENQUIRIES: "/vendor-panel/enquiries",
    WEDDING_PLANS: "/vendor-panel/wedding-plans",
  },

  HOME: {
    LOGIN: "/login",
    INDEX: "/",
    ABOUT_US: "/about-us",
    CONTACT_US: "/contact-us",
    PROFILE: "/my-profile",
    WISHLIST: "/my-wishlist",
    ENQUIRY: "/my-enquiry",
    REVIEWS: "/my-reviews",
  },
  ADMIN: {
    INDEX: `/sysopdmin/${process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY}`,
    LOGIN: `/sysopdmin/${process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY}/login`,
    CATEGORIES_VENDOR_CATEGORIES: `/sysopdmin/${process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY}/categories/vendor-categories`,
    CATEGORIES_BLOG_CATEGORIES: `/sysopdmin/${process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY}/categories/blog-categories`,
    CATEGORIES_WEDDING_THEME: `/sysopdmin/${process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY}/categories/wedding-theme`,
    CATEGORIES_WEDDING_CULTURE: `/sysopdmin/${process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY}/categories/wedding-culture`,
    ENQUIRIES: `/sysopdmin/${process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY}/enquiries`,
    FILTERS: `/sysopdmin/${process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY}/filters`,
    QUESTIONS: `/sysopdmin/${process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY}/questions`,
    REVIEWS: `/sysopdmin/${process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY}/reviews`,
    TAGS: `/sysopdmin/${process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY}/tags`,
    INVITES: `/sysopdmin/${process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY}/invites`,
    LOCATIONS_STATES: `/sysopdmin/${process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY}/locations/states`,
    LOCATIONS_CITIES: `/sysopdmin/${process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY}/locations/cities`,
    USERS_VENDORS: `/sysopdmin/${process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY}/users/vendors`,
    USERS_CUSTOMERS: `/sysopdmin/${process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY}/users/customers`,
    BLOG: `/sysopdmin/${process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY}/blog`,
    WEDDING_TALES: `/sysopdmin/${process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY}/wedding-tales`,
    TRANSACTIONS: `/sysopdmin/${process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY}/transactions`,
    SETTINGS: `/sysopdmin/${process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY}/settings`,
  },
  INVITES: {
    INDEX: "/invites",
    WEDDING_CARD: "/invites/weddingCard",
    SAVE_THE_DATE: "/invites/saveTheDate",
    VIDEO_TEMPLATES: "/invites/videoCard",
    INVITE_DETAILS: "/invites/invite-details",
  },
  GALLERY: {
    INDEX: "/gallery",
    ASSET_DETAILS: "/gallery/gallery-details",
  },
  BLOG: {
    INDEX: "/blogs",
    BLOG_DETAILS: "/blogs/blog-details",
  },
  WEDDING_TALES: {
    INDEX: "/wedding-tales",
    WEDDING_DETAILS: "/wedding-tales/wedding-tales-details",
  },
  BUDGET_WEDDING: {
    INDEX: "/budget-wedding",
  },
  PLANS: {
    INDEX: "/plans",
  },
};
