// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type PhaseInput, PhaseInputSerializer } from "./phaseInput.js";
/** The phases starting after today, replaced: those unchanged are kept. */
export interface TimelineOpSetPhasesVariant {
  phases: PhaseInput[];
  type: "set_phases";
}

/** Converts `TimelineOpSetPhasesVariant` values from (`parse`) and to (`serialize`) their JSON form. */
export const TimelineOpSetPhasesVariantSerializer = {
  parse(json: any, path = "$"): TimelineOpSetPhasesVariant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["phases", "type"]),
      phases: decodeList(
        json["phases"],
        path,
        "phases",
        (item: any, p: string, i: number) =>
          PhaseInputSerializer.parse(item, decodePath(p, i))
      ),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "set_phases")
          : "set_phases",
    };
  },

  serialize(value: TimelineOpSetPhasesVariant): any {
    return {
      ...extraProperties(value, ["phases", "type"]),
      phases: value.phases.map((item: any) => PhaseInputSerializer.serialize(item)),
      type: value.type ?? "set_phases",
    };
  },
};
