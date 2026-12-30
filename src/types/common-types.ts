export type UnsignedInteger = number & { readonly __brand: unique symbol; };

export type UnsignedBigInteger = bigint & { readonly __brand: unique symbol; };

export type DeepString<T> = {
  readonly [K in keyof T]: T[K] extends string ? string : DeepString<T[K]>;
};
