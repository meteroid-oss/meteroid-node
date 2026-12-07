// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodeString } from "../decode.js";
/**
 * A header sent with every delivery. A sensitive one never reads its value back: `set` says
 * whether it has one.
 */
export interface WebhookHeader {
  /** The header's name, as sent. */
  name: string;
  /** Write-only: its value is stored encrypted and never read back. */
  sensitive: boolean;
  /**
   * Whether it has a value. A sensitive header without one keeps the endpoint from being
   * enabled (`needs_setup`).
   */
  set: boolean;
  /** Its value; absent on a sensitive header. */
  value?: string | undefined;
}

/** Converts `WebhookHeader` values from (`parse`) and to (`serialize`) their JSON form. */
export const WebhookHeaderSerializer = {
  parse(json: any, path = "$"): WebhookHeader {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["name", "sensitive", "set", "value"]),
      name: decodeString(json["name"], path, "name"),
      sensitive: decodeBoolean(json["sensitive"], path, "sensitive"),
      set: decodeBoolean(json["set"], path, "set"),
      value:
        json["value"] != null ? decodeString(json["value"], path, "value") : undefined,
    };
  },

  serialize(value: WebhookHeader): any {
    return {
      ...extraProperties(value, ["name", "sensitive", "set", "value"]),
      name: value.name,
      sensitive: value.sensitive,
      set: value.set,
      value: value.value,
    };
  },
};
