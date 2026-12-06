// this file is @generated

/**
 * A property's value: a string, a number or a boolean. Metering keeps every value as text: a
 * number as written (`1048576`, `0.25`; send a string to keep a value past 2^64 or 17
 * significant digits exact), a boolean as `true` or `false`. `null`, an object or an array is
 * refused.
 */
export type EventPropertyValue = string | number | boolean;

/** Converts `EventPropertyValue` values from (`parse`) and to (`serialize`) their JSON form. */
export const EventPropertyValueSerializer = {
  parse(json: any, _path?: string): EventPropertyValue {
    return json;
  },

  serialize(value: EventPropertyValue): any {
    return value;
  },
};
