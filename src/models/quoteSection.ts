// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type SectionPlacement, SectionPlacementSerializer } from "./sectionPlacement.js";
/** A free-text block of the document, in Markdown. */
export interface QuoteSection {
  body: string;
  placement?: SectionPlacement | undefined;
  title: string;
}

/** Converts `QuoteSection` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuoteSectionSerializer = {
  parse(json: any, path = "$"): QuoteSection {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["body", "placement", "title"]),
      body: decodeString(json["body"], path, "body"),
      placement:
        json["placement"] != null
          ? SectionPlacementSerializer.parse(
              json["placement"],
              decodePath(path, "placement")
            )
          : undefined,
      title: decodeString(json["title"], path, "title"),
    };
  },

  serialize(value: QuoteSection): any {
    return {
      ...extraProperties(value, ["body", "placement", "title"]),
      body: value.body,
      placement:
        value.placement != null
          ? SectionPlacementSerializer.serialize(value.placement)
          : undefined,
      title: value.title,
    };
  },
};
