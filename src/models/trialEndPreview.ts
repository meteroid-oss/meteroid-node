// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type Document, DocumentSerializer } from "./document.js";
import { type PreviewPart, PreviewPartSerializer } from "./previewPart.js";
import { type Subscription, SubscriptionSerializer } from "./subscription.js";
import { type TrialStatus, TrialStatusSerializer } from "./trialStatus.js";
/** What ending a trial today would do, nothing written. */
export interface TrialEndPreview {
  /**
   * What it would issue today: the opening invoice of a conversion, or what a switch of plan
   * issues.
   */
  documents: Document[];
  /** The day it would end: today. */
  effectiveDate: string;
  /** True when a part of the preview could not be priced and is left out (`missing` names it). */
  incomplete: boolean;
  /** What is left out, when `incomplete`. */
  missing?: PreviewPart[] | undefined;
  /** Where it would stand: its end action applied today (one awaiting a decision converts). */
  status: TrialStatus;
  /** The subscription as it would read once its trial ended. */
  subscriptionAfter: Subscription;
}

/** Converts `TrialEndPreview` values from (`parse`) and to (`serialize`) their JSON form. */
export const TrialEndPreviewSerializer = {
  parse(json: any, path = "$"): TrialEndPreview {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "documents",
        "effective_date",
        "incomplete",
        "missing",
        "status",
        "subscription_after",
      ]),
      documents: decodeList(
        json["documents"],
        path,
        "documents",
        (item: any, p: string, i: number) =>
          DocumentSerializer.parse(item, decodePath(p, i))
      ),
      effectiveDate: decodeString(json["effective_date"], path, "effective_date"),
      incomplete: decodeBoolean(json["incomplete"], path, "incomplete"),
      missing:
        json["missing"] != null
          ? decodeList(
              json["missing"],
              path,
              "missing",
              (item: any, p: string, i: number) =>
                PreviewPartSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      status: TrialStatusSerializer.parse(json["status"], decodePath(path, "status")),
      subscriptionAfter: SubscriptionSerializer.parse(
        json["subscription_after"],
        decodePath(path, "subscription_after")
      ),
    };
  },

  serialize(value: TrialEndPreview): any {
    return {
      ...extraProperties(value, [
        "documents",
        "effectiveDate",
        "incomplete",
        "missing",
        "status",
        "subscriptionAfter",
      ]),
      documents: value.documents.map((item: any) => DocumentSerializer.serialize(item)),
      effective_date: value.effectiveDate,
      incomplete: value.incomplete,
      missing:
        value.missing != null
          ? value.missing.map((item: any) => PreviewPartSerializer.serialize(item))
          : undefined,
      status: TrialStatusSerializer.serialize(value.status),
      subscription_after: SubscriptionSerializer.serialize(value.subscriptionAfter),
    };
  },
};
