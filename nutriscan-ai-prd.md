# Product Requirements Document

## NutriScan AI — Scan. Understand. Eat Smarter.

**Document Version:** 1.0  
**Status:** Draft  
**Author:** Product Manager  
**Last Updated:** July 1, 2026  
**Target Platform:** iOS & Android (React Native)

---

#### Figma link:

[https://www.figma.com/file/1234567890/NutriScan-Scan-AI](https://www.figma.com/design/3LkKAEzDLxSyHU4RHzZLhF/nutriscan-ai)

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Problem Statement](#2-problem-statement)
3. [Goals & Success Metrics](#3-goals--success-metrics)
4. [Target Users & Personas](#4-target-users--personas)
5. [User Stories](#5-user-stories)
6. [Feature Scope](#6-feature-scope)
7. [Functional Requirements](#7-functional-requirements)
8. [Non-Functional Requirements](#8-non-functional-requirements)
9. [Technical Architecture](#9-technical-architecture)
10. [Database Schema](#10-database-schema)
11. [AI Engine Design](#11-ai-engine-design)
12. [API Endpoints](#12-api-endpoints)
13. [UI/UX Flows](#13-uiux-flows)
14. [Milestones & Timeline](#14-milestones--timeline)
15. [Risks & Mitigations](#15-risks--mitigations)
16. [Out of Scope (v1.0)](#16-out-of-scope-v10)

---

## 1. Executive Summary

**NutriScan AI** is a mobile application that allows users to photograph packaged food or supplement labels and receive an AI-powered explanation of the ingredient list, nutrition facts, and personalized health advice in plain, friendly language.

Millions of consumers struggle to interpret complex ingredient labels and nutrition tables. NutriScan AI bridges the gap between raw label data and actionable dietary insight, empowering users to make smarter purchasing decisions in seconds.

---

## 2. Problem Statement

### The Core Problem

> "I can read the label. I just don't know what it means for _me_."

- **Information overload:** A single product label can contain 30+ ingredients with technical/chemical names that most consumers cannot evaluate (e.g., _Sodium Stearoyl Lactylate_, _BHT_, _Carrageenan_).
- **No personalization:** Generic nutrition apps show raw numbers but do not factor in individual dietary needs, health goals, or allergies.
- **Poor decision support:** Users are often standing in a supermarket aisle and need fast, trustworthy guidance — not a research session.
- **Low literacy around additives:** ~72% of consumers say they are "confused" by ingredient lists (Nielsen, 2023).

### Who Is Affected

Health-conscious consumers, parents buying for children, people managing chronic conditions (diabetes, hypertension, celiac), fitness enthusiasts, and anyone navigating a specific dietary lifestyle (vegan, keto, halal, etc.).

---

## 3. Goals & Success Metrics

### Product Goals

| #   | Goal                                    | Metric                                 | Target (6 months post-launch) |
| --- | --------------------------------------- | -------------------------------------- | ----------------------------- |
| G1  | Drive daily engagement                  | DAU / MAU ratio                        | ≥ 30%                         |
| G2  | Deliver fast scan-to-insight experience | P90 scan-to-result latency             | < 5 seconds                   |
| G3  | Achieve high AI satisfaction            | Positive feedback rate on AI responses | ≥ 80%                         |
| G4  | Build product knowledge graph           | Scanned products in DB                 | 500,000+                      |

### Quality Metrics

- App Store rating ≥ 4.5 ★
- D30 retention ≥ 25%
- Average session length ≥ 3 minutes

---

## 4. Target Users & Personas

### Primary Persona — "The Mindful Parent"

**Name:** Layla, 34  
**Context:** Mother of two young children, works full-time, shops at supermarkets weekly.  
**Goal:** Quickly verify that products contain no harmful additives, artificial colors, or excess sugar before buying for her kids.  
**Pain Point:** Lacks time to research every product; doesn't trust marketing claims on packaging ("no added sugar" labels often mislead her).  
**Tech Comfort:** High — daily smartphone user, uses apps like Careem, Noon, and Talabat.

---

### Secondary Persona — "The Fitness Tracker"

**Name:** Rafi, 27  
**Context:** Gym-goer aiming to build lean muscle; tracks macros.  
**Goal:** Verify protein content, sugar, and unhealthy fats in snacks and supplements. Wants to know if a product is genuinely good for his goals or just marketing fluff.  
**Pain Point:** Can't trust branded claims; wants numbers + context, not just raw grams.  
**Tech Comfort:** Very high.

---

### Tertiary Persona — "The Health Condition Manager"

**Name:** Ahmad, 52  
**Context:** Diagnosed with Type 2 diabetes and mild hypertension.  
**Goal:** Avoid hidden sugars, high-sodium products, and ingredients that spike blood glucose.  
**Pain Point:** Current tools give no medical context; he needs clear, actionable warnings.  
**Tech Comfort:** Medium.

---

## 5. User Stories

### Epic 1: Label Capture & Extraction

| ID    | As a… | I want to…                           | So that…                                                                               | Priority |
| ----- | ----- | ------------------------------------ | -------------------------------------------------------------------------------------- | -------- |
| US-01 | user  | photograph a product label           | I can quickly capture nutrition facts and ingredients for analysis                     | P0       |
| US-02 | user  | review and edit extracted label data | I can correct OCR mistakes before AI analysis                                          | P0       |
| US-03 | user  | take multiple photos per product     | I can capture both nutrition facts and ingredients even if they are on different sides | P1       |
| US-04 | user  | search for a product by name         | I can look up items I don't have physically                                            | P2       |

### Epic 2: AI Analysis & Advice

| ID    | As a… | I want to…                                              | So that…                                                                      | Priority |
| ----- | ----- | ------------------------------------------------------- | ----------------------------------------------------------------------------- | -------- |
| US-05 | user  | receive a plain-language explanation of each ingredient | I understand what I am consuming                                              | P0       |
| US-06 | user  | get an overall health score for the product             | I can compare products at a glance                                            | P0       |
| US-07 | user  | ask follow-up questions about the product               | I can get deeper clarification (e.g., "Is this safe for my diabetic father?") | P1       |
| US-08 | user  | receive personalized advice based on my health profile  | the AI knows my goals and restrictions                                        | P1       |
| US-09 | user  | see flagged ingredients with warning explanations       | I know which specific items may be harmful                                    | P0       |

### Epic 3: User Profile & Personalization

| ID    | As a… | I want to…                                                      | So that…                             | Priority |
| ----- | ----- | --------------------------------------------------------------- | ------------------------------------ | -------- |
| US-10 | user  | set my dietary preferences (vegan, halal, keto, etc.)           | the AI adapts its advice accordingly | P1       |
| US-11 | user  | add health conditions (diabetes, hypertension, allergy)         | the AI flags relevant risks          | P1       |
| US-12 | user  | set my health goal (weight loss, muscle gain, general wellness) | recommendations are goal-aligned     | P2       |

### Epic 4: History & Tracking

| ID    | As a… | I want to…                                             | So that…                                     | Priority |
| ----- | ----- | ------------------------------------------------------ | -------------------------------------------- | -------- |
| US-13 | user  | view a history of all products I have scanned          | I can reference past insights                | P1       |
| US-14 | user  | save favourite products                                | I can quickly review frequently bought items | P2       |
| US-15 | user  | see a weekly summary of my scanned products' nutrition | I can spot patterns in my diet               | P3       |

---

## 6. Feature Scope

### In Scope — v1.0

```
┌─────────────────────────────────────────────────────┐
│                   CORE FEATURES (v1.0)              │
├───────────────────┬─────────────────────────────────┤
│  SCANNING         │  Photo capture (label / packaging) │
│                   │  Camera OCR (nutrition label)      │
│                   │  Camera OCR (ingredients list)     │
│                   │  Multi-photo capture per product   │
├───────────────────┼─────────────────────────────────┤
│  AI ENGINE        │  Ingredient explanation          │
│                   │  Health score (0–100)            │
│                   │  Personalized advice             │
│                   │  Flagged ingredient warnings     │
│                   │  Follow-up Q&A chat              │
├───────────────────┼─────────────────────────────────┤
│  USER PROFILE     │  Dietary preferences             │
│                   │  Health conditions               │
│                   │  Health goals                    │
├───────────────────┼─────────────────────────────────┤
│  HISTORY          │  Scan history                    │
│                   │  Saved favourites                │
├───────────────────┼─────────────────────────────────┤
│  AUTH             │  Email/password + social login   │
│                   │  Guest mode (limited scans)      │
└───────────────────┴─────────────────────────────────┘
```

---

## 7. Functional Requirements

### 7.1 Scanning Module

**FR-SCAN-01: Photo Capture (Label / Packaging)**

- The app MUST allow users to capture one or more photos per product.
- The capture flow SHALL support taking separate photos for (a) nutrition facts and (b) ingredients panel.
- The app SHOULD provide basic framing guidance (e.g., keep label flat, ensure good lighting) before capture.
- The app SHOULD support torch activation in low-light conditions.

**FR-SCAN-02: Camera OCR (Nutrition Label)**

- The app MUST allow users to photograph a nutrition facts panel.
- The OCR engine SHALL extract: serving size, calories, total fat, saturated fat, trans fat, cholesterol, sodium, total carbohydrates, dietary fiber, sugars (total + added), protein, and all listed vitamins/minerals.
- OCR accuracy target: ≥ 92% field-level accuracy under normal lighting conditions.
- The app SHALL display extracted raw values for user confirmation before AI analysis.

**FR-SCAN-03: Camera OCR (Ingredients Panel)**

- The app MUST allow users to photograph an ingredients list.
- The OCR engine SHALL extract the full ingredients text as a raw string.
- The extracted text SHALL be parsed into individual ingredients by the NLP pre-processor before being passed to the AI engine.

**FR-SCAN-04: Manual Correction**

- Users SHALL be able to manually edit any OCR-extracted value before submitting for AI analysis.
- Corrected data SHALL be optionally submitted as feedback to improve the product database.

---

### 7.2 AI Analysis Module

**FR-AI-01: Health Score**

- The AI engine SHALL generate a numeric health score (0–100) for each scanned product.
- The score SHALL factor in: nutrient balance, presence of harmful additives, ingredient quality, sugar and sodium levels, and alignment with user health profile.
- Score bands: 0–30 (Poor / Red), 31–60 (Moderate / Orange), 61–80 (Good / Green), 81–100 (Excellent / Dark Green).
- Score SHALL be accompanied by a 2–3 sentence summary explaining the rating.

**FR-AI-02: Ingredient Explainer**

- The AI SHALL produce a plain-language explanation for every ingredient listed on the product.
- Each ingredient explanation SHALL include: what it is, its common use, and any known health concerns.
- The AI MUST flag the following categories with colored badges:
  - 🔴 **High Risk:** Known harmful/banned in some regions (e.g., Titanium Dioxide, BHT in high doses)
  - 🟠 **Caution:** Controversial or may affect sensitive groups (e.g., Carrageenan, MSG, Aspartame)
  - 🟡 **Watch:** Common allergen or dietary restriction trigger (e.g., Gluten, Dairy, Soy)
  - 🟢 **Safe / Natural:** Generally recognized as safe, naturally derived

**FR-AI-03: Personalized Advice**

- If the user has a health profile, the AI SHALL tailor its advice to that profile.
- Examples:
  - Diabetic user scanning a "low-fat" yogurt → AI warns about high added sugar.
  - Vegan user scanning a product → AI flags gelatin or casein.
  - Keto user scanning protein bar → AI flags net carbs from maltitol sugar alcohols.
- Personalized advice SHALL be presented in a distinct "For You" section, separate from general analysis.

**FR-AI-04: Follow-up Q&A**

- After receiving an analysis, users MAY enter a free-text question about the product.
- The AI SHALL maintain full context of the product data and prior conversation within the session.

---

### 7.3 User Profile Module

**FR-PROFILE-01: Dietary Preferences**

- Options: Vegan, Vegetarian, Pescatarian, Halal, Kosher, Keto, Paleo, Gluten-Free, Lactose-Free, Low-Sodium, Low-Sugar.
- Multiple selections allowed.
- Preferences SHALL be applied to all AI analyses automatically.

**FR-PROFILE-02: Health Conditions**

- Options: Type 2 Diabetes, Hypertension, Celiac Disease, Irritable Bowel Syndrome, Nut Allergy, Shellfish Allergy, Lactose Intolerance, Cardiovascular Disease, Kidney Disease, Pregnant/Breastfeeding.
- Free-text "Other" field available.
- The app SHALL NOT provide medical diagnoses; conditions are used solely to filter and contextualize AI responses.
- A disclaimer SHALL be shown: _"This app does not provide medical advice. Consult a qualified healthcare professional before making dietary decisions based on a health condition."_

**FR-PROFILE-03: Health Goals**

- Options: Weight Loss, Muscle Gain, Maintain Weight, Improve Energy, Reduce Cholesterol, Manage Blood Sugar, General Wellness.

---

### 7.4 History & Favourites Module

**FR-HIST-01:** The app SHALL persist a user's scan history locally (offline-first) and sync to cloud when authenticated.  
**FR-HIST-02:** Each history entry SHALL store: product name, brand, thumbnail, health score, date/time scanned, and AI summary.  
**FR-HIST-03:** History SHALL be searchable by product name and filterable by date range and health score band.  
**FR-FAV-01:** Users SHALL be able to star any scanned product to add to Favourites.  
**FR-FAV-02:** Favourites SHALL sync across devices.

---

### 7.5 Authentication

**FR-AUTH-01:** Supported auth methods: Email/password, Google OAuth, Apple Sign-In (required on iOS).  
**FR-AUTH-02:** Guest mode SHALL be supported; users may scan without an account but cannot save history or sync across devices.  
**FR-AUTH-03:** On first launch, the user SHALL be presented with an onboarding flow: value proposition → profile setup → first scan.

---

## 8. Non-Functional Requirements

| Category          | Requirement                                    | Target      |
| ----------------- | ---------------------------------------------- | ----------- |
| **Performance**   | OCR-to-result (online)                         | < 5 seconds |
| **Performance**   | App cold start time                            | < 2 seconds |
| **Availability**  | API uptime                                     | ≥ 99.5%     |
| **Offline**       | Last 20 scanned products accessible offline    | ✅ Required |
| **Security**      | All API calls over HTTPS / TLS 1.3             | ✅ Required |
| **Security**      | PII encrypted at rest (Supabase RLS + AES-256) | ✅ Required |
| **Accessibility** | WCAG 2.1 AA compliance                         | ✅ Required |
| **Localization**  | English + Arabic at launch                     | ✅ Required |
| **Platform**      | iOS ≥ 15, Android ≥ 10                         | ✅ Required |
| **AI Accuracy**   | Ingredient flag accuracy (human eval)          | ≥ 85%       |
| **AI Tone**       | Responses in plain, non-clinical language      | ✅ Required |

---

## 9. Technical Architecture

### 9.1 High-Level Stack

```
┌──────────────────────────────────────────────────────────────┐
│                     CLIENT (React Native)                     │
│                                                              │
│  react-native-vision-camera     ┌─────────────────────────┐  │
│  @react-native-ml-kit/text-rec  │  Analysis Screen        │  │
│  React Navigation 7             │  Chat Q&A Screen        │  │
│  Zustand (state)                │  History / Profile      │  │
│  TanStack Query (data layer)    └─────────────────────────┘  │
└──────────────────┬───────────────────────────────────────────┘
                   │  HTTPS / REST + Realtime WS
┌──────────────────▼───────────────────────────────────────────┐
│                   BACKEND (Supabase)                          │
│                                                              │
│  Auth (JWT, OAuth, Apple Sign-In)                            │
│  PostgreSQL (product DB, user profiles, scan history)        │
│  Supabase Edge Functions (Deno / TS) ← Orchestration Layer   │
│  Storage (product images, label scan uploads)                │
│  Row-Level Security (per-user data isolation)                │
└────────────┬────────────────────────────┬─────────────────────┘
             │                            │
┌────────────▼──────────┐   ┌────────────▼──────────────────┐
│   OCR Service          │   │   AI Engine                   │
│                        │   │                               │
│   Google ML Kit        │   │   Anthropic Claude API        │
│   (on-device, free)    │   │   (claude-sonnet-4-6)         │
│   OR                   │   │                               │
│   Google Cloud Vision  │   │   Structured prompting with   │
│   (cloud, higher acc.) │   │   product data + user profile │
└────────────────────────┘   └───────────────────────────────┘
```

### 9.2 Scan Flow Architecture

```
User taps Scan
     │
     ▼
[Camera Opens — Vision Camera]
     │
     ▼
[Capture Mode — ML Kit Text Recognition]
     │
     ├─► User captures 1+ photos (Nutrition Facts and/or Ingredients)
     │        │ → Run OCR per photo
     │        │ → Parse structured nutrition fields (if present)
     │        │ → Extract ingredients raw text (if present)
     │
     ▼
[Data sent to Supabase Edge Function]
     │
     ├─► Validate & normalize extracted data
     ├─► Attach user profile (dietary prefs, conditions, goals)
     ├─► Call Anthropic Claude API with structured prompt
     │
     ▼
[AI Response parsed & returned to client]
     │
     ├─► Health score + badge
     ├─► Ingredient explanations array
     ├─► Personalized advice (if profile set)
     ├─► Flagged ingredients list
     │
     ▼
[Display Analysis Screen + save to Scan History]
```

---

## 10. Database Schema

### `users`

```sql
CREATE TABLE users (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_id         UUID UNIQUE NOT NULL,       -- Supabase auth.users reference
  display_name    TEXT,
  email           TEXT UNIQUE,
  avatar_url      TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);
```

### `user_profiles`

```sql
CREATE TABLE user_profiles (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  dietary_prefs       TEXT[],    -- ['vegan', 'halal', 'gluten_free', ...]
  health_conditions   TEXT[],    -- ['diabetes_type2', 'hypertension', ...]
  health_goal         TEXT,      -- 'weight_loss' | 'muscle_gain' | ...
  date_of_birth       DATE,
  gender              TEXT,
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);
```

### `products`

```sql
CREATE TABLE products (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            TEXT NOT NULL,
  brand           TEXT,
  category        TEXT,
  image_url       TEXT,
  ingredients_raw TEXT,
  ingredients     JSONB,         -- parsed ingredient objects
  nutrition       JSONB,         -- structured nutrition per 100g + per serving
  data_source     TEXT,          -- 'ocr_user_capture' | 'user_submitted' | 'manual'
  verified        BOOLEAN DEFAULT false,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);
```

### `scan_history`

```sql
CREATE TABLE scan_history (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
  product_id      UUID REFERENCES products(id),
  scan_method     TEXT,          -- 'photo_ocr' | 'search'
  ai_response     JSONB,         -- full AI analysis snapshot
  health_score    INT,           -- 0-100
  is_favourite    BOOLEAN DEFAULT false,
  notes           TEXT,          -- user's personal notes
  scanned_at      TIMESTAMPTZ DEFAULT NOW()
);
```

### `ai_sessions`

```sql
CREATE TABLE ai_sessions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
  scan_id         UUID REFERENCES scan_history(id) ON DELETE CASCADE,
  messages        JSONB,         -- conversation history array
  message_count   INT DEFAULT 0,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);
```

### `ingredient_flags`

```sql
CREATE TABLE ingredient_flags (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ingredient_name TEXT UNIQUE NOT NULL,
  aliases         TEXT[],
  risk_level      TEXT,          -- 'high' | 'caution' | 'watch' | 'safe'
  summary         TEXT,
  detail          TEXT,
  sources         TEXT[],        -- reference URLs
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 11. AI Engine Design

### 11.1 System Prompt (Supabase Edge Function)

```
You are NutriScan AI, a friendly and knowledgeable nutrition advisor.
Your job is to analyze food and supplement product data and explain it clearly to everyday users.

Guidelines:
- Use plain, simple language. Avoid clinical jargon.
- Be honest: flag health concerns clearly but without fearmongering.
- Be concise: bullet points for ingredients, short paragraphs for advice.
- Always personalize if a user profile is provided.
- Never diagnose medical conditions. Direct users to healthcare professionals for medical decisions.
- Respond in the same language as the user's device locale.

Output format (JSON):
{
  "health_score": 0-100,
  "score_summary": "2-3 sentence explanation of the score",
  "ingredient_analysis": [
    {
      "name": "Ingredient Name",
      "explanation": "Plain-language explanation",
      "risk_level": "safe | watch | caution | high",
      "risk_reason": "Brief reason if not safe, else null"
    }
  ],
  "personalized_advice": "Tailored advice based on user profile (null if no profile)",
  "overall_summary": "2-3 sentence plain-language product summary for the user"
}
```

### 11.2 User Prompt Construction (Edge Function)

```typescript
const buildPrompt = (
  product: Product,
  userProfile: UserProfile | null,
): string => `
Analyze this product:

PRODUCT NAME: ${product.name}
BRAND: ${product.brand}
CATEGORY: ${product.category}

NUTRITION FACTS (per 100g):
${formatNutrition(product.nutrition)}

INGREDIENTS:
${product.ingredients_raw}

${
  userProfile
    ? `
USER PROFILE:
- Dietary preferences: ${userProfile.dietary_prefs.join(", ")}
- Health conditions: ${userProfile.health_conditions.join(", ")}
- Health goal: ${userProfile.health_goal}
`
    : "No user profile provided. Give general advice."
}

Please analyze this product and respond ONLY with the JSON format specified.
`;
```

### 11.3 Follow-up Q&A Prompt

For follow-up questions, the full product context + prior conversation history is injected into the messages array, maintaining full session context across the chat interface.

---

## 12. API Endpoints

All endpoints are Supabase Edge Functions (Deno + TypeScript).

### Scan & Analysis

| Method | Endpoint                          | Description                         | Auth     |
| ------ | --------------------------------- | ----------------------------------- | -------- |
| `POST` | `/functions/v1/scan/ocr`          | Submit OCR'd label text for parsing | Optional |
| `POST` | `/functions/v1/analysis/generate` | Run AI analysis on product data     | Optional |
| `POST` | `/functions/v1/analysis/chat`     | Follow-up Q&A on a scan session     | Required |

### Products

| Method | Endpoint                               | Description                           | Auth     |
| ------ | -------------------------------------- | ------------------------------------- | -------- |
| `GET`  | `/rest/v1/products?name=ilike.{query}` | Search products by name               | Optional |
| `POST` | `/functions/v1/products/submit`        | Submit a new user-contributed product | Required |

### User & Profile

| Method   | Endpoint                                 | Description                   | Auth     |
| -------- | ---------------------------------------- | ----------------------------- | -------- |
| `GET`    | `/rest/v1/user_profiles?user_id=eq.{id}` | Get user profile              | Required |
| `UPSERT` | `/rest/v1/user_profiles`                 | Create or update user profile | Required |
| `GET`    | `/rest/v1/scan_history?user_id=eq.{id}`  | Get user scan history         | Required |
| `PATCH`  | `/rest/v1/scan_history?id=eq.{id}`       | Toggle favourite, add note    | Required |

---

## 13. UI/UX Flows

### 13.1 Screen Map

```
App Launch
    │
    ├─► [Onboarding] (first-time only)
    │        └─► Welcome → Value Props → Profile Setup → First Scan CTA
    │
    ├─► [Home / Scanner Screen]  ← TAB 1
    │        ├─► Photo Capture Mode (default)
    │        ├─► Multi-photo capture (nutrition + ingredients)
    │        └─► Search Mode
    │
    ├─► [Analysis Screen]  (modal / push)
    │        ├─► Health Score Card
    │        ├─► Overall Summary
    │        ├─► Ingredient List (expandable)
    │        ├─► Personalized Advice Card (if profile set)
    │        ├─► "Ask AI" floating button → Chat Sheet
    │        └─► Save / Favourite action
    │
    ├─► [History Screen]  ← TAB 2
    │        ├─► Chronological scan list
    │        ├─► Search + filter bar
    │        └─► Favourites sub-tab
    │
    ├─► [Profile Screen]  ← TAB 3
    │        ├─► Dietary preferences
    │        ├─► Health conditions
    │        └─► Health goal
    │
    └─► [Settings]
             ├─► Notifications
             ├─► Language
             ├─► Account
             └─► Privacy / Data export
```

### 13.2 Key UX Principles

- **Speed over depth on first view:** Show health score + summary immediately; ingredient details are progressive disclosure (tap to expand).
- **Color-coded risk badges:** Visual language is critical — users should understand risk level in < 1 second without reading.
- **Scan-first design:** The scanner is the home screen, not a secondary feature. Zero-friction path from open to scan.
- **Trust cues:** Source attribution, confidence indicators, and the medical disclaimer build user trust in AI outputs.
- **Offline grace:** If internet is unavailable, show cached analysis for past scans; display a clear "Offline — using cached data" banner for new scans.

---

## 14. Milestones & Timeline

### Milestone 1 — Scan Composition + Explain It

- Photo capture flow supports 1+ photos per product (nutrition facts + ingredients).
- OCR extracts nutrition fields + ingredients raw text, with a review/edit step before analysis.
- AI generates: health score, overall summary, ingredient explanations, flagged ingredients.
- Error handling: retake guidance, “can’t read label” state, partial results supported (e.g., ingredients only).
- Definition of done: a user can capture a label photo and receive a complete explanation on the Analysis screen.

### Milestone 2 — Save to History

- Every successful analysis creates a scan history entry (product name/brand if available, thumbnail, health score, timestamp, AI summary).
- History screen lists scans in reverse chronological order and opens a scan detail view.
- Offline-first behavior: previously saved scans remain viewable without internet.
- Basic management: delete an entry and clear history.
- Definition of done: a user can revisit any past scan and see the same analysis without re-scanning.

### Milestone 3 — Personalized Explanations (Profile + Health Conditions)

- Profile setup/edit supports dietary preferences, health conditions, and health goal.
- AI prompt includes profile context and produces a dedicated “For You” section.
- Warnings adapt to conditions (e.g., diabetes → added sugar; hypertension → sodium) and preferences (e.g., vegan → gelatin/dairy flags).
- Privacy + safety: clear medical disclaimer; no diagnosis; profile used only to tailor explanations.
- Definition of done: changing the profile changes the explanation output for the same scanned product.

---

## 15. Risks & Mitigations

| Risk                                                           | Likelihood | Impact    | Mitigation                                                                                                                         |
| -------------------------------------------------------------- | ---------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| OCR accuracy too low for complex labels                        | Medium     | High      | On-device ML Kit as fallback; manual correction flow; user feedback loop                                                           |
| Low-quality or incomplete photos (blurry, glare, cropped text) | High       | High      | Capture guidance; multi-photo flow; retake prompt; manual correction                                                               |
| AI hallucination on ingredient explanations                    | Medium     | High      | Curated `ingredient_flags` table as source-of-truth; prompt includes strictness instructions; user can flag incorrect AI responses |
| High Claude API costs at scale                                 | Medium     | Medium    | Cache AI responses per product+profile_hash; batch similar requests; optimize prompt token count                                   |
| Medical liability for health condition advice                  | Low        | Very High | Prominent medical disclaimer; AI instructed to never diagnose; no specific dosage or treatment advice                              |
| User data privacy (health conditions are sensitive)            | Low        | High      | Supabase RLS; health conditions stored encrypted; GDPR/PDPA compliance; no selling of user data                                    |

---

## 16. Out of Scope (v1.0)

The following features are intentionally excluded from v1.0 and may be considered for future releases:

- **Restaurant / fresh food scanning** (non-packaged food with no label)
- **Meal logging / calorie counter** (full diet tracking app functionality)
- **Wearable / Apple Health / Google Fit integration**
- **Social sharing** of product analyses
- **AI-generated meal plan recommendations**
- **Barcode scanning / product lookup by barcode**
- **Barcode generation / price comparison**
- **Full multilingual AI responses** (beyond English + Arabic at launch)
- **Web application**
- **B2B / enterprise version** for nutritionists or dietitians

---

## Appendix A: Ingredient Risk Reference (Sample)

| Ingredient                | Risk Level | Notes                                                  |
| ------------------------- | ---------- | ------------------------------------------------------ |
| Aspartame (E951)          | 🟠 Caution | IARC Group 2B possible carcinogen; ADI limits exist    |
| BHA / BHT (E320/E321)     | 🟠 Caution | Possible endocrine disruptor at high doses             |
| Titanium Dioxide (E171)   | 🔴 High    | Banned in EU food products (2022); possible carcinogen |
| Carrageenan (E407)        | 🟠 Caution | Controversial gut inflammation data                    |
| High-Fructose Corn Syrup  | 🟠 Caution | Linked to insulin resistance; not inherently banned    |
| Natural Flavours          | 🟡 Watch   | Catch-all term; may contain allergens                  |
| Vitamin C (Ascorbic Acid) | 🟢 Safe    | Common preservative and nutrient                       |
| Sunflower Oil             | 🟢 Safe    | Generally recognized as safe                           |

---

_Document maintained by Product Team. For questions, contact product@nutriscanai.com_
