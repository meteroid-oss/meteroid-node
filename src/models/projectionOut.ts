// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type ProjectedInvoice, ProjectedInvoiceSerializer } from "./projectedInvoice.js";
/**
 * The invoices the subscription's facts bill after today, fixed fees before tax and credits;
 * usage to come is not projected.
 */
export interface ProjectionOut {
  /** How far it reads, exclusive. */
  endDate: string;
  invoices: ProjectedInvoice[];
  /** Minor units: the contract value up to `until`. */
  total: number;
}

/** Converts `ProjectionOut` values from (`parse`) and to (`serialize`) their JSON form. */
export const ProjectionOutSerializer = {
  parse(json: any, path = "$"): ProjectionOut {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["end_date", "invoices", "total"]),
      endDate: decodeString(json["end_date"], path, "end_date"),
      invoices: decodeList(
        json["invoices"],
        path,
        "invoices",
        (item: any, p: string, i: number) =>
          ProjectedInvoiceSerializer.parse(item, decodePath(p, i))
      ),
      total: decodeInteger(json["total"], path, "total"),
    };
  },

  serialize(value: ProjectionOut): any {
    return {
      ...extraProperties(value, ["endDate", "invoices", "total"]),
      end_date: value.endDate,
      invoices: value.invoices.map((item: any) =>
        ProjectedInvoiceSerializer.serialize(item)
      ),
      total: value.total,
    };
  },
};
