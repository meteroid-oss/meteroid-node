// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type PlanDraft, PlanDraftSerializer } from "./planDraft.js";
import { type PlanType, PlanTypeSerializer } from "./planType.js";
/** A plan to create, with its first version as a draft. */
export interface CreatePlan {
  /** Unique per tenant, immutable; the name's slug when left out. */
  code?: string | null | undefined;
  /** 4,096 characters at most. */
  description?: string | null | undefined;
  /** The first version, a draft. */
  draft: PlanDraft;
  /** The product family, by code or id; the default family when left out. */
  family?: string | null | undefined;
  /** 1 to 255 characters. */
  name: string;
  /** The resource type its subscriptions are for, by code or id; none: the customer. */
  soldFor?: string | null | undefined;
  /** `standard` when left out. */
  type?: PlanType | undefined;
}

/** Converts `CreatePlan` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreatePlanSerializer = {
  parse(json: any, path = "$"): CreatePlan {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "code",
        "description",
        "draft",
        "family",
        "name",
        "sold_for",
        "type",
      ]),
      code:
        json["code"] != null ? decodeString(json["code"], path, "code") : json["code"],
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      draft: PlanDraftSerializer.parse(json["draft"], decodePath(path, "draft")),
      family:
        json["family"] != null
          ? decodeString(json["family"], path, "family")
          : json["family"],
      name: decodeString(json["name"], path, "name"),
      soldFor:
        json["sold_for"] != null
          ? decodeString(json["sold_for"], path, "sold_for")
          : json["sold_for"],
      type:
        json["type"] != null
          ? PlanTypeSerializer.parse(json["type"], decodePath(path, "type"))
          : undefined,
    };
  },

  serialize(value: CreatePlan): any {
    return {
      ...extraProperties(value, [
        "code",
        "description",
        "draft",
        "family",
        "name",
        "soldFor",
        "type",
      ]),
      code: value.code,
      description: value.description,
      draft: PlanDraftSerializer.serialize(value.draft),
      family: value.family,
      name: value.name,
      sold_for: value.soldFor,
      type: value.type != null ? PlanTypeSerializer.serialize(value.type) : undefined,
    };
  },
};
