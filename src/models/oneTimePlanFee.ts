// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type PlanUsagePricingModel,
  PlanUsagePricingModelSerializer,
} from "./planUsagePricingModel.js";
/** One-time fee */
export interface OneTimePlanFee {
  /**
   * Per unit, tiered, volume or package pricing of `quantity`; `unit_price` × `quantity` when
   * absent. When set, `unit_price` is ignored on input.
   */
  model?: PlanUsagePricingModel | null | undefined;
  quantity: number;
  type: "ONE_TIME";
  /** The price of each unit, or of the first tier or package when `model` prices the quantity. */
  unitPrice: string;
}

/** Converts `OneTimePlanFee` values from (`parse`) and to (`serialize`) their JSON form. */
export const OneTimePlanFeeSerializer = {
  parse(json: any, path = "$"): OneTimePlanFee {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["model", "quantity", "type", "unit_price"]),
      model:
        json["model"] != null
          ? PlanUsagePricingModelSerializer.parse(
              json["model"],
              decodePath(path, "model")
            )
          : json["model"],
      quantity: decodeInteger(json["quantity"], path, "quantity"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "ONE_TIME")
          : "ONE_TIME",
      unitPrice: decodeString(json["unit_price"], path, "unit_price"),
    };
  },

  serialize(value: OneTimePlanFee): any {
    return {
      ...extraProperties(value, ["model", "quantity", "type", "unitPrice"]),
      model:
        value.model != null
          ? PlanUsagePricingModelSerializer.serialize(value.model)
          : value.model,
      quantity: value.quantity,
      type: value.type ?? "ONE_TIME",
      unit_price: value.unitPrice,
    };
  },
};
