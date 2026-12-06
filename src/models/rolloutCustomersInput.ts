// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodeString } from "../decode.js";
/** The customers kept or set apart, each by id, external id or billing email. */
export interface RolloutCustomersInput {
  exclude?: string[] | undefined;
  /** Only these customers; none: every customer. */
  include?: string[] | undefined;
}

/** Converts `RolloutCustomersInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const RolloutCustomersInputSerializer = {
  parse(json: any, path = "$"): RolloutCustomersInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["exclude", "include"]),
      exclude:
        json["exclude"] != null
          ? decodeList(
              json["exclude"],
              path,
              "exclude",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
      include:
        json["include"] != null
          ? decodeList(
              json["include"],
              path,
              "include",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
    };
  },

  serialize(value: RolloutCustomersInput): any {
    return {
      ...extraProperties(value, ["exclude", "include"]),
      exclude: value.exclude,
      include: value.include,
    };
  },
};
