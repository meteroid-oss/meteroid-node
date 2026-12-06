// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** The least seats of a managed quantity the phase bills, over every charge counting it. */
export interface PhaseSeatFloor {
  /** The managed quantity, by its id or its code; responses name it by code. */
  managedQuantity: string;
  /** The least count billed, a whole decimal string. */
  seats: string;
}

/** Converts `PhaseSeatFloor` values from (`parse`) and to (`serialize`) their JSON form. */
export const PhaseSeatFloorSerializer = {
  parse(json: any, path = "$"): PhaseSeatFloor {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["managed_quantity", "seats"]),
      managedQuantity: decodeString(json["managed_quantity"], path, "managed_quantity"),
      seats: decodeString(json["seats"], path, "seats"),
    };
  },

  serialize(value: PhaseSeatFloor): any {
    return {
      ...extraProperties(value, ["managedQuantity", "seats"]),
      managed_quantity: value.managedQuantity,
      seats: value.seats,
    };
  },
};
