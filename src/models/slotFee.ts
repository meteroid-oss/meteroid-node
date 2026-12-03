// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type UsagePricingModel,
  UsagePricingModelSerializer,
} from "./usagePricingModel.js";

export interface SlotFee {
  initialSlots: number;
  maxSlots?: number | null | undefined;
  minSlots?: number | null | undefined;
  /** Tiered, volume or package pricing of the seat count; per seat at `unit_rate` when absent. */
  model?: UsagePricingModel | null | undefined;
  type: "SLOT";
  unit: string;
  /** The price of each seat, or of the first tier or package when `model` prices the count. */
  unitRate: string;
}

/** Converts `SlotFee` values from (`parse`) and to (`serialize`) their JSON form. */
export const SlotFeeSerializer = {
  parse(json: any, path = "$"): SlotFee {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "initial_slots",
        "max_slots",
        "min_slots",
        "model",
        "type",
        "unit",
        "unit_rate",
      ]),
      initialSlots: decodeInteger(json["initial_slots"], path, "initial_slots"),
      maxSlots:
        json["max_slots"] != null
          ? decodeInteger(json["max_slots"], path, "max_slots")
          : json["max_slots"],
      minSlots:
        json["min_slots"] != null
          ? decodeInteger(json["min_slots"], path, "min_slots")
          : json["min_slots"],
      model:
        json["model"] != null
          ? UsagePricingModelSerializer.parse(json["model"], decodePath(path, "model"))
          : json["model"],
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "SLOT")
          : "SLOT",
      unit: decodeString(json["unit"], path, "unit"),
      unitRate: decodeString(json["unit_rate"], path, "unit_rate"),
    };
  },

  serialize(value: SlotFee): any {
    return {
      ...extraProperties(value, [
        "initialSlots",
        "maxSlots",
        "minSlots",
        "model",
        "type",
        "unit",
        "unitRate",
      ]),
      initial_slots: value.initialSlots,
      max_slots: value.maxSlots,
      min_slots: value.minSlots,
      model:
        value.model != null
          ? UsagePricingModelSerializer.serialize(value.model)
          : value.model,
      type: value.type ?? "SLOT",
      unit: value.unit,
      unit_rate: value.unitRate,
    };
  },
};
