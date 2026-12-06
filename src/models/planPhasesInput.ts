// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath } from "../decode.js";
import { type CreatePhase, CreatePhaseSerializer } from "./createPhase.js";
/** A draft's phase template, replaced whole: `[]` removes it. */
export interface PlanPhasesInput {
  /** In any order; each `offset_months` once. */
  phases: CreatePhase[];
}

/** Converts `PlanPhasesInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanPhasesInputSerializer = {
  parse(json: any, path = "$"): PlanPhasesInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["phases"]),
      phases: decodeList(
        json["phases"],
        path,
        "phases",
        (item: any, p: string, i: number) =>
          CreatePhaseSerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: PlanPhasesInput): any {
    return {
      ...extraProperties(value, ["phases"]),
      phases: value.phases.map((item: any) => CreatePhaseSerializer.serialize(item)),
    };
  },
};
