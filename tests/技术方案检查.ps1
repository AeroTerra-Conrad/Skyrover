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
if (-not $agents.Contains('C:\Users\20583\Documents\ChatGPT\conrad')) { throw '缺少新文件目录约束' }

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

foreach ($term in @('V1.2', 'SolidWorks 外观导出图', '5 项浏览器测试通过')) {
    if (-not $design.Contains($term)) { throw "产品进度缺少内容：$term" }
}
Write-Output '产品进度检查通过'
