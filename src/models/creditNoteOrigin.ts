// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Who issued it, and why: `manual`, an operator's goodwill credit; `correction`, an operator
 * correcting what was billed; `amendment`, `plan_change` and `cancellation`, Meteroid for a
 * subscription change it settled; `late_pack`, a credit pack billed late, given back;
 * `unapplied_change`, a scheduled change that did not apply, given back; `void`, its invoice
 * voided.
 */
export const CreditNoteOrigin = {
  Manual: "manual",
  Amendment: "amendment",
  PlanChange: "plan_change",
  Cancellation: "cancellation",
  LatePack: "late_pack",
  UnappliedChange: "unapplied_change",
  Void: "void",
  Correction: "correction",
} as const;
export type CreditNoteOrigin =
  | (typeof CreditNoteOrigin)[keyof typeof CreditNoteOrigin]
  | (string & {});

/** Converts `CreditNoteOrigin` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditNoteOriginSerializer = {
  parse(json: any, path = "$"): CreditNoteOrigin {
    return decodeString(json, path);
  },

  serialize(value: CreditNoteOrigin): any {
    return value;
  },
};
