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
import {
  type RolloutCustomersInput,
  RolloutCustomersInputSerializer,
} from "./rolloutCustomersInput.js";
import { type RolloutKind, RolloutKindSerializer } from "./rolloutKind.js";
import {
  type RolloutSettingsInput,
  RolloutSettingsInputSerializer,
} from "./rolloutSettingsInput.js";

export interface CreateRollout {
  /** Only the subscriptions in these currencies; empty: every currency. */
  currencies?: string[] | undefined;
  customers?: RolloutCustomersInput | null | undefined;
  /** An indexation's percent: more than -100, at most 100, not 0. */
  indexPercent?: string | null | undefined;
  kind: RolloutKind;
  /** 1 to 200 characters. */
  name: string;
  /** A plan move archiving its source plan when scheduled; false by default. */
  retireSource?: boolean | undefined;
  settings?: RolloutSettingsInput | null | undefined;
  /** The plan whose live subscriptions move, by id or code. */
  sourcePlan: string;
  /** Its versions whose subscriptions move; empty: every version but the target. */
  sourceVersions?: number[] | undefined;
  /** A move's plan, by id or code: the source plan when left out (a version move). */
  targetPlan?: string | null | undefined;
  /** A move's published version of `target_plan`; its latest when left out. */
  targetVersion?: number | null | undefined;
}

/** Converts `CreateRollout` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateRolloutSerializer = {
  parse(json: any, path = "$"): CreateRollout {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "currencies",
        "customers",
        "index_percent",
        "kind",
        "name",
        "retire_source",
        "settings",
        "source_plan",
        "source_versions",
        "target_plan",
        "target_version",
      ]),
      currencies:
        json["currencies"] != null
          ? decodeList(
              json["currencies"],
              path,
              "currencies",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
      customers:
        json["customers"] != null
          ? RolloutCustomersInputSerializer.parse(
              json["customers"],
              decodePath(path, "customers")
            )
          : json["customers"],
      indexPercent:
        json["index_percent"] != null
          ? decodeString(json["index_percent"], path, "index_percent")
          : json["index_percent"],
      kind: RolloutKindSerializer.parse(json["kind"], decodePath(path, "kind")),
      name: decodeString(json["name"], path, "name"),
      retireSource:
        json["retire_source"] != null
          ? decodeBoolean(json["retire_source"], path, "retire_source")
          : undefined,
      settings:
        json["settings"] != null
          ? RolloutSettingsInputSerializer.parse(
              json["settings"],
              decodePath(path, "settings")
            )
          : json["settings"],
      sourcePlan: decodeString(json["source_plan"], path, "source_plan"),
      sourceVersions:
        json["source_versions"] != null
          ? decodeList(
              json["source_versions"],
              path,
              "source_versions",
              (item: any, p: string, i: number) => decodeInteger(item, p, i)
            )
          : undefined,
      targetPlan:
        json["target_plan"] != null
          ? decodeString(json["target_plan"], path, "target_plan")
          : json["target_plan"],
      targetVersion:
        json["target_version"] != null
          ? decodeInteger(json["target_version"], path, "target_version")
          : json["target_version"],
    };
  },

  serialize(value: CreateRollout): any {
    return {
      ...extraProperties(value, [
        "currencies",
        "customers",
        "indexPercent",
        "kind",
        "name",
        "retireSource",
        "settings",
        "sourcePlan",
        "sourceVersions",
        "targetPlan",
        "targetVersion",
      ]),
      currencies: value.currencies,
      customers:
        value.customers != null
          ? RolloutCustomersInputSerializer.serialize(value.customers)
          : value.customers,
      index_percent: value.indexPercent,
      kind: RolloutKindSerializer.serialize(value.kind),
      name: value.name,
      retire_source: value.retireSource,
      settings:
        value.settings != null
          ? RolloutSettingsInputSerializer.serialize(value.settings)
          : value.settings,
      source_plan: value.sourcePlan,
      source_versions: value.sourceVersions,
      target_plan: value.targetPlan,
      target_version: value.targetVersion,
    };
  },
};
