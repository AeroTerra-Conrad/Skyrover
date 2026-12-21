$ErrorActionPreference = 'Stop'
$document = Get-Content -Raw -Encoding utf8 (Join-Path $PSScriptRoot '../技术方案.md')
foreach ($section in @('目标与范围', '技术选型', '页面与交互', '内容与素材', '实施顺序', '验收与测试')) {
    if (-not $document.Contains($section)) { throw "缺少章节：$section" }
}
foreach ($term in @('Astro', 'TypeScript', '/zh-cn/', '/en/', 'CAD')) {
    if (-not $document.Contains($term)) { throw "缺少关键内容：$term" }
}
Write-Output '技术方案检查通过'

$agents = Get-Content -Raw -Encoding UTF8 (Join-Path $PSScriptRoot '../AGENTS.md')
if (-not $agents.Contains('git commit')) { throw '缺少提交要求' }

$design = Get-Content -Raw -Encoding UTF8 (Join-Path $PSScriptRoot '../产品设计文档.md')
foreach ($section in @('当前完成度与缺口', '下一步计划', '阶段验收')) {
    if (-not $design.Contains($section)) { throw "产品设计缺少章节：$section" }
}
Write-Output '产品设计补充检查通过'

foreach ($section in @('已批准展示图片的网站接入方案', '图片交付要求', '网站接入')) {
    if (-not $document.Contains($section)) { throw "技术方案缺少章节：$section" }
}
Write-Output '图片接入方案检查通过'

foreach ($section in @('产品外观 3D 渲染展示计划', '视觉制作', '输出规格', '接入与验收')) {
    if (-not $document.Contains($section)) { throw "技术方案缺少章节：$section" }
}
Write-Output '3D 展示计划检查通过'

$design = Get-Content -Raw -Encoding UTF8 (Join-Path $PSScriptRoot '../产品设计文档.md')
foreach ($section in @('产品定位', '设计方向', '网站结构', '首页布局', '素材规划', '内容边界', '当前完成度与缺口', '下一步计划', '阶段验收')) {
    if (-not $design.Contains($section)) { throw "产品设计缺少章节：$section" }
}
foreach ($term in @('V1.4', 'AeroTerra', 'Skyrover', 'CAD 设计预览', 'WebP', '应用场景', '浅灰白')) {
    if (-not $design.Contains($term)) { throw "产品设计缺少关键内容：$term" }
}
Write-Output '当前产品设计检查通过'

$copyDraft = Get-Content -Raw -Encoding UTF8 (Join-Path $PSScriptRoot '../品牌规范与双语文案草案.md')
foreach ($term in @('内部审阅', '品牌规范建议', '视觉规范', 'AeroTerra', 'Skyrover', '网站文案建议', '首页 Home', '产品 Product', '亮点 Highlights', '应用场景 Applications', '参数 Specifications', '关于我们 About', '联系我们 Contact', '发布前确认')) {
    if (-not $copyDraft.Contains($term)) { throw "品牌文案草案缺少内容：$term" }
}
Write-Output '品牌规范与双语文案草案检查通过'

foreach ($term in @('详细版网站文案', '首页主视觉与品牌叙事', '产品页详细介绍', '行业场景卡片与详情', '合作与试点页面', '素材依据与编辑备注', '内部参考，暂不用于宣传承诺')) {
    if (-not $copyDraft.Contains($term)) { throw "详细文案缺少内容：$term" }
}
Write-Output '详细文案与素材依据检查通过'

foreach ($term in @('V1.4', '详细文案接入记录', 'src/content/detail.ts', '试点路线讨论')) {
    if (-not $design.Contains($term)) { throw "设计文档缺少更新记录：$term" }
}
Write-Output '详细文案接入记录检查通过'

foreach ($term in @('V1.5', '新素材与展示内容规划', '前轮转向', '三折图信息', '首页应用场景图', '已接入用户提供的电子制造园区场景示意图')) {
    if (-not $design.Contains($term)) { throw "新素材规划缺少内容：$term" }
}
Write-Output '新素材规划检查通过'

foreach ($term in @('场景图接入记录', 'src/assets/applications-scene.webp', '建议生成提示词')) {
    if (-not $design.Contains($term)) { throw "场景图接入说明缺少内容：$term" }
}
if (-not (Test-Path (Join-Path $PSScriptRoot '../src/assets/applications-scene.webp'))) { throw '缺少场景图' }
Write-Output '场景图接入检查通过'

foreach ($term in @('V1.6', '当前进展与下一阶段', '13.1 已完成', '13.2 下一步')) {
    if (-not $design.Contains($term)) { throw "设计进度缺少内容：$term" }
}
Write-Output '设计进度检查通过'

foreach ($term in @('V1.7', '网站视觉优化与素材计划', '首页优化计划', '亮点配图', 'Logo 使用计划', 'bbb.png', '减少动态效果', '实施与验收')) {
    if (-not $design.Contains($term)) { throw "视觉优化计划缺少内容：$term" }
}
Write-Output '视觉优化计划检查通过'
