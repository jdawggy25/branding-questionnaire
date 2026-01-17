import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

// Import all schemas
import { questionnaireSchema, QuestionnaireData } from "@/lib/questionnaire-schema";
import { shortQuestionnaireSchema, ShortQuestionnaireData } from "@/lib/short-questionnaire-schema";
import { portfolioSchema, PortfolioData } from "@/lib/portfolio/portfolio-schema";
import { blogSchema, BlogData } from "@/lib/blog/blog-schema";
import { saasSchema, SaasData } from "@/lib/saas/saas-schema";
import { websiteSchema, WebsiteData } from "@/lib/website/website-schema";
import { brandingQuestionnaireSchema, BrandingData } from "@/lib/branding/branding-schema";

// Import all page configs
import { questionnairePages } from "@/lib/questionnaire-pages";
import { shortQuestionnairePages } from "@/lib/short-questionnaire-pages";
import { portfolioPages } from "@/lib/portfolio/portfolio-pages";
import { blogPages } from "@/lib/blog/blog-pages";
import { saasPages } from "@/lib/saas/saas-pages";
import { websitePages } from "@/lib/website/website-pages";
import { brandingPages } from "@/lib/branding/branding-pages";

import { WebsiteType, questionnaireConfigs } from "@/lib/questionnaire-types";
import { QuestionnairePage } from "@/lib/questionnaire-pages";

// Type definitions for all questionnaire data
type AnyQuestionnaireData = QuestionnaireData | ShortQuestionnaireData | PortfolioData | BlogData | SaasData | WebsiteData | BrandingData;

// Website questionnaire types (have contactInfo structure)
type WebsiteQuestionnaireData = QuestionnaireData | ShortQuestionnaireData | PortfolioData | BlogData | SaasData | WebsiteData;

// Schema registry
const schemaRegistry: Record<string, z.ZodSchema> = {
  full: questionnaireSchema,
  ecommerce: questionnaireSchema,
  short: shortQuestionnaireSchema,
  portfolio: portfolioSchema,
  blog: blogSchema,
  saas: saasSchema,
  website: websiteSchema,
  branding: brandingQuestionnaireSchema,
};

// Pages registry
const pagesRegistry: Record<string, QuestionnairePage[]> = {
  full: questionnairePages,
  ecommerce: questionnairePages,
  short: shortQuestionnairePages,
  portfolio: portfolioPages,
  blog: blogPages,
  saas: saasPages,
  website: websitePages,
  branding: brandingPages,
};

// Branding team recipients
const BRANDING_RECIPIENTS = [
  "josh@comcreate.org",
  "Jake@comcreate.org",
  "Diego@comcreate.org",
  "Ariane@comcreate.org",
];

// Lazy initialization to avoid build-time errors
let resend: Resend | null = null;

function getResend(): Resend {
  if (!resend) {
    resend = new Resend(process.env.RESEND_API_KEY);
  }
  return resend;
}

// Format a single value for display
function formatValue(value: unknown): string {
  if (value === null || value === undefined || value === "") {
    return "Not provided";
  }
  if (Array.isArray(value)) {
    if (value.length === 0) return "None selected";
    return value.map((v) => formatLabel(v)).join(", ");
  }
  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }
  return formatLabel(String(value));
}

// Convert snake_case/camelCase to Title Case
function formatLabel(str: string): string {
  return str
    .replace(/_/g, " ")
    .replace(/([A-Z])/g, " $1")
    .replace(/^\w/, (c) => c.toUpperCase())
    .trim();
}

// Get display label for questionnaire type
function getTypeLabel(type: string): string {
  if (type === "short") return "Quick";
  if (type === "full") return "E-Commerce";
  if (type === "branding") return "Branding";
  const config = questionnaireConfigs[type as WebsiteType];
  return config?.label || formatLabel(type);
}

