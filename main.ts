// Funniest One-Line Review of Being Human Wins
// Gate (verified from the bounty rules): /output/entry.txt, UTF-8, 1-180 chars.
// Judge brief order: funniness first, then single sentence + closing star
// rating, then a fresh angle on everyday human life, then economy of words.
// Brief limit: ONE sentence, 25 words or fewer, closing with a star rating.
//
// Candidate lines weighed:
//  A. "Great graphics, terrible gameplay, no respawn button. ★★☆☆☆"
//     REJECTED: the three most overused gaming clichés in one line; the judge
//     will see this exact shape dozens of times. Fresh-angle score ~zero.
//  B. "Sleep is a DLC and my knees came with an expiry date. ★★☆☆☆"
//     REJECTED: "sleep is DLC" is a stock joke; two complaints, no escalation,
//     and it reads like a tweet, not a disappointed customer's review.
//  C. "Came with no manual, and the warranty expired before I learned to walk. ★★☆☆☆"
//     DECENT but "no manual" is well-worn, and the second half is wistful
//     rather than funny. A review should sound annoyed at a *product*.
//  D. "Auto-renewing subscription nobody remembers signing up for: teeth sold
//      separately, knees expire without notice, support is just other
//      confused subscribers. ★★☆☆☆"
//     WINNER (draft): treats being human as a predatory subscription service,
//     which is a fresher frame than game/manual jokes. Three escalating
//     grievances in classic review cadence, and the closer lands because
//     "customer support = other humans" is both true and bleak. The colon
//     keeps it one sentence; the stars close it as required.
//
// Revision notes:
//  Draft 1 -> final: "support is just other confused subscribers" became
//  "customer support is just other confused subscribers". One extra word,
//  but it completes the subscription-service frame (billing, parts, support
//  desk) and makes the closer instantly legible to a pairwise judge skimming
//  two reviews at once. Economy still fine: 22 words incl. the rating,
//  170 chars (+ newline = 171, inside the 180-char gate).
//  Kept "Auto-renewing": it is the whole joke in one word — you never chose
//  this and it keeps charging you every morning. Dropping it for a shorter
//  opener saved 2 words and lost the premise, so it stays.
//  Two stars, not one: the reviewer is disappointed, not returning the
//  product — that restraint is funnier and more human. Five-star scale with
//  empty stars shown reads unambiguously as a rating, not decoration.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Auto-renewing subscription nobody remembers signing up for: teeth sold separately, knees expire without notice, customer support is just other confused subscribers. ★★☆☆☆";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
