// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodePath, decodeString } from "../decode.js";
import { type PlanOptionId, PlanOptionIdSerializer } from "./planOptionId.js";

export interface PlanOption {
  /** The option's handle in the API, kept across plan versions (e.g. `annual`). */
  alias: string;
  /** Not on the pricing page or in the portal; still sold when named. */
  hidden: boolean;
  id: PlanOptionId;
  name: string;
}

/** Converts `PlanOption` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanOptionSerializer = {
  parse(json: any, path = "$"): PlanOption {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["alias", "hidden", "id", "name"]),
      alias: decodeString(json["alias"], path, "alias"),
      hidden: decodeBoolean(json["hidden"], path, "hidden"),
      id: PlanOptionIdSerializer.parse(json["id"], decodePath(path, "id")),
      name: decodeString(json["name"], path, "name"),
    };
  },

  serialize(value: PlanOption): any {
    return {
      ...extraProperties(value, ["alias", "hidden", "id", "name"]),
      alias: value.alias,
      hidden: value.hidden,
      id: PlanOptionIdSerializer.serialize(value.id),
      name: value.name,
    };
  },
};
