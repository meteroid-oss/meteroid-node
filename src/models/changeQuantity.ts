// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type SeatActivation, SeatActivationSerializer } from "./seatActivation.js";
/** A new count of a managed quantity: `set` or `delta`, not both. */
export interface ChangeQuantity {
  /**
   * When an increase is in force: `immediate` (the default) or `on_payment` of its invoice. A
   * decrease follows the quantity's policy either way.
   */
  activation?: SeatActivation | undefined;
  /** The change of the count: `"+1"`, `"-2"`. */
  delta?: string | null | undefined;
  /** The count to hold. */
  set?: string | null | undefined;
}

/** Converts `ChangeQuantity` values from (`parse`) and to (`serialize`) their JSON form. */
export const ChangeQuantitySerializer = {
  parse(json: any, path = "$"): ChangeQuantity {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["activation", "delta", "set"]),
      activation:
        json["activation"] != null
          ? SeatActivationSerializer.parse(
              json["activation"],
              decodePath(path, "activation")
            )
          : undefined,
      delta:
        json["delta"] != null
          ? decodeString(json["delta"], path, "delta")
          : json["delta"],
      set: json["set"] != null ? decodeString(json["set"], path, "set") : json["set"],
    };
  },

  serialize(value: ChangeQuantity): any {
    return {
      ...extraProperties(value, ["activation", "delta", "set"]),
      activation:
        value.activation != null
          ? SeatActivationSerializer.serialize(value.activation)
          : undefined,
      delta: value.delta,
      set: value.set,
    };
  },
};
