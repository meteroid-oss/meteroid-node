// this file is @generated
import { decodeString } from "../decode.js";
/** How the customer was acquired. */
export const AcquisitionMotion = {
  SelfServe: "self_serve",
  Sales: "sales",
  Partner: "partner",
} as const;
export type AcquisitionMotion =
  | (typeof AcquisitionMotion)[keyof typeof AcquisitionMotion]
  | (string & {});

/** Converts `AcquisitionMotion` values from (`parse`) and to (`serialize`) their JSON form. */
export const AcquisitionMotionSerializer = {
  parse(json: any, path = "$"): AcquisitionMotion {
    return decodeString(json, path);
  },

  serialize(value: AcquisitionMotion): any {
    return value;
  },
};
