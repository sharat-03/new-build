lucide.createIcons();

const screenEntry = document.getElementById("screen-entry");
const screenWorkspace = document.getElementById("screen-workspace");
const orderIdInput = document.getElementById("iris-id-input");
const btnStartQa = document.getElementById("btn-start-qa");
const lookupFeedback = document.getElementById("lookup-feedback");
const currentBuildId = document.getElementById("current-build-id");
const sidebarToggleBtn = document.getElementById("sidebar-toggle-btn");
const panelLeft = document.getElementById("panel-left");
const cbToggle = document.getElementById("content-build-toggle");
const statusDropdown = document.getElementById("status-dropdown");
const accordionList = document.getElementById("accordion-list");
const emptyState = document.getElementById("empty-state");
const profileMenu = document.getElementById("profile-menu");
const profileMenuTrigger = document.getElementById("profile-menu-trigger");
const profileDropdown = document.getElementById("profile-dropdown");

const modalOverlay = document.getElementById("modal-overlay");
const jsonModal = document.getElementById("json-modal");
const jsonModalTitle = document.getElementById("json-modal-title");
const jsonModalBody = document.getElementById("json-modal-body");
const commentsModal = document.getElementById("comments-modal");
const commentsModalTitle = document.getElementById("comments-modal-title");
const commentsModalBody = document.getElementById("comments-modal-body");
const ignoreModal = document.getElementById("ignore-modal");
const ignoreModalTitle = document.getElementById("ignore-modal-title");
const ignoreModalText = document.getElementById("ignore-modal-text");
const ignoreConfirmBtn = document.getElementById("ignore-confirm-btn");

const state = {
  currentView: "content",
  statusFilter: "failed",
  hiddenLegacyAccordions: false,
  pendingIgnoreId: null,
  currentCommentCheckpointId: null,
};

const modalNodes = [jsonModal, commentsModal, ignoreModal];

