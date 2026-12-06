// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";

export interface ProjectedLine {
  /** Minor units. */
  amount: number;
  /** Exclusive. */
  endDate: string;
  name: string;
  startDate: string;
}

/** Converts `ProjectedLine` values from (`parse`) and to (`serialize`) their JSON form. */
export const ProjectedLineSerializer = {
  parse(json: any, path = "$"): ProjectedLine {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["amount", "end_date", "name", "start_date"]),
      amount: decodeInteger(json["amount"], path, "amount"),
      endDate: decodeString(json["end_date"], path, "end_date"),
      name: decodeString(json["name"], path, "name"),
      startDate: decodeString(json["start_date"], path, "start_date"),
    };
  },

  serialize(value: ProjectedLine): any {
    return {
      ...extraProperties(value, ["amount", "endDate", "name", "startDate"]),
      amount: value.amount,
      end_date: value.endDate,
      name: value.name,
      start_date: value.startDate,
    };
  },
};
