// this file is @generated
import { decodeString } from "../decode.js";
/** The document's schema only: an OTLP `ExportTraceServiceResponse`. */
export type OtlpTracesResponse = string;

/** Converts `OtlpTracesResponse` values from (`parse`) and to (`serialize`) their JSON form. */
export const OtlpTracesResponseSerializer = {
  parse(json: any, path = "$"): OtlpTracesResponse {
    return decodeString(json, path);
  },

  serialize(value: OtlpTracesResponse): any {
    return value;
  },
};
