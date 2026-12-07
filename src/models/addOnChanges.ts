// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type AddOnPurchase, AddOnPurchaseSerializer } from "./addOnPurchase.js";
/** How an amendment changes the subscription's add-ons. */
export interface AddOnChanges {
  /** Add-ons bought. */
  add?: AddOnPurchase[] | undefined;
  /** Add-ons held at another quantity. */
  edit?: AddOnPurchase[] | undefined;
  /** Add-ons removed, by code. */
  remove?: string[] | undefined;
}

/** Converts `AddOnChanges` values from (`parse`) and to (`serialize`) their JSON form. */
export const AddOnChangesSerializer = {
  parse(json: any, path = "$"): AddOnChanges {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["add", "edit", "remove"]),
      add:
        json["add"] != null
          ? decodeList(json["add"], path, "add", (item: any, p: string, i: number) =>
              AddOnPurchaseSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      edit:
        json["edit"] != null
          ? decodeList(json["edit"], path, "edit", (item: any, p: string, i: number) =>
              AddOnPurchaseSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      remove:
        json["remove"] != null
          ? decodeList(
              json["remove"],
              path,
              "remove",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
    };
  },

  serialize(value: AddOnChanges): any {
    return {
      ...extraProperties(value, ["add", "edit", "remove"]),
      add:
        value.add != null
          ? value.add.map((item: any) => AddOnPurchaseSerializer.serialize(item))
          : undefined,
      edit:
        value.edit != null
          ? value.edit.map((item: any) => AddOnPurchaseSerializer.serialize(item))
          : undefined,
      remove: value.remove,
    };
  },
};
