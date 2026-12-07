// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath } from "../decode.js";
import { type ResourceType, ResourceTypeSerializer } from "./resourceType.js";
/** A tenant has few types: the list is not paged. */
export interface ResourceTypeList {
  /** The types, by code. */
  data: ResourceType[];
}

/** Converts `ResourceTypeList` values from (`parse`) and to (`serialize`) their JSON form. */
export const ResourceTypeListSerializer = {
  parse(json: any, path = "$"): ResourceTypeList {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["data"]),
      data: decodeList(json["data"], path, "data", (item: any, p: string, i: number) =>
        ResourceTypeSerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: ResourceTypeList): any {
    return {
      ...extraProperties(value, ["data"]),
      data: value.data.map((item: any) => ResourceTypeSerializer.serialize(item)),
    };
  },
};
