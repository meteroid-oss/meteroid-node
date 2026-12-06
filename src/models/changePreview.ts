// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type Direction, DirectionSerializer } from "./direction.js";
import { type Document, DocumentSerializer } from "./document.js";
import { type EarlyTermination, EarlyTerminationSerializer } from "./earlyTermination.js";
import { type PreviewPart, PreviewPartSerializer } from "./previewPart.js";
import { type Subscription, SubscriptionSerializer } from "./subscription.js";
import { type TimelineEffect, TimelineEffectSerializer } from "./timelineEffect.js";
import { type WhenType, WhenTypeSerializer } from "./whenType.js";
/** What a change would do, nothing written. */
export interface ChangePreview {
  /** Which way it goes. */
  direction: Direction;
  /**
   * The documents it would issue: the invoice and credit note when it applies, the renewal
   * under it.
   */
  documents: Document[];
  /** A cancellation ending its contract term early: what that bills. Absent otherwise. */
  earlyTermination?: EarlyTermination | undefined;
  /** The day it would take effect. */
  effectiveDate: string;
  /**
   * True when a part of the preview could not be priced and is left out (`missing` names
   * it): `documents` then never reads as the change billing nothing.
   */
  incomplete: boolean;
  /** What is left out, when `incomplete`. */
  missing?: PreviewPart[] | undefined;
  /**
   * The subscription as it would read once the change is in force: its plan and option,
   * charges, add-ons, quantities, levels, minimum and MRR.
   */
  subscriptionAfter: Subscription;
  /**
   * What the change does to the subscription's timeline (its phases, dated add-ons and
   * discounts, renewal), when one follows it: each written again over the change.
   */
  timeline?: TimelineEffect | undefined;
  /** When it takes effect, as asked or as its rules decide. */
  when: WhenType;
}

/** Converts `ChangePreview` values from (`parse`) and to (`serialize`) their JSON form. */
export const ChangePreviewSerializer = {
  parse(json: any, path = "$"): ChangePreview {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "direction",
        "documents",
        "early_termination",
        "effective_date",
        "incomplete",
        "missing",
        "subscription_after",
        "timeline",
        "when",
      ]),
      direction: DirectionSerializer.parse(
        json["direction"],
        decodePath(path, "direction")
      ),
      documents: decodeList(
        json["documents"],
        path,
        "documents",
        (item: any, p: string, i: number) =>
          DocumentSerializer.parse(item, decodePath(p, i))
      ),
      earlyTermination:
        json["early_termination"] != null
          ? EarlyTerminationSerializer.parse(
              json["early_termination"],
              decodePath(path, "early_termination")
            )
          : undefined,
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
      subscriptionAfter: SubscriptionSerializer.parse(
        json["subscription_after"],
        decodePath(path, "subscription_after")
      ),
      timeline:
        json["timeline"] != null
          ? TimelineEffectSerializer.parse(json["timeline"], decodePath(path, "timeline"))
          : undefined,
      when: WhenTypeSerializer.parse(json["when"], decodePath(path, "when")),
    };
  },

  serialize(value: ChangePreview): any {
    return {
      ...extraProperties(value, [
        "direction",
        "documents",
        "earlyTermination",
        "effectiveDate",
        "incomplete",
        "missing",
        "subscriptionAfter",
        "timeline",
        "when",
      ]),
      direction: DirectionSerializer.serialize(value.direction),
      documents: value.documents.map((item: any) => DocumentSerializer.serialize(item)),
      early_termination:
        value.earlyTermination != null
          ? EarlyTerminationSerializer.serialize(value.earlyTermination)
          : undefined,
      effective_date: value.effectiveDate,
      incomplete: value.incomplete,
      missing:
        value.missing != null
          ? value.missing.map((item: any) => PreviewPartSerializer.serialize(item))
          : undefined,
      subscription_after: SubscriptionSerializer.serialize(value.subscriptionAfter),
      timeline:
        value.timeline != null
          ? TimelineEffectSerializer.serialize(value.timeline)
          : undefined,
      when: WhenTypeSerializer.serialize(value.when),
    };
  },
};