// Generate HTML email content (for website questionnaire types with contactInfo)
function generateEmailHtml(data: WebsiteQuestionnaireData, pages: QuestionnairePage[], type: string): string {
  const sections = pages.reduce((acc, page) => {
    const partKey = `Part ${page.part}: ${page.partTitle}`;
    if (!acc[partKey]) {
      acc[partKey] = [];
    }
    acc[partKey].push(page);
    return acc;
  }, {} as Record<string, QuestionnairePage[]>);

  const typeLabel = getTypeLabel(type);
  const isQuick = type === "short";

  let html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 800px;
          margin: 0 auto;
          padding: 20px;
        }
        h1 {
          color: #3b82f6;
          border-bottom: 2px solid #3b82f6;
          padding-bottom: 10px;
        }
        h2 {
          color: #1f2937;
          margin-top: 30px;
          padding: 10px;
          background: #f3f4f6;
          border-radius: 6px;
        }
        h3 {
          color: #4b5563;
          margin-top: 20px;
          border-bottom: 1px solid #e5e7eb;
          padding-bottom: 5px;
        }
        .field {
          margin: 10px 0;
          padding: 10px;
          background: #fafafa;
          border-radius: 4px;
        }
        .field-label {
          font-weight: 600;
          color: #374151;
        }
        .field-value {
          color: #4b5563;
          margin-top: 4px;
        }
        .not-provided {
          color: #9ca3af;
          font-style: italic;
        }
        .summary {
          background: #eff6ff;
          border: 1px solid #3b82f6;
          padding: 20px;
          border-radius: 8px;
          margin-bottom: 30px;
        }
        .badge {
          display: inline-block;
          background: #dbeafe;
          color: #1d4ed8;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 10px;
        }
      </style>
    </head>
    <body>
      <h1>${typeLabel} Questionnaire Submission</h1>

      <div class="summary">
        ${isQuick ? '<span class="badge">QUICK QUESTIONNAIRE</span><br>' : ''}
        <strong>Business:</strong> ${data.contactInfo.businessName}<br>
        <strong>Contact:</strong> ${data.contactInfo.fullName}<br>
        <strong>Email:</strong> ${data.contactInfo.businessEmail}<br>
        <strong>Phone:</strong> ${data.contactInfo.phone || "Not provided"}<br>
        <strong>Type:</strong> ${typeLabel}<br>
        <strong>Submitted:</strong> ${new Date().toLocaleString()}
      </div>
  `;

  // Generate content for each part
  for (const [partTitle, partPages] of Object.entries(sections)) {
    html += `<h2>${partTitle}</h2>`;

    for (const page of partPages) {
      const sectionData = (data as Record<string, unknown>)[page.section];
      if (!sectionData || typeof sectionData !== "object") continue;

      html += `<h3>${page.title}</h3>`;

      for (const [key, value] of Object.entries(sectionData as Record<string, unknown>)) {
        const formattedValue = formatValue(value);
        const isNotProvided = formattedValue === "Not provided" || formattedValue === "None selected";

        html += `
          <div class="field">
            <div class="field-label">${formatLabel(key)}</div>
            <div class="field-value ${isNotProvided ? "not-provided" : ""}">
              ${formattedValue}
            </div>
          </div>
        `;
      }
    }
  }

  html += `
    </body>
    </html>
  `;

  return html;
}

// Generate plain text email content (for website questionnaire types with contactInfo)
function generateEmailText(data: WebsiteQuestionnaireData, pages: QuestionnairePage[], type: string): string {
  const sections = pages.reduce((acc, page) => {
    const partKey = `Part ${page.part}: ${page.partTitle}`;
    if (!acc[partKey]) {
      acc[partKey] = [];
    }
    acc[partKey].push(page);
    return acc;
  }, {} as Record<string, QuestionnairePage[]>);

  const typeLabel = getTypeLabel(type);
  const isQuick = type === "short";

  let text = `
${typeLabel.toUpperCase()} QUESTIONNAIRE SUBMISSION${isQuick ? " (QUICK VERSION)" : ""}
${"=".repeat(50)}

Business: ${data.contactInfo.businessName}
Contact: ${data.contactInfo.fullName}
Email: ${data.contactInfo.businessEmail}
Phone: ${data.contactInfo.phone || "Not provided"}
Type: ${typeLabel}
Submitted: ${new Date().toLocaleString()}

