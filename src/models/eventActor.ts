// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type EventActorType, EventActorTypeSerializer } from "./eventActorType.js";
/** Who made the change an event tells of. */
export interface EventActor {
  /** Its prefixed id; absent for `system`. */
  id?: string | undefined;
  type: EventActorType;
}

/** Converts `EventActor` values from (`parse`) and to (`serialize`) their JSON form. */
export const EventActorSerializer = {
  parse(json: any, path = "$"): EventActor {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["id", "type"]),
      id: json["id"] != null ? decodeString(json["id"], path, "id") : undefined,
      type: EventActorTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: EventActor): any {
    return {
      ...extraProperties(value, ["id", "type"]),
      id: value.id,
      type: EventActorTypeSerializer.serialize(value.type),
    };
  },
};
