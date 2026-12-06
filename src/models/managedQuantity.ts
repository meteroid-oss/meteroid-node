// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import {
  type ManagedQuantityId,
  ManagedQuantityIdSerializer,
} from "./managedQuantityId.js";
import { type OnDecrease, OnDecreaseSerializer } from "./onDecrease.js";
import { type OnIncrease, OnIncreaseSerializer } from "./onIncrease.js";
/**
 * A count a subscription holds and changes over time (seats, licences), shared by every charge
 * naming it: a seat change changes it once for all of them.
 */
export interface ManagedQuantity {
  /** Takes no new charge; the subscriptions holding it keep counting and changing it. */
  archived: boolean;
  /** Unique per tenant, immutable; charges and seat changes name it by it. */
  code: string;
  /** When the quantity was created. */
  createdAt: Date;
  /** The managed quantity's id. */
  id: ManagedQuantityId;
  /** What a buyer reads ("Seats"). */
  name: string;
  /** When a decrease takes effect, for every subscription counting it. */
  onDecrease: OnDecrease;
  /** When an increase takes effect, for every subscription counting it. */
  onIncrease: OnIncrease;
}

/** Converts `ManagedQuantity` values from (`parse`) and to (`serialize`) their JSON form. */
export const ManagedQuantitySerializer = {
  parse(json: any, path = "$"): ManagedQuantity {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "archived",
        "code",
        "created_at",
        "id",
        "name",
        "on_decrease",
        "on_increase",
      ]),
      archived: decodeBoolean(json["archived"], path, "archived"),
      code: decodeString(json["code"], path, "code"),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      id: ManagedQuantityIdSerializer.parse(json["id"], decodePath(path, "id")),
      name: decodeString(json["name"], path, "name"),
      onDecrease: OnDecreaseSerializer.parse(
        json["on_decrease"],
        decodePath(path, "on_decrease")
      ),
      onIncrease: OnIncreaseSerializer.parse(
        json["on_increase"],
        decodePath(path, "on_increase")
      ),
    };
  },

  serialize(value: ManagedQuantity): any {
    return {
      ...extraProperties(value, [
        "archived",
        "code",
        "createdAt",
        "id",
        "name",
        "onDecrease",
        "onIncrease",
      ]),
      archived: value.archived,
      code: value.code,
      created_at: value.createdAt,
      id: ManagedQuantityIdSerializer.serialize(value.id),
      name: value.name,
      on_decrease: OnDecreaseSerializer.serialize(value.onDecrease),
      on_increase: OnIncreaseSerializer.serialize(value.onIncrease),
    };
  },
};
