// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject } from "../decode.js";
/**
 * What the customer may do from the quote's page; each true when left out. Restricting any
 * needs advanced quoting.
 */
export interface CustomerActions {
  changeRequests?: boolean | undefined;
  decline?: boolean | undefined;
  questions?: boolean | undefined;
}

/** Converts `CustomerActions` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomerActionsSerializer = {
  parse(json: any, path = "$"): CustomerActions {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["change_requests", "decline", "questions"]),
      changeRequests:
        json["change_requests"] != null
          ? decodeBoolean(json["change_requests"], path, "change_requests")
          : undefined,
      decline:
        json["decline"] != null
          ? decodeBoolean(json["decline"], path, "decline")
          : undefined,
      questions:
        json["questions"] != null
          ? decodeBoolean(json["questions"], path, "questions")
          : undefined,
    };
  },

  serialize(value: CustomerActions): any {
    return {
      ...extraProperties(value, ["changeRequests", "decline", "questions"]),
      change_requests: value.changeRequests,
      decline: value.decline,
      questions: value.questions,
    };
  },
};
