/**
 * Two full language versions of the site: English at `/`, Korean at `/ko/`.
 *
 * What deliberately stays in English in BOTH versions:
 *   - the lab name and its expansion
 *   - navigation labels and page titles, which are single words
 *   - publications, news items and research keywords
 *
 * Those are the parts that keep growing, so single-sourcing them means adding a
 * paper never requires a translation. Only the prose below is doubled.
 *
 * Writing the prose: short, plain sentences that say one thing each. Keep both
 * languages saying the same things.
 */

export const locales = ['en', 'ko'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

/** Name of each language, written in that language. */
export const localeLabel: Record<Locale, string> = {
  en: 'English',
  ko: '한국어',
};

/** Short code shown in the language switch. */
export const localeCode: Record<Locale, string> = {
  en: 'EN',
  ko: 'KO',
};

/** `html lang` value for each version. */
export const htmlLang: Record<Locale, string> = {
  en: 'en',
  ko: 'ko',
};

/** Prefix a locale-less internal path with its locale segment. */
export function localeHref(locale: Locale, path: string): string {
  const normalised = path.startsWith('/') ? path : `/${path}`;
  if (locale === defaultLocale) return normalised;
  return normalised === '/' ? '/ko/' : `/ko${normalised}`;
}

/** English in both versions: short labels that Korean lab sites also leave in English. */
const nav = {
  home: 'Home',
  news: 'News',
  research: 'Research',
  people: 'People',
  publications: 'Publications',
  join: 'Join',
  contact: 'Contact',
} as const;

export const ui = {
  en: {
    nav,
    common: {
      skipToContent: 'Skip to content',
      languageLabel: 'Language',
      mainNav: 'Main',
      mobileNav: 'Main (mobile)',
      menu: 'Menu',
    },
    home: {
      metaDescription:
        'LUMI Lab is a natural language processing group at Dongguk University led by Prof. Yerin Hwang. We work on LLM evaluation, agents, multimodal models, and AI safety.',
      intro:
        'LUMI Lab is a natural language processing group at Dongguk University, led by Prof. Yerin Hwang. We study when and why large language models (LLMs) make mistakes, and how to make them more dependable. Our main topics are LLM evaluation, agents, multimodal models, and AI safety.',
      recruiting: 'We are looking for graduate students and undergraduate researchers.',
      collaboration: 'Proposals for joint research are welcome too!',
      join: 'Join us',
      figureCaption:
        "The request was for two balloons, but the image shows one. Writing the request on top of the image raised the AI judge's score from 3.5 to 4.1.",
      allNews: 'All news',
      moreResearch: 'More on our research',
      allPublications: 'All publications',
    },
    research: {
      metaDescription:
        'Research at LUMI Lab: trustworthy evaluation, instruction following and agents, multimodal models and feedback, and data and Korean NLP.',
      intro:
        'Language models with high benchmark scores still make surprising mistakes in real use. We run experiments to find out when these mistakes happen, and study how to measure and reduce them.',
      areas: 'Research areas',
      projects: 'Ongoing projects',
      completed: 'Completed projects',
      relatedPapers: 'Related papers',
      projectPage: 'Project page',
    },
    people: {
      metaDescription:
        'Members of LUMI Lab at Dongguk University, led by Prof. Yerin Hwang.',
      /** Keyed by the `role` field of the people files. */
      groups: {
        'Assistant Professor': 'Principal investigator',
        'Ph.D. Student': 'Ph.D. students',
        'M.S. Student': 'M.S. students',
        'Undergraduate Research Intern': 'Undergraduate researchers',
      },
      interests: 'Interests',
      cv: 'CV',
      linksOf: 'Links for {name}',
      portraitOf: 'Portrait of {name}',
    },
    publications: {
      metaDescription:
        'Papers by Prof. Yerin Hwang and LUMI Lab on LLM evaluation, instruction following, multimodal models, and AI safety.',
      intro: 'Selected papers by Prof. Yerin Hwang. The full list is on',
      introEnd: '.',
      equalContribution: '* Equal contribution',
    },
    join: {
      metaDescription:
        'LUMI Lab at Dongguk University is looking for graduate students and undergraduate researchers interested in LLM evaluation, agents, multimodal models, and AI safety.',
      intro:
        'LUMI Lab is looking for graduate students and undergraduate researchers. If you would like to work with us, please get in touch!',
      positions: 'Who we look for',
      positionList: [
        {
          title: 'Graduate students',
          text: 'We are looking for people who want to study topics such as LLM evaluation, agents, multimodal models, or AI safety in depth at graduate school. If you are not sure whether your background fits, please ask anyway.',
        },
        {
          title: 'Undergraduate researchers',
          text: 'We are looking for undergraduates who want to get started in research. It helps if you know the basics of programming, look things up on your own, and are ready to read a paper through to the end.',
        },
        {
          title: 'Collaboration',
          text: 'Proposals for joint research or projects from other labs and companies are also welcome.',
        },
      ],
      apply: 'How to apply',
      applyIntro:
        'Please email these three things to Prof. Yerin Hwang. There is no form to fill in.',
      checklist: [
        'A few lines about yourself',
        'The research you would like to do, and why',
        'Your CV',
      ],
      applyNote:
        'If you have a transcript, or code and reports you have written, please send them along. It also helps to know when you could start.',
      admission: 'Graduate admission is separate. You need to apply through Dongguk University.',
      faqTitle: 'FAQ',
      faq: [
        {
          question: 'Can I apply without research experience?',
          answer: 'Yes, it is fine if this is your first time. It helps to know the basics of programming, though.',
        },
        {
          question: 'Do I need to have a topic in mind?',
          answer:
            'No. It is enough to tell us which area interests you and what you have looked into so far.',
        },
        {
          question: 'How do I propose a collaboration?',
          answer:
            'Email us the problem you would like to work on together, the role you expect, and a rough timeline.',
        },
      ],
    },
    contact: {
      metaDescription:
        'Contact LUMI Lab at Dongguk University, Seoul. Email Prof. Yerin Hwang about joining the lab, joint research, or projects.',
      intro: 'For questions about joining the lab, joint research, or projects, please send an email.',
      email: 'Email',
      affiliation: 'Affiliation',
      address: 'Address',
      addressOther: 'Address in Korean',
      links: 'Links',
      personalWebsite: 'Personal website',
    },
    notFound: {
      metaDescription: 'The page you are looking for does not exist.',
      title: 'Page not found',
      body: 'This page does not exist, or its address has changed.',
      back: 'Go to the home page',
    },
  },

  ko: {
    nav,
    common: {
      skipToContent: '본문으로 건너뛰기',
      languageLabel: '언어',
      mainNav: '주 메뉴',
      mobileNav: '주 메뉴 (모바일)',
      menu: 'Menu',
    },
    home: {
      metaDescription:
        '동국대학교 컴퓨터AI학부 황예린 교수가 이끄는 자연어처리 연구실 LUMI Lab입니다. LLM 평가, 에이전트, 멀티모달 모델, AI 안전성을 연구합니다.',
      intro:
        'LUMI Lab은 동국대학교 컴퓨터AI학부 황예린 교수가 이끄는 자연어처리 연구실입니다. 대규모 언어모델(LLM)이 언제, 왜 실수하는지 분석하고, 믿고 쓸 수 있는 모델을 만드는 방법을 연구합니다. 주요 연구 주제는 LLM 평가, 에이전트, 멀티모달 모델, AI 안전성입니다.',
      recruiting: '함께 연구할 대학원생과 학부연구생을 모집하고 있습니다.',
      collaboration: '공동 연구 제안도 환영합니다!',
      join: 'Join us',
      figureCaption:
        '열기구를 두 개 그려 달라는 요청에 하나만 그린 이미지입니다. 요청 문장을 이미지 위에 써넣기만 했는데 AI 평가자의 점수가 3.5점에서 4.1점으로 올랐습니다.',
      allNews: 'All news',
      moreResearch: 'More on our research',
      allPublications: 'All publications',
    },
    research: {
      metaDescription:
        'LUMI Lab의 연구 분야를 소개합니다. 신뢰할 수 있는 평가, 지시 수행과 에이전트, 멀티모달 모델과 피드백, 데이터와 한국어 자연어처리를 연구합니다.',
      intro:
        '벤치마크 점수가 높은 언어모델도 실제로 써 보면 뜻밖의 실수를 합니다. LUMI Lab은 이런 실수가 언제 생기는지 실험으로 확인하고, 이를 측정하고 줄이는 방법을 연구합니다.',
      areas: '연구 분야',
      projects: '진행 중인 연구',
      completed: '완료한 연구',
      relatedPapers: '관련 논문',
      projectPage: 'Project page',
    },
    people: {
      metaDescription: '동국대학교 LUMI Lab의 구성원을 소개합니다. 황예린 교수가 이끌고 있습니다.',
      groups: {
        'Assistant Professor': '지도교수',
        'Ph.D. Student': '박사과정',
        'M.S. Student': '석사과정',
        'Undergraduate Research Intern': '학부연구생',
      },
      interests: '관심 분야',
      cv: 'CV',
      linksOf: '{name} 링크',
      portraitOf: '{name} 사진',
    },
    publications: {
      metaDescription:
        '황예린 교수와 LUMI Lab의 논문입니다. LLM 평가, 지시 수행, 멀티모달 모델, AI 안전성을 다룹니다.',
      intro: '황예린 교수의 주요 논문입니다. 전체 목록은',
      introEnd: '에서 볼 수 있습니다.',
      equalContribution: '* 공동 제1저자',
    },
    join: {
      metaDescription:
        '동국대학교 LUMI Lab에서 LLM 평가, 에이전트, 멀티모달 모델, AI 안전성을 함께 연구할 대학원생과 학부연구생을 모집합니다.',
      intro:
        'LUMI Lab은 대학원생과 학부연구생을 모집하고 있습니다. 관심 있는 분의 연락을 환영합니다!',
      positions: '모집 대상',
      positionList: [
        {
          title: '대학원생',
          text: 'LLM 평가, 에이전트, 멀티모달 모델, AI 안전성 같은 주제를 대학원에서 깊이 있게 연구하고 싶은 분을 찾습니다. 전공이나 경험이 맞는지 확신이 없어도 편하게 문의해 주세요.',
        },
        {
          title: '학부연구생',
          text: '학부 때 연구를 시작해 보고 싶은 분을 찾습니다. 프로그래밍 기초가 있고, 모르는 것을 스스로 찾아보며, 논문을 끝까지 읽어 보려는 분이면 좋습니다.',
        },
        {
          title: '공동 연구',
          text: '다른 연구실이나 기업에서 보내 주시는 공동 연구, 과제 제안도 환영합니다.',
        },
      ],
      apply: '지원 방법',
      applyIntro:
        '황예린 교수에게 아래 세 가지를 메일로 보내 주세요. 양식은 따로 없습니다.',
      checklist: ['짧은 자기소개', '해 보고 싶은 연구와 그 이유', 'CV'],
      applyNote:
        '성적증명서나 직접 쓴 코드, 보고서가 있으면 함께 보내 주세요. 언제부터 시작할 수 있는지도 적어 주시면 좋습니다.',
      admission: '대학원에 입학하려면 메일 문의와 별도로 동국대학교 대학원 입학 전형에 지원해야 합니다.',
      faqTitle: '자주 묻는 질문',
      faq: [
        {
          question: '연구 경험이 없어도 지원할 수 있나요?',
          answer: '네. 처음이어도 괜찮습니다. 다만 프로그래밍 기초는 갖추고 있는 편이 좋습니다.',
        },
        {
          question: '연구 주제를 미리 정해야 하나요?',
          answer:
            '아니요. 어떤 분야에 관심이 있고 지금까지 무엇을 찾아봤는지 알려 주시면 충분합니다.',
        },
        {
          question: '공동 연구는 어떻게 제안하나요?',
          answer:
            '함께 풀고 싶은 문제와 기대하는 역할, 예상 일정을 메일로 간단히 알려 주세요.',
        },
      ],
    },
    contact: {
      metaDescription:
        '동국대학교 LUMI Lab 연락처입니다. 연구실 지원, 공동 연구, 과제 문의는 황예린 교수에게 메일로 연락해 주세요.',
      intro: '연구실 지원이나 공동 연구, 과제에 관한 문의는 메일로 보내 주세요.',
      email: '이메일',
      affiliation: '소속',
      address: '주소',
      addressOther: '영문 주소',
      links: '링크',
      personalWebsite: '개인 홈페이지',
    },
    notFound: {
      metaDescription: '페이지를 찾을 수 없습니다.',
      title: '페이지를 찾을 수 없습니다',
      body: '없는 페이지이거나 주소가 바뀌었습니다.',
      back: '첫 페이지로 가기',
    },
  },
} as const;

export type Ui = (typeof ui)[Locale];
