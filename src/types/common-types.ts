export type UnsignedInteger = number & { readonly __brand: unique symbol; };

export type UnsignedBigInteger = bigint & { readonly __brand: unique symbol; };

/**
 * - Recursively makes all properties of `T` `readonly`.
 * - Widens string-assignable fields to `string`.
 * - Maps non-string primitives as well.
 */
export type DeepString<T> = {
  readonly [K in keyof T]: T[K] extends string ? string : DeepString<T[K]>;
};

/**
 * Recursively extracts all dot-notation leaf keys from an object type.
 *
 * @example
 * `error.validation.not_found | error.validation.required`
 */
export type NestedKeyOf<T> = T extends object
  ? {
    [K in Extract<keyof T, string>]: T[K] extends object
    ? `${K}.${NestedKeyOf<T[K]>}`
    : K;
  }[Extract<keyof T, string>]
  : never;
