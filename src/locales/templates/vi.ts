import { DeepString } from 'src/types';
import { en } from './en';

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
} as const satisfies DeepString<typeof en>;
