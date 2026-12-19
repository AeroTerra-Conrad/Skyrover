export const pages = ['home', 'product', 'highlights', 'applications', 'specifications', 'about', 'contact'] as const;
export type Page = typeof pages[number];
export type Lang = 'zh-cn' | 'en';

export const copy = {
 'zh-cn': {
  brand: 'AeroTerra', productName: 'Skyrover', mark: 'A', descriptor: '工业空地配送',
  nav: { home: '首页', product: '产品', highlights: '亮点', applications: '应用场景', specifications: '参数', about: '关于我们', contact: '联系我们' },
  eyebrow: 'AeroTerra · 工业配送', title: '探索 Skyrover',
  intro: '连接厂区与实验室的空地协同配送机器人，为精密制造中的紧急送样与小型零部件运输而设计。',
  explore: '了解产品', collaborate: '洽谈试点合作', overview: '产品概览',
  overviewText: 'Skyrover 以飞行与轮式移动相结合的方式，探索从生产楼到实验室接收点的连续配送流程。',
  forms: '两种形态，一段配送流程', formTitles: ['飞行形态', '轮式形态'],
  formText: ['面向楼宇之间的空中转运场景。', '落地后以轮式移动接近接收点。'],
  preview: 'CAD 设计预览', views: ['Skyrover 飞行形态设计预览', 'Skyrover 轮式形态设计预览'],
  highlightsText: '围绕工业送样流程设计的空地协同能力。',
  cards: ['空地协同', '同舱转运', '轮式接近'],
  cardText: ['在楼宇间飞行与地面移动之间切换。', '配送过程中以同一货舱承载样品，减少中途交接。', '落地后沿可通行路线接近实验室接收点。'],
  workflow: '配送流程', steps: ['装载样品', '跨楼飞行', '落地切换', '接近交接', '返回准备'],
  applicationsText: '聚焦生产楼与检测楼之间需要及时送达的小件样品。',
  scenarios: ['电子制造', '半导体生产', '光学与精密加工'],
  scenarioText: ['首件检验样品在车间与检测中心之间的转运。', '面向跨楼检测的小型样品与零部件配送。', '在生产区与专用实验室之间转运精密样件。'],
  why: '为什么关注送样？', whyText: '部分精密检测需要在专用环境中完成。样品跨楼转运和多次交接可能延长等待时间，实际影响取决于厂区路线与工作流程。',
  aboutText: 'AeroTerra 团队结合机械设计、嵌入式控制、原型测试与商业研究，探索适用于精密制造园区的空地配送方案。',
  progress: '研发与验证', progressText: '团队正在推进原型与完整配送流程的验证。面向具体厂区的性能和运行条件仍需通过试点确认。',
  contactText: '欢迎工厂、物流集成商与自动化合作伙伴洽谈产品咨询和试点合作。',
  contactPending: '正式咨询邮箱待确认。', contactReady: '请通过邮件联系我们。',
  specsText: '可公开的性能参数将在验证后更新。', specLabels: ['产品名称', '公开参数'], pending: '待确认',
  gallery: '产品画廊', media: '产品媒体', video: '宣传视频待提供',
  back: '返回首页', menu: '网站导航', language: '切换语言', footer: 'AeroTerra · Skyrover', close: '关闭', prev: '上一张', next: '下一张'
 },
 en: {
  brand: 'AeroTerra', productName: 'Skyrover', mark: 'A', descriptor: 'Industrial air-ground delivery',
  nav: { home: 'Home', product: 'Product', highlights: 'Highlights', applications: 'Applications', specifications: 'Specifications', about: 'About', contact: 'Contact' },
  eyebrow: 'AeroTerra · Industrial delivery', title: 'Explore Skyrover',
  intro: 'An air-ground delivery robot designed to connect factory buildings and laboratories for urgent samples and small components.',
  explore: 'Explore product', collaborate: 'Discuss a pilot', overview: 'Product overview',
  overviewText: 'Skyrover combines flight and wheeled movement to explore a continuous delivery route from production buildings to laboratory receiving points.',
  forms: 'Two modes, one delivery workflow', formTitles: ['Flight mode', 'Ground mode'],
  formText: ['For aerial transfers between buildings.', 'For wheeled travel toward the receiving point after landing.'],
  preview: 'CAD design preview', views: ['Skyrover flight mode design preview', 'Skyrover ground mode design preview'],
  highlightsText: 'Air-ground capabilities designed around industrial sample delivery.',
  cards: ['Air-ground movement', 'Shared cargo pod', 'Ground approach'],
  cardText: ['Switch between flight and ground travel across buildings.', 'Keep samples in the same cargo pod to reduce intermediate handoffs.', 'Travel along accessible routes toward the laboratory receiving point after landing.'],
  workflow: 'Delivery workflow', steps: ['Load sample', 'Fly between buildings', 'Land and switch', 'Approach and hand off', 'Return and prepare'],
  applicationsText: 'For time-sensitive small samples moving between production and testing buildings.',
  scenarios: ['Electronics manufacturing', 'Semiconductor production', 'Optics and precision machining'],
  scenarioText: ['Transfer first-piece samples between workshops and testing centers.', 'Deliver small samples and components for testing across buildings.', 'Move precision samples between production areas and specialist laboratories.'],
  why: 'Why sample delivery?', whyText: 'Some precision measurements require controlled environments. Transfers and handoffs can add waiting time depending on the site layout and workflow.',
  aboutText: 'The AeroTerra team brings together mechanical design, embedded control, prototype testing and business research to explore air-ground delivery for precision manufacturing campuses.',
  progress: 'Development and validation', progressText: 'The team is advancing prototype and full-workflow validation. Performance and operating conditions still require site-specific pilot verification.',
  contactText: 'We welcome product inquiries and pilot discussions with factories, logistics integrators and automation partners.',
  contactPending: 'The official inquiry email is pending confirmation.', contactReady: 'Please contact us by email.',
  specsText: 'Public performance specifications will be updated after validation.', specLabels: ['Product name', 'Public specifications'], pending: 'Pending',
  gallery: 'Product gallery', media: 'Product media', video: 'Promotional video forthcoming',
  back: 'Back to home', menu: 'Site navigation', language: 'Switch language', footer: 'AeroTerra · Skyrover', close: 'Close', prev: 'Previous image', next: 'Next image'
 }
} as const;
export function path(lang: Lang, page: Page) {
 return '/' + lang + '/' + (page === 'home' ? '' : page + '/');
}
