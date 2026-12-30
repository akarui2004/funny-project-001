export const en = {
  common: {
    action: {
      save: "Save",
      cancel: "Cancel",
    },
  },
  error: {
    validation: {
      not_found: "Not found",
      field_required: "{{field}} is required",
    },
  },
} as const;

type DeepString<T> = {
  readonly [K in keyof T]: T[K] extends string ? string : DeepString<T[K]>;
}

export type LocaleMessages = DeepString<typeof en>;