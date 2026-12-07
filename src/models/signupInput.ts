// this file is @generated
import { extraProperties } from "../json.js";
import { decodeMap, decodeObject, decodeString } from "../decode.js";
/**
 * The sign-up plan a new customer starts on, in its currency (else the plan's): the plan a
 * product family's self-serve journey names, free or starting with a trial.
 */
export interface SignupInput {
  /**
   * The level of each usage-levels charge of the sign-up plan, by product code, as the usage
   * it includes: `{"api": "125000"}`. The lowest when left out.
   */
  levels?: { [key: string]: string } | undefined;
  /**
   * The product family, by id or code. Left out, the only family with a sign-up plan; refused
   * when several have one, or none.
   */
  productFamily?: string | null | undefined;
}

/** Converts `SignupInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const SignupInputSerializer = {
  parse(json: any, path = "$"): SignupInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["levels", "product_family"]),
      levels:
        json["levels"] != null
          ? decodeMap(
              json["levels"],
              path,
              "levels",
              (entry: any, p: string, key: string) => decodeString(entry, p, key)
            )
          : undefined,
      productFamily:
        json["product_family"] != null
          ? decodeString(json["product_family"], path, "product_family")
          : json["product_family"],
    };
  },

  serialize(value: SignupInput): any {
    return {
      ...extraProperties(value, ["levels", "productFamily"]),
      levels: value.levels,
      product_family: value.productFamily,
    };
  },
};
