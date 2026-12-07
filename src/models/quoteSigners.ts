// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath } from "../decode.js";
import {
  type QuoteCountersigner,
  QuoteCountersignerSerializer,
} from "./quoteCountersigner.js";
import { type QuoteRecipient, QuoteRecipientSerializer } from "./quoteRecipient.js";
import { type SignatureLevel, SignatureLevelSerializer } from "./signatureLevel.js";
/** Who signs the quote, and how. */
export interface QuoteSigners {
  /** The seller's signers, after the customer (advanced quoting). */
  countersigners?: QuoteCountersigner[] | undefined;
  /** `simple` when left out; `verified` needs advanced quoting. */
  level?: SignatureLevel | undefined;
  /** The customer's signers: more than one needs advanced quoting. */
  recipients?: QuoteRecipient[] | undefined;
}

/** Converts `QuoteSigners` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuoteSignersSerializer = {
  parse(json: any, path = "$"): QuoteSigners {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["countersigners", "level", "recipients"]),
      countersigners:
        json["countersigners"] != null
          ? decodeList(
              json["countersigners"],
              path,
              "countersigners",
              (item: any, p: string, i: number) =>
                QuoteCountersignerSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      level:
        json["level"] != null
          ? SignatureLevelSerializer.parse(json["level"], decodePath(path, "level"))
          : undefined,
      recipients:
        json["recipients"] != null
          ? decodeList(
              json["recipients"],
              path,
              "recipients",
              (item: any, p: string, i: number) =>
                QuoteRecipientSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
    };
  },

  serialize(value: QuoteSigners): any {
    return {
      ...extraProperties(value, ["countersigners", "level", "recipients"]),
      countersigners:
        value.countersigners != null
          ? value.countersigners.map((item: any) =>
              QuoteCountersignerSerializer.serialize(item)
            )
          : undefined,
      level:
        value.level != null ? SignatureLevelSerializer.serialize(value.level) : undefined,
      recipients:
        value.recipients != null
          ? value.recipients.map((item: any) => QuoteRecipientSerializer.serialize(item))
          : undefined,
    };
  },
};
