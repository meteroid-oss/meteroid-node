// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodeString } from "../decode.js";
/**
 * An option of a draft: one way of buying the version ("Monthly", "Annual"), its prices named
 * by its `alias`. 20 a version at most.
 */
export interface OptionInput {
  /**
   * Lowercase letters, digits, `-` and `_`; the name's slug when left out. Keep an option's
   * alias from one version to the next: subscriptions name their option by it.
   */
  alias?: string | null | undefined;
  /** One option at most; the first is the default when none says so. */
  default?: boolean | undefined;
  /**
   * Sold when named, never advertised (off the pricing page and the portal); the default
   * option is never hidden.
   */
  hidden?: boolean | undefined;
  /** What a buyer reads, 1 to 255 characters. */
  name: string;
}

/** Converts `OptionInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const OptionInputSerializer = {
  parse(json: any, path = "$"): OptionInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["alias", "default", "hidden", "name"]),
      alias:
        json["alias"] != null
          ? decodeString(json["alias"], path, "alias")
          : json["alias"],
      default:
        json["default"] != null
          ? decodeBoolean(json["default"], path, "default")
          : undefined,
      hidden:
        json["hidden"] != null
          ? decodeBoolean(json["hidden"], path, "hidden")
          : undefined,
      name: decodeString(json["name"], path, "name"),
    };
  },

  serialize(value: OptionInput): any {
    return {
      ...extraProperties(value, ["alias", "default", "hidden", "name"]),
      alias: value.alias,
      default: value.default,
      hidden: value.hidden,
      name: value.name,
    };
  },
};
