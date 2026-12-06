// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type ActorKind, ActorKindSerializer } from "./actorKind.js";
/** Who made a change. */
export interface ChangeActor {
  /** The user's, API key's or customer's id. */
  id?: string | null | undefined;
  /** What made the change. */
  type: ActorKind;
}

/** Converts `ChangeActor` values from (`parse`) and to (`serialize`) their JSON form. */
export const ChangeActorSerializer = {
  parse(json: any, path = "$"): ChangeActor {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["id", "type"]),
      id: json["id"] != null ? decodeString(json["id"], path, "id") : json["id"],
      type: ActorKindSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: ChangeActor): any {
    return {
      ...extraProperties(value, ["id", "type"]),
      id: value.id,
      type: ActorKindSerializer.serialize(value.type),
    };
  },
};
