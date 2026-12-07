// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodeString } from "../decode.js";
/** A step of the customer's way to its first payment. */
export interface AdoptionMilestone {
  /** False when the step cannot apply to the customer (no quote, no seats…): it is skipped. */
  applicable: boolean;
  /** A built-in (`FIRST_INVOICE_PAID`) or one of yours by its code. */
  code: string;
  /** `built_in`, `usage` or `reported`. */
  kind: string;
  name: string;
  /** When it was first reached; absent when it was not. */
  occurredAt?: string | undefined;
  /** Recorded, but not one of the steps of your adoption definition. */
  outsideDefinition: boolean;
  /** Missing it stops the customer there. */
  required: boolean;
}

/** Converts `AdoptionMilestone` values from (`parse`) and to (`serialize`) their JSON form. */
export const AdoptionMilestoneSerializer = {
  parse(json: any, path = "$"): AdoptionMilestone {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "applicable",
        "code",
        "kind",
        "name",
        "occurred_at",
        "outside_definition",
        "required",
      ]),
      applicable: decodeBoolean(json["applicable"], path, "applicable"),
      code: decodeString(json["code"], path, "code"),
      kind: decodeString(json["kind"], path, "kind"),
      name: decodeString(json["name"], path, "name"),
      occurredAt:
        json["occurred_at"] != null
          ? decodeString(json["occurred_at"], path, "occurred_at")
          : undefined,
      outsideDefinition: decodeBoolean(
        json["outside_definition"],
        path,
        "outside_definition"
      ),
      required: decodeBoolean(json["required"], path, "required"),
    };
  },

  serialize(value: AdoptionMilestone): any {
    return {
      ...extraProperties(value, [
        "applicable",
        "code",
        "kind",
        "name",
        "occurredAt",
        "outsideDefinition",
        "required",
      ]),
      applicable: value.applicable,
      code: value.code,
      kind: value.kind,
      name: value.name,
      occurred_at: value.occurredAt,
      outside_definition: value.outsideDefinition,
      required: value.required,
    };
  },
};
