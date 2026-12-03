// this file is @generated
import { decodeObject } from "../decode.js";
import {
  type DimensionRatesPlanPricing,
  DimensionRatesPlanPricingSerializer,
} from "./dimensionRatesPlanPricing.js";
import {
  type MatrixPlanPricing,
  MatrixPlanPricingSerializer,
} from "./matrixPlanPricing.js";
import {
  type PackagePlanPricing,
  PackagePlanPricingSerializer,
} from "./packagePlanPricing.js";
import {
  type PerUnitPlanPricing,
  PerUnitPlanPricingSerializer,
} from "./perUnitPlanPricing.js";
import {
  type PercentagePricing,
  PercentagePricingSerializer,
} from "./percentagePricing.js";
import {
  type PlanUsagePricingModelDynamic,
  PlanUsagePricingModelDynamicSerializer,
} from "./planUsagePricingModelDynamic.js";
import {
  type RateCardPlanPricing,
  RateCardPlanPricingSerializer,
} from "./rateCardPlanPricing.js";
import {
  type TieredPlanPricing,
  TieredPlanPricingSerializer,
} from "./tieredPlanPricing.js";
import {
  type VolumePlanPricing,
  VolumePlanPricingSerializer,
} from "./volumePlanPricing.js";

export interface PlanUsagePricingModelPerUnit extends PerUnitPlanPricing {
  type: "PER_UNIT";
}
export interface PlanUsagePricingModelTiered extends TieredPlanPricing {
  type: "TIERED";
}
export interface PlanUsagePricingModelVolume extends VolumePlanPricing {
  type: "VOLUME";
}
export interface PlanUsagePricingModelPackage extends PackagePlanPricing {
  type: "PACKAGE";
}
export interface PlanUsagePricingModelMatrix extends MatrixPlanPricing {
  type: "MATRIX";
}
export interface PlanUsagePricingModelRateCard extends RateCardPlanPricing {
  type: "RATE_CARD";
}
export interface PlanUsagePricingModelDimensionRates extends DimensionRatesPlanPricing {
  type: "DIMENSION_RATES";
}
export interface PlanUsagePricingModelPercentage extends PercentagePricing {
  type: "PERCENTAGE";
}

export type PlanUsagePricingModel =
  | PlanUsagePricingModelPerUnit
  | PlanUsagePricingModelTiered
  | PlanUsagePricingModelVolume
  | PlanUsagePricingModelPackage
  | PlanUsagePricingModelMatrix
  | PlanUsagePricingModelRateCard
  | PlanUsagePricingModelDimensionRates
  | PlanUsagePricingModelPercentage
  | (PlanUsagePricingModelDynamic & { type: "DYNAMIC" });

/** Converts `PlanUsagePricingModel` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanUsagePricingModelSerializer = {
  parse(json: any, path = "$"): PlanUsagePricingModel {
    decodeObject(json, path);
    switch (json["type"]) {
      case "PER_UNIT":
        return {
          ...PerUnitPlanPricingSerializer.parse(json, path),
          type: "PER_UNIT",
        };
      case "TIERED":
        return {
          ...TieredPlanPricingSerializer.parse(json, path),
          type: "TIERED",
        };
      case "VOLUME":
        return {
          ...VolumePlanPricingSerializer.parse(json, path),
          type: "VOLUME",
        };
      case "PACKAGE":
        return {
          ...PackagePlanPricingSerializer.parse(json, path),
          type: "PACKAGE",
        };
      case "MATRIX":
        return {
          ...MatrixPlanPricingSerializer.parse(json, path),
          type: "MATRIX",
        };
      case "RATE_CARD":
        return {
          ...RateCardPlanPricingSerializer.parse(json, path),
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
          ...PlanUsagePricingModelDynamicSerializer.parse(json, path),
          type: "DYNAMIC",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: PlanUsagePricingModel): any {
    switch (value.type) {
      case "PER_UNIT":
        return {
          ...PerUnitPlanPricingSerializer.serialize(value),
          type: "PER_UNIT",
        };
      case "TIERED":
        return {
          ...TieredPlanPricingSerializer.serialize(value),
          type: "TIERED",
        };
      case "VOLUME":
        return {
          ...VolumePlanPricingSerializer.serialize(value),
          type: "VOLUME",
        };
      case "PACKAGE":
        return {
          ...PackagePlanPricingSerializer.serialize(value),
          type: "PACKAGE",
        };
      case "MATRIX":
        return {
          ...MatrixPlanPricingSerializer.serialize(value),
          type: "MATRIX",
        };
      case "RATE_CARD":
        return {
          ...RateCardPlanPricingSerializer.serialize(value),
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
          ...PlanUsagePricingModelDynamicSerializer.serialize(value),
          type: "DYNAMIC",
        };
      default:
        return value;
    }
  },
};
