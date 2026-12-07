// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type PhaseAddOn, PhaseAddOnSerializer } from "./phaseAddOn.js";
import { type PhaseCharge, PhaseChargeSerializer } from "./phaseCharge.js";
import { type PhaseMinimum, PhaseMinimumSerializer } from "./phaseMinimum.js";
import { type PhasePlan, PhasePlanSerializer } from "./phasePlan.js";
import {
  type PhasePromotionInput,
  PhasePromotionInputSerializer,
} from "./phasePromotionInput.js";
import { type PhaseSeatFloor, PhaseSeatFloorSerializer } from "./phaseSeatFloor.js";

export interface PhaseInput {
  /** Every add-on it adds, prices or removes: one it leaves out is held as before any phase. */
  addOns?: PhaseAddOn[] | undefined;
  /**
   * Every charge the phase prices, adds or removes: one it leaves out bills its price before
   * any phase.
   */
  charges?: PhaseCharge[] | undefined;
  label?: string | null | undefined;
  minSeats?: PhaseSeatFloor[] | undefined;
  minimum?: PhaseMinimum | undefined;
  plan?: PhasePlan | null | undefined;
  /** Discounts, credit and features over the phase, given as its own offer. */
  promotions?: PhasePromotionInput[] | undefined;
  /** Starts within a period, the period settled on its day. */
  prorated?: boolean | undefined;
  /** A renewal of the subscription; any day when `prorated`. */
  startDate: string;
}

/** Converts `PhaseInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const PhaseInputSerializer = {
  parse(json: any, path = "$"): PhaseInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "add_ons",
        "charges",
        "label",
        "min_seats",
        "minimum",
        "plan",
        "promotions",
        "prorated",
        "start_date",
      ]),
      addOns:
        json["add_ons"] != null
          ? decodeList(
              json["add_ons"],
              path,
              "add_ons",
              (item: any, p: string, i: number) =>
                PhaseAddOnSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      charges:
        json["charges"] != null
          ? decodeList(
              json["charges"],
              path,
              "charges",
              (item: any, p: string, i: number) =>
                PhaseChargeSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      label:
        json["label"] != null
          ? decodeString(json["label"], path, "label")
          : json["label"],
      minSeats:
        json["min_seats"] != null
          ? decodeList(
              json["min_seats"],
              path,
              "min_seats",
              (item: any, p: string, i: number) =>
                PhaseSeatFloorSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      minimum:
        json["minimum"] != null
          ? PhaseMinimumSerializer.parse(json["minimum"], decodePath(path, "minimum"))
          : undefined,
      plan:
        json["plan"] != null
          ? PhasePlanSerializer.parse(json["plan"], decodePath(path, "plan"))
          : json["plan"],
      promotions:
        json["promotions"] != null
          ? decodeList(
              json["promotions"],
              path,
              "promotions",
              (item: any, p: string, i: number) =>
                PhasePromotionInputSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      prorated:
        json["prorated"] != null
          ? decodeBoolean(json["prorated"], path, "prorated")
          : undefined,
      startDate: decodeString(json["start_date"], path, "start_date"),
    };
  },

  serialize(value: PhaseInput): any {
    return {
      ...extraProperties(value, [
        "addOns",
        "charges",
        "label",
        "minSeats",
        "minimum",
        "plan",
        "promotions",
        "prorated",
        "startDate",
      ]),
      add_ons:
        value.addOns != null
          ? value.addOns.map((item: any) => PhaseAddOnSerializer.serialize(item))
          : undefined,
      charges:
        value.charges != null
          ? value.charges.map((item: any) => PhaseChargeSerializer.serialize(item))
          : undefined,
      label: value.label,
      min_seats:
        value.minSeats != null
          ? value.minSeats.map((item: any) => PhaseSeatFloorSerializer.serialize(item))
          : undefined,
      minimum:
        value.minimum != null
          ? PhaseMinimumSerializer.serialize(value.minimum)
          : undefined,
      plan: value.plan != null ? PhasePlanSerializer.serialize(value.plan) : value.plan,
      promotions:
        value.promotions != null
          ? value.promotions.map((item: any) =>
              PhasePromotionInputSerializer.serialize(item)
            )
          : undefined,
      prorated: value.prorated,
      start_date: value.startDate,
    };
  },
};