`;

  for (const [partTitle, partPages] of Object.entries(sections)) {
    text += `\n${"=".repeat(50)}\n${partTitle}\n${"=".repeat(50)}\n`;

    for (const page of partPages) {
      const sectionData = (data as Record<string, unknown>)[page.section];
      if (!sectionData || typeof sectionData !== "object") continue;

      text += `\n--- ${page.title} ---\n\n`;

      for (const [key, value] of Object.entries(sectionData as Record<string, unknown>)) {
        text += `${formatLabel(key)}: ${formatValue(value)}\n`;
      }
    }
  }

  return text;
}

// Generate HTML email for branding questionnaire
function generateBrandingEmailHtml(data: BrandingData): string {
  const businessName = data.basics.businessName || "Unknown Business";

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 800px;
          margin: 0 auto;
          padding: 20px;
          background: #f9fafb;
        }
        .container {
          background: white;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        h1 {
          color: #111;
          border-bottom: 3px solid #3b82f6;
          padding-bottom: 15px;
          margin-bottom: 20px;
        }
        h2 {
          color: #1f2937;
          margin-top: 30px;
          padding: 12px 16px;
          background: linear-gradient(90deg, #f3f4f6, transparent);
          border-left: 4px solid #3b82f6;
          border-radius: 0 6px 6px 0;
        }
        .field {
          margin: 12px 0;
          padding: 12px 16px;
          background: #fafafa;
          border-radius: 8px;
          border: 1px solid #e5e7eb;
        }
        .field-label {
          font-weight: 600;
          color: #374151;
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .field-value {
          color: #111;
          margin-top: 6px;
          font-size: 15px;
        }
        .not-provided {
          color: #9ca3af;
          font-style: italic;
        }
        .summary {
          background: linear-gradient(135deg, #eff6ff, #dbeafe);
          border: 1px solid #93c5fd;
          padding: 24px;
          border-radius: 12px;
          margin-bottom: 30px;
        }
        .summary h2 {
          margin: 0 0 15px 0;
          padding: 0;
          background: none;
          border: none;
          color: #1d4ed8;
        }
        .color-swatch {
          display: inline-block;
          width: 24px;
          height: 24px;
          border-radius: 4px;
          border: 1px solid #ccc;
          vertical-align: middle;
          margin-right: 8px;
        }
        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 8px;
        }
        .tag {
          background: #e5e7eb;
          color: #374151;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 13px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🎨 Branding Questionnaire</h1>

        <div class="summary">
          <h2>${businessName}</h2>
          <p><strong>Tagline:</strong> ${data.basics.tagline || "Not provided"}</p>
          <p><strong>What they do:</strong> ${data.basics.whatYouDo || "Not provided"}</p>
          <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
        </div>

        <h2>Logo Preferences</h2>
        <div class="field">
          <div class="field-label">Has Existing Logo</div>
          <div class="field-value">${data.logo.hasLogo === "yes" ? "Yes" : data.logo.hasLogo === "no" ? "No" : "Not specified"}</div>
        </div>
        ${data.logo.logoFeedback ? `
        <div class="field">
          <div class="field-label">Logo Feedback</div>
          <div class="field-value">${data.logo.logoFeedback}</div>
        </div>
        ` : ""}
        ${data.logo.logoType && data.logo.logoType.length > 0 ? `
        <div class="field">
          <div class="field-label">Logo Type</div>
          <div class="tags">${data.logo.logoType.map(t => `<span class="tag">${formatLabel(t)}</span>`).join("")}</div>
        </div>
        ` : ""}
        ${data.logo.logoStyle && data.logo.logoStyle.length > 0 ? `
        <div class="field">
          <div class="field-label">Logo Style</div>
          <div class="tags">${data.logo.logoStyle.map(s => `<span class="tag">${formatLabel(s)}</span>`).join("")}</div>
        </div>
        ` : ""}

        <h2>Colors</h2>
        <div class="field">
          <div class="field-label">Has Brand Colors</div>
          <div class="field-value">${data.colors.hasColors === "yes" ? "Yes" : data.colors.hasColors === "no" ? "No - needs help choosing" : "Not specified"}</div>
        </div>
        ${data.colors.colorHex1 || data.colors.colorHex2 || data.colors.colorHex3 ? `
        <div class="field">
          <div class="field-label">Color Hex Codes</div>
          <div class="field-value">
            ${data.colors.colorHex1 ? `<span class="color-swatch" style="background:${data.colors.colorHex1}"></span>${data.colors.colorHex1}` : ""}
            ${data.colors.colorHex2 ? `<span class="color-swatch" style="background:${data.colors.colorHex2}"></span>${data.colors.colorHex2}` : ""}
            ${data.colors.colorHex3 ? `<span class="color-swatch" style="background:${data.colors.colorHex3}"></span>${data.colors.colorHex3}` : ""}
          </div>
        </div>
        ` : ""}
        ${data.colors.colorDescription ? `
        <div class="field">
          <div class="field-label">Color Description</div>
          <div class="field-value">${data.colors.colorDescription}</div>
        </div>
        ` : ""}
        ${data.colors.colorsToAvoid ? `
        <div class="field">
          <div class="field-label">Colors to Avoid</div>
          <div class="field-value">${data.colors.colorsToAvoid}</div>
        </div>
        ` : ""}

        <h2>Typography</h2>
        ${data.typography.fontStyle && data.typography.fontStyle.length > 0 ? `
        <div class="field">
          <div class="field-label">Font Style</div>
          <div class="tags">${data.typography.fontStyle.map(s => `<span class="tag">${formatLabel(s)}</span>`).join("")}</div>
        </div>
        ` : ""}
        ${data.typography.fontMood && data.typography.fontMood.length > 0 ? `
        <div class="field">
          <div class="field-label">Font Mood</div>
          <div class="tags">${data.typography.fontMood.map(m => `<span class="tag">${formatLabel(m)}</span>`).join("")}</div>
        </div>
        ` : ""}

        <h2>Brand Personality</h2>
        ${data.personality.brandWords ? `
        <div class="field">
          <div class="field-label">Brand Words (3-5)</div>
          <div class="field-value">${data.personality.brandWords}</div>
        </div>
        ` : ""}
        ${data.personality.brandNotWords ? `
        <div class="field">
          <div class="field-label">Words the Brand is NOT</div>
          <div class="field-value">${data.personality.brandNotWords}</div>
        </div>
        ` : ""}
        ${data.personality.brandMood && data.personality.brandMood.length > 0 ? `
        <div class="field">
          <div class="field-label">Brand Mood</div>
          <div class="tags">${data.personality.brandMood.map(m => `<span class="tag">${formatLabel(m)}</span>`).join("")}</div>
        </div>
        ` : ""}

        <h2>Inspiration</h2>
        ${data.inspiration.brandsYouLike ? `
        <div class="field">
          <div class="field-label">Brands They Like</div>
          <div class="field-value">${data.inspiration.brandsYouLike}</div>
        </div>
        ` : ""}
        ${data.inspiration.whyLike ? `
        <div class="field">
          <div class="field-label">Why They Like Them</div>
          <div class="field-value">${data.inspiration.whyLike}</div>
        </div>
        ` : ""}
        ${data.inspiration.brandsToAvoid ? `
        <div class="field">
          <div class="field-label">Brands to Avoid</div>
          <div class="field-value">${data.inspiration.brandsToAvoid}</div>
        </div>
        ` : ""}
        ${data.inspiration.overallStyle && data.inspiration.overallStyle.length > 0 ? `
        <div class="field">
          <div class="field-label">Overall Style</div>
          <div class="tags">${data.inspiration.overallStyle.map(s => `<span class="tag">${formatLabel(s)}</span>`).join("")}</div>
        </div>
        ` : ""}

        <h2>Deliverables</h2>
        ${data.deliverables.whatYouNeed && data.deliverables.whatYouNeed.length > 0 ? `
        <div class="field">
          <div class="field-label">What They Need</div>
          <div class="tags">${data.deliverables.whatYouNeed.map(d => `<span class="tag">${formatLabel(d)}</span>`).join("")}</div>
        </div>
        ` : ""}
        ${data.deliverables.timeline ? `
        <div class="field">
          <div class="field-label">Timeline</div>
          <div class="field-value">${formatLabel(data.deliverables.timeline)}</div>
        </div>
        ` : ""}
        ${data.deliverables.budget ? `
        <div class="field">
          <div class="field-label">Budget</div>
          <div class="field-value">${formatLabel(data.deliverables.budget)}</div>
        </div>
        ` : ""}
        ${data.deliverables.notes ? `
        <div class="field">
          <div class="field-label">Additional Notes</div>
          <div class="field-value">${data.deliverables.notes}</div>
        </div>
        ` : ""}
      </div>
    </body>
    </html>
  `;
}

