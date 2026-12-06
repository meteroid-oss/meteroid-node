// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CustomerId, CustomerIdSerializer } from "./customerId.js";
import { type Money, MoneySerializer } from "./money.js";
import { type NamedRef, NamedRefSerializer } from "./namedRef.js";
/** One customer on its way to its first payment. */
export interface AdoptionAccount {
  activatedAt?: string | undefined;
  /** 12 × MRR in the reporting currency; absent without an exchange rate. */
  arr?: Money | undefined;
  campaign?: string | undefined;
  /** When the customer was created: the start of its activation. */
  createdAt: string;
  customer: CustomerId;
  /** Since the stall, else since the last step. */
  daysStuck: number;
  externalId?: string | undefined;
  firstPaidAt?: string | undefined;
  /**
   * `self_serve`, `sales` or `partner`; when none is recorded, inferred from a partner, then a
   * quote or a creation in the dashboard, then a creation by a checkout; else `unknown`.
   */
  motion: string;
  /** Contracted MRR of its live subscriptions, in its own currency. */
  mrr: Money;
  name: string;
  nextStep?: string | undefined;
  owner?: NamedRef | undefined;
  partner?: string | undefined;
  /** The plan of its current subscription. */
  plan?: NamedRef | undefined;
  source?: string | undefined;
  stage?: string | undefined;
  stallReason?: string | undefined;
  status: string;
  /** Finalized invoices not yet paid, in its own currency. */
  unpaid: Money;
}

/** Converts `AdoptionAccount` values from (`parse`) and to (`serialize`) their JSON form. */
export const AdoptionAccountSerializer = {
  parse(json: any, path = "$"): AdoptionAccount {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "activated_at",
        "arr",
        "campaign",
        "created_at",
        "customer",
        "days_stuck",
        "external_id",
        "first_paid_at",
        "motion",
        "mrr",
        "name",
        "next_step",
        "owner",
        "partner",
        "plan",
        "source",
        "stage",
        "stall_reason",
        "status",
        "unpaid",
      ]),
      activatedAt:
        json["activated_at"] != null
          ? decodeString(json["activated_at"], path, "activated_at")
          : undefined,
      arr:
        json["arr"] != null
          ? MoneySerializer.parse(json["arr"], decodePath(path, "arr"))
          : undefined,
      campaign:
        json["campaign"] != null
          ? decodeString(json["campaign"], path, "campaign")
          : undefined,
      createdAt: decodeString(json["created_at"], path, "created_at"),
      customer: CustomerIdSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      daysStuck: decodeInteger(json["days_stuck"], path, "days_stuck"),
      externalId:
        json["external_id"] != null
          ? decodeString(json["external_id"], path, "external_id")
          : undefined,
      firstPaidAt:
        json["first_paid_at"] != null
          ? decodeString(json["first_paid_at"], path, "first_paid_at")
          : undefined,
      motion: decodeString(json["motion"], path, "motion"),
      mrr: MoneySerializer.parse(json["mrr"], decodePath(path, "mrr")),
      name: decodeString(json["name"], path, "name"),
      nextStep:
        json["next_step"] != null
          ? decodeString(json["next_step"], path, "next_step")
          : undefined,
      owner:
        json["owner"] != null
          ? NamedRefSerializer.parse(json["owner"], decodePath(path, "owner"))
          : undefined,
      partner:
        json["partner"] != null
          ? decodeString(json["partner"], path, "partner")
          : undefined,
      plan:
        json["plan"] != null
          ? NamedRefSerializer.parse(json["plan"], decodePath(path, "plan"))
          : undefined,
      source:
        json["source"] != null ? decodeString(json["source"], path, "source") : undefined,
      stage:
        json["stage"] != null ? decodeString(json["stage"], path, "stage") : undefined,
      stallReason:
        json["stall_reason"] != null
          ? decodeString(json["stall_reason"], path, "stall_reason")
          : undefined,
      status: decodeString(json["status"], path, "status"),
      unpaid: MoneySerializer.parse(json["unpaid"], decodePath(path, "unpaid")),
    };
  },

  serialize(value: AdoptionAccount): any {
    return {
      ...extraProperties(value, [
        "activatedAt",
        "arr",
        "campaign",
        "createdAt",
        "customer",
        "daysStuck",
        "externalId",
        "firstPaidAt",
        "motion",
        "mrr",
        "name",
        "nextStep",
        "owner",
        "partner",
        "plan",
        "source",
        "stage",
        "stallReason",
        "status",
        "unpaid",
      ]),
      activated_at: value.activatedAt,
      arr: value.arr != null ? MoneySerializer.serialize(value.arr) : undefined,
      campaign: value.campaign,
      created_at: value.createdAt,
      customer: CustomerIdSerializer.serialize(value.customer),
      days_stuck: value.daysStuck,
      external_id: value.externalId,
      first_paid_at: value.firstPaidAt,
      motion: value.motion,
      mrr: MoneySerializer.serialize(value.mrr),
      name: value.name,
      next_step: value.nextStep,
      owner: value.owner != null ? NamedRefSerializer.serialize(value.owner) : undefined,
      partner: value.partner,
      plan: value.plan != null ? NamedRefSerializer.serialize(value.plan) : undefined,
      source: value.source,
      stage: value.stage,
      stall_reason: value.stallReason,
      status: value.status,
      unpaid: MoneySerializer.serialize(value.unpaid),
    };
  },
};
