import type { CharacterPalette, Question, Student } from '../types/game';

export const MAX_STUDENTS = 50;
export const MAX_VISIBLE_LANES = 10;

export const SCHOOLYARD_3D_BG = '/src/assets/images/schoolyard_3d_bg_1798164168613.jpg';
export const QUIZ_MASCOT_3D = '/src/assets/images/mascot_3d_quiz_1798164171753.jpg';

export const RACER_3D_IMAGES: string[] = [
  '/src/assets/images/racer_3d_orange_cutout.png',
  '/src/assets/images/racer_3d_blue_cutout.png',
  '/src/assets/images/racer_3d_pink_cutout.png',
  '/src/assets/images/racer_3d_green_cutout.png',
];

export const DEFAULT_STUDENT_NAMES: string[] = [
  'Minh An',
  'Bảo Châu',
  'Gia Huy',
  'Khánh Linh',
  'Nhật Minh',
  'Ngọc Hân',
  'Quốc Bảo',
  'Thanh Hà',
  'Tuấn Kiệt',
  'Phương Nhi',
];

export const DEFAULT_QUESTIONS: Question[] = [
  {
    id: 'q1',
    prompt: 'Máy tính để bàn có những bộ phận cơ bản nào?',
    options: {
      A: 'Màn hình, bàn phím, thân máy và chuột.',
      B: 'Màn hình, máy in, loa và bàn.',
      C: 'Thân máy, loa, bàn và máy in.',
    },
    correct: 'A',
  },
  {
    id: 'q2',
    prompt: 'Bộ phận nào của máy tính dùng để nhập thông tin?',
    options: {
      A: 'Màn hình.',
      B: 'Bàn phím.',
      C: 'Thân máy.',
    },
    correct: 'B',
  },
  {
    id: 'q3',
    prompt: 'Màn hình cảm ứng của điện thoại thông minh có thể dùng để làm gì?',
    options: {
      A: 'Chỉ để xem hình ảnh.',
      B: 'Chỉ để nghe âm thanh.',
      C: 'Đưa thông tin vào máy bằng cách chạm tay.',
    },
    correct: 'C',
  },
  {
    id: 'q4',
    prompt: 'Khi phát hiện dây điện của máy tính bị hở, em nên làm gì?',
    options: {
      A: 'Tự sửa dây điện.',
      B: 'Thông báo cho người lớn.',
      C: 'Tiếp tục sử dụng máy tính.',
    },
    correct: 'B',
  },
];

export const CHARACTER_PALETTES: CharacterPalette[] = [
  {
    sackMain: '#F97316',
    sackDark: '#C2410C',
    sackStripe: '#FFEDD5',
    shirt: '#FFFFFF',
    hair: '#2D1E17',
    skin: '#FAD3B5',
    hairStyle: 'ponytail',
    ribbon: '#EF4444',
  },
  {
    sackMain: '#2563EB',
    sackDark: '#1D4ED8',
    sackStripe: '#DBEAFE',
    shirt: '#FEF3C7',
    hair: '#1F1B18',
    skin: '#F6C9A5',
    hairStyle: 'spiky',
  },
  {
    sackMain: '#EC4899',
    sackDark: '#BE185D',
    sackStripe: '#FCE7F3',
    shirt: '#FFFFFF',
    hair: '#3E2723',
    skin: '#FDE0C8',
    hairStyle: 'bob',
    ribbon: '#FACC15',
  },
  {
    sackMain: '#10B981',
    sackDark: '#047857',
    sackStripe: '#D1FAE5',
    shirt: '#E0F2FE',
    hair: '#261C15',
    skin: '#F3C39E',
    hairStyle: 'cap',
    ribbon: '#F97316',
  },
  {
    sackMain: '#8B5CF6',
    sackDark: '#6D28D9',
    sackStripe: '#EDE9FE',
    shirt: '#FFFFFF',
    hair: '#3B2314',
    skin: '#FBD5B8',
    hairStyle: 'twinpuff',
    ribbon: '#38BDF8',
  },
  {
    sackMain: '#EAB308',
    sackDark: '#A16207',
    sackStripe: '#FEF9C3',
    shirt: '#DCFCE7',
    hair: '#1E1B18',
    skin: '#F5C7A3',
    hairStyle: 'short',
  },
  {
    sackMain: '#06B6D4',
    sackDark: '#0E7490',
    sackStripe: '#CFFAFE',
    shirt: '#FFFFFF',
    hair: '#4A2C2A',
    skin: '#FDE2CC',
    hairStyle: 'curly',
  },
  {
    sackMain: '#EF4444',
    sackDark: '#B91C1C',
    sackStripe: '#FEE2E2',
    shirt: '#FEF9C3',
    hair: '#231F20',
    skin: '#F6CCA9',
    hairStyle: 'parted',
  },
  {
    sackMain: '#14B8A6',
    sackDark: '#0F766E',
    sackStripe: '#CCFBF1',
    shirt: '#FFFFFF',
    hair: '#311B13',
    skin: '#FCD6BA',
    hairStyle: 'braids',
    ribbon: '#FB7185',
  },
  {
    sackMain: '#F43F5E',
    sackDark: '#BE123C',
    sackStripe: '#FFE4E6',
    shirt: '#DBEAFE',
    hair: '#2A1D17',
    skin: '#F7CBA7',
    hairStyle: 'bangs',
    ribbon: '#FDE047',
  },
];

export function createStudentId(index: number): string {
  return `hs-${Date.now().toString(36)}-${index}-${Math.random().toString(36).slice(2, 6)}`;
}

export function createDefaultStudents(): Student[] {
  return DEFAULT_STUDENT_NAMES.map((name, idx) => ({
    id: `default-${idx + 1}`,
    name,
    called: false,
    avatarIndex: idx % CHARACTER_PALETTES.length,
  }));
}
