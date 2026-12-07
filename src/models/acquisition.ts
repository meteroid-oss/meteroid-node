// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type AcquisitionMotion,
  AcquisitionMotionSerializer,
} from "./acquisitionMotion.js";
/**
 * Where the customer came from. The first touch (`source` to `touched_at`) is kept as first
 * written: a later write leaves a recorded touch unchanged. `motion` and `partner` take the
 * latest value.
 */
export interface Acquisition {
  /** The campaign, as `utm_campaign`. */
  campaign?: string | null | undefined;
  /** The ad or link variant, as `utm_content`. */
  content?: string | null | undefined;
  /** The first page visited. */
  landingPage?: string | null | undefined;
  /** The channel, as `utm_medium` (`cpc`, `email`). */
  medium?: string | null | undefined;
  /**
   * Self-serve, sales or partner. Left out, the activation infers it: partner when a partner
   * is recorded, sales with a quote or when created in the dashboard, self-serve when created
   * by a checkout, unknown otherwise.
   */
  motion?: AcquisitionMotion | null | undefined;
  /** The partner or marketplace that brought the customer. */
  partner?: string | null | undefined;
  /** The referring URL. */
  referrer?: string | null | undefined;
  /** Where the visit came from, as `utm_source` (`google`, `newsletter`). */
  source?: string | null | undefined;
  /** The paid keyword, as `utm_term`. */
  term?: string | null | undefined;
  /** When the first touch happened (RFC 3339); when it was recorded if left out. */
  touchedAt?: string | null | undefined;
}

/** Converts `Acquisition` values from (`parse`) and to (`serialize`) their JSON form. */
export const AcquisitionSerializer = {
  parse(json: any, path = "$"): Acquisition {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "campaign",
        "content",
        "landing_page",
        "medium",
        "motion",
        "partner",
        "referrer",
        "source",
        "term",
        "touched_at",
      ]),
      campaign:
        json["campaign"] != null
          ? decodeString(json["campaign"], path, "campaign")
          : json["campaign"],
      content:
        json["content"] != null
          ? decodeString(json["content"], path, "content")
          : json["content"],
      landingPage:
        json["landing_page"] != null
          ? decodeString(json["landing_page"], path, "landing_page")
          : json["landing_page"],
      medium:
        json["medium"] != null
          ? decodeString(json["medium"], path, "medium")
          : json["medium"],
      motion:
        json["motion"] != null
          ? AcquisitionMotionSerializer.parse(json["motion"], decodePath(path, "motion"))
          : json["motion"],
      partner:
        json["partner"] != null
          ? decodeString(json["partner"], path, "partner")
          : json["partner"],
      referrer:
        json["referrer"] != null
          ? decodeString(json["referrer"], path, "referrer")
          : json["referrer"],
      source:
        json["source"] != null
          ? decodeString(json["source"], path, "source")
          : json["source"],
      term:
        json["term"] != null ? decodeString(json["term"], path, "term") : json["term"],
      touchedAt:
        json["touched_at"] != null
          ? decodeString(json["touched_at"], path, "touched_at")
          : json["touched_at"],
    };
  },

  serialize(value: Acquisition): any {
    return {
      ...extraProperties(value, [
        "campaign",
        "content",
        "landingPage",
        "medium",
        "motion",
        "partner",
        "referrer",
        "source",
        "term",
        "touchedAt",
      ]),
      campaign: value.campaign,
      content: value.content,
      landing_page: value.landingPage,
      medium: value.medium,
      motion:
        value.motion != null
          ? AcquisitionMotionSerializer.serialize(value.motion)
          : value.motion,
      partner: value.partner,
      referrer: value.referrer,
      source: value.source,
      term: value.term,
      touched_at: value.touchedAt,
    };
  },
};
