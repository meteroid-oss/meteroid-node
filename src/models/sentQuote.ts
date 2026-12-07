// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath } from "../decode.js";
import { type Quote, QuoteSerializer } from "./quote.js";
import { type SigningLink, SigningLinkSerializer } from "./signingLink.js";
/** A quote sent, with the signing link of each signer emailed. */
export interface SentQuote {
  quote: Quote;
  signingLinks: SigningLink[];
}

/** Converts `SentQuote` values from (`parse`) and to (`serialize`) their JSON form. */
export const SentQuoteSerializer = {
  parse(json: any, path = "$"): SentQuote {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["quote", "signing_links"]),
      quote: QuoteSerializer.parse(json["quote"], decodePath(path, "quote")),
      signingLinks: decodeList(
        json["signing_links"],
        path,
        "signing_links",
        (item: any, p: string, i: number) =>
          SigningLinkSerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: SentQuote): any {
    return {
      ...extraProperties(value, ["quote", "signingLinks"]),
      quote: QuoteSerializer.serialize(value.quote),
      signing_links: value.signingLinks.map((item: any) =>
        SigningLinkSerializer.serialize(item)
      ),
    };
  },
};
