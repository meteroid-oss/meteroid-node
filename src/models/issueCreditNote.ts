// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeList,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CreditNoteType, CreditNoteTypeSerializer } from "./creditNoteType.js";
import { type CreditedLine, CreditedLineSerializer } from "./creditedLine.js";
import { type IssuedStatus, IssuedStatusSerializer } from "./issuedStatus.js";
import { type RefundInput, RefundInputSerializer } from "./refundInput.js";
/** A credit note an operator issues against a finalized invoice. */
export interface IssueCreditNote {
  /**
   * True when it corrects what was billed (days refunded by hand): counted like the notes
   * Meteroid issues for changes, so no later change gives it back again; it reads
   * `origin: correction`. False (by default), a goodwill credit, `origin: manual`, which caps
   * what a later change takes back.
   */
  correction?: boolean | undefined;
  /** Validated against the tenant's credit note custom property definitions. */
  customProperties?: { [key: string]: unknown } | null | undefined;
  /** The invoice credited, by id. */
  invoice: string;
  /** The lines credited; none: every line of the invoice in full. */
  lines?: CreditedLine[] | undefined;
  /** A note printed on it. */
  memo?: string | null | undefined;
  /** Why it is issued. */
  reason?: string | null | undefined;
  /**
   * With `type: refund` and `status: finalized`: the note's `refunded` amount given back as
   * it is issued. Without it, no money moves (`refund_status: not_started`) until it is
   * refunded from the dashboard.
   */
  refund?: RefundInput | null | undefined;
  /** `finalized` by default. */
  status?: IssuedStatus | undefined;
  /**
   * How the credit goes back: to the customer's balance (by default), refunded, or the
   * invoice's debt cancelled.
   */
  type?: CreditNoteType | undefined;
}

/** Converts `IssueCreditNote` values from (`parse`) and to (`serialize`) their JSON form. */
export const IssueCreditNoteSerializer = {
  parse(json: any, path = "$"): IssueCreditNote {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "correction",
        "custom_properties",
        "invoice",
        "lines",
        "memo",
        "reason",
        "refund",
        "status",
        "type",
      ]),
      correction:
        json["correction"] != null
          ? decodeBoolean(json["correction"], path, "correction")
          : undefined,
      customProperties:
        json["custom_properties"] != null
          ? decodeMap(
              json["custom_properties"],
              path,
              "custom_properties",
              (entry: any) => entry
            )
          : json["custom_properties"],
      invoice: decodeString(json["invoice"], path, "invoice"),
      lines:
        json["lines"] != null
          ? decodeList(json["lines"], path, "lines", (item: any, p: string, i: number) =>
              CreditedLineSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      memo:
        json["memo"] != null ? decodeString(json["memo"], path, "memo") : json["memo"],
      reason:
        json["reason"] != null
          ? decodeString(json["reason"], path, "reason")
          : json["reason"],
      refund:
        json["refund"] != null
          ? RefundInputSerializer.parse(json["refund"], decodePath(path, "refund"))
          : json["refund"],
      status:
        json["status"] != null
          ? IssuedStatusSerializer.parse(json["status"], decodePath(path, "status"))
          : undefined,
      type:
        json["type"] != null
          ? CreditNoteTypeSerializer.parse(json["type"], decodePath(path, "type"))
          : undefined,
    };
  },

  serialize(value: IssueCreditNote): any {
    return {
      ...extraProperties(value, [
        "correction",
        "customProperties",
        "invoice",
        "lines",
        "memo",
        "reason",
        "refund",
        "status",
        "type",
      ]),
      correction: value.correction,
      custom_properties: value.customProperties,
      invoice: value.invoice,
      lines:
        value.lines != null
          ? value.lines.map((item: any) => CreditedLineSerializer.serialize(item))
          : undefined,
      memo: value.memo,
      reason: value.reason,
      refund:
        value.refund != null
          ? RefundInputSerializer.serialize(value.refund)
          : value.refund,
      status:
        value.status != null ? IssuedStatusSerializer.serialize(value.status) : undefined,
      type:
        value.type != null ? CreditNoteTypeSerializer.serialize(value.type) : undefined,
    };
  },
};
