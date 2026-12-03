// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type BillingTypeEnum, BillingTypeEnumSerializer } from "./billingTypeEnum.js";
import {
  type UsagePricingModel,
  UsagePricingModelSerializer,
} from "./usagePricingModel.js";

export interface RecurringFee {
  billingType: BillingTypeEnum | (string & {});
  /** Tiered, volume or package pricing of the quantity; `rate` per unit when absent. */
  model?: UsagePricingModel | null | undefined;
  quantity: number;
  rate: string;
  type: "RECURRING";
}

/** Converts `RecurringFee` values from (`parse`) and to (`serialize`) their JSON form. */
export const RecurringFeeSerializer = {
  parse(json: any, path = "$"): RecurringFee {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["billing_type", "model", "quantity", "rate", "type"]),
      billingType: BillingTypeEnumSerializer.parse(
        json["billing_type"],
        decodePath(path, "billing_type")
      ),
      model:
        json["model"] != null
          ? UsagePricingModelSerializer.parse(json["model"], decodePath(path, "model"))
          : json["model"],
      quantity: decodeInteger(json["quantity"], path, "quantity"),
      rate: decodeString(json["rate"], path, "rate"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "RECURRING")
          : "RECURRING",
    };
  },

  serialize(value: RecurringFee): any {
    return {
      ...extraProperties(value, ["billingType", "model", "quantity", "rate", "type"]),
      billing_type: BillingTypeEnumSerializer.serialize(value.billingType),
      model:
        value.model != null
          ? UsagePricingModelSerializer.serialize(value.model)
          : value.model,
      quantity: value.quantity,
      rate: value.rate,
      type: value.type ?? "RECURRING",
    };
  },
};
