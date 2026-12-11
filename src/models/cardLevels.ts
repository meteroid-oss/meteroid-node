// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CardLevel, CardLevelSerializer } from "./cardLevel.js";
import { type LevelsMore, LevelsMoreSerializer } from "./levelsMore.js";
/** The usage levels a visitor picks between. */
export interface CardLevels {
  /**
   * Its metric counts money: a level is an amount in the page's currency, its overage rate a
   * share of the amount past it.
   */
  countsMoney: boolean;
  /** By the usage they include, smallest first. */
  levels: CardLevel[];
  /** What the charge counts, as its metric names it. */
  metricName?: string | undefined;
  /**
   * A last stop past the largest level, sold by contacting sales; none when the ladder sells
   * nothing so.
   */
  more?: LevelsMore | undefined;
  /** The charge's name. */
  name: string;
  /** The metric's unit, for several ("tokens"). */
  unitPlural?: string | undefined;
  /** The metric's unit, for one ("token"). */
  unitSingular?: string | undefined;
}

/** Converts `CardLevels` values from (`parse`) and to (`serialize`) their JSON form. */
export const CardLevelsSerializer = {
  parse(json: any, path = "$"): CardLevels {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "counts_money",
        "levels",
        "metric_name",
        "more",
        "name",
        "unit_plural",
        "unit_singular",
      ]),
      countsMoney: decodeBoolean(json["counts_money"], path, "counts_money"),
      levels: decodeList(
        json["levels"],
        path,
        "levels",
        (item: any, p: string, i: number) =>
          CardLevelSerializer.parse(item, decodePath(p, i))
      ),
      metricName:
        json["metric_name"] != null
          ? decodeString(json["metric_name"], path, "metric_name")
          : undefined,
      more:
        json["more"] != null
          ? LevelsMoreSerializer.parse(json["more"], decodePath(path, "more"))
          : undefined,
      name: decodeString(json["name"], path, "name"),
      unitPlural:
        json["unit_plural"] != null
          ? decodeString(json["unit_plural"], path, "unit_plural")
          : undefined,
      unitSingular:
        json["unit_singular"] != null
          ? decodeString(json["unit_singular"], path, "unit_singular")
          : undefined,
    };
  },

  serialize(value: CardLevels): any {
    return {
      ...extraProperties(value, [
        "countsMoney",
        "levels",
        "metricName",
        "more",
        "name",
        "unitPlural",
        "unitSingular",
      ]),
      counts_money: value.countsMoney,
      levels: value.levels.map((item: any) => CardLevelSerializer.serialize(item)),
      metric_name: value.metricName,
      more: value.more != null ? LevelsMoreSerializer.serialize(value.more) : undefined,
      name: value.name,
      unit_plural: value.unitPlural,
      unit_singular: value.unitSingular,
    };
  },
};
