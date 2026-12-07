// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type PlanRef, PlanRefSerializer } from "./planRef.js";
import { type RolloutCounts, RolloutCountsSerializer } from "./rolloutCounts.js";
import { type RolloutKind, RolloutKindSerializer } from "./rolloutKind.js";
import { type RolloutSettings, RolloutSettingsSerializer } from "./rolloutSettings.js";
import { type RolloutStatus, RolloutStatusSerializer } from "./rolloutStatus.js";
import { type RolloutTotal, RolloutTotalSerializer } from "./rolloutTotal.js";
/** A price change carried to the live subscriptions of a plan's versions. */
export interface Rollout {
  counts: RolloutCounts;
  createdAt: Date;
  /** The currencies it is limited to; empty: every currency. */
  currencies: string[];
  finishedAt?: Date | undefined;
  /** The first and last dates a subscription moves on. */
  firstDate?: string | undefined;
  id: string;
  indexPercent?: string | undefined;
  kind: RolloutKind;
  lastDate?: string | undefined;
  name: string;
  /** A plan move archiving its source plan when scheduled. */
  retireSource: boolean;
  /** Bumped by each edit of its settings, its subscriptions prepared again. */
  revision: number;
  scheduledAt?: Date | undefined;
  settings: RolloutSettings;
  /** The plan whose subscriptions move. */
  sourcePlan: PlanRef;
  /** The versions whose subscriptions move; empty: every version but the target. */
  sourceVersions: number[];
  status: RolloutStatus;
  /** What a move moves to, at its version. */
  targetPlan?: PlanRef | undefined;
  totals: RolloutTotal[];
}

/** Converts `Rollout` values from (`parse`) and to (`serialize`) their JSON form. */
export const RolloutSerializer = {
  parse(json: any, path = "$"): Rollout {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "counts",
        "created_at",
        "currencies",
        "finished_at",
        "first_date",
        "id",
        "index_percent",
        "kind",
        "last_date",
        "name",
        "retire_source",
        "revision",
        "scheduled_at",
        "settings",
        "source_plan",
        "source_versions",
        "status",
        "target_plan",
        "totals",
      ]),
      counts: RolloutCountsSerializer.parse(json["counts"], decodePath(path, "counts")),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      currencies: decodeList(
        json["currencies"],
        path,
        "currencies",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
      finishedAt:
        json["finished_at"] != null
          ? decodeDateTime(json["finished_at"], path, "finished_at")
          : undefined,
      firstDate:
        json["first_date"] != null
          ? decodeString(json["first_date"], path, "first_date")
          : undefined,
      id: decodeString(json["id"], path, "id"),
      indexPercent:
        json["index_percent"] != null
          ? decodeString(json["index_percent"], path, "index_percent")
          : undefined,
      kind: RolloutKindSerializer.parse(json["kind"], decodePath(path, "kind")),
      lastDate:
        json["last_date"] != null
          ? decodeString(json["last_date"], path, "last_date")
          : undefined,
      name: decodeString(json["name"], path, "name"),
      retireSource: decodeBoolean(json["retire_source"], path, "retire_source"),
      revision: decodeInteger(json["revision"], path, "revision"),
      scheduledAt:
        json["scheduled_at"] != null
          ? decodeDateTime(json["scheduled_at"], path, "scheduled_at")
          : undefined,
      settings: RolloutSettingsSerializer.parse(
        json["settings"],
        decodePath(path, "settings")
      ),
      sourcePlan: PlanRefSerializer.parse(
        json["source_plan"],
        decodePath(path, "source_plan")
      ),
      sourceVersions: decodeList(
        json["source_versions"],
        path,
        "source_versions",
        (item: any, p: string, i: number) => decodeInteger(item, p, i)
      ),
      status: RolloutStatusSerializer.parse(json["status"], decodePath(path, "status")),
      targetPlan:
        json["target_plan"] != null
          ? PlanRefSerializer.parse(json["target_plan"], decodePath(path, "target_plan"))
          : undefined,
      totals: decodeList(
        json["totals"],
        path,
        "totals",
        (item: any, p: string, i: number) =>
          RolloutTotalSerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: Rollout): any {
    return {
      ...extraProperties(value, [
        "counts",
        "createdAt",
        "currencies",
        "finishedAt",
        "firstDate",
        "id",
        "indexPercent",
        "kind",
        "lastDate",
        "name",
        "retireSource",
        "revision",
        "scheduledAt",
        "settings",
        "sourcePlan",
        "sourceVersions",
        "status",
        "targetPlan",
        "totals",
      ]),
      counts: RolloutCountsSerializer.serialize(value.counts),
      created_at: value.createdAt,
      currencies: value.currencies,
      finished_at: value.finishedAt,
      first_date: value.firstDate,
      id: value.id,
      index_percent: value.indexPercent,
      kind: RolloutKindSerializer.serialize(value.kind),
      last_date: value.lastDate,
      name: value.name,
      retire_source: value.retireSource,
      revision: value.revision,
      scheduled_at: value.scheduledAt,
      settings: RolloutSettingsSerializer.serialize(value.settings),
      source_plan: PlanRefSerializer.serialize(value.sourcePlan),
      source_versions: value.sourceVersions,
      status: RolloutStatusSerializer.serialize(value.status),
      target_plan:
        value.targetPlan != null
          ? PlanRefSerializer.serialize(value.targetPlan)
          : undefined,
      totals: value.totals.map((item: any) => RolloutTotalSerializer.serialize(item)),
    };
  },
};
