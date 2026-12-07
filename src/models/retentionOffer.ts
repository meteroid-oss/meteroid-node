// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type RetentionOfferKind,
  RetentionOfferKindSerializer,
} from "./retentionOfferKind.js";
/** An offer of the cancel flow, as the customer was shown it. */
export interface RetentionOffer {
  kind: RetentionOfferKind;
  title?: string | undefined;
}

/** Converts `RetentionOffer` values from (`parse`) and to (`serialize`) their JSON form. */
export const RetentionOfferSerializer = {
  parse(json: any, path = "$"): RetentionOffer {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["kind", "title"]),
      kind: RetentionOfferKindSerializer.parse(json["kind"], decodePath(path, "kind")),
      title:
        json["title"] != null ? decodeString(json["title"], path, "title") : undefined,
    };
  },

  serialize(value: RetentionOffer): any {
    return {
      ...extraProperties(value, ["kind", "title"]),
      kind: RetentionOfferKindSerializer.serialize(value.kind),
      title: value.title,
    };
  },
};
