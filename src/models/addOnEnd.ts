// this file is @generated
import { decodeObject } from "../decode.js";
import { type AddOnKept, AddOnKeptSerializer } from "./addOnKept.js";
import { type AddOnRemoved, AddOnRemovedSerializer } from "./addOnRemoved.js";

export interface AddOnEndRemove extends AddOnRemoved {
  type: "remove";
}
export interface AddOnEndKeep extends AddOnKept {
  type: "keep";
}

/** What an add-on given for a window does at its end: `remove`, or `keep` it paid. */
export type AddOnEnd = AddOnEndRemove | AddOnEndKeep;

/** Converts `AddOnEnd` values from (`parse`) and to (`serialize`) their JSON form. */
export const AddOnEndSerializer = {
  parse(json: any, path = "$"): AddOnEnd {
    decodeObject(json, path);
    switch (json["type"]) {
      case "remove":
        return {
          ...AddOnRemovedSerializer.parse(json, path),
          type: "remove",
        };
      case "keep":
        return {
          ...AddOnKeptSerializer.parse(json, path),
          type: "keep",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: AddOnEnd): any {
    switch (value.type) {
      case "remove":
        return {
          ...AddOnRemovedSerializer.serialize(value),
          type: "remove",
        };
      case "keep":
        return {
          ...AddOnKeptSerializer.serialize(value),
          type: "keep",
        };
      default:
        return value;
    }
  },
};