const checkpoints = {
  content: [
    createContactCheckpoint(),
    createContentCheckCheckpoint(),
    createSeoCheckpoint(),
    createFeaturedImageCheckpoint(),
    createSimpleCheckpoint("content", "Spelling, grammar and punctuation", "passed", 1, "Checks for language quality issues across revised copy.", "spellingsGrammarAndPunctuationResponse", [
      { page: "Home", missing: 0, description: "No spelling or punctuation issues found in the revised hero copy.", source: "content" },
      { page: "Practice Areas", missing: 0, description: "Section headings and body copy passed language checks.", source: "content" },
    ]),
    createSimpleCheckpoint("content", "Regional terminology", "failed", 2, "Flags non-US regional words that should be localized.", "nonUsaWordsCheckResponse", [
      { page: "FAQ", missing: 1, description: "Uses 'favour' instead of 'favor'.", source: "content" },
      { page: "About Us", missing: 1, description: "Uses 'organisation' instead of 'organization'.", source: "content" },
    ]),
    createSimpleCheckpoint("content", "Page names validation", "passed", 0, "Checks the page names against the approved page plan.", "pageValidationResponse", [
      { page: "Practice Areas", missing: 0, description: "Page naming matches the approved sitemap.", source: "content" },
      { page: "Contact", missing: 0, description: "Page label is correct and consistent.", source: "content" },
    ]),
    createSimpleCheckpoint("content", "Hero headline effectiveness", "failed", 3, "Reviews whether hero headlines are strong, direct, and aligned with user intent.", "heroResponse", [
      { page: "Home", missing: 1, description: "Headline is too generic for the service area.", source: "content" },
      { page: "Immigration", missing: 1, description: "Headline wraps awkwardly on desktop.", source: "content" },
    ]),
    createSimpleCheckpoint("content", "Meta title and description", "passed", 1, "Validates that metadata was updated along with the requested revision.", "pageValidationResponse", [
      { page: "Family Law", missing: 0, description: "Meta title and description match the approved revision sheet.", source: "content" },
      { page: "DUI / DWI", missing: 0, description: "Metadata is present and within recommended length.", source: "content" },
    ]),
    createSimpleCheckpoint("content", "Tagline usage", "ignored", 4, "Checks whether optional taglines appear only in approved placements.", "taglineAndCtaResponse", [
      { page: "Home", missing: 1, description: "Legacy tagline is still present in the footer block.", source: "content" },
    ]),
  ],
  build: [
    createSimpleCheckpoint("build", "DCT contained clear instructions that were not followed", "failed", 1, "The page-wise instructions in the DCT, including layouts, modules, pull-content requests, sitemap, features, and reference sites, were not properly followed.", "dctInstructionsResponse", [{ page: "Global", missing: 1, description: "Instructions missed", source: "build" }]),
    createSimpleCheckpoint("build", "Page content clearly requested in DCT missing", "failed", 0, "For all pages, content specifically provided in the DCT for certain pages was not added to the site.", "dctContentMissingResponse", [{ page: "Global", missing: 1, description: "Content missing", source: "build" }]),
    createSimpleCheckpoint("build", "Content clearly requested in DCT to NOT be on site is present", "passed", 0, "For all pages, content that was specifically instructed not to be pulled from the client reference/current site was still added.", "dctContentPresentResponse", [{ page: "Global", missing: 0, description: "No forbidden content", source: "build" }]),
    createHeroPresenceCheckpoint("Specific hero image requested in DCT not used without justification", "failed", 1, "Validate whether the DCT-requested hero image/video is used in the website home page hero section by comparing website hero assets with DCT, Media Library, or ZIP reference assets.", "heroImageResponse"),
    createSimpleCheckpoint("build", "Footer elements are inconsistent from DCT instructions", "passed", 0, "Validate whether the footer elements requested in the DCT are correctly implemented in the website footer, including business name/logo, contact details, social icons, business hours, map, CTA, email marketing form, badges/certifications, and additional footer information by comparing website footer content with DCT data for presence, correctness, visibility, and consistency.", "footerElementsResponse", [{ page: "Global", missing: 0, description: "Footer looks good", source: "build" }]),
    createSimpleCheckpoint("build", "Header elements are inconsistent from DCT instructions", "failed", 1, "Validate whether the header elements requested in the DCT are correctly implemented in the website header, including phone number, CTA buttons, social media icons, navigation elements, and additional header information by comparing website header content with DCT data for presence, correctness, visibility, and consistency.", "headerElementsResponse", [{ page: "Global", missing: 1, description: "Header missing items", source: "build" }]),
    createSimpleCheckpoint("build", "Logo elements should have been reformatted to better fit within header", "failed", 1, "Validate whether the header logo is properly cropped and reformatted to fit cleanly within the header without unnecessary elements or excessive whitespace.", "logoFormatResponse", [{ page: "Global", missing: 1, description: "Logo padding issue", source: "build" }]),
    createSimpleCheckpoint("build", "Logo tagline or domain name should have been cropped from logo", "passed", 0, "The logo tagline or domain name was not removed from the original logo file, causing duplication on the page.", "logoTaglineResponse", [{ page: "Global", missing: 0, description: "Logo cleanly cropped", source: "build" }]),
    createSimpleCheckpoint("build", "Logo graphic is blurry", "passed", 0, "Validate whether the website logo appears clear and not blurry or pixelated.", "logoBlurResponse", [{ page: "Global", missing: 0, description: "Logo is crisp", source: "build" }]),
    createSimpleCheckpoint("build", "Hero text has styling issues", "failed", 2, "Validate whether the hero title, description, and CTA have proper styling, alignment, spacing, and readability across desktop and mobile views.", "heroTextResponse", [{ page: "Home", missing: 1, description: "Mobile hero alignment", source: "build" }]),
    createSimpleCheckpoint("build", "Layout is incorrect or has alignment/styling issues", "failed", 0, "Validate whether the website layout, spacing, padding, content alignment, and styling are consistent and generally match the provided Figma/design reference across sections, pages, and responsive views by checking for misalignment, uneven spacing, inconsistent styling, and layout issues within containers, rows, and page structures.", "layoutResponse", [{ page: "Global", missing: 1, description: "Alignment mismatch", source: "build" }]),
    createSimpleCheckpoint("build", "Image, graphics, or icons is too blurry", "passed", 0, "Validate whether images, graphics, and icons on the website appear clear and not blurry or pixelated.", "imagesBlurryResponse", [{ page: "Global", missing: 0, description: "Assets are crisp", source: "build" }]),
    createSimpleCheckpoint("build", "Image has too much overlay or not enough", "failed", 1, "Validate whether image overlays on the website are properly balanced for visibility and readability by checking for overlays that are too dark, too light, uneven, or affecting text readability and image clarity.", "imageOverlayResponse", [{ page: "Global", missing: 1, description: "Hero overlay too dark", source: "build" }]),
    createSimpleCheckpoint("build", "Image, video or icons not relevant to business or industry", "passed", 0, "Validate whether images, videos, graphics, and icons used on the website are relevant and appropriate to the business, services, and industry represented on the site.", "imageRelevanceResponse", [{ page: "Global", missing: 0, description: "Images are relevant", source: "build" }]),
    createSimpleCheckpoint("build", "More relevant images were available but not utilized", "ignored", 1, "Validate whether the most suitable and relevant images available in the customer media library were properly utilized on the website.", "imageBetterResponse", [{ page: "Global", missing: 1, description: "Better assets found", source: "build" }]),
    createSimpleCheckpoint("build", "Image was edited or altered and quality did not improve", "passed", 0, "Validate whether edited or enhanced images on the website appear visually improved and properly rendered without blur, pixelation, distortion, over-filtering, or quality degradation.", "imageEditedResponse", [{ page: "Global", missing: 0, description: "Images look good", source: "build" }]),
    createSimpleCheckpoint("build", "Images has low quality or less resolution", "passed", 0, "Validate whether images, graphics, and icons on the website appear clear, high-quality, and properly rendered without blur, pixelation, distortion, or low-resolution issues.", "imageResResponse", [{ page: "Global", missing: 0, description: "Assets are high res", source: "build" }]),
    createSimpleCheckpoint("build", "Insufficient margin or padding within container or between elements", "failed", 1, "Validate whether margins and paddings between sections, containers, text, images, buttons, cards, and other elements are sufficient, balanced, and consistent across desktop, tablet, and mobile views.", "marginInsuffResponse", [{ page: "Global", missing: 1, description: "Tight spacing in footer", source: "build" }]),
    createSimpleCheckpoint("build", "Margin and padding used inconsistently throughout site", "failed", 0, "Validate whether spacing, margins, and paddings are used consistently across website sections, pages, containers, and responsive views to maintain a clean and balanced layout.", "marginInconsistResponse", [{ page: "Global", missing: 1, description: "Inconsistent section gaps", source: "build" }]),
    createSimpleCheckpoint("build", "Content alignment inconsistent within a container or row", "passed", 0, "Validate whether text, images, buttons, cards, and other elements are properly aligned and evenly positioned within rows, columns, and containers across the website.", "contentAlignResponse", [{ page: "Global", missing: 0, description: "Alignment is consistent", source: "build" }]),
    createSimpleCheckpoint("build", "Style or layout of page not consistent from page to page or within the same page", "failed", 1, "Validate whether the website maintains consistent layout, spacing, styling, and visual structure across pages and sections in alignment with the approved Figma or design reference.", "styleConsistentResponse", [{ page: "Global", missing: 1, description: "Service page variation", source: "build" }]),
    createSimpleCheckpoint("build", "Color not appropriate for industry, BPQ, or customer preference", "passed", 0, "Validate whether the website color scheme and visual styling are appropriate for the business type, BPQ requirements, brand identity, and customer preferences while maintaining a professional and visually consistent appearance.", "colorAppropResponse", [{ page: "Global", missing: 0, description: "Colors match brand", source: "build" }]),
    createSimpleCheckpoint("build", "Too many different colors used in a single area or container", "passed", 0, "Validate that sections, containers, cards, and content areas follow a consistent primary and secondary color scheme without excessive or mismatched color usage. Check for visually inconsistent color combinations or overuse of unrelated colors by comparing the website against the DCT and Figma design references.", "colorManyResponse", [{ page: "Global", missing: 0, description: "Color palette controlled", source: "build" }]),
    createSimpleCheckpoint("build", "Text, containers, or any elements in the content area have poor color contrast or poor color pairing", "failed", 1, "Validate that text, containers, cards, buttons, links, and other content elements use proper color contrast and visually consistent color combinations. Check for hard-to-read text, poor background pairing, excessive color usage, or inconsistent styling by comparing the website against the DCT and Figma design references.", "colorContrastResponse", [{ page: "Global", missing: 1, description: "Low contrast button text", source: "build" }]),
    createSimpleCheckpoint("build", "Field is marked as Required when it shouldn't be", "passed", 0, "Validate that optional form fields are not incorrectly marked as required unless specified in the DCT, PDF, or reference site. Check for unnecessary required indicators, incorrect validation rules, or mismatches between implemented form requirements and the provided source instructions.", "fieldReqNotResponse", [{ page: "Global", missing: 0, description: "No erroneous required fields", source: "build" }]),
    createSimpleCheckpoint("build", "Field not marked as Required when it should be", "failed", 0, "Validate that all required form fields specified in the DCT, PDF, or reference site are correctly marked as required on the website. Check for missing required indicators, incorrect field validation setup, or mismatches between implemented form fields and the provided source requirements.", "fieldReqMissingResponse", [{ page: "Global", missing: 1, description: "Missing required email field", source: "build" }]),
    createSimpleCheckpoint("build", "Form fields text color or background color styled poorly or are hard to read", "failed", 0, "Validate that form text, labels, placeholders, buttons, and background color combinations are readable and visually accessible. Check for poor color contrast, hard-to-read text, low visibility, or styling issues that reduce form readability and user accessibility.", "fieldColorResponse", [{ page: "Global", missing: 1, description: "Form placeholders not readable", source: "build" }]),
    createSimpleCheckpoint("build", "Thank you message has alignment or style issues", "passed", 0, "Validate that the thank-you message is properly aligned, consistently spaced, readable, and visually styled in line with the overall form and page layout. Check for alignment issues, uneven spacing, poor formatting, overlapping elements, or inconsistent styling after form submission.", "thankYouResponse", [{ page: "Global", missing: 0, description: "Thank you message aligned correctly", source: "build" }]),
    createSimpleCheckpoint("build", "Proper heading structure not followed", "failed", 1, "Validate that pages follow the heading hierarchy defined in Zylo using proper H1, H2, H3, and lower-level heading tags in the correct order. Check for missing or multiple H1 tags, skipped heading levels, incorrect heading nesting, and improper use of heading tags that impact content structure, SEO, accessibility, and consistency with Zylo specifications.", "headingStructureResponse", [{ page: "Global", missing: 1, description: "Multiple H1 tags", source: "build" }]),
    createSimpleCheckpoint("build", "Product images are missing or sized/cropped inconsistently or inappropriately", "passed", 0, "Validate product image availability across products, verify correct product-image mapping using DCT inventoryFiles, check image loading and broken image scenarios, compare website images with DCT/Customer Media Library/reference site images, validate consistent image size across product cards and sections, check image cropping consistency and visibility of important product areas, and detect stretched, compressed, distorted, or poorly displayed images.", "productImagesResponse", [{ page: "Global", missing: 0, description: "Product images are consistent", source: "build" }]),
  ],
};

