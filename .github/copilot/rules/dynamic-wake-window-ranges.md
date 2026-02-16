Dynamic Wake Window Ranges — Rule Spec (Farah / PRD)
Goal

Generate recommended wake window ranges (per day window: WW1, WW2, WW3…) that adapt to:

baby’s age

baby’s recent logged wake windows

sleep pressure signals (sleep debt, nap quality, night quality)

The system must remain:

deterministic (same input → same output)

explainable (show “why”)

conservative/safe (never suggest extreme windows)

Inputs
Required

Baby age (in weeks or months; must be convertible to weeks)

Sleep logs for last 3 days, including:

sleep start/end timestamps for naps

night sleep start/end timestamps (or “bedtime” + “morning wake”)

Optional (MVP optional, later can be required)

Number of night wakes (if user logs it)

Feed type / solids / illness / travel flags (not used in MVP unless defined)

Outputs

For each wake window index WWi in the day:

recommendedRangeMinutes = [min, max]

recommendedTargetMinutes

reasons[] (human-readable bullet strings)

dataUsed metadata:

sample count n

recent median used or not used

modifier values applied

Definitions
Wake Window (WW)

Time awake between sleep periods.

WW1 = from morning wake → Nap 1 start

WW2 = from Nap 1 end → Nap 2 start

…

Final window = from last nap end → bedtime

Window Index Assignment

Windows are indexed by order in the day.
If a day has fewer naps than another day, only compute windows that can be derived from data.

Recent Period

“Recent” = last 3 calendar days with available logs.
If fewer than 2 valid samples exist for a given window index, treat it as insufficient recent data.

Base Age Table (Anchor)

The app must maintain an age-based table of wake window ranges for each WWi:

For each age band and window index:

baseMinMinutes

baseTargetMinutes

baseMaxMinutes

Rule: Final outputs must never exceed the safe boundaries from the base table (see “Safety Clamp”).

Algorithm Overview (Deterministic Pipeline)
Step 1 — Parse & Validate Logs

Convert timestamps to local time.

Validate sleep segments:

End must be after start.

Discard segments < 5 minutes (noise).

For each day:

Identify “morning wake” and all naps.

Identify bedtime/morning wake for night sleep.

If logs are missing/insufficient:

Fall back to base age targets and mark reasons:

“Not enough recent logs for WW2, using age-based recommendation.”

Step 2 — Compute “Recent Actual” Wake Windows

For each day, compute:

WW1Duration = nap1Start - morningWake

WW2Duration = nap2Start - nap1End

…

LastWWDuration = bedtime - lastNapEnd

For each window index i, collect durations across last 3 days:

samples[i] = [dur1, dur2, ...]
Compute:

n[i] = len(samples[i])

median[i] (robust)

Optionally: p25/p75 for QA visibility

Validity filter for samples (to avoid corrupt logs):

Ignore any wake window < 20 min or > 6 hours (configurable), but still show warning if many were ignored.

Step 3 — Determine Confidence Weight for Recent Data

For each window index i:

If n[i] < 2: recent data is not used.

Else compute confidence weight w[i]:

Confidence rule:

w[i] = clamp(n[i] / 6, 0, 1)

2 samples → 0.33

6+ samples → 1.0

Rationale: more samples → more trust in the baby’s demonstrated tolerance.

Step 4 — Blend Base Target With Recent Median

For each window index i:

baseTarget = ageTable(age, i).baseTargetMinutes

If recent is usable:

recentTarget = median[i]

blendedTarget = round((1 - w[i]) * baseTarget + w[i] * recentTarget)

Add reasons:

“Age-based target for WW2: 135 min”

“Using your recent WW2 median: 125 min (n=6)”

Else:

blendedTarget = baseTarget

Add reason:

“Not enough WW2 samples (n=1); using age-based target.”

Step 5 — Compute Context Signals (Modifiers)
5A) Sleep Debt Modifier (Overtired / Undertired signal)

Compute:

expectedTotalSleepRange(age) from table: [expectedMin, expectedMax]

expectedMid = round((min+max)/2)

avgTotalSleepLast3Days

sleepDebt = expectedMid - avgTotalSleepLast3Days

Apply to next wake windows (generally WW1–WW3, and optionally last WW depending on age):

Rules:

If sleepDebt >= 60 minutes:

