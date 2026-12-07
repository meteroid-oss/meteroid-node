// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeInteger,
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
/**
 * A phase of a new subscription, starting `offset_months` after its billing start. What it
 * changes is stated against what the subscription is sold, not against the previous phase;
 * plan charges are named by `plan_charge`. A live subscription's timeline dates each phase
 * (`start_date`).
 */
export interface CreatePhase {
  addOns?: PhaseAddOn[] | undefined;
  /** Every charge the phase prices, adds or removes: one it leaves out bills as sold. */
  charges?: PhaseCharge[] | undefined;
  label?: string | null | undefined;
  /**
   * The least seats billed over the phase. A floor the phase at `offset_months: 0` sets is
   * not carried: every later phase, up to one switching plan, states its own (the same one to
   * keep it), else the phases are refused.
   */
  minSeats?: PhaseSeatFloor[] | undefined;
  minimum?: PhaseMinimum | undefined;
  /**
   * Months from the billing start, a whole number of every period its charges bill on; 0
   * prices the subscription from its start.
   */
  offsetMonths: number;
  /** A later phase only. */
  plan?: PhasePlan | null | undefined;
  promotions?: PhasePromotionInput[] | undefined;
}

/** Converts `CreatePhase` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreatePhaseSerializer = {
  parse(json: any, path = "$"): CreatePhase {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "add_ons",
        "charges",
        "label",
        "min_seats",
        "minimum",
        "offset_months",
        "plan",
        "promotions",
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
      offsetMonths: decodeInteger(json["offset_months"], path, "offset_months"),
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
    };
  },

  serialize(value: CreatePhase): any {
    return {
      ...extraProperties(value, [
        "addOns",
        "charges",
        "label",
        "minSeats",
        "minimum",
        "offsetMonths",
        "plan",
        "promotions",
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
      offset_months: value.offsetMonths,
      plan: value.plan != null ? PhasePlanSerializer.serialize(value.plan) : value.plan,
      promotions:
        value.promotions != null
          ? value.promotions.map((item: any) =>
              PhasePromotionInputSerializer.serialize(item)
            )
          : undefined,
    };
  },
};
