// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type UsagePricingModel,
  UsagePricingModelSerializer,
} from "./usagePricingModel.js";

export interface OneTimeFee {
  /** Tiered, volume or package pricing of the quantity; `rate` per unit when absent. */
  model?: UsagePricingModel | null | undefined;
  quantity: number;
  rate: string;
  type: "ONE_TIME";
}

/** Converts `OneTimeFee` values from (`parse`) and to (`serialize`) their JSON form. */
export const OneTimeFeeSerializer = {
  parse(json: any, path = "$"): OneTimeFee {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["model", "quantity", "rate", "type"]),
      model:
        json["model"] != null
          ? UsagePricingModelSerializer.parse(json["model"], decodePath(path, "model"))
          : json["model"],
      quantity: decodeInteger(json["quantity"], path, "quantity"),
      rate: decodeString(json["rate"], path, "rate"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "ONE_TIME")
          : "ONE_TIME",
    };
  },

  serialize(value: OneTimeFee): any {
    return {
      ...extraProperties(value, ["model", "quantity", "rate", "type"]),
      model:
        value.model != null
          ? UsagePricingModelSerializer.serialize(value.model)
          : value.model,
      quantity: value.quantity,
      rate: value.rate,
      type: value.type ?? "ONE_TIME",
    };
  },
};