function createBaseCheckpoint(type, title, status, comments, description, jsonKey, commentsData) {
  return {
    id: `${type}-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    type,
    title,
    status,
    comments,
    description,
    jsonKey,
    commentsData,
  };
}

function createSimpleCheckpoint(type, title, status, comments, description, jsonKey, issues) {
  const checkpoint = createBaseCheckpoint(type, title, status, comments, description, jsonKey, buildSampleComments(title));
  checkpoint.variant = "table";
  checkpoint.issues = issues;
  checkpoint.rawJson = { checkpoint_status: status, items: issues };
  return checkpoint;
}

function createHeroPresenceCheckpoint(title, status, comments, description, jsonKey) {
  const checkpoint = createBaseCheckpoint("build", title, status, comments, description, jsonKey, buildSampleComments(title));
  checkpoint.variant = "hero-presence";
  checkpoint.result = {
    dct_media_url: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=800&q=80",
    site_media_url: "https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=800&q=80",
    reason: "Hero media did not match requested asset (similarity 0.42)"
  };
  checkpoint.rawJson = {
    checkpoint_status: status,
    iris_id: "PWS-123456",
    comments: [],
    result: checkpoint.result
  };
  return checkpoint;
}

function createContactCheckpoint() {
  const checkpoint = createBaseCheckpoint(
    "content",
    "Contact details validation",
    "failed",
    3,
    "The system verifies that contact details match the DCT data and are correctly placed in contact areas.",
    "contactDetailsValidationResponse",
    buildSampleComments("Contact details validation")
  );

  checkpoint.variant = "contact";
  checkpoint.summary = [
    ["Address", "4519 Maple Ridge Blvd, Suite 220, Phoenix, AZ 85016"],
    ["Emails", "intake@harpertriallaw.com, support@harpertriallaw.com"],
    ["Phone Numbers", "(602) 555-0198, (602) 555-0144"],
    ["Social Media", "Facebook, LinkedIn"],
  ];
  checkpoint.locations = [
    {
      name: "Contact Page",
      status: "failed",
      notes: "2 mismatches found",
      address: ["4519 Maple Ridge Blvd", "Suite 220", "Phoenix, AZ 85016"],
      email: ["intake@harpertriallaw.com"],
      phone: ["(602) 555-0198"],
      fax: ["(602) 555-0144"],
      social: ["Facebook", "LinkedIn"],
      findings: [
        "Footer still shows the old support email.",
        "Header phone link uses the previous number.",
      ],
    },
    {
      name: "Header",
      status: "failed",
      notes: "1 mismatch found",
      address: ["Address omitted as expected"],
      email: ["Not shown in header"],
      phone: ["(602) 555-0102"],
      fax: ["Not shown"],
      social: ["Not shown"],
      findings: [
        "Displayed phone number does not match the DCT value.",
      ],
    },
    {
      name: "Footer",
      status: "passed",
      notes: "All checks passed",
      address: ["4519 Maple Ridge Blvd", "Suite 220", "Phoenix, AZ 85016"],
      email: ["support@harpertriallaw.com"],
      phone: ["(602) 555-0198"],
      fax: ["(602) 555-0144"],
      social: ["Facebook", "LinkedIn"],
      findings: [
        "Footer contact block matches the approved values.",
      ],
    },
  ];
  checkpoint.rawJson = {
    final_checkpoint_status: checkpoint.status,
    dct_data_summary: checkpoint.summary,
    sections: checkpoint.locations,
  };
  return checkpoint;
}

function createContentCheckCheckpoint() {
  const checkpoint = createBaseCheckpoint(
    "content",
    "Content Check",
    "failed",
    2,
    "The system verifies that the given Zylo content exists on the website across all revised pages.",
    "contentCheckResponse",
    buildSampleComments("Content Check")
  );

  checkpoint.variant = "records";
  checkpoint.records = [
    {
      page: "Home",
      status: "failed",
      count: 2,
      details: [
        "Revised hero paragraph is missing the approved second sentence.",
        "Client-requested CTA line is not present below the hero buttons.",
      ],
    },
    {
      page: "DUI / DWI",
      status: "failed",
      count: 1,
      details: [
        "Old body copy about free consultations is still present in the second section.",
      ],
    },
    {
      page: "Family Law",
      status: "passed",
      count: 0,
      details: [
        "Requested revised content appears correctly across the reviewed section.",
      ],
    },
  ];
  checkpoint.rawJson = {
    checkpoint_status: checkpoint.status,
    missingByPage: checkpoint.records.reduce((acc, record) => {
      acc[record.page] = record.details;
      return acc;
    }, {}),
  };
  return checkpoint;
}

function createSeoCheckpoint() {
  const checkpoint = createBaseCheckpoint(
    "content",
    "SEO Audit",
    "failed",
    2,
    "Checks meta titles, descriptions, heading structure, and image alt coverage.",
    "seoResponse",
    buildSampleComments("SEO Audit")
  );

  checkpoint.variant = "seo";
  checkpoint.pages = [
    { page: "Home", title: "Homepage title exceeds recommended length", description: "Meta description is missing the city modifier", status: "failed" },
    { page: "Criminal Defense", title: "H1 matches the target keyword", description: "Description and canonical are valid", status: "passed" },
  ];
  checkpoint.images = [
    { page: "Family Law", title: "Hero image alt text is empty", description: "Service image needs descriptive alt text", status: "failed" },
    { page: "About Us", title: "All reviewed images have alt text", description: "No SEO image issues found", status: "passed" },
  ];
  checkpoint.rawJson = {
    checkpoint_status: checkpoint.status,
    pages: checkpoint.pages,
    images: checkpoint.images,
  };
  return checkpoint;
}

function createFeaturedImageCheckpoint() {
  const checkpoint = createBaseCheckpoint(
    "content",
    "Featured image presence and relevance",
    "failed",
    1,
    "Checks whether a featured image is present, unique, and aligned with the page content.",
    "featuredImageResponse",
    buildSampleComments("Featured image presence and relevance")
  );

  checkpoint.variant = "records";
  checkpoint.records = [
    {
      page: "Family Law",
      status: "failed",
      count: 1,
      details: ["Featured image is missing from the service page template."],
    },
    {
      page: "Home",
      status: "passed",
      count: 0,
      details: ["Hero image and supporting feature image match the approved revision brief."],
    },
  ];
  checkpoint.rawJson = {
    checkpoint_status: checkpoint.status,
    pages: checkpoint.records,
  };
  return checkpoint;
}

function buildSampleComments(title) {
  return [
    { author: "Shitalajit S", date: "Mar 24, 1:36 PM", text: "Added links from cx old site, url present in DCT are not valid" },
    { author: "dev", date: "Mar 26, 5:47 PM", text: "[Ignored] Ignore testing" },
  ];
}

let sidebarAutoCollapseTimeout = null;

function goToWorkspace(id) {
  if (currentBuildId) currentBuildId.textContent = id.toUpperCase();
  screenEntry.style.display = "none";
  screenEntry.classList.remove("active");

  document.querySelectorAll(".workspace-only").forEach((el) => {
    el.style.display = "flex";
  });

  screenWorkspace.style.display = "block";
  setTimeout(() => {
    screenWorkspace.classList.add("active");
    toggleSidebar(false);
    renderWorkspace();
    lucide.createIcons();

    // Auto-collapse sidebar after 30 seconds
    if (sidebarAutoCollapseTimeout) {
      clearTimeout(sidebarAutoCollapseTimeout);
    }
    sidebarAutoCollapseTimeout = setTimeout(() => {
      if (screenWorkspace.style.display !== "none" && !panelLeft.classList.contains("collapsed")) {
        toggleSidebar(true);
      }
    }, 30000);
  }, 10);
}

function goToEntry() {
  if (sidebarAutoCollapseTimeout) {
    clearTimeout(sidebarAutoCollapseTimeout);
    sidebarAutoCollapseTimeout = null;
  }

  screenWorkspace.classList.remove("active");
  document.querySelectorAll(".workspace-only").forEach((el) => {
    el.style.display = "none";
  });

  setTimeout(() => {
    screenWorkspace.style.display = "none";
    screenEntry.style.display = "flex";
    setTimeout(() => {
      screenEntry.classList.add("active");
      if (currentBuildId) currentBuildId.textContent = "---";
      orderIdInput.value = "";
      lookupFeedback.innerHTML = "";
    }, 10);
  }, 300);
}

document.querySelector(".back-btn")?.addEventListener("click", goToEntry);

function toggleSidebar(forceCollapse = null) {
  const isCollapsed = panelLeft.classList.contains("collapsed");
  const shouldCollapse = forceCollapse !== null ? forceCollapse : !isCollapsed;
  panelLeft.classList.toggle("collapsed", shouldCollapse);
  const icon = sidebarToggleBtn?.querySelector("i");
  if (icon) {
    icon.setAttribute("data-lucide", shouldCollapse ? "panel-right-close" : "panel-left-close");
  }
  lucide.createIcons();
}

function hideLegacyAccordions() {
  if (state.hiddenLegacyAccordions) return;
  document.querySelectorAll(".panel-right > .accordion-item").forEach((item) => item.remove());
  state.hiddenLegacyAccordions = true;
}

function getVisibleCheckpoints() {
  if (state.statusFilter === "all") {
    // Sort array copies so original checklists data ordering remains unmodified
    return [...checkpoints[state.currentView]].sort((a, b) => {
      const order = { failed: 0, ignored: 1, passed: 2 };
      return (order[a.status] ?? 0) - (order[b.status] ?? 0);
    });
  }
  return checkpoints[state.currentView].filter((checkpoint) => checkpoint.status === state.statusFilter);
}

function getCounts(items) {
  return items.reduce((acc, item) => {
    acc[item.status] = (acc[item.status] || 0) + 1;
    return acc;
  }, { passed: 0, failed: 0, ignored: 0 });
}

function getIssueCount(items) {
  return items.reduce((count, item) => count + getCheckpointIssueCount(item), 0);
}

function getCheckpointIssueCount(item) {
  if (item.records) {
    return item.records.reduce((sum, record) => sum + record.count, 0);
  }
  if (item.issues) {
    return item.issues.reduce((sum, issue) => sum + issue.missing, 0);
  }
  if (item.pages || item.images) {
    return [...(item.pages || []), ...(item.images || [])].filter((row) => row.status === "failed").length;
  }
  if (item.locations) {
    return item.locations.reduce((sum, location) => sum + location.findings.filter((f) => !/^Footer contact block matches|All checks passed|Requested revised content appears/.test(f)).length, 0);
  }
  return 0;
}

function renderWorkspace() {
  hideLegacyAccordions();
  renderHeader();
  renderSidebar();
  renderAccordions();
  syncControls();
  lucide.createIcons();

  // Clear any scorecard loading animations
  const loadingElements = document.querySelectorAll(".skeleton-score-pulse");
  loadingElements.forEach(el => {
    el.classList.remove("skeleton-score-pulse");
  });
}

function renderHeader() {
  const title = document.getElementById("checklist-title");
  const summary = document.getElementById("checklist-summary");
  const visible = getVisibleCheckpoints();
  const issueCount = getIssueCount(visible);

  title.textContent = `${capitalize(state.currentView)} Checklist`;
  summary.textContent = `${issueCount} issues identified in ${visible.length} checkpoints`;
  if (state.statusFilter === "all") {
    summary.style.color = "var(--text-secondary)";
  } else {
    summary.style.color = state.statusFilter === "passed" ? "var(--status-pass)" : state.statusFilter === "ignored" ? "var(--status-ignore)" : "var(--status-fail)";
  }

  if (emptyState) {
    emptyState.hidden = visible.length > 0;
  }
}

function renderSidebar() {
  const contentCounts = getCounts(checkpoints.content);
  const buildCounts = getCounts(checkpoints.build);
  const combinedPassed = contentCounts.passed + buildCounts.passed;
  // Consider ignored as failed for the total count
  const combinedFailed = (contentCounts.failed + contentCounts.ignored) + (buildCounts.failed + buildCounts.ignored);
  const totalCheckpoints = combinedPassed + combinedFailed;
  const failedRatio = totalCheckpoints > 0 ? (combinedFailed / totalCheckpoints) * 100 : 0;
  const passedRatio = totalCheckpoints > 0 ? (combinedPassed / totalCheckpoints) * 100 : 0;
  const auditRing = document.getElementById("audit-score-ring");
  const auditLabel = document.getElementById("audit-score-label");
  const auditMiniScore = document.getElementById("audit-mini-score");
  const auditFailedColor = "#dc2626"; // Consistent red for failed/ignored
  const auditPassedColor = "#16a34a";

  const scorePercent = totalCheckpoints > 0 ? Math.round((combinedPassed / totalCheckpoints) * 100) : 0;

  setText("content-passed-count", contentCounts.passed);
  setText("content-failed-count", contentCounts.failed + contentCounts.ignored);
  setText("build-passed-count", buildCounts.passed);
  setText("build-failed-count", buildCounts.failed + buildCounts.ignored);
  setText("audit-passed-count", combinedPassed);
  setText("audit-failed-count", combinedFailed);
  setText("audit-score-text", `${scorePercent}%`);
  setText("audit-mini-score", `${scorePercent}%`);

  if (auditLabel) {
    auditLabel.textContent = "Checkpoints Passed";
  }

  if (auditMiniScore) {
    const miniColor = scorePercent >= 70 ? auditPassedColor : auditFailedColor;
    auditMiniScore.style.color = miniColor;
    auditMiniScore.style.borderColor = miniColor;
  }

  if (auditRing) {
    const ringColor = scorePercent >= 70 ? auditPassedColor : auditFailedColor;
    auditRing.style.setProperty("--audit-progress", `${scorePercent / 100}turn`);
    auditRing.style.setProperty("--audit-ring-color", ringColor);
  }

  const auditPassedCount = document.getElementById("audit-passed-count");
  const auditFailedCount = document.getElementById("audit-failed-count");
  if (auditPassedCount) auditPassedCount.style.color = auditPassedColor;
  if (auditFailedCount) auditFailedCount.style.color = auditFailedColor;
}

function renderAccordions() {
  const visible = getVisibleCheckpoints();
  accordionList.innerHTML = visible.map(renderAccordion).join("");
}

function renderAccordion(checkpoint) {
  const tagClass = getStatusClass(checkpoint.status);
  return `
    <div class="accordion-item ${checkpoint.status === "ignored" ? "ignored" : ""}" data-checkpoint-id="${checkpoint.id}">
      <div class="accordion-header">
        <div class="ah-left">
          <span class="ah-title">${capitalize(checkpoint.type)} - ${checkpoint.title}</span>
          <div class="info-icon" data-tooltip="${escapeHtml(checkpoint.description)}">
            <i data-lucide="info" style="width: 14px;"></i>
          </div>
        </div>
        <div class="ah-right">
          <span class="tag ${tagClass}">${capitalize(checkpoint.status)}</span>
          <button class="ignore-btn" title="Ignore"><i data-lucide="eye-off" style="width: 18px;"></i> Ignore</button>
          <button class="json-btn" title="View JSON"><i data-lucide="braces" style="width: 18px;"></i></button>
          <div class="comment-badge-wrap">
            <i data-lucide="message-square" style="width: 20px; color: var(--text-primary);"></i>
            <span class="comment-count">${checkpoint.comments}</span>
          </div>
          <i data-lucide="chevron-down" class="ah-chevron" style="width: 20px;"></i>
        </div>
      </div>
      <div class="accordion-body">${renderCheckpointBody(checkpoint)}</div>
    </div>
  `;
}

function renderCheckpointBody(checkpoint) {
  if (checkpoint.variant === "hero-presence") return renderHeroPresenceBody(checkpoint);
  if (checkpoint.status === "passed") return renderPassedBody(checkpoint);
  if (checkpoint.variant === "contact") return renderContactBody(checkpoint);
  if (checkpoint.variant === "records") return renderRecordsBody(checkpoint);
  if (checkpoint.variant === "seo") return renderSeoBody(checkpoint);
  return renderSimpleTableBody(checkpoint);
}

function renderHeroPresenceBody(checkpoint) {
  const result = checkpoint.result;
  const isFailed = checkpoint.status !== "passed";
  
  return `
    <div class="hero-presence-view">
      <div class="hero-media-container">
        <!-- Expected (DCT) -->
        <div class="hero-media-box">
          <div class="hero-media-header">
            <span>Expected Media (DCT)</span>
            <span class="badge badge-success">Target</span>
          </div>
          <div class="hero-media-preview">
            <img src="${result.dct_media_url}" alt="Expected Hero Media">
          </div>
        </div>
        
        <!-- Actual (Site) -->
        <div class="hero-media-box">
          <div class="hero-media-header">
            <span>Actual Media (Live Site)</span>
            <span class="badge ${isFailed ? 'badge-error' : 'badge-success'}">Found</span>
          </div>
          <div class="hero-media-preview">
            <img src="${result.site_media_url}" alt="Actual Hero Media">
          </div>
        </div>
      </div>
      
      <!-- Alert / Reason -->
      <div class="hero-reason-alert" style="${isFailed ? '' : 'background: var(--status-pass-bg); border-color: rgba(22, 163, 74, 0.2); color: var(--status-pass);'}">
        <div class="hero-reason-icon">
          <i data-lucide="${isFailed ? 'alert-triangle' : 'check-circle'}" style="width: 20px; height: 20px;"></i>
        </div>
        <div class="hero-reason-content">
          <strong style="${isFailed ? '' : 'color: var(--status-pass);'}">${isFailed ? 'Checkpoint Failed' : 'Checkpoint Passed'}</strong>
          <span style="${isFailed ? '' : 'color: var(--status-pass);'}">${isFailed ? escapeHtml(result.reason) : 'Hero media matched requested asset.'}</span>
        </div>
      </div>
    </div>
  `;
}

function renderPassedBody(checkpoint) {
  const message = getPassedMessage(checkpoint);
  return `
    <div class="passed-state">
      <div class="passed-state-icon-wrap">
        <div class="passed-state-icon">
          <i data-lucide="check" style="width: 28px; height: 28px;"></i>
        </div>
      </div>
      <div class="passed-state-content">
        <h3 class="passed-state-title">Checkpoint Passed</h3>
        <p class="passed-state-text">${message}</p>
      </div>
    </div>
  `;
}

function getPassedMessage(checkpoint) {
  if (checkpoint.variant === "records" && checkpoint.records?.length) {
    return checkpoint.records[0].details?.[0] || "All reviewed items passed validation.";
  }
  if (checkpoint.variant === "seo") {
    return "All reviewed SEO checks passed for this revision checkpoint.";
  }
  if (checkpoint.variant === "contact") {
    return "All reviewed contact detail validations passed for this checkpoint.";
  }
  if (checkpoint.issues?.length) {
    return checkpoint.issues[0].description || "All reviewed items passed validation.";
  }
  return "All reviewed items passed validation.";
}

function renderContactBody(checkpoint) {
  const summaryRows = checkpoint.summary.map(([label, value]) => `<tr><th>${label}</th><td>${value}</td></tr>`).join("");
  const locationBlocks = checkpoint.locations.map((location) => `
    <div class="inner-record" data-record>
      <div class="inner-record-header" data-record-toggle>
        <div class="inner-record-info">
          <span class="inner-record-title">${location.name}</span>
          <span class="inner-record-meta">${location.notes}</span>
        </div>
        <div class="inner-record-actions">
          <span class="status-pill ${location.status}">${capitalize(location.status)}</span>
          <span class="details-chip">View Details</span>
          <i data-lucide="chevron-down" class="inner-chevron" style="width: 16px;"></i>
        </div>
      </div>
      <div class="inner-record-body">
        <div class="detail-grid">
          ${renderDetailCard("Address", location.address)}
          ${renderDetailCard("Email", location.email)}
          ${renderDetailCard("Phone Number", location.phone)}
          ${renderDetailCard("Fax", location.fax)}
          ${renderDetailCard("Social Media Links", location.social)}
          ${renderDetailCard("Validation Findings", location.findings)}
        </div>
      </div>
    </div>
  `).join("");

  return `
    <div class="detail-card" style="margin-bottom: 16px;">
      <div class="detail-card-title">DCT Contact Details</div>
      <table class="compact-table">
        <tbody>${summaryRows}</tbody>
      </table>
    </div>
    ${locationBlocks}
  `;
}

function renderRecordsBody(checkpoint) {
  return checkpoint.records.map((record) => `
    <div class="inner-record" data-record>
      <div class="inner-record-header" data-record-toggle>
        <div class="inner-record-info">
          <span class="inner-record-title">${record.page}</span>
          <span class="inner-record-meta">${record.count} issues identified</span>
        </div>
        <div class="inner-record-actions">
          <span class="status-pill ${record.status}">${capitalize(record.status)}</span>
          <span class="details-chip">View Details</span>
          <i data-lucide="chevron-down" class="inner-chevron" style="width: 16px;"></i>
        </div>
      </div>
      <div class="inner-record-body">
        <ol class="detail-list">${record.details.map((detail) => `<li>${detail}</li>`).join("")}</ol>
      </div>
    </div>
  `).join("");
}

function renderSeoBody(checkpoint) {
  return `
    <div class="detail-card" style="margin-bottom: 16px;">
      <div class="detail-card-title">Pages</div>
      ${renderStatusTable(checkpoint.pages)}
    </div>
    <div class="detail-card">
      <div class="detail-card-title">Images</div>
      ${renderStatusTable(checkpoint.images)}
    </div>
  `;
}

function renderSimpleTableBody(checkpoint) {
  const rows = checkpoint.issues.map((item) => `
    <tr>
      <td><a href="#" class="page-link">${item.page} <i data-lucide="arrow-up-right" style="width: 12px;"></i></a></td>
      <td class="center-col">${item.missing}</td>
      <td>${item.description}</td>
    </tr>
  `).join("");

  return `
    <table class="audit-table">
      <thead>
        <tr>
          <th>Page Name</th>
          <th>Missing in Website</th>
          <th>Error Description</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function renderStatusTable(items) {
  return `
    <table class="compact-table">
      <thead>
        <tr>
          <th>Page</th>
          <th>Details</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        ${items.map((item) => `
          <tr>
            <td>${item.page}</td>
            <td><strong>${item.title}</strong><br>${item.description}</td>
            <td><span class="status-pill ${item.status}">${capitalize(item.status)}</span></td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

function renderDetailCard(title, list) {
  return `
    <div class="detail-card">
      <div class="detail-card-title">${title}</div>
      <ul class="detail-list">${list.map((item) => `<li>${item}</li>`).join("")}</ul>
    </div>
  `;
}

function getStatusClass(status) {
  if (status === "passed") return "tag-passed";
  if (status === "ignored") return "tag-ignored";
  return "tag-failed";
}

function syncControls() {
  if (cbToggle) {
    cbToggle.classList.toggle("build-active", state.currentView === "build");
    cbToggle.querySelectorAll("button").forEach((button) => {
      button.classList.toggle("active", button.dataset.target === state.currentView);
    });
  }

  if (statusDropdown) {
    setText("selected-status", capitalize(state.statusFilter));
    statusDropdown.querySelectorAll(".premium-dropdown-item").forEach((item) => {
      item.classList.toggle("selected", item.dataset.value === state.statusFilter);
    });
  }
}

function setText(id, value) {
  const node = document.getElementById(id);
  if (node) node.textContent = value;
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function getCheckpointById(id) {
  return checkpoints.content.concat(checkpoints.build).find((item) => item.id === id) || null;
}

function openModal(modal) {
  modalOverlay.hidden = false;
  modal.hidden = false;
  lucide.createIcons();
}

function closeModals() {
  modalOverlay.hidden = true;
  modalNodes.forEach((node) => {
    node.hidden = true;
  });
  state.pendingIgnoreId = null;
}

function openJsonModalFor(checkpoint) {
  jsonModalTitle.textContent = `${checkpoint.title} JSON`;
  jsonModalBody.textContent = JSON.stringify(checkpoint.rawJson || checkpoint, null, 2);
  openModal(jsonModal);
}

function openCommentsModalFor(checkpoint) {
  state.currentCommentCheckpointId = checkpoint.id;
  commentsModalTitle.textContent = checkpoint.id.replaceAll("-", "_");
  commentsModalBody.innerHTML = checkpoint.commentsData.map(renderComment).join("");
  openModal(commentsModal);

  // Clear editor
  const editor = document.getElementById("comments-editor");
  if (editor) editor.innerHTML = "";

  // Update composer avatar if possible
  const compAvatar = document.querySelector(".composer-avatar");
  if (compAvatar) compAvatar.textContent = "JD";
}

function renderComment(comment) {
  const initials = comment.author.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
  return `
    <div class="comment-item">
      <div class="comment-avatar">${initials}</div>
      <div class="comment-content">
        <div class="comment-header">
          <span class="comment-author">${comment.author}</span>
          <span class="comment-date">${comment.date}</span>
        </div>
        <div class="comment-bubble">
          <div class="comment-text">${comment.text}</div>
        </div>
      </div>
    </div>
  `;
}

function openIgnoreModalFor(checkpoint) {
  state.pendingIgnoreId = checkpoint.id;

  // Set subtitle in the modal to the checkpoint's title
  const subTitleNode = document.getElementById("ignore-checkpoint-title");
  if (subTitleNode) {
    subTitleNode.textContent = checkpoint.title;
  }

  // Reset the comment input, error message display, and borders
  const commentInput = document.getElementById("ignore-comment-input");
  if (commentInput) {
    commentInput.value = "";
    commentInput.style.borderColor = "";
  }
  const errorMsg = document.getElementById("ignore-error-msg");
  if (errorMsg) {
    errorMsg.style.display = "none";
  }

  openModal(ignoreModal);
}

orderIdInput?.addEventListener("input", (e) => {
  const val = e.target.value.toUpperCase();
  e.target.value = val;
  if (val.length > 3) {
    lookupFeedback.innerHTML = `<span style="color: var(--success)">Build found: Revision review sample workspace</span>`;
  } else if (val.length > 0) {
    lookupFeedback.innerHTML = `<span style="color: var(--text-muted)">Searching...</span>`;
  } else {
    lookupFeedback.innerHTML = "";
  }
});

btnStartQa?.addEventListener("click", () => {
  const val = orderIdInput.value;
  if (val.length < 3) {
    lookupFeedback.innerHTML = `<span style="color: var(--error)">Please enter a valid Order ID</span>`;
    return;
  }
  startRunningAuditLoader(val);
});

// Loader interval references
let loaderProgressInterval;
let loaderTimeInterval;
let loaderSuggestionsInterval;
let loaderGhostInterval;

function startRunningAuditLoader(orderId) {
  const screenLoader = document.getElementById("screen-loader");
  const loaderTitle = document.getElementById("loader-title");
  const loaderBar = document.getElementById("loader-bar");
  const loaderPercent = document.getElementById("loader-percent");
  const loaderTime = document.getElementById("loader-time");
  const loaderSuggestionText = document.getElementById("loader-suggestion-text");

  if (loaderTitle) loaderTitle.textContent = `Analysing ${orderId}`;
  if (loaderBar) loaderBar.style.width = "0%";
  if (loaderPercent) loaderPercent.textContent = "0%";
  if (loaderTime) loaderTime.textContent = "00:00";

  // Clear any existing simulation states
  clearInterval(loaderProgressInterval);
  clearInterval(loaderTimeInterval);
  clearInterval(loaderSuggestionsInterval);
  clearInterval(loaderGhostInterval);

  // Transition Entry -> Loader Screen
  screenEntry.style.display = "none";
  screenEntry.classList.remove("active");

  screenLoader.style.display = "flex";
  setTimeout(() => {
    screenLoader.classList.add("active");
    lucide.createIcons();
  }, 10);

  // Render & initiate background ghost progress checks
  renderLoaderGhostSteps();
  startLoaderGhostAnimation();

  // Start active educational suggestions carousel
  startLoaderSuggestions(loaderSuggestionText);

  // Active Timer counting upwards
  let seconds = 0;
  loaderTimeInterval = setInterval(() => {
    seconds++;
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    if (loaderTime) loaderTime.textContent = `${m}:${s}`;
  }, 1000);

  // Progress Bar computation (simulated 10 seconds to 100%)
  let progress = 0;
  const duration = 10000;
  const stepTime = 50;
  const stepAmount = (100 / (duration / stepTime));

  loaderProgressInterval = setInterval(() => {
    progress += stepAmount;
    if (progress >= 100) {
      progress = 100;
      clearInterval(loaderProgressInterval);
      clearInterval(loaderTimeInterval);
      clearInterval(loaderSuggestionsInterval);
      clearInterval(loaderGhostInterval);

      if (loaderBar) loaderBar.style.width = "100%";
      if (loaderPercent) loaderPercent.textContent = "100%";

      // Delay slightly for high fidelity, then transition to workspace!
      setTimeout(() => {
        screenLoader.style.display = "none";
        screenLoader.classList.remove("active");
        goToWorkspace(orderId);
      }, 500);
    } else {
      if (loaderBar) loaderBar.style.width = `${Math.floor(progress)}%`;
      if (loaderPercent) loaderPercent.textContent = `${Math.floor(progress)}%`;
    }
  }, stepTime);
}

function cancelRunningAudit() {
  clearInterval(loaderProgressInterval);
  clearInterval(loaderTimeInterval);
  clearInterval(loaderSuggestionsInterval);
  clearInterval(loaderGhostInterval);

  const screenLoader = document.getElementById("screen-loader");
  screenLoader.style.display = "none";
  screenLoader.classList.remove("active");

  screenEntry.style.display = "flex";
  setTimeout(() => {
    screenEntry.classList.add("active");
    orderIdInput.value = "";
    lookupFeedback.innerHTML = "";
  }, 10);
}

document.getElementById("btn-cancel-audit")?.addEventListener("click", cancelRunningAudit);

/* --- Loader Ghost Steps Animation --- */
const LOADER_GHOST_CHECKPOINTS = [
  "Checking Page Name...",
  "Validating H1 Tags...",
  "Analyzing Images...",
  "Checking Mobile layout...",
  "Verifying Navigation..."
];

function renderLoaderGhostSteps() {
  const container = document.getElementById("loader-ghost-steps");
  if (!container) return;

  container.innerHTML = LOADER_GHOST_CHECKPOINTS.map((step, index) => `
    <div class="qa-ghost-pill" id="loader-ghost-pill-${index}">
      <div class="qa-ghost-icon-circle"></div>
      <div class="qa-ghost-text" style="width: ${Math.floor(Math.random() * 100 + 150)}px"></div>
    </div>
  `).join('');
}

function startLoaderGhostAnimation() {
  let activeIndex = 0;
  const totalSteps = LOADER_GHOST_CHECKPOINTS.length;

  const updateClasses = () => {
    for (let i = 0; i < totalSteps; i++) {
      const el = document.getElementById(`loader-ghost-pill-${i}`);
      if (!el) continue;

      el.classList.remove('active', 'done');
      const iconCircle = el.querySelector('.qa-ghost-icon-circle');
      if (iconCircle) iconCircle.innerHTML = '';

      if (i < activeIndex) {
        el.classList.add('done');
        if (iconCircle) {
          iconCircle.innerHTML = '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="4"><path d="M20 6L9 17l-5-5"/></svg>';
        }
      } else if (i === activeIndex) {
        el.classList.add('active');
        if (iconCircle) {
          iconCircle.innerHTML = '<div style="width: 8px; height: 8px; border: 2px solid var(--status-pass); border-top-color: transparent; border-radius: 50%; animation: spin 1s linear infinite;"></div>';
        }
      }
    }
    activeIndex = (activeIndex + 1) % totalSteps;
  };

  updateClasses();
  loaderGhostInterval = setInterval(updateClasses, 1000);
}

/* --- Loader Carousel Suggestions --- */
const LOADER_SUGGESTIONS = [
  "Consistent H1 tags help search engines understand your page hierarchy.",
  "Checking sitemap page names ensures flawless navigation plans.",
  "Hero copy analysis ensures immediate call-to-actions are readable and bold.",
  "Mobile viewpoint checking avoids awkward element overflows on small viewports.",
  "Verifying spelling and regional terminology matches approved localization styles.",
  "Compressing image assets boosts page speed and page rank optimization.",
  "Color contrast verification ensures text readability for accessibility."
];

function startLoaderSuggestions(element) {
  if (!element) return;

  let index = 0;
  element.innerHTML = LOADER_SUGGESTIONS[0];
  element.style.opacity = 1;

  loaderSuggestionsInterval = setInterval(() => {
    index = (index + 1) % LOADER_SUGGESTIONS.length;
    element.style.opacity = 0;
    element.style.transition = "opacity 0.4s ease";

    setTimeout(() => {
      element.innerHTML = LOADER_SUGGESTIONS[index];
      element.style.opacity = 1;
    }, 400);
  }, 2200);
}

orderIdInput?.addEventListener("keypress", (e) => {
  if (e.key === "Enter") btnStartQa.click();
});

document.querySelectorAll(".btn-recent").forEach((btn) => {
  btn.addEventListener("click", () => {
    orderIdInput.value = btn.textContent;
    orderIdInput.dispatchEvent(new Event("input"));
    setTimeout(() => btnStartQa.click(), 250);
  });
});

sidebarToggleBtn?.addEventListener("click", () => toggleSidebar());

cbToggle?.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;
  state.currentView = button.dataset.target;
  renderWorkspace();
});

statusDropdown?.querySelector(".premium-dropdown-trigger")?.addEventListener("click", (e) => {
  e.stopPropagation();
  statusDropdown.classList.toggle("open");
});

statusDropdown?.querySelectorAll(".premium-dropdown-item").forEach((item) => {
  item.addEventListener("click", () => {
    state.statusFilter = item.dataset.value;
    statusDropdown.classList.remove("open");
    renderWorkspace();
  });
});

document.addEventListener("click", () => {
  statusDropdown?.classList.remove("open");
});

profileMenuTrigger?.addEventListener("click", (e) => {
  e.stopPropagation();
  const isHidden = profileDropdown?.hasAttribute("hidden");
  if (!profileDropdown) return;
  if (isHidden) {
    profileDropdown.removeAttribute("hidden");
    profileMenuTrigger.setAttribute("aria-expanded", "true");
  } else {
    profileDropdown.setAttribute("hidden", "");
    profileMenuTrigger.setAttribute("aria-expanded", "false");
  }
});

profileDropdown?.addEventListener("click", (e) => {
  e.stopPropagation();
});

accordionList?.addEventListener("click", (e) => {
  const accordionItem = e.target.closest(".accordion-item");
  if (!accordionItem) return;
  const checkpoint = getCheckpointById(accordionItem.dataset.checkpointId);
  if (!checkpoint) return;

  if (e.target.closest(".ignore-btn")) {
    openIgnoreModalFor(checkpoint);
    return;
  }

  if (e.target.closest(".json-btn")) {
    openJsonModalFor(checkpoint);
    return;
  }

  if (e.target.closest(".comment-badge-wrap")) {
    openCommentsModalFor(checkpoint);
    return;
  }

  const recordHeader = e.target.closest("[data-record-toggle]");
  if (recordHeader) {
    const record = recordHeader.closest("[data-record]");
    record.classList.toggle("open");
    const chip = record.querySelector(".details-chip");
    chip?.classList.toggle("active", record.classList.contains("open"));
    return;
  }

  if (e.target.closest(".accordion-header")) {
    accordionItem.classList.toggle("open");
  }
});

modalOverlay?.addEventListener("click", closeModals);
document.getElementById("json-modal-close")?.addEventListener("click", closeModals);
document.getElementById("comments-modal-close")?.addEventListener("click", closeModals);
document.getElementById("ignore-modal-close")?.addEventListener("click", closeModals);
document.getElementById("ignore-cancel-btn")?.addEventListener("click", closeModals);

document.addEventListener("click", (e) => {
  if (!profileMenu?.contains(e.target)) {
    profileDropdown?.setAttribute("hidden", "");
    profileMenuTrigger?.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll(".comments-toolbar button[data-command]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const cmd = btn.dataset.command;
    const val = btn.dataset.value || null;
    document.execCommand(cmd, false, val);
    document.getElementById("comments-editor")?.focus();
  });
});

document.getElementById("comments-send-btn")?.addEventListener("click", () => {
  const editor = document.getElementById("comments-editor");
  if (!editor) return;
  const text = editor.innerHTML.trim();
  if (!text || !state.currentCommentCheckpointId) return;

  const checkpoint = getCheckpointById(state.currentCommentCheckpointId);
  if (checkpoint) {
    const now = new Date();
    const dateStr = now.toLocaleDateString("en-US", { month: "short", day: "numeric" }) +
      ", " +
      now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });

    checkpoint.commentsData.push({
      author: "Patnayakuni Sharat",
      date: dateStr,
      text: text,
    });
    checkpoint.comments = checkpoint.commentsData.length;
    editor.innerHTML = "";
    openCommentsModalFor(checkpoint);
    renderAccordions();
  }
});

