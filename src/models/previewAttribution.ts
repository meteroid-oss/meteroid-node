// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type AttributedTo, AttributedToSerializer } from "./attributedTo.js";
/** An attribution to preview, as an update would set it. */
export interface PreviewAttribution {
  attributedTo: AttributedTo;
}

/** Converts `PreviewAttribution` values from (`parse`) and to (`serialize`) their JSON form. */
export const PreviewAttributionSerializer = {
  parse(json: any, path = "$"): PreviewAttribution {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["attributed_to"]),
      attributedTo: AttributedToSerializer.parse(
        json["attributed_to"],
        decodePath(path, "attributed_to")
      ),
    };
  },

  serialize(value: PreviewAttribution): any {
    return {
      ...extraProperties(value, ["attributedTo"]),
      attributed_to: AttributedToSerializer.serialize(value.attributedTo),
    };
  },
};
