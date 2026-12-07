// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type PhaseAddOn, PhaseAddOnSerializer } from "./phaseAddOn.js";
import { type PhaseCharge, PhaseChargeSerializer } from "./phaseCharge.js";
import { type PhaseMinimum, PhaseMinimumSerializer } from "./phaseMinimum.js";
import { type PhasePromotion, PhasePromotionSerializer } from "./phasePromotion.js";
import { type PhaseSeatFloor, PhaseSeatFloorSerializer } from "./phaseSeatFloor.js";
import {
  type SubscriptionPhaseId,
  SubscriptionPhaseIdSerializer,
} from "./subscriptionPhaseId.js";
/** A dated stretch of the subscription with its own terms. */
export interface Phase {
  addOns: PhaseAddOn[];
  charges: PhaseCharge[];
  /** The next phase's start; none for the last. */
  endDate: string | null;
  id: SubscriptionPhaseId;
  label: string | null;
  minSeats: PhaseSeatFloor[];
  minimum: PhaseMinimum;
  option?: string | undefined;
  planVersion?: string | undefined;
  promotions: PhasePromotion[];
  prorated: boolean;
  sequence: number;
  startDate: string;
}

/** Converts `Phase` values from (`parse`) and to (`serialize`) their JSON form. */
export const PhaseSerializer = {
  parse(json: any, path = "$"): Phase {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "add_ons",
        "charges",
        "end_date",
        "id",
        "label",
        "min_seats",
        "minimum",
        "option",
        "plan_version",
        "promotions",
        "prorated",
        "sequence",
        "start_date",
      ]),
      addOns: decodeList(
        json["add_ons"],
        path,
        "add_ons",
        (item: any, p: string, i: number) =>
          PhaseAddOnSerializer.parse(item, decodePath(p, i))
      ),
      charges: decodeList(
        json["charges"],
        path,
        "charges",
        (item: any, p: string, i: number) =>
          PhaseChargeSerializer.parse(item, decodePath(p, i))
      ),
      endDate:
        json["end_date"] != null
          ? decodeString(json["end_date"], path, "end_date")
          : json["end_date"],
      id: SubscriptionPhaseIdSerializer.parse(json["id"], decodePath(path, "id")),
      label:
        json["label"] != null
          ? decodeString(json["label"], path, "label")
          : json["label"],
      minSeats: decodeList(
        json["min_seats"],
        path,
        "min_seats",
        (item: any, p: string, i: number) =>
          PhaseSeatFloorSerializer.parse(item, decodePath(p, i))
      ),
      minimum: PhaseMinimumSerializer.parse(json["minimum"], decodePath(path, "minimum")),
      option:
        json["option"] != null ? decodeString(json["option"], path, "option") : undefined,
      planVersion:
        json["plan_version"] != null
          ? decodeString(json["plan_version"], path, "plan_version")
          : undefined,
      promotions: decodeList(
        json["promotions"],
        path,
        "promotions",
        (item: any, p: string, i: number) =>
          PhasePromotionSerializer.parse(item, decodePath(p, i))
      ),
      prorated: decodeBoolean(json["prorated"], path, "prorated"),
      sequence: decodeInteger(json["sequence"], path, "sequence"),
      startDate: decodeString(json["start_date"], path, "start_date"),
    };
  },

  serialize(value: Phase): any {
    return {
      ...extraProperties(value, [
        "addOns",
        "charges",
        "endDate",
        "id",
        "label",
        "minSeats",
        "minimum",
        "option",
        "planVersion",
        "promotions",
        "prorated",
        "sequence",
        "startDate",
      ]),
      add_ons: value.addOns.map((item: any) => PhaseAddOnSerializer.serialize(item)),
      charges: value.charges.map((item: any) => PhaseChargeSerializer.serialize(item)),
      end_date: value.endDate,
      id: SubscriptionPhaseIdSerializer.serialize(value.id),
      label: value.label,
      min_seats: value.minSeats.map((item: any) =>
        PhaseSeatFloorSerializer.serialize(item)
      ),
      minimum: PhaseMinimumSerializer.serialize(value.minimum),
      option: value.option,
      plan_version: value.planVersion,
      promotions: value.promotions.map((item: any) =>
        PhasePromotionSerializer.serialize(item)
      ),
      prorated: value.prorated,
      sequence: value.sequence,
      start_date: value.startDate,
    };
  },
};