// Generate plain text email for branding questionnaire
function generateBrandingEmailText(data: BrandingData): string {
  const businessName = data.basics.businessName || "Unknown Business";

  return `
BRANDING QUESTIONNAIRE SUBMISSION
${"=".repeat(50)}

Business: ${businessName}
Tagline: ${data.basics.tagline || "Not provided"}
What they do: ${data.basics.whatYouDo || "Not provided"}
Submitted: ${new Date().toLocaleString()}

${"=".repeat(50)}
LOGO PREFERENCES
${"=".repeat(50)}
Has Existing Logo: ${data.logo.hasLogo === "yes" ? "Yes" : data.logo.hasLogo === "no" ? "No" : "Not specified"}
Logo Feedback: ${data.logo.logoFeedback || "Not provided"}
Logo Type: ${data.logo.logoType?.join(", ") || "Not selected"}
Logo Style: ${data.logo.logoStyle?.join(", ") || "Not selected"}

${"=".repeat(50)}
COLORS
${"=".repeat(50)}
Has Brand Colors: ${data.colors.hasColors === "yes" ? "Yes" : data.colors.hasColors === "no" ? "No" : "Not specified"}
Primary Color: ${data.colors.colorHex1 || "Not provided"}
Secondary Color: ${data.colors.colorHex2 || "Not provided"}
Accent Color: ${data.colors.colorHex3 || "Not provided"}
Color Description: ${data.colors.colorDescription || "Not provided"}
Colors to Avoid: ${data.colors.colorsToAvoid || "Not provided"}

${"=".repeat(50)}
TYPOGRAPHY
${"=".repeat(50)}
Font Style: ${data.typography.fontStyle?.join(", ") || "Not selected"}
Font Mood: ${data.typography.fontMood?.join(", ") || "Not selected"}

${"=".repeat(50)}
BRAND PERSONALITY
${"=".repeat(50)}
Brand Words: ${data.personality.brandWords || "Not provided"}
Brand is NOT: ${data.personality.brandNotWords || "Not provided"}
Brand Mood: ${data.personality.brandMood?.join(", ") || "Not selected"}

${"=".repeat(50)}
INSPIRATION
${"=".repeat(50)}
Brands They Like: ${data.inspiration.brandsYouLike || "Not provided"}
Why: ${data.inspiration.whyLike || "Not provided"}
Brands to Avoid: ${data.inspiration.brandsToAvoid || "Not provided"}
Overall Style: ${data.inspiration.overallStyle?.join(", ") || "Not selected"}

${"=".repeat(50)}
DELIVERABLES
${"=".repeat(50)}
What They Need: ${data.deliverables.whatYouNeed?.join(", ") || "Not selected"}
Timeline: ${data.deliverables.timeline || "Not specified"}
Budget: ${data.deliverables.budget || "Not specified"}
Notes: ${data.deliverables.notes || "Not provided"}
  `;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Detect questionnaire type from body
    const questionnaireType: string = body.questionnaireType || "full";

    // Get schema and pages for this type
    const schema = schemaRegistry[questionnaireType];
    const pages = pagesRegistry[questionnaireType];

    if (!schema || !pages) {
      return NextResponse.json(
        { error: "Unknown questionnaire type", type: questionnaireType },
        { status: 400 }
      );
    }

    // Validate with the appropriate schema
    const result = schema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid questionnaire data", details: result.error.issues },
        { status: 400 }
      );
    }

    const data = result.data as AnyQuestionnaireData;
    const typeLabel = getTypeLabel(questionnaireType);

    // Check for Resend API key
    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not configured");
      return NextResponse.json(
        { error: "Email service not configured" },
        { status: 500 }
      );
    }

    // Handle branding questionnaire separately (different data structure)
    if (questionnaireType === "branding") {
      const brandingData = data as BrandingData;
      const businessName = brandingData.basics.businessName || "Unknown Business";

      const emailHtml = generateBrandingEmailHtml(brandingData);
      const emailText = generateBrandingEmailText(brandingData);
      const emailSubject = `🎨 New Branding Questionnaire: ${businessName}`;

      // Send to all branding team recipients
      const { error } = await getResend().emails.send({
        from: process.env.RESEND_FROM_EMAIL || "ComCreate <questionnaire@comcreate.com>",
        to: BRANDING_RECIPIENTS,
        subject: emailSubject,
        html: emailHtml,
        text: emailText,
      });

      if (error) {
        console.error("Resend error:", error);
        return NextResponse.json(
          { error: "Failed to send email" },
          { status: 500 }
        );
      }

      return NextResponse.json({ success: true });
    }

    // Handle other questionnaire types (website, portfolio, etc.)
    // These have contactInfo in their data structure
    const websiteData = data as WebsiteQuestionnaireData;

    // Generate email content
    const emailHtml = generateEmailHtml(websiteData, pages, questionnaireType);
    const emailText = generateEmailText(websiteData, pages, questionnaireType);
    const emailSubject = `New ${typeLabel} Questionnaire: ${websiteData.contactInfo.businessName}`;

    // Send email via Resend
    const { error } = await getResend().emails.send({
      from: process.env.RESEND_FROM_EMAIL || "ComCreate <questionnaire@comcreate.com>",
      to: process.env.QUESTIONNAIRE_RECIPIENT_EMAIL || "hello@comcreate.com",
      replyTo: websiteData.contactInfo.businessEmail,
      subject: emailSubject,
      html: emailHtml,
      text: emailText,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 500 }
      );
    }

    // Optionally send confirmation email to client
    if (process.env.SEND_CLIENT_CONFIRMATION === "true") {
      await getResend().emails.send({
        from: process.env.RESEND_FROM_EMAIL || "ComCreate <questionnaire@comcreate.com>",
        to: websiteData.contactInfo.businessEmail,
        subject: "We received your questionnaire - ComCreate",
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                line-height: 1.6;
                color: #333;
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
              }
              .header {
                background: #030303;
                color: white;
                padding: 30px;
                text-align: center;
                border-radius: 8px 8px 0 0;
              }
              .content {
                background: #f9fafb;
                padding: 30px;
                border-radius: 0 0 8px 8px;
              }
              .highlight {
                color: #3b82f6;
              }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>Thank You, ${websiteData.contactInfo.fullName}!</h1>
            </div>
            <div class="content">
              <p>We've received your website questionnaire for <strong>${websiteData.contactInfo.businessName}</strong>.</p>
              <p>Our team will review your responses and get back to you within <span class="highlight">2-3 business days</span> with next steps.</p>
              <p>In the meantime, if you have any questions, feel free to reply to this email.</p>
              <p>Best regards,<br>The ComCreate Team</p>
            </div>
          </body>
          </html>
        `,
        text: `
Thank You, ${websiteData.contactInfo.fullName}!

We've received your website questionnaire for ${websiteData.contactInfo.businessName}.

Our team will review your responses and get back to you within 2-3 business days with next steps.

In the meantime, if you have any questions, feel free to reply to this email.

Best regards,
The ComCreate Team
        `,
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Questionnaire submission error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
