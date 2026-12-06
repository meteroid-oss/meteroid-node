// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type Charge, ChargeSerializer } from "./charge.js";
import { type ChargePrice, ChargePriceSerializer } from "./chargePrice.js";
import { type PhaseNewProduct, PhaseNewProductSerializer } from "./phaseNewProduct.js";
import { type PriceId, PriceIdSerializer } from "./priceId.js";
import { type PriceModel, PriceModelSerializer } from "./priceModel.js";
import {
  type SubscriptionPriceComponentId,
  SubscriptionPriceComponentIdSerializer,
} from "./subscriptionPriceComponentId.js";
/**
 * A charge a phase prices, adds or removes: one of the subscription's (`charge`), one of the
 * plan's (`plan_charge`), or one it adds (`added`, or `new_product` for a product it makes). A
 * charge named is priced by one amount (`price`), an amount in each option and currency the plan
 * sells it in (`prices`, a plan's phases, as its charges list them), a price of any model
 * (`model`) or a catalog price of its product (`price_id`), or `removed`.
 */
export interface PhaseCharge {
  /**
   * A charge the phase adds, with one price in the subscription's currency, or none and a
   * catalog price of its product (`price_id`): the next phase restating it continues it, one
   * leaving it out ends it.
   */
  added?: Charge | undefined;
  /**
   * The subscription's charge, in a subscription's timeline: the `id` its charge reads on
   * `GET /subscriptions/{id_or_external_id}` (`sub_price_…`).
   */
  charge?: SubscriptionPriceComponentId | undefined;
  /**
   * A price of any model, in the subscription's currency and major units, on the charge's
   * cadence: the charge keeps how it bills its product. Read when v2 can express it.
   */
  model?: PriceModel | undefined;
  /** Read only. */
  name?: string | undefined;
  /**
   * A charge the phase adds for a product it makes, as `added`; read so until the phase is
   * set, then as `added`.
   */
  newProduct?: PhaseNewProduct | undefined;
  /**
   * The plan's charge, by its id or its product's code: of the plan this phase or an earlier
   * one switches to, else of the plan bought. In a subscription's timeline, a charge of the
   * plan it is on is named by id only: the `plan_charge` its charge reads on
   * `GET /subscriptions/{id_or_external_id}` (`price_…`).
   */
  planCharge?: string | undefined;
  /**
   * One amount, in the subscription's currency: a rate, a seat's or a unit's price, or a
   * capacity's base rate.
   */
  price?: string | undefined;
  /** A catalog price of the charge's product, in the subscription's currency. */
  priceId?: PriceId | undefined;
  /**
   * A plan's phase: the plan charge's price in each option and currency the plan sells it in,
   * as its `charges` list them (any model; `option` `*` for every option), every one of them;
   * a subscription takes its own option's and currency's. Needed for a charge sold at several
   * prices, where one `price` or `model` would name none.
   */
  prices?: ChargePrice[] | undefined;
  /** Billed nothing over the phase; the next phase not removing it bills it again. */
  removed?: boolean | undefined;
}

/** Converts `PhaseCharge` values from (`parse`) and to (`serialize`) their JSON form. */
export const PhaseChargeSerializer = {
  parse(json: any, path = "$"): PhaseCharge {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "added",
        "charge",
        "model",
        "name",
        "new_product",
        "plan_charge",
        "price",
        "price_id",
        "prices",
        "removed",
      ]),
      added:
        json["added"] != null
          ? ChargeSerializer.parse(json["added"], decodePath(path, "added"))
          : undefined,
      charge:
        json["charge"] != null
          ? SubscriptionPriceComponentIdSerializer.parse(
              json["charge"],
              decodePath(path, "charge")
            )
          : undefined,
      model:
        json["model"] != null
          ? PriceModelSerializer.parse(json["model"], decodePath(path, "model"))
          : undefined,
      name: json["name"] != null ? decodeString(json["name"], path, "name") : undefined,
      newProduct:
        json["new_product"] != null
          ? PhaseNewProductSerializer.parse(
              json["new_product"],
              decodePath(path, "new_product")
            )
          : undefined,
      planCharge:
        json["plan_charge"] != null
          ? decodeString(json["plan_charge"], path, "plan_charge")
          : undefined,
      price:
        json["price"] != null ? decodeString(json["price"], path, "price") : undefined,
      priceId:
        json["price_id"] != null
          ? PriceIdSerializer.parse(json["price_id"], decodePath(path, "price_id"))
          : undefined,
      prices:
        json["prices"] != null
          ? decodeList(
              json["prices"],
              path,
              "prices",
              (item: any, p: string, i: number) =>
                ChargePriceSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      removed:
        json["removed"] != null
          ? decodeBoolean(json["removed"], path, "removed")
          : undefined,
    };
  },

  serialize(value: PhaseCharge): any {
    return {
      ...extraProperties(value, [
        "added",
        "charge",
        "model",
        "name",
        "newProduct",
        "planCharge",
        "price",
        "priceId",
        "prices",
        "removed",
      ]),
      added: value.added != null ? ChargeSerializer.serialize(value.added) : undefined,
      charge:
        value.charge != null
          ? SubscriptionPriceComponentIdSerializer.serialize(value.charge)
          : undefined,
      model:
        value.model != null ? PriceModelSerializer.serialize(value.model) : undefined,
      name: value.name,
      new_product:
        value.newProduct != null
          ? PhaseNewProductSerializer.serialize(value.newProduct)
          : undefined,
      plan_charge: value.planCharge,
      price: value.price,
      price_id:
        value.priceId != null ? PriceIdSerializer.serialize(value.priceId) : undefined,
      prices:
        value.prices != null
          ? value.prices.map((item: any) => ChargePriceSerializer.serialize(item))
          : undefined,
      removed: value.removed,
    };
  },
};
