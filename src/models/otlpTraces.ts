// this file is @generated
import { decodeString } from "../decode.js";
/** The document's schema only: an OTLP `ExportTraceServiceRequest`. */
export type OtlpTraces = string;

/** Converts `OtlpTraces` values from (`parse`) and to (`serialize`) their JSON form. */
export const OtlpTracesSerializer = {
  parse(json: any, path = "$"): OtlpTraces {
    return decodeString(json, path);
  },

  serialize(value: OtlpTraces): any {
    return value;
  },
};
