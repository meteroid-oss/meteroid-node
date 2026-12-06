// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type ContractChargeType,
  ContractChargeTypeSerializer,
} from "./contractChargeType.js";
import { type Money, MoneySerializer } from "./money.js";
/** An amount the subscription's contract bills once, on `date`. */
export interface ContractCharge {
  amount: Money;
  /** The day it is billed: an early-termination fee on the subscription's last day. */
  date: string;
  /** Its name on the invoice. */
  name: string;
  type: ContractChargeType;
}

/** Converts `ContractCharge` values from (`parse`) and to (`serialize`) their JSON form. */
export const ContractChargeSerializer = {
  parse(json: any, path = "$"): ContractCharge {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["amount", "date", "name", "type"]),
      amount: MoneySerializer.parse(json["amount"], decodePath(path, "amount")),
      date: decodeString(json["date"], path, "date"),
      name: decodeString(json["name"], path, "name"),
      type: ContractChargeTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: ContractCharge): any {
    return {
      ...extraProperties(value, ["amount", "date", "name", "type"]),
      amount: MoneySerializer.serialize(value.amount),
      date: value.date,
      name: value.name,
      type: ContractChargeTypeSerializer.serialize(value.type),
    };
  },
};
