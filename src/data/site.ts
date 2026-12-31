/**
 * Single source of truth for lab-wide metadata.
 *
 * Anything that appears in more than one place on the site lives here so it can
 * be corrected once. Wording lives in i18n.ts and research.ts.
 */

/** Room, building and street of the lab, in English. */
const street = 'Room 7132, New Engineering Building, 30, Pildong-ro 1-gil';

export const site = {
  /** Shown in the header, the footer and page titles. */
  labName: 'LUMI Lab',
  /** The acronym on its own, without the word "Lab". */
  labShortName: 'LUMI',
  /** Official full name. Do not paraphrase or re-expand the acronym. */
  labFullName: 'Language Understanding and Machine Intelligence Lab',
  /** The acronym expansion, used as a subtitle. */
  labExpansion: 'Language Understanding and Machine Intelligence',

  institution: 'Dongguk University',
  institutionKo: '동국대학교',
  department: 'Department of Computer Science and Artificial Intelligence',
  departmentKo: '컴퓨터AI학부',

  piName: 'Yerin Hwang',
  piNameKo: '황예린',
  /** Job title in the page metadata read by search engines. */
  piTitle: 'Assistant Professor',

  email: 'yerinhwang@dongguk.edu',

  street,
  address: `${street}, Jung-gu, Seoul 04620, Republic of Korea`,
  addressKo: '서울특별시 중구 필동로 1길 30, 동국대학교 신공학관 7132호',

  /** Screen-reader label for the logo link. */
  srLabel:
    'LUMI Lab, Language Understanding and Machine Intelligence Lab at Dongguk University',

  /** Browser-tab title of the home page; other pages use the template. */
  defaultTitle: 'LUMI Lab | Language Understanding and Machine Intelligence at Dongguk University',
  defaultTitleKo: 'LUMI Lab | 동국대학교 자연어처리 연구실',
  titleTemplate: '%s | LUMI Lab',

  /** Path (relative to /public) of the Open Graph image. */
  ogImage: '/og/lumi-og.png',
  /** Path (relative to /public) of the PI CV. Hidden automatically if absent. */
  cvPath: '/files/yerin-hwang-cv.pdf',
} as const;

export const links = {
  email: `mailto:${site.email}`,
  emailInquiry: `mailto:${site.email}?subject=${encodeURIComponent('[LUMI Inquiry]')}`,
  piWebsite: 'https://yerin-hwang49.github.io/',
  linkedin: 'https://www.linkedin.com/in/yerin-hwang-a6445627a',
  github: 'https://github.com/Yerin-Hwang49',
  scholar: 'https://scholar.google.com/citations?user=uYUNTrkAAAAJ',
  openreview: 'https://openreview.net/profile?id=~Yerin_Hwang1',
  department: 'https://cs.dongguk.edu/',
} as const;
