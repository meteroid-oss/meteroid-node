// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type ChangeActor, ChangeActorSerializer } from "./changeActor.js";
import { type EntityActivityId, EntityActivityIdSerializer } from "./entityActivityId.js";
import { type Rate, RateSerializer } from "./rate.js";
import {
  type RateCardChangeKind,
  RateCardChangeKindSerializer,
} from "./rateCardChangeKind.js";
import { type RateChange, RateChangeSerializer } from "./rateChange.js";
/** One change of a rate card, from its activity. */
export interface RateCardChange {
  actor: ChangeActor;
  /** The day a batch takes effect. */
  effectiveFrom?: string | undefined;
  id: EntityActivityId;
  kind: RateCardChangeKind;
  occurredAt: Date;
  /** What a batch changed. */
  rates?: RateChange[] | undefined;
  /** Scheduled rates a batch withdrew before their day. */
  withdrawn?: Rate[] | undefined;
}

/** Converts `RateCardChange` values from (`parse`) and to (`serialize`) their JSON form. */
export const RateCardChangeSerializer = {
  parse(json: any, path = "$"): RateCardChange {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "actor",
        "effective_from",
        "id",
        "kind",
        "occurred_at",
        "rates",
        "withdrawn",
      ]),
      actor: ChangeActorSerializer.parse(json["actor"], decodePath(path, "actor")),
      effectiveFrom:
        json["effective_from"] != null
          ? decodeString(json["effective_from"], path, "effective_from")
          : undefined,
      id: EntityActivityIdSerializer.parse(json["id"], decodePath(path, "id")),
      kind: RateCardChangeKindSerializer.parse(json["kind"], decodePath(path, "kind")),
      occurredAt: decodeDateTime(json["occurred_at"], path, "occurred_at"),
      rates:
        json["rates"] != null
          ? decodeList(json["rates"], path, "rates", (item: any, p: string, i: number) =>
              RateChangeSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      withdrawn:
        json["withdrawn"] != null
          ? decodeList(
              json["withdrawn"],
              path,
              "withdrawn",
              (item: any, p: string, i: number) =>
                RateSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
    };
  },

  serialize(value: RateCardChange): any {
    return {
      ...extraProperties(value, [
        "actor",
        "effectiveFrom",
        "id",
        "kind",
        "occurredAt",
        "rates",
        "withdrawn",
      ]),
      actor: ChangeActorSerializer.serialize(value.actor),
      effective_from: value.effectiveFrom,
      id: EntityActivityIdSerializer.serialize(value.id),
      kind: RateCardChangeKindSerializer.serialize(value.kind),
      occurred_at: value.occurredAt,
      rates:
        value.rates != null
          ? value.rates.map((item: any) => RateChangeSerializer.serialize(item))
          : undefined,
      withdrawn:
        value.withdrawn != null
          ? value.withdrawn.map((item: any) => RateSerializer.serialize(item))
          : undefined,
    };
  },
};
