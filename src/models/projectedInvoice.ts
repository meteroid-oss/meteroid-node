// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type ProjectedLine, ProjectedLineSerializer } from "./projectedLine.js";

export interface ProjectedInvoice {
  date: string;
  lines: ProjectedLine[];
  /** Minor units, before tax and credits. */
  total: number;
}

/** Converts `ProjectedInvoice` values from (`parse`) and to (`serialize`) their JSON form. */
export const ProjectedInvoiceSerializer = {
  parse(json: any, path = "$"): ProjectedInvoice {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["date", "lines", "total"]),
      date: decodeString(json["date"], path, "date"),
      lines: decodeList(json["lines"], path, "lines", (item: any, p: string, i: number) =>
        ProjectedLineSerializer.parse(item, decodePath(p, i))
      ),
      total: decodeInteger(json["total"], path, "total"),
    };
  },

  serialize(value: ProjectedInvoice): any {
    return {
      ...extraProperties(value, ["date", "lines", "total"]),
      date: value.date,
      lines: value.lines.map((item: any) => ProjectedLineSerializer.serialize(item)),
      total: value.total,
    };
  },
};