ignoreConfirmBtn?.addEventListener("click", () => {
  const checkpoint = getCheckpointById(state.pendingIgnoreId);
  if (!checkpoint) {
    closeModals();
    return;
  }

  const commentInput = document.getElementById("ignore-comment-input");
  const errorMsg = document.getElementById("ignore-error-msg");
  const commentText = commentInput ? commentInput.value.trim() : "";

  if (!commentText) {
    if (errorMsg) {
      errorMsg.style.display = "block";
    }
    if (commentInput) {
      commentInput.style.borderColor = "#ef4444";
      commentInput.focus();
    }
    return;
  }

  // Transition status to ignored
  checkpoint.status = "ignored";

  // Append explanation comment to checkpoint commentsData
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-US", { month: "short", day: "numeric" }) +
    ", " +
    now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });

  checkpoint.commentsData.push({
    author: "John Doe",
    date: dateStr,
    text: `[Ignored] ${commentText}`,
  });
  checkpoint.comments = checkpoint.commentsData.length;

  renderWorkspace();
  closeModals();
});

// Clear validation errors on input
document.getElementById("ignore-comment-input")?.addEventListener("input", (e) => {
  const commentInput = e.target;
  const errorMsg = document.getElementById("ignore-error-msg");
  if (commentInput.value.trim()) {
    if (errorMsg) errorMsg.style.display = "none";
    commentInput.style.borderColor = "";
  }
});

