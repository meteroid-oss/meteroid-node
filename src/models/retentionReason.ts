// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type RetentionOfferId, RetentionOfferIdSerializer } from "./retentionOfferId.js";
import {
  type RetentionReasonId,
  RetentionReasonIdSerializer,
} from "./retentionReasonId.js";
/** A reason the cancel flow asks a customer leaving, and the offer it makes for it. */
export interface RetentionReason {
  archived: boolean;
  archivedAt: Date | null;
  createdAt: Date;
  id: RetentionReasonId;
  label: string;
  /** The offer made for it; none: the customer confirms the cancellation. */
  offer: RetentionOfferId | null;
  /** Its place in the flow, 0 first. */
  position: number;
  updatedAt: Date;
}

/** Converts `RetentionReason` values from (`parse`) and to (`serialize`) their JSON form. */
export const RetentionReasonSerializer = {
  parse(json: any, path = "$"): RetentionReason {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "archived",
        "archived_at",
        "created_at",
        "id",
        "label",
        "offer",
        "position",
        "updated_at",
      ]),
      archived: decodeBoolean(json["archived"], path, "archived"),
      archivedAt:
        json["archived_at"] != null
          ? decodeDateTime(json["archived_at"], path, "archived_at")
          : json["archived_at"],
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      id: RetentionReasonIdSerializer.parse(json["id"], decodePath(path, "id")),
      label: decodeString(json["label"], path, "label"),
      offer:
        json["offer"] != null
          ? RetentionOfferIdSerializer.parse(json["offer"], decodePath(path, "offer"))
          : json["offer"],
      position: decodeInteger(json["position"], path, "position"),
      updatedAt: decodeDateTime(json["updated_at"], path, "updated_at"),
    };
  },

  serialize(value: RetentionReason): any {
    return {
      ...extraProperties(value, [
        "archived",
        "archivedAt",
        "createdAt",
        "id",
        "label",
        "offer",
        "position",
        "updatedAt",
      ]),
      archived: value.archived,
      archived_at: value.archivedAt,
      created_at: value.createdAt,
      id: RetentionReasonIdSerializer.serialize(value.id),
      label: value.label,
      offer:
        value.offer != null
          ? RetentionOfferIdSerializer.serialize(value.offer)
          : value.offer,
      position: value.position,
      updated_at: value.updatedAt,
    };
  },
};