modifierDebt = -15 minutes

Reason: “Average sleep is ~X min below expected → shorten windows slightly.”

Else if sleepDebt between 30 and 59:

modifierDebt = -10

Else if sleepDebt <= -30 (sleep surplus / undertired risk):

modifierDebt = +10

Else:

modifierDebt = 0

5B) Short Nap Rate Modifier (Nap quality)

Compute across last 3 days:

Define short nap as < 35 minutes

shortNapRate = shortNaps / totalNaps

Rules:

If shortNapRate > 0.60:

modifierNaps = -10 minutes applied to mid/late windows (WW2+)

Reason: “Short naps are frequent → reduce later windows slightly.”

If shortNapRate < 0.20 and median nap length ≥ 70 minutes:

modifierNaps = +5 minutes to WW2+

Else:

modifierNaps = 0

5C) Night Quality Modifier (Gentle morning after a rough night)

If night data exists, compute:

nightSleepDuration

Optional: nightWakes if logged

Rules:

If nightSleepDuration < expectedNightMin(age) OR nightWakes >= threshold:

Apply to WW1 only: modifierNight = -10

Reason: “Rough night → shorten first window slightly.”

If night data missing:

modifierNight = 0 and add reason “Night data not logged; no night-quality adjustment.”

5D) Time-of-day Progression (later windows trend longer)

Optional but deterministic (safe for MVP if table is solid):

Rule:

If age supports multiple naps and the base table expects increasing windows:

Add progression offsets:

WW1: +0

WW2: +10

WW3: +10

LastWW: +0 or +10 depending on age band

These offsets must still respect safety clamp.

If you include this, reasons should be generic:

“Later wake windows are typically a bit longer.”

Step 6 — Combine Target + Modifiers

For each window index i:

rawTarget = blendedTarget + modifierDebt + modifierNaps + (modifierNight if i==1) + progressionOffset[i]

All modifiers are integers in minutes.

Step 7 — Safety Clamp (Hard Rule)

Let:

baseMin = ageTable(age, i).baseMinMinutes

baseMax = ageTable(age, i).baseMaxMinutes

Hard clamp:

finalTarget = clamp(rawTarget, baseMin, baseMax)

If clamping occurred, add reason:

“Clamped to age-safe range (min–max).”

Step 8 — Create Output Range Around Target

Default range width:

rangeHalfWidth = 10 minutes

Compute:

rangeMin = clamp(finalTarget - 10, baseMin, baseMax)

rangeMax = clamp(finalTarget + 10, baseMin, baseMax)

Return:

recommendedTargetMinutes = finalTarget

recommendedRangeMinutes = [rangeMin, rangeMax]

Explainability Requirements (Must-Have)

For each WWi, the app must show:

Base age target and range

Whether recent data was used, and sample count n

Which modifiers applied (+/- minutes) with plain-language reason

Whether clamping occurred

Example reasons (generated text templates)

“Age-based WW2 target for 6 months: 135 min (range 120–150)”

“Your recent WW2 median: 125 min (n=6)”

“Frequent short naps (70%) → -10 min”

“Sleep debt ~60 min/day → -15 min”

“Final target clamped to age-safe range”

Edge Cases & Rules
Missing naps / variable nap count

Compute only the windows that can be derived.

Do not invent windows.

If the day’s nap count differs across days, medians are computed per window index using available samples only.

Early bedtime / late bedtime

Bedtime is treated as “sleep start for night.”

If bedtime is missing, last wake window is not computed.

Outlier logs

Ignore wake window samples outside [20 min, 6 hours].

If >30% of samples are discarded, add a warning reason:

“Some logs looked unusual and were ignored.”

Acceptance Criteria (Testable)

Deterministic: Same logs + age → same outputs.

Anchored: Output target always within base min/max for that age and window index.

Recent blending:

If n < 2, recent data is not used.

If n >= 6, recent median is fully trusted (w=1).

Modifiers apply exactly as specified and show up in reasons.

Range output is always within base min/max.

Explainability: reasons list must include at least:

age-based anchor

whether recent was used

each applied modifier and its magnitude

clamp notice if triggered

Non-Goals (Explicit)

No medical diagnosis.

No “guaranteed results” language.

No AI/predictions or opaque scoring.

No personalized advice based on unlogged assumptions.