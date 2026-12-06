// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type PortalAccess, PortalAccessSerializer } from "./portalAccess.js";
/**
 * What the customer may do with the subscription in the customer portal, by action; an action
 * left out is as the portal policy sets it.
 */
export interface PortalActions {
  /** Adding seats. */
  addSeats?: PortalAccess | undefined;
  /** Buying an add-on, or more of one. */
  buyAddOns?: PortalAccess | undefined;
  /** Cancelling the subscription. */
  cancel?: PortalAccess | undefined;
  /** Changing the level of a usage-levels charge; a lower level is a downgrade too. */
  changeLevels?: PortalAccess | undefined;
  /** Changing to a lower plan. */
  downgrade?: PortalAccess | undefined;
  /** Removing an add-on, or some of it. */
  removeAddOns?: PortalAccess | undefined;
  /** Removing seats. */
  removeSeats?: PortalAccess | undefined;
  /** Changing to another option of its plan, e.g. monthly to annual. */
  switchOption?: PortalAccess | undefined;
  /** Changing to a higher plan. */
  upgrade?: PortalAccess | undefined;
}

/** Converts `PortalActions` values from (`parse`) and to (`serialize`) their JSON form. */
export const PortalActionsSerializer = {
  parse(json: any, path = "$"): PortalActions {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "add_seats",
        "buy_add_ons",
        "cancel",
        "change_levels",
        "downgrade",
        "remove_add_ons",
        "remove_seats",
        "switch_option",
        "upgrade",
      ]),
      addSeats:
        json["add_seats"] != null
          ? PortalAccessSerializer.parse(json["add_seats"], decodePath(path, "add_seats"))
          : undefined,
      buyAddOns:
        json["buy_add_ons"] != null
          ? PortalAccessSerializer.parse(
              json["buy_add_ons"],
              decodePath(path, "buy_add_ons")
            )
          : undefined,
      cancel:
        json["cancel"] != null
          ? PortalAccessSerializer.parse(json["cancel"], decodePath(path, "cancel"))
          : undefined,
      changeLevels:
        json["change_levels"] != null
          ? PortalAccessSerializer.parse(
              json["change_levels"],
              decodePath(path, "change_levels")
            )
          : undefined,
      downgrade:
        json["downgrade"] != null
          ? PortalAccessSerializer.parse(json["downgrade"], decodePath(path, "downgrade"))
          : undefined,
      removeAddOns:
        json["remove_add_ons"] != null
          ? PortalAccessSerializer.parse(
              json["remove_add_ons"],
              decodePath(path, "remove_add_ons")
            )
          : undefined,
      removeSeats:
        json["remove_seats"] != null
          ? PortalAccessSerializer.parse(
              json["remove_seats"],
              decodePath(path, "remove_seats")
            )
          : undefined,
      switchOption:
        json["switch_option"] != null
          ? PortalAccessSerializer.parse(
              json["switch_option"],
              decodePath(path, "switch_option")
            )
          : undefined,
      upgrade:
        json["upgrade"] != null
          ? PortalAccessSerializer.parse(json["upgrade"], decodePath(path, "upgrade"))
          : undefined,
    };
  },

  serialize(value: PortalActions): any {
    return {
      ...extraProperties(value, [
        "addSeats",
        "buyAddOns",
        "cancel",
        "changeLevels",
        "downgrade",
        "removeAddOns",
        "removeSeats",
        "switchOption",
        "upgrade",
      ]),
      add_seats:
        value.addSeats != null
          ? PortalAccessSerializer.serialize(value.addSeats)
          : undefined,
      buy_add_ons:
        value.buyAddOns != null
          ? PortalAccessSerializer.serialize(value.buyAddOns)
          : undefined,
      cancel:
        value.cancel != null ? PortalAccessSerializer.serialize(value.cancel) : undefined,
      change_levels:
        value.changeLevels != null
          ? PortalAccessSerializer.serialize(value.changeLevels)
          : undefined,
      downgrade:
        value.downgrade != null
          ? PortalAccessSerializer.serialize(value.downgrade)
          : undefined,
      remove_add_ons:
        value.removeAddOns != null
          ? PortalAccessSerializer.serialize(value.removeAddOns)
          : undefined,
      remove_seats:
        value.removeSeats != null
          ? PortalAccessSerializer.serialize(value.removeSeats)
          : undefined,
      switch_option:
        value.switchOption != null
          ? PortalAccessSerializer.serialize(value.switchOption)
          : undefined,
      upgrade:
        value.upgrade != null
          ? PortalAccessSerializer.serialize(value.upgrade)
          : undefined,
    };
  },
};
