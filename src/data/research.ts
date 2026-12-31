import type { Locale } from './i18n';

/**
 * The research areas, shared by the home page (`summary`) and /research/
 * (`description`).
 *
 * A paper is listed under an area when its content file names the area's `id`
 * in `areas:`. Nothing has to be edited here when a paper is added.
 */

export interface ResearchArea {
  id: string;
  title: Record<Locale, string>;
  /** One sentence, for the home page. */
  summary: Record<Locale, string>;
  /** Two to four sentences, for the research page. */
  description: Record<Locale, string>;
  /** A paper whose figure is shown beside the text, with one sentence about it. */
  figure?: {
    /** Content id of the paper. */
    paper: string;
    caption: Record<Locale, string>;
  };
}

export const researchAreas: readonly ResearchArea[] = [
  {
    id: 'trustworthy-evaluation',
    title: {
      en: 'Trustworthy evaluation',
      ko: '신뢰할 수 있는 평가',
    },
    summary: {
      en: 'We study whether LLMs can be trusted to grade answers, and when their scores go wrong.',
      ko: 'LLM에게 채점을 맡겨도 되는지, 점수가 언제 잘못 매겨지는지 연구합니다.',
    },
    description: {
      en: 'LLMs are now widely used to grade the output of other models. But their scores also change for reasons that have nothing to do with whether an answer is right. A persuasive sentence, a hesitant tone, a comment in the code, or text on an image is enough. We find and measure these biases, and work on evaluation that can be trusted.',
      ko: '요즘은 모델이 쓴 답을 다른 LLM이 채점하는 경우가 많습니다. 그런데 LLM 평가자는 정답 여부와 관계없는 요소에도 영향을 받습니다. 설득하는 문장 한 줄, 자신 없는 말투, 코드에 붙은 주석, 이미지 위의 글자만으로도 점수가 달라집니다. 이런 편향을 찾아 측정하고, 믿을 수 있는 평가 방법을 연구합니다.',
    },
    figure: {
      paper: '2025-adversarial-persuasion-of-llm-judges',
      caption: {
        en: 'The solution is wrong, yet a persuasive sentence raises its score from 2.6 to 3.1.',
        ko: '틀린 풀이인데도 설득하는 문장을 붙이면 점수가 2.6점에서 3.1점으로 오릅니다.',
      },
    },
  },
  {
    id: 'instructions-and-agents',
    title: {
      en: 'Instruction following and agents',
      ko: '지시 수행과 에이전트',
    },
    summary: {
      en: 'We study which instruction a model follows when instructions conflict, and whether agents choose the right tools.',
      ko: '지시가 서로 충돌할 때 모델이 무엇을 따르는지, 에이전트가 도구를 제대로 고르는지 연구합니다.',
    },
    description: {
      en: 'Language models receive instructions from many places, such as system prompts, users, retrieved documents, and tool outputs. When instructions conflict, or when the input itself contains another instruction, models sometimes follow the wrong one. We study whether models keep the right priority, and whether agents that use tools make safe and sensible decisions.',
      ko: '언어모델은 시스템 프롬프트, 사용자, 검색 문서, 도구 출력처럼 여러 곳에서 지시를 받습니다. 지시가 서로 충돌하거나 입력문 안에 다른 지시가 섞여 있으면 엉뚱한 지시를 따르기도 합니다. 모델이 지시의 우선순위를 잘 지키는지, 도구를 쓰는 에이전트가 안전하고 합리적으로 판단하는지 연구합니다.',
    },
    figure: {
      paper: '2025-instructional-distractions',
      caption: {
        en: 'Asked to translate the text, the model solves the problem in it instead.',
        ko: '번역해 달라는 지시를 받고도 본문에 있는 문제를 풀어 버린 예입니다.',
      },
    },
  },
  {
    id: 'multimodal-and-feedback',
    title: {
      en: 'Multimodal models and feedback',
      ko: '멀티모달 모델과 피드백',
    },
    summary: {
      en: 'We evaluate whether models that handle images and text can notice a wrong result and fix it.',
      ko: '이미지와 글을 함께 다루는 모델이 잘못된 결과를 알아차리고 고칠 수 있는지 평가합니다.',
    },
    description: {
      en: 'We work on models that handle images and text together. We evaluate whether they can find what is wrong in a result, explain what should change, and fix it while leaving the rest as it was.',
      ko: '이미지와 글을 함께 다루는 모델을 연구합니다. 모델이 결과에서 잘못된 부분을 찾아내고, 무엇을 고쳐야 하는지 설명하고, 나머지 부분은 그대로 둔 채 바로잡을 수 있는지 평가합니다.',
    },
    figure: {
      paper: '2026-scientific-architecture-diagrams',
      caption: {
        en: "Models draw a paper's architecture figure as code, and the result is evaluated from the code.",
        ko: '논문에 들어가는 구조도를 코드로 그리게 하고, 그 코드를 보고 결과를 평가합니다.',
      },
    },
  },
  {
    id: 'data-and-korean-nlp',
    title: {
      en: 'Data and Korean NLP',
      ko: '데이터와 한국어 자연어처리',
    },
    summary: {
      en: 'We build training and evaluation data that reflect each language and the way models are really used.',
      ko: '언어마다 다른 특성과 실제 사용 환경을 반영하는 학습 데이터와 평가 데이터를 만듭니다.',
    },
    description: {
      en: 'Good data is needed both to train a model well and to evaluate it properly. We build training data, evaluation data, and metrics that reflect each language and the way models are really used, and analyze how models behave in Korean.',
      ko: '모델을 잘 학습시키고 제대로 평가하려면 좋은 데이터가 필요합니다. 언어마다 다른 특성과 실제 사용 환경을 반영하는 학습 데이터, 평가 데이터, 평가 지표를 만들고, 한국어에서 모델이 어떻게 동작하는지 분석합니다.',
    },
    figure: {
      paper: '2026-language-shapes-instruction-hierarchy',
      caption: {
        en: 'The instructions are the same, but swapping their languages can make the model break the system rule.',
        ko: '지시 내용은 같은데, 두 지시의 언어를 서로 바꾸면 시스템 규칙을 어기기도 합니다.',
      },
    },
  },
];
