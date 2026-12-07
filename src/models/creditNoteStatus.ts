// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where a credit note is: `draft`, not issued yet, its credit not applied; `finalized`, issued,
 * its credit applied as its `type` says; `voided`, cancelled.
 */
export const CreditNoteStatus = {
  Draft: "draft",
  Finalized: "finalized",
  Voided: "voided",
} as const;
export type CreditNoteStatus =
  | (typeof CreditNoteStatus)[keyof typeof CreditNoteStatus]
  | (string & {});

/** Converts `CreditNoteStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditNoteStatusSerializer = {
  parse(json: any, path = "$"): CreditNoteStatus {
    return decodeString(json, path);
  },

  serialize(value: CreditNoteStatus): any {
    return value;
  },
};
