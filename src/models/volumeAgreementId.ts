// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `vag_` and base62. */
export type VolumeAgreementId = string;

/** Converts `VolumeAgreementId` values from (`parse`) and to (`serialize`) their JSON form. */
export const VolumeAgreementIdSerializer = {
  parse(json: any, path = "$"): VolumeAgreementId {
    return decodeString(json, path);
  },

  serialize(value: VolumeAgreementId): any {
    return value;
  },
};
