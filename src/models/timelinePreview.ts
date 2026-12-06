// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type ProjectionOut, ProjectionOutSerializer } from "./projectionOut.js";
/** What the edit bills, nothing written. */
export interface TimelinePreview {
  projection: ProjectionOut;
}

/** Converts `TimelinePreview` values from (`parse`) and to (`serialize`) their JSON form. */
export const TimelinePreviewSerializer = {
  parse(json: any, path = "$"): TimelinePreview {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["projection"]),
      projection: ProjectionOutSerializer.parse(
        json["projection"],
        decodePath(path, "projection")
      ),
    };
  },

  serialize(value: TimelinePreview): any {
    return {
      ...extraProperties(value, ["projection"]),
      projection: ProjectionOutSerializer.serialize(value.projection),
    };
  },
};
