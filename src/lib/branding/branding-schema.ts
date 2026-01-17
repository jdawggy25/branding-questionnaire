import { z } from "zod";

const optionalString = z.string().optional().or(z.literal(""));
const checkboxGroup = z.array(z.string()).default([]);

// SECTION 1: THE BASICS
export const basicsSchema = z.object({
  businessName: optionalString,
  tagline: optionalString, // if they have one
  whatYouDo: optionalString, // one sentence
});

// SECTION 2: LOGO
export const logoSchema = z.object({
  hasLogo: optionalString,
  logoFeedback: optionalString,
  logoType: checkboxGroup,
  logoStyle: checkboxGroup,
});

// SECTION 3: COLORS
export const colorsSchema = z.object({
  hasColors: optionalString,
  colorHex1: optionalString,
  colorHex2: optionalString,
  colorHex3: optionalString,
  colorDescription: optionalString, // if no hex, describe the colors you want
  colorsToAvoid: optionalString,
});

// SECTION 4: TYPOGRAPHY
export const typographySchema = z.object({
  fontStyle: checkboxGroup,
  fontMood: checkboxGroup,
});

// SECTION 5: BRAND PERSONALITY
export const personalitySchema = z.object({
  brandWords: optionalString, // 3-5 words
  brandNotWords: optionalString, // words it's NOT
  brandMood: checkboxGroup,
});

// SECTION 6: INSPIRATION
export const inspirationSchema = z.object({
  brandsYouLike: optionalString,
  whyLike: optionalString,
  brandsToAvoid: optionalString,
  overallStyle: checkboxGroup,
});

// SECTION 7: DELIVERABLES
export const deliverablesSchema = z.object({
  whatYouNeed: checkboxGroup,
  timeline: optionalString,
  budget: optionalString,
  notes: optionalString,
});

// COMBINED SCHEMA
export const brandingQuestionnaireSchema = z.object({
  basics: basicsSchema,
  logo: logoSchema,
  colors: colorsSchema,
  typography: typographySchema,
  personality: personalitySchema,
  inspiration: inspirationSchema,
  deliverables: deliverablesSchema,
});

export type BrandingData = z.infer<typeof brandingQuestionnaireSchema>;

// DEFAULT VALUES
export const defaultBrandingValues: BrandingData = {
  basics: {
    businessName: "",
    tagline: "",
    whatYouDo: "",
  },
  logo: {
    hasLogo: "",
    logoFeedback: "",
    logoType: [],
    logoStyle: [],
  },
  colors: {
    hasColors: "",
    colorHex1: "",
    colorHex2: "",
    colorHex3: "",
    colorDescription: "",
    colorsToAvoid: "",
  },
  typography: {
    fontStyle: [],
    fontMood: [],
  },
  personality: {
    brandWords: "",
    brandNotWords: "",
    brandMood: [],
  },
  inspiration: {
    brandsYouLike: "",
    whyLike: "",
    brandsToAvoid: "",
    overallStyle: [],
  },
  deliverables: {
    whatYouNeed: [],
    timeline: "",
    budget: "",
    notes: "",
  },
};
