// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodeString } from "../decode.js";
/**
 * A header to send with every delivery. A sensitive one is write-only; in a patch, one sent
 * without a value keeps the value it has.
 */
export interface WebhookHeaderInput {
  /**
   * The header's name, unique ignoring case. Meteroid sets `webhook-*`, `svix-*`,
   * `proxy-*`, `content-type`, `user-agent` and the connection's headers (`host`,
   * `content-length`…): those are refused.
   */
  name: string;
  /** Write-only: its value is stored encrypted and never read back. */
  sensitive?: boolean | undefined;
  /**
   * Its value, without a line break. Required, but on a sensitive header of a patch, where
   * leaving it out keeps the value it has.
   */
  value?: string | null | undefined;
}

/** Converts `WebhookHeaderInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const WebhookHeaderInputSerializer = {
  parse(json: any, path = "$"): WebhookHeaderInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["name", "sensitive", "value"]),
      name: decodeString(json["name"], path, "name"),
      sensitive:
        json["sensitive"] != null
          ? decodeBoolean(json["sensitive"], path, "sensitive")
          : undefined,
      value:
        json["value"] != null
          ? decodeString(json["value"], path, "value")
          : json["value"],
    };
  },

  serialize(value: WebhookHeaderInput): any {
    return {
      ...extraProperties(value, ["name", "sensitive", "value"]),
      name: value.name,
      sensitive: value.sensitive,
      value: value.value,
    };
  },
};
