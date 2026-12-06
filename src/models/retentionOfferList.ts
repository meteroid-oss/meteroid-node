// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath } from "../decode.js";
import {
  type RetentionOfferDefinition,
  RetentionOfferDefinitionSerializer,
} from "./retentionOfferDefinition.js";
/** The tenant's retention offers, newest first; never paged (a flow has a handful). */
export interface RetentionOfferList {
  data: RetentionOfferDefinition[];
}

/** Converts `RetentionOfferList` values from (`parse`) and to (`serialize`) their JSON form. */
export const RetentionOfferListSerializer = {
  parse(json: any, path = "$"): RetentionOfferList {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["data"]),
      data: decodeList(json["data"], path, "data", (item: any, p: string, i: number) =>
        RetentionOfferDefinitionSerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: RetentionOfferList): any {
    return {
      ...extraProperties(value, ["data"]),
      data: value.data.map((item: any) =>
        RetentionOfferDefinitionSerializer.serialize(item)
      ),
    };
  },
};
