// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type EntitlementInput, EntitlementInputSerializer } from "./entitlementInput.js";
/** A merge patch: a field left out is unchanged, `null` clears it. */
export interface UpdateProduct {
  /** A color token (`slate`, `blue`, `green`, `amber`, `red`, `violet`, `pink`, `teal`). */
  color?: string | null | undefined;
  /** 4,096 characters at most. */
  description?: string | null | undefined;
  /**
   * The default rows of its features, replaced together: each names one of its features, and
   * one of its features left out loses its defaults. Features are made with their product
   * (`POST /features`).
   */
  entitlements?: EntitlementInput[] | null | undefined;
  /** A lucide icon name the dashboard ships (`box`, `cpu`, `users`…). */
  icon?: string | null | undefined;
  /** 1 to 255 characters; it cannot be cleared. */
  name?: string | null | undefined;
}

/** Converts `UpdateProduct` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateProductSerializer = {
  parse(json: any, path = "$"): UpdateProduct {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["color", "description", "entitlements", "icon", "name"]),
      color:
        json["color"] != null
          ? decodeString(json["color"], path, "color")
          : json["color"],
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      entitlements:
        json["entitlements"] != null
          ? decodeList(
              json["entitlements"],
              path,
              "entitlements",
              (item: any, p: string, i: number) =>
                EntitlementInputSerializer.parse(item, decodePath(p, i))
            )
          : json["entitlements"],
      icon:
        json["icon"] != null ? decodeString(json["icon"], path, "icon") : json["icon"],
      name:
        json["name"] != null ? decodeString(json["name"], path, "name") : json["name"],
    };
  },

  serialize(value: UpdateProduct): any {
    return {
      ...extraProperties(value, ["color", "description", "entitlements", "icon", "name"]),
      color: value.color,
      description: value.description,
      entitlements:
        value.entitlements != null
          ? value.entitlements.map((item: any) =>
              EntitlementInputSerializer.serialize(item)
            )
          : value.entitlements,
      icon: value.icon,
      name: value.name,
    };
  },
};
