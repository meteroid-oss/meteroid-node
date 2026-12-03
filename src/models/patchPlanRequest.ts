// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";

export interface PatchPlanRequest {
  description?: string | null | undefined;
  name?: string | null | undefined;
  selfServiceRank?: number | null | undefined;
  /** "Sold for": the resource type its subscriptions are for, `null` for the customer. */
  soldForResourceTypeId?: string | null | undefined;
}

/** Converts `PatchPlanRequest` values from (`parse`) and to (`serialize`) their JSON form. */
export const PatchPlanRequestSerializer = {
  parse(json: any, path = "$"): PatchPlanRequest {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "description",
        "name",
        "self_service_rank",
        "sold_for_resource_type_id",
      ]),
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      name:
        json["name"] != null ? decodeString(json["name"], path, "name") : json["name"],
      selfServiceRank:
        json["self_service_rank"] != null
          ? decodeInteger(json["self_service_rank"], path, "self_service_rank")
          : json["self_service_rank"],
      soldForResourceTypeId:
        json["sold_for_resource_type_id"] != null
          ? decodeString(
              json["sold_for_resource_type_id"],
              path,
              "sold_for_resource_type_id"
            )
          : json["sold_for_resource_type_id"],
    };
  },

  serialize(value: PatchPlanRequest): any {
    return {
      ...extraProperties(value, [
        "description",
        "name",
        "selfServiceRank",
        "soldForResourceTypeId",
      ]),
      description: value.description,
      name: value.name,
      self_service_rank: value.selfServiceRank,
      sold_for_resource_type_id: value.soldForResourceTypeId,
    };
  },
};
