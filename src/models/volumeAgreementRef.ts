// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type VolumeAgreementId,
  VolumeAgreementIdSerializer,
} from "./volumeAgreementId.js";
/** The volume agreement a quote's subscription joins on conversion. */
export interface VolumeAgreementRef {
  id: VolumeAgreementId;
  name: string;
}

/** Converts `VolumeAgreementRef` values from (`parse`) and to (`serialize`) their JSON form. */
export const VolumeAgreementRefSerializer = {
  parse(json: any, path = "$"): VolumeAgreementRef {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["id", "name"]),
      id: VolumeAgreementIdSerializer.parse(json["id"], decodePath(path, "id")),
      name: decodeString(json["name"], path, "name"),
    };
  },

  serialize(value: VolumeAgreementRef): any {
    return {
      ...extraProperties(value, ["id", "name"]),
      id: VolumeAgreementIdSerializer.serialize(value.id),
      name: value.name,
    };
  },
};
