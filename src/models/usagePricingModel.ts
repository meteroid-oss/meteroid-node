// this file is @generated
import { decodeObject } from "../decode.js";
import {
  type DimensionRatesPlanPricing,
  DimensionRatesPlanPricingSerializer,
} from "./dimensionRatesPlanPricing.js";
import { type MatrixPricing, MatrixPricingSerializer } from "./matrixPricing.js";
import { type PackagePricing, PackagePricingSerializer } from "./packagePricing.js";
import { type PerUnitPricing, PerUnitPricingSerializer } from "./perUnitPricing.js";
import {
  type PercentagePricing,
  PercentagePricingSerializer,
} from "./percentagePricing.js";
import { type RateCardPricing, RateCardPricingSerializer } from "./rateCardPricing.js";
import { type TieredPricing, TieredPricingSerializer } from "./tieredPricing.js";
import {
  type UsagePricingModelDynamic,
  UsagePricingModelDynamicSerializer,
} from "./usagePricingModelDynamic.js";
import { type VolumePricing, VolumePricingSerializer } from "./volumePricing.js";

export interface UsagePricingModelPerUnit extends PerUnitPricing {
  type: "PER_UNIT";
}
export interface UsagePricingModelTiered extends TieredPricing {
  type: "TIERED";
}
export interface UsagePricingModelVolume extends VolumePricing {
  type: "VOLUME";
}
export interface UsagePricingModelPackage extends PackagePricing {
  type: "PACKAGE";
}
export interface UsagePricingModelMatrix extends MatrixPricing {
  type: "MATRIX";
}
export interface UsagePricingModelRateCard extends RateCardPricing {
  type: "RATE_CARD";
}
export interface UsagePricingModelDimensionRates extends DimensionRatesPlanPricing {
  type: "DIMENSION_RATES";
}
export interface UsagePricingModelPercentage extends PercentagePricing {
  type: "PERCENTAGE";
}

export type UsagePricingModel =
  | UsagePricingModelPerUnit
  | UsagePricingModelTiered
  | UsagePricingModelVolume
  | UsagePricingModelPackage
  | UsagePricingModelMatrix
  | UsagePricingModelRateCard
  | UsagePricingModelDimensionRates
  | UsagePricingModelPercentage
  | (UsagePricingModelDynamic & { type: "DYNAMIC" });

/** Converts `UsagePricingModel` values from (`parse`) and to (`serialize`) their JSON form. */
export const UsagePricingModelSerializer = {
  parse(json: any, path = "$"): UsagePricingModel {
    decodeObject(json, path);
    switch (json["type"]) {
      case "PER_UNIT":
        return {
          ...PerUnitPricingSerializer.parse(json, path),
          type: "PER_UNIT",
        };
      case "TIERED":
        return {
          ...TieredPricingSerializer.parse(json, path),
          type: "TIERED",
        };
      case "VOLUME":
        return {
          ...VolumePricingSerializer.parse(json, path),
          type: "VOLUME",
        };
      case "PACKAGE":
        return {
          ...PackagePricingSerializer.parse(json, path),
          type: "PACKAGE",
        };
      case "MATRIX":
        return {
          ...MatrixPricingSerializer.parse(json, path),
          type: "MATRIX",
        };
      case "RATE_CARD":
        return {
          ...RateCardPricingSerializer.parse(json, path),
          type: "RATE_CARD",
        };
      case "DIMENSION_RATES":
        return {
          ...DimensionRatesPlanPricingSerializer.parse(json, path),
          type: "DIMENSION_RATES",
        };
      case "PERCENTAGE":
        return {
          ...PercentagePricingSerializer.parse(json, path),
          type: "PERCENTAGE",
        };
      case "DYNAMIC":
        return {
          ...UsagePricingModelDynamicSerializer.parse(json, path),
          type: "DYNAMIC",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: UsagePricingModel): any {
    switch (value.type) {
      case "PER_UNIT":
        return {
          ...PerUnitPricingSerializer.serialize(value),
          type: "PER_UNIT",
        };
      case "TIERED":
        return {
          ...TieredPricingSerializer.serialize(value),
          type: "TIERED",
        };
      case "VOLUME":
        return {
          ...VolumePricingSerializer.serialize(value),
          type: "VOLUME",
        };
      case "PACKAGE":
        return {
          ...PackagePricingSerializer.serialize(value),
          type: "PACKAGE",
        };
      case "MATRIX":
        return {
          ...MatrixPricingSerializer.serialize(value),
          type: "MATRIX",
        };
      case "RATE_CARD":
        return {
          ...RateCardPricingSerializer.serialize(value),
          type: "RATE_CARD",
        };
      case "DIMENSION_RATES":
        return {
          ...DimensionRatesPlanPricingSerializer.serialize(value),
          type: "DIMENSION_RATES",
        };
      case "PERCENTAGE":
        return {
          ...PercentagePricingSerializer.serialize(value),
          type: "PERCENTAGE",
        };
      case "DYNAMIC":
        return {
          ...UsagePricingModelDynamicSerializer.serialize(value),
          type: "DYNAMIC",
        };
      default:
        return value;
    }
  },
};
