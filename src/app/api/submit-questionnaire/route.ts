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

// Import all page configs
import { questionnairePages } from "@/lib/questionnaire-pages";
import { shortQuestionnairePages } from "@/lib/short-questionnaire-pages";
import { portfolioPages } from "@/lib/portfolio/portfolio-pages";
import { blogPages } from "@/lib/blog/blog-pages";
import { saasPages } from "@/lib/saas/saas-pages";
import { websitePages } from "@/lib/website/website-pages";

import { WebsiteType, questionnaireConfigs } from "@/lib/questionnaire-types";
import { QuestionnairePage } from "@/lib/questionnaire-pages";

// Type definitions for all questionnaire data
type AnyQuestionnaireData = QuestionnaireData | ShortQuestionnaireData | PortfolioData | BlogData | SaasData | WebsiteData;

// Schema registry
const schemaRegistry: Record<string, z.ZodSchema> = {
  full: questionnaireSchema,
  ecommerce: questionnaireSchema,
  short: shortQuestionnaireSchema,
  portfolio: portfolioSchema,
  blog: blogSchema,
  saas: saasSchema,
  website: websiteSchema,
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
};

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
  const config = questionnaireConfigs[type as WebsiteType];
  return config?.label || formatLabel(type);
}

// Generate HTML email content (generic for all types)
function generateEmailHtml(data: AnyQuestionnaireData, pages: QuestionnairePage[], type: string): string {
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

// Generate plain text email content (generic for all types)
function generateEmailText(data: AnyQuestionnaireData, pages: QuestionnairePage[], type: string): string {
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

    // Generate email content
    const emailHtml = generateEmailHtml(data, pages, questionnaireType);
    const emailText = generateEmailText(data, pages, questionnaireType);
    const emailSubject = `New ${typeLabel} Questionnaire: ${data.contactInfo.businessName}`;

    // Check for Resend API key
    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not configured");
      return NextResponse.json(
        { error: "Email service not configured" },
        { status: 500 }
      );
    }

    // Send email via Resend
    const { error } = await getResend().emails.send({
      from: process.env.RESEND_FROM_EMAIL || "ComCreate <questionnaire@comcreate.com>",
      to: process.env.QUESTIONNAIRE_RECIPIENT_EMAIL || "hello@comcreate.com",
      replyTo: data.contactInfo.businessEmail,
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
        to: data.contactInfo.businessEmail,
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
              <h1>Thank You, ${data.contactInfo.fullName}!</h1>
            </div>
            <div class="content">
              <p>We've received your website questionnaire for <strong>${data.contactInfo.businessName}</strong>.</p>
              <p>Our team will review your responses and get back to you within <span class="highlight">2-3 business days</span> with next steps.</p>
              <p>In the meantime, if you have any questions, feel free to reply to this email.</p>
              <p>Best regards,<br>The ComCreate Team</p>
            </div>
          </body>
          </html>
        `,
        text: `
Thank You, ${data.contactInfo.fullName}!

We've received your website questionnaire for ${data.contactInfo.businessName}.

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