// --- Build Versions Selection and Skeleton Loading Handler ---

// State property to track the current selected version code
state.currentVersion = "V5";

const versionDropdown = document.getElementById("version-dropdown");
const versionDropdownMenu = document.getElementById("version-dropdown-menu");

// Toggle dropdown visibility
versionDropdown?.querySelector(".version-dropdown-trigger")?.addEventListener("click", (e) => {
  e.stopPropagation();
  versionDropdown.classList.toggle("open");
  if (versionDropdownMenu) {
    versionDropdownMenu.style.display = versionDropdown.classList.contains("open") ? "block" : "none";
  }
});

// Dropdown item click logic
versionDropdown?.querySelectorAll(".version-dropdown-item").forEach((item) => {
  item.addEventListener("click", () => {
    const val = item.dataset.value;
    const text = item.dataset.text;

    // Close dropdown
    versionDropdown.classList.remove("open");
    if (versionDropdownMenu) versionDropdownMenu.style.display = "none";

    // Update trigger label
    const selectedTextNode = document.getElementById("selected-version");
    if (selectedTextNode) selectedTextNode.textContent = text;

    // Update selected item class styling
    versionDropdown.querySelectorAll(".version-dropdown-item").forEach(i => i.classList.remove("selected"));
    item.classList.add("selected");

    // Load this version with skeleton animation!
    triggerVersionTransition(val);
  });
});

