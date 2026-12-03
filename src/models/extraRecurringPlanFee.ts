// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type BillingPeriodEnum,
  BillingPeriodEnumSerializer,
} from "./billingPeriodEnum.js";
import { type BillingType, BillingTypeSerializer } from "./billingType.js";
import {
  type PlanUsagePricingModel,
  PlanUsagePricingModelSerializer,
} from "./planUsagePricingModel.js";
/** Extra recurring fee */
export interface ExtraRecurringPlanFee {
  billingType: BillingType;
  cadence: BillingPeriodEnum;
  /**
   * Per unit, tiered, volume or package pricing of `quantity`; `unit_price` × `quantity` when
   * absent. When set, `unit_price` is ignored on input.
   */
  model?: PlanUsagePricingModel | null | undefined;
  quantity: number;
  type: "EXTRA_RECURRING";
  /** The price of each unit, or of the first tier or package when `model` prices the quantity. */
  unitPrice: string;
}

/** Converts `ExtraRecurringPlanFee` values from (`parse`) and to (`serialize`) their JSON form. */
export const ExtraRecurringPlanFeeSerializer = {
  parse(json: any, path = "$"): ExtraRecurringPlanFee {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "billing_type",
        "cadence",
        "model",
        "quantity",
        "type",
        "unit_price",
      ]),
      billingType: BillingTypeSerializer.parse(
        json["billing_type"],
        decodePath(path, "billing_type")
      ),
      cadence: BillingPeriodEnumSerializer.parse(
        json["cadence"],
        decodePath(path, "cadence")
      ),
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
          ? (decodeString(json["type"], path, "type") as "EXTRA_RECURRING")
          : "EXTRA_RECURRING",
      unitPrice: decodeString(json["unit_price"], path, "unit_price"),
    };
  },

  serialize(value: ExtraRecurringPlanFee): any {
    return {
      ...extraProperties(value, [
        "billingType",
        "cadence",
        "model",
        "quantity",
        "type",
        "unitPrice",
      ]),
      billing_type: BillingTypeSerializer.serialize(value.billingType),
      cadence: BillingPeriodEnumSerializer.serialize(value.cadence),
      model:
        value.model != null
          ? PlanUsagePricingModelSerializer.serialize(value.model)
          : value.model,
      quantity: value.quantity,
      type: value.type ?? "EXTRA_RECURRING",
      unit_price: value.unitPrice,
    };
  },
};
