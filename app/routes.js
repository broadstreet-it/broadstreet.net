import { index, route } from "@react-router/dev/routes";
import { SERVICE_DETAIL_PATHS } from "./data/servicePaths.js";
import { BLOG_ARCHIVE_SLUGS } from "./data/blogArchiveSlugs.js";
import { BLOG_PAGES } from "./data/blog.js";
import { VIDEO_REVIEWS } from "./data/reviews.js";

// One entry per page. Every route is prerendered to static HTML at build time
// (see react-router.config.js). To add a page: create app/pages/<name>.jsx and add it here.
export default [
  index("pages/home.jsx"),
  route("about-broadstreet-consulting-camden-scs-trusted-digital-marketing-partner", "pages/about-broadstreet-consulting-camden-scs-trusted-digital-marketing-partner.jsx"),
  route("blog/3-great-simple-ways-increase-your-online-presence", "pages/blog/3-great-simple-ways-increase-your-online-presence.jsx"),
  route("blog/5-key-steps-getting-your-home-business-found-online", "pages/blog/5-key-steps-getting-your-home-business-found-online.jsx"),
  route("blog/5-tips-succeeding-google-adwords", "pages/blog/5-tips-succeeding-google-adwords.jsx"),
  route("blog/ai-alone-isnt-marketing-strategy", "pages/blog/ai-alone-isnt-marketing-strategy.jsx"),
  route("blog/being-google-guide-series-part-1", "pages/blog/being-google-guide-series-part-1.jsx"),
  route("blog/celebrating-world-computer-literacy-day-december-2", "pages/blog/celebrating-world-computer-literacy-day-december-2.jsx"),
  route("blog/google-ads-vs-seo-which-right-your-sumter-or-camden-sc-business", "pages/blog/google-ads-vs-seo-which-right-your-sumter-or-camden-sc-business.jsx"),
  route("blog/local-seo-101-how-columbia-and-camden-sc-businesses-can-rank-higher-google", "pages/blog/local-seo-101-how-columbia-and-camden-sc-businesses-can-rank-higher-google.jsx"),
  route("blog/storefront-online-store-guide-ecommerce-camden-and-columbia-sc-retailers", "pages/blog/storefront-online-store-guide-ecommerce-camden-and-columbia-sc-retailers.jsx"),
  route("blog/using-google-street-view-and-360-spherical-camera-showcase-your-small-business", "pages/blog/using-google-street-view-and-360-spherical-camera-showcase-your-small-business.jsx"),
  route("blog/what-we-love-about-small-towns-and-why-we-never-left", "pages/blog/what-we-love-about-small-towns-and-why-we-never-left.jsx"),
  route("blog/why-your-business-isnt-showing-google-and-how-fix-it", "pages/blog/why-your-business-isnt-showing-google-and-how-fix-it.jsx"),
  route("blog/why-your-camden-sc-small-business-needs-mobile-friendly-website-2026", "pages/blog/why-your-camden-sc-small-business-needs-mobile-friendly-website-2026.jsx"),
  route("blog/your-website-ugly-christmas-sweater", "pages/blog/your-website-ugly-christmas-sweater.jsx"),
  // Blog posts imported from the old site (content in app/data/blog-archive/).
  ...BLOG_ARCHIVE_SLUGS.map((slug) => route(`blog/${slug}`, "pages/blog-archive-post.jsx", { id: `blog-${slug}` })),
  route("blogs", "pages/blogs.jsx", { id: "blogs" }),
  ...Array.from({ length: BLOG_PAGES - 1 }, (_, i) => route(`blogs/page/${i + 2}`, "pages/blogs.jsx", { id: `blogs-page-${i + 2}` })),
  route("broadstreet-consulting-google-partners-google-adwords-certified", "pages/broadstreet-consulting-google-partners-google-adwords-certified.jsx"),
  route("buster", "pages/buster.jsx"),
  route("camden-sc", "pages/camden-sc.jsx"),
  route("contact", "pages/contact.jsx"),
  route("danielle-wolsleben", "pages/danielle-wolsleben.jsx"),
  route("downloads", "pages/downloads.jsx"),
  route("john-jackson", "pages/john-jackson.jsx"),
  route("lancaster-sc", "pages/lancaster-sc.jsx"),
  route("mary-souto", "pages/mary-souto.jsx"),
  route("nyia-langley", "pages/nyia-langley.jsx"),
  route("portfolio", "pages/portfolio.jsx"),
  route("portfolio/big-red-barn-retreat", "pages/portfolio/big-red-barn-retreat.jsx"),
  route("portfolio/kershaw-county-council-on-aging", "pages/portfolio/kershaw-county-council-on-aging.jsx"),
  route("portfolio/24-hour-garage-door-service", "pages/portfolio/24-hour-garage-door-service.jsx"),
  route("portfolio/brazell-exterminating-home-repair", "pages/portfolio/brazell-exterminating-home-repair.jsx"),
  route("portfolio/browns-oil-lube", "pages/portfolio/browns-oil-lube.jsx"),
  route("portfolio/carolina-scoop-crew", "pages/portfolio/carolina-scoop-crew.jsx"),
  route("portfolio/commercial-dock-and-door-systems", "pages/portfolio/commercial-dock-and-door-systems.jsx"),
  route("portfolio/d-t-steel-inc", "pages/portfolio/d-t-steel-inc.jsx"),
  route("portfolio/glens-import-services-llc", "pages/portfolio/glens-import-services-llc.jsx"),
  route("portfolio/handy-man-purpose-llc", "pages/portfolio/handy-man-purpose-llc.jsx"),
  route("portfolio/hannaty-custom-powder-coating", "pages/portfolio/hannaty-custom-powder-coating.jsx"),
  route("portfolio/kb-cores", "pages/portfolio/kb-cores.jsx"),
  route("portfolio/laureledu", "pages/portfolio/laureledu.jsx"),
  route("portfolio/nature-teacher-preserve", "pages/portfolio/nature-teacher-preserve.jsx"),
  route("portfolio/palmetto-glass", "pages/portfolio/palmetto-glass.jsx"),
  route("portfolio/powers-gregory-heating-cooling-hvac", "pages/portfolio/powers-gregory-heating-cooling-hvac.jsx"),
  route("portfolio/river-valley-recycling", "pages/portfolio/river-valley-recycling.jsx"),
  route("portfolio/signs-unlimited-sc", "pages/portfolio/signs-unlimited-sc.jsx"),
  route("portfolio/stars-campus-solutions", "pages/portfolio/stars-campus-solutions.jsx"),
  route("portfolio/thompson-rental-services", "pages/portfolio/thompson-rental-services.jsx"),
  route("portfolio/torres-law-firm", "pages/portfolio/torres-law-firm.jsx"),
  route("portfolio/town-elgin", "pages/portfolio/town-elgin.jsx"),
  route("portfolio/tyler-brothers", "pages/portfolio/tyler-brothers.jsx"),
  route("search", "pages/search.jsx"),
  route("services", "pages/services.jsx"),
  // One page per service item (content in app/data/serviceDetails.jsx).
  ...SERVICE_DETAIL_PATHS.map((p) => {
    const path = p.replace(/^\/|\/$/g, "");
    return route(path, "pages/service-detail.jsx", { id: `service-${path.replace(/\//g, "-")}` });
  }),
  // 2026 redesign: service groups, new offerings and service areas.
  route("services/get-found", "pages/services/get-found.jsx"),
  route("services/websites", "pages/services/websites.jsx"),
  route("services/stay-connected", "pages/services/stay-connected.jsx"),
  route("services/grow", "pages/services/grow.jsx"),
  route("services/bridges-crm", "pages/services/bridges-crm.jsx"),
  ...[
    "web-design-columbia-sc", "web-design-lexington-sc", "web-design-sumter-sc", "web-design-florence-sc",
    "web-design-darlington-sc", "web-design-aiken-sc", "web-design-myrtle-beach-sc", "web-design-charlotte-nc",
  ].map((slug) => route(slug, "pages/service-area.jsx", { id: `area-${slug}` })),
  route("services/web-mobile-app-development", "pages/services/web-mobile-app-development.jsx"),
  route("site-map", "pages/site-map.jsx"),
  route("staff", "pages/staff.jsx"),
  route("tiffany-massey", "pages/tiffany-massey.jsx"),
  route("tom-sliker-technical-expert-digital-marketing-social-media-google-seo-search-marketing", "pages/tom-sliker-technical-expert-digital-marketing-social-media-google-seo-search-marketing.jsx"),
  route("tom-sliker", "pages/tom-sliker.jsx"),
  route("web-success-videos", "pages/web-success-videos.jsx"),
  route("web-success", "pages/web-success.jsx"),
  route("what-our-clients-are-saying", "pages/what-our-clients-are-saying.jsx"),
  // Client video stories (data in app/data/reviews.js).
  ...VIDEO_REVIEWS.map((v) => route(v.story.replace(/^\/|\/$/g, ""), "pages/video-story.jsx", { id: `story-${v.youtube}` })),
  route("*", "pages/not-found.jsx"),
];