// Close version dropdown menu when clicking anywhere else
document.addEventListener("click", () => {
  versionDropdown?.classList.remove("open");
  if (versionDropdownMenu) versionDropdownMenu.style.display = "none";
});

function triggerVersionTransition(versionCode) {
  state.currentVersion = versionCode;

  // Render shimmer skeleton mockup cards for checklists
  renderCheckpointsSkeleton();

  // Render loading animations for score card counters and progress rings
  showScoreCardsLoading();

  // Tweak static checklist data for simulated revision progression
  updateCheckpointsForVersion(versionCode);

  // Delay renderWorkspace for 1.2s to simulate build audit computations
  setTimeout(() => {
    renderWorkspace();
  }, 1200);
}

function showScoreCardsLoading() {
  const scoreElements = [
    document.getElementById("audit-score-text"),
    document.getElementById("audit-passed-count"),
    document.getElementById("audit-failed-count"),
    document.getElementById("content-passed-count"),
    document.getElementById("content-failed-count"),
    document.getElementById("build-passed-count"),
    document.getElementById("build-failed-count"),
    document.getElementById("audit-score-ring")
  ];

  scoreElements.forEach(el => {
    if (el) {
      el.classList.add("skeleton-score-pulse");
    }
  });
}

function renderCheckpointsSkeleton() {
  const visibleCount = getVisibleCheckpoints().length || 3;

  // Render pulse card placeholders matching current filters
  accordionList.innerHTML = Array.from({ length: visibleCount }).map(() => `
    <div class="skeleton-item" style="border: 1px solid var(--border-subtle); border-radius: 18px; padding: 24px; background: #ffffff; margin-bottom: 12px; display: flex; flex-direction: column; gap: 14px; box-shadow: var(--shadow-soft);">
      <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
        <div style="display: flex; align-items: center; gap: 10px; width: 50%;">
          <div class="skeleton-shimmer" style="height: 18px; width: 80%; border-radius: 4px;"></div>
          <div class="skeleton-shimmer" style="height: 16px; width: 16px; border-radius: 50%;"></div>
        </div>
        <div style="display: flex; align-items: center; gap: 12px; width: 30%; justify-content: flex-end;">
          <div class="skeleton-shimmer" style="height: 20px; width: 60px; border-radius: 9999px;"></div>
          <div class="skeleton-shimmer" style="height: 28px; width: 60px; border-radius: 6px;"></div>
          <div class="skeleton-shimmer" style="height: 28px; width: 28px; border-radius: 6px;"></div>
        </div>
      </div>
      <div style="display: flex; flex-direction: column; gap: 8px; width: 100%;">
        <div class="skeleton-shimmer" style="height: 12px; width: 95%; border-radius: 4px;"></div>
        <div class="skeleton-shimmer" style="height: 12px; width: 85%; border-radius: 4px;"></div>
      </div>
    </div>
  `).join("");
}

function updateCheckpointsForVersion(versionCode) {
  // Let's modify statuses of dynamic checkpoints so scores/bars recalculate realistically
  checkpoints.content.forEach(c => {
    if (versionCode === "V1") c.status = "failed";
    else c.status = Math.random() > 0.5 ? "passed" : "failed";
  });
  checkpoints.build.forEach(c => {
    if (versionCode === "V1") c.status = "failed";
    else c.status = Math.random() > 0.5 ? "passed" : "failed";
  });
}

renderWorkspace();
console.log("Revision Tool Initialized");
