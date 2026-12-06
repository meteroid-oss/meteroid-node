// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodeString } from "../decode.js";
/** What a buyer picks when buying the version ("Monthly", "Annual", "Startup"). */
export interface PlanOption {
  /** The handle prices and subscriptions name it by, kept across versions. */
  alias: string;
  /** Sold when no option is named; always the first, never hidden. */
  default: boolean;
  /** Sold when named, never advertised (off the pricing page and the portal). */
  hidden: boolean;
  /** What a buyer reads, on the pricing page, the portal and invoices. */
  name: string;
}

/** Converts `PlanOption` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanOptionSerializer = {
  parse(json: any, path = "$"): PlanOption {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["alias", "default", "hidden", "name"]),
      alias: decodeString(json["alias"], path, "alias"),
      default: decodeBoolean(json["default"], path, "default"),
      hidden: decodeBoolean(json["hidden"], path, "hidden"),
      name: decodeString(json["name"], path, "name"),
    };
  },

  serialize(value: PlanOption): any {
    return {
      ...extraProperties(value, ["alias", "default", "hidden", "name"]),
      alias: value.alias,
      default: value.default,
      hidden: value.hidden,
      name: value.name,
    };
  },
};
