// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import {
  type AdoptionMilestone,
  AdoptionMilestoneSerializer,
} from "./adoptionMilestone.js";
/** Where the customer stands. */
export interface CustomerAdoption {
  activatedAt?: string | undefined;
  /** The step your definition calls Activated. */
  activatedStep: string;
  /** When the states were last computed; absent before the first pass. */
  computedAt?: string | undefined;
  /** The definition the state was computed under; 0 is the default one. */
  definitionVersion: number;
  firstPaidAt?: string | undefined;
  milestones: AdoptionMilestone[];
  /** The step the customer has not reached. */
  nextStep?: string | undefined;
  /** The last step reached. */
  stage?: string | undefined;
  /**
   * `payment_failed`, `invoice_overdue`, `checkout_abandoned`, `signed_not_billing`,
   * `quote_idle`, `no_usage` or `no_progress`, when stalled.
   */
  stallReason?: string | undefined;
  stalledSince?: string | undefined;
  /** `in_progress`, `stalled` or `completed`; absent until it is first computed (hourly). */
  status?: string | undefined;
}

/** Converts `CustomerAdoption` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomerAdoptionSerializer = {
  parse(json: any, path = "$"): CustomerAdoption {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "activated_at",
        "activated_step",
        "computed_at",
        "definition_version",
        "first_paid_at",
        "milestones",
        "next_step",
        "stage",
        "stall_reason",
        "stalled_since",
        "status",
      ]),
      activatedAt:
        json["activated_at"] != null
          ? decodeString(json["activated_at"], path, "activated_at")
          : undefined,
      activatedStep: decodeString(json["activated_step"], path, "activated_step"),
      computedAt:
        json["computed_at"] != null
          ? decodeString(json["computed_at"], path, "computed_at")
          : undefined,
      definitionVersion: decodeInteger(
        json["definition_version"],
        path,
        "definition_version"
      ),
      firstPaidAt:
        json["first_paid_at"] != null
          ? decodeString(json["first_paid_at"], path, "first_paid_at")
          : undefined,
      milestones: decodeList(
        json["milestones"],
        path,
        "milestones",
        (item: any, p: string, i: number) =>
          AdoptionMilestoneSerializer.parse(item, decodePath(p, i))
      ),
      nextStep:
        json["next_step"] != null
          ? decodeString(json["next_step"], path, "next_step")
          : undefined,
      stage:
        json["stage"] != null ? decodeString(json["stage"], path, "stage") : undefined,
      stallReason:
        json["stall_reason"] != null
          ? decodeString(json["stall_reason"], path, "stall_reason")
          : undefined,
      stalledSince:
        json["stalled_since"] != null
          ? decodeString(json["stalled_since"], path, "stalled_since")
          : undefined,
      status:
        json["status"] != null ? decodeString(json["status"], path, "status") : undefined,
    };
  },

  serialize(value: CustomerAdoption): any {
    return {
      ...extraProperties(value, [
        "activatedAt",
        "activatedStep",
        "computedAt",
        "definitionVersion",
        "firstPaidAt",
        "milestones",
        "nextStep",
        "stage",
        "stallReason",
        "stalledSince",
        "status",
      ]),
      activated_at: value.activatedAt,
      activated_step: value.activatedStep,
      computed_at: value.computedAt,
      definition_version: value.definitionVersion,
      first_paid_at: value.firstPaidAt,
      milestones: value.milestones.map((item: any) =>
        AdoptionMilestoneSerializer.serialize(item)
      ),
      next_step: value.nextStep,
      stage: value.stage,
      stall_reason: value.stallReason,
      stalled_since: value.stalledSince,
      status: value.status,
    };
  },
};
