import { LocaleMessages } from './en'

export const vi = {
  common: {
    action: {
      save: "Lưu",
      cancel: "Hủy",
    },
  },
  error: {
    validation: {
      not_found: "Không tìm thấy",
      field_required: "{{field}} là bắt buộc",
    },
  },
} as const satisfies LocaleMessages;
