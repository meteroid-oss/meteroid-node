// this file is @generated
import { decodeString } from "../decode.js";
/** Where a section reads on the document: `before_pricing` or `after_pricing`. */
export const SectionPlacement = {
  BeforePricing: "before_pricing",
  AfterPricing: "after_pricing",
} as const;
export type SectionPlacement =
  | (typeof SectionPlacement)[keyof typeof SectionPlacement]
  | (string & {});

/** Converts `SectionPlacement` values from (`parse`) and to (`serialize`) their JSON form. */
export const SectionPlacementSerializer = {
  parse(json: any, path = "$"): SectionPlacement {
    return decodeString(json, path);
  },

  serialize(value: SectionPlacement): any {
    return value;
  },
};
