# CSS 重构任务

## 目标

将你的玻璃花园项目改为使用现代 CSS 布局技术！重构当前的绝对定位方案，使用 **Flexbox** 或 **CSS Grid**，实现更易维护、响应式的设计。本任务将考验你在保持玻璃花园视觉吸引力的同时，应用现代 CSS 标准的能力。

了解何时以及如何使用不同的布局方法，是现代 Web 开发的一项关键技能。本练习将传统定位技术与现代 CSS 布局系统联系起来。

## 任务说明

### 阶段 1：分析与规划
1. <strong>检查当前的玻璃花园代码</strong> - 找出当前使用绝对定位的元素
2. <strong>选择布局方法</strong> - 判断 Flexbox 或 CSS Grid 哪一种更适合你的设计目标
3. <strong>绘制新的布局结构草图</strong> - 规划容器和植物元素的组织方式

### 阶段 2：实现
1. 在单独的文件夹中<strong>创建玻璃花园项目的新版本</strong>
2. 根据需要<strong>更新 HTML 结构</strong>，以支持你选择的布局方法
3. **重构 CSS**，改用 Flexbox 或 CSS Grid，而不是绝对定位
4. <strong>保持视觉一致性</strong> - 确保植物和玻璃花园容器看起来仍处于相同位置
5. <strong>实现响应式行为</strong> - 布局应能平滑适应不同的屏幕尺寸

### 阶段 3：测试与文档编写
1. <strong>跨浏览器测试</strong> - 验证设计在 Chrome、Firefox、Edge 和 Safari 中均能正常运行
2. <strong>响应式测试</strong> - 在手机、平板和桌面屏幕尺寸下检查布局
3. <strong>文档编写</strong> - 在 CSS 中添加注释，解释你的布局选择
4. <strong>截图</strong> - 在不同浏览器和屏幕尺寸下截取玻璃花园的画面

## 技术要求

### 布局实现
- <strong>二选一</strong>：使用 Flexbox 或 CSS Grid 实现布局（同一元素不要同时使用两者）
- <strong>响应式设计</strong>：使用相对单位（`rem`、`em`、`%`、`vw`、`vh`），而不是固定像素值
- <strong>无障碍性</strong>：保持正确的语义化 HTML 结构并提供替代文本
- <strong>代码质量</strong>：使用一致的命名规范，并以合理的逻辑组织 CSS

### 需要包含的现代 CSS 特性
```css
/* Example Flexbox approach */
.terrarium-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  align-items: center;
  justify-content: center;
}

.plant-containers {
  display: flex;
  justify-content: space-between;
  width: 100%;
  max-width: 1200px;
}

/* Example Grid approach */
.terrarium-layout {
  display: grid;
  grid-template-columns: 1fr 3fr 1fr;
  grid-template-rows: auto 1fr;
  min-height: 100vh;
  gap: 1rem;
}
```

### 浏览器支持要求
- **Chrome/Edge**：最新的 2 个版本
- **Firefox**：最新的 2 个版本  
- **Safari**：最新的 2 个版本
- <strong>移动浏览器</strong>：iOS Safari、Chrome Mobile

## 交付内容

1. **更新后的 HTML 文件**，包含改进后的语义结构
2. 使用现代布局技术的<strong>重构后 CSS 文件</strong>
3. 展示跨浏览器兼容性的<strong>截图集</strong>：
   - 桌面视图 (1920x1080)
   - 平板视图 (768x1024) 
   - 手机视图 (375x667)
   - 至少 2 种不同的浏览器
4. **README.md 文件**，说明以下内容：
   - 你的布局选择（Flexbox 还是 Grid）及其理由
   - 重构过程中遇到的挑战
   - 浏览器兼容性说明
   - 运行代码的说明

## 评分标准

| 评估标准 | 优秀 (4) | 熟练 (3) | 发展中 (2) | 入门 (1) |
|----------|---------------|----------------|---------------|---------------|
| <strong>布局实现</strong> | 熟练运用 Flexbox/Grid 及高级特性；完全响应式 | 实现正确，响应式表现良好 | 基本实现，但存在轻微的响应式问题 | 布局实现不完整或不正确 |
| <strong>代码质量</strong> | CSS 清晰、组织良好，注释有意义，命名一致 | 组织良好，并包含一些注释 | 组织尚可，注释较少 | 组织混乱，难以理解 |
| <strong>跨浏览器兼容性</strong> | 所有要求的浏览器中表现完美一致，并附有截图 | 兼容性良好，并记录了细微差异 | 存在一些不影响功能的兼容性问题 | 存在严重的兼容性问题或缺少测试 |
| <strong>响应式设计</strong> | 出色地采用移动优先方案，并设置平滑的断点 | 响应式表现良好，断点设置恰当 | 具备基本的响应式特性，但存在一些布局问题 | 响应式表现有限或失效 |
| <strong>文档</strong> | README 内容全面，包含详细的说明和见解 | 文档完善，涵盖所有要求的内容 | 文档基本齐全，但说明较少 | 文档不完整或缺失 |

## 实用资源

### 布局方法指南
- 📖 [Flexbox 完全指南](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- 📖 [CSS Grid 完全指南](https://css-tricks.com/snippets/css/complete-guide-grid/)
- 📖 [网格布局与其他布局方法的关系](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Relationship_of_grid_layout_with_other_layout_methods)

### 浏览器测试工具
- 🛠️ [浏览器开发者工具响应式模式](https://developer.chrome.com/docs/devtools/device-mode/)
- 🛠️ [Can I Use - 特性支持情况](https://caniuse.com/)
- 🛠️ [BrowserStack - 跨浏览器测试](https://www.browserstack.com/)

### 代码质量工具
- ✅ [CSS 验证器](https://jigsaw.w3.org/css-validator/)
- ✅ [HTML 验证器](https://validator.w3.org/)
- ✅ [WebAIM 对比度检查器](https://webaim.org/resources/contrastchecker/)

## 额外挑战

🌟 <strong>高级布局</strong>：在设计的不同部分分别使用 Flexbox 和 Grid
🌟 <strong>集成动画</strong>：添加能与新布局配合使用的 CSS 过渡或动画
🌟 <strong>深色模式</strong>：基于 CSS 自定义属性实现主题切换器
🌟 <strong>容器查询</strong>：使用现代容器查询技术，实现组件级响应式布局

> 💡 <strong>请记住</strong>：目标不仅是让它正常运行，更要理解为什么你选择的布局方法是解决这一特定设计挑战的最佳方案！

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->