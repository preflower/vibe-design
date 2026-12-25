export const expandedEntries = [
  {
    "id": "tactile-buttons",
    "topic": "visual",
    "title": "有触感的按钮",
    "english": "Tactile buttons",
    "category": "technique",
    "visual": "tactile",
    "source": "s001",
    "secondarySources": ["iconDeck"],
    "tags": [
      "按钮",
      "拟物",
      "反馈"
    ],
    "summary": "用光影和按压状态，表现可以触碰的表面。",
    "definition": "按钮的实体感来自明暗、轮廓和按压反馈。原帖将同一语言应用到五种按钮层级，主要动作更突出，次要动作逐步减轻。Kubai 的图标展示台把每个图标做成一枚可按下的键，可观察按下与松开时表面如何变化。",
    "when": "适合层级明确、希望建立触觉反馈的编辑器和播放器。",
    "steps": [
      "给主要操作保留最强对比。",
      "统一上方光源，用顶边高光和底部接触阴影塑造体积。",
      "按下时缩短阴影，并保留清晰的焦点边框。"
    ],
    "avoid": "用相同的体积强化所有按钮，或只靠阴影区别禁用状态。",
    "prompt": "检查现有按钮层级。复用现有组件，为主要和次要动作分别设计表面、按压与焦点状态；验证每种状态下的文字对比。",
    "related": [
      "skeuomorphism",
      "semantic-components"
    ]
  },
  {
    "id": "cascade-safe-zone",
    "topic": "components",
    "title": "级联菜单安全区",
    "english": "Menu aim",
    "category": "technique",
    "visual": "cascade",
    "source": "s002",
    "secondarySources": ["menuPractice"],
    "tags": [
      "菜单",
      "光标",
      "延时"
    ],
    "summary": "给斜向移动的鼠标留一条进入子菜单的路。",
    "definition": "父菜单和子菜单横向分列时，指针可能斜穿过其他行。用指针前一位置与子菜单近侧两个角形成三角区，判断用户是否正在朝子菜单移动。Leyang 在作品复盘中举了一个例子：鼠标斜着移向子菜单时，让原菜单多等一下，指针就能穿过相邻行抵达目标。",
    "when": "适合使用鼠标的桌面级联菜单。",
    "steps": [
      "判断指针是否进入朝向子菜单的区域。",
      "只在该区域内短暂延迟切换。",
      "键盘用方向键进入与返回，触屏通过点击展开。"
    ],
    "avoid": "把延时应用到所有路径，或把鼠标轨迹当作键盘操作的前置条件。",
    "prompt": "检查现有级联菜单的斜向路径。给明确朝向子菜单的鼠标轨迹添加可取消的延时，并独立处理键盘和触摸输入。",
    "related": [
      "continuity",
      "overlay-choice"
    ]
  },
  {
    "id": "ordered-dither",
    "topic": "visual",
    "title": "有序抖动",
    "english": "Ordered dithering",
    "category": "technique",
    "visual": "dither",
    "source": "s003",
    "secondarySources": ["chartDither"],
    "tags": [
      "Dither",
      "像素",
      "纹理"
    ],
    "summary": "用规则颗粒模拟有限色阶，保留明暗变化。",
    "definition": "有序抖动把图像限制在少数色阶，通过重复阈值图案分布亮暗像素。原帖使用 Bayer 矩阵，让颗粒尺寸与色阶数量可以独立调节。",
    "when": "适合像素风海报、背景纹理和低色阶视觉实验。",
    "steps": [
      "先决定保留多少明暗级别。",
      "用周期阈值调整每个像素的量化结果。",
      "把调节范围限定在能辨认主体并保持文字清晰的位置。"
    ],
    "avoid": "把抖动用于正文或功能图标，损失边缘辨识度。",
    "prompt": "给指定图像做有序抖动预览，提供开关与色阶数量控制。原图保留可访问名称，效果绑定在装饰图层。",
    "related": [
      "ascii",
      "graphic-halftone"
    ]
  },
  {
    "id": "mixed-typesetting",
    "topic": "layout",
    "title": "中英混排",
    "english": "Mixed-language typesetting",
    "category": "technique",
    "visual": "type",
    "source": "s007",
    "secondarySources": ["balanceLines"],
    "tags": [
      "排版",
      "i18n",
      "换行"
    ],
    "summary": "用真实文案检查中英文、长词与标点的断行。",
    "definition": "同一个容器在不同语言下会出现不同的字宽和断行。原帖建议结合实际布局选择文案，并用 CSS 处理对齐、句读与行宽。",
    "when": "适合国际化产品、按钮标签和窄屏正文。",
    "steps": [
      "用真实的双语内容走查最短和最长场景。",
      "短标题末行只剩一两个字时，试用 CSS 的 text-wrap: balance，让各行长度更接近。正文保留自然换行。",
      "指定正确的 lang，针对浏览器支持情况测试避头尾和自动字间距。"
    ],
    "avoid": "用固定高度或禁止换行隐藏断行问题。",
    "prompt": "检查指定页面的中英混排。用长短文案和窄屏复现问题，先调整布局与措辞，再用渐进增强的排版属性补足。",
    "related": [
      "typography-scale",
      "alignment"
    ]
  },
  {
    "id": "wiki-navigation",
    "topic": "components",
    "title": "文档与章节导航",
    "english": "Documentation navigation",
    "category": "technique",
    "visual": "wiki",
    "source": "s008",
    "tags": [
      "Wiki",
      "目录",
      "响应式"
    ],
    "summary": "让长文档在宽屏和窄屏上都能快速跳转。",
    "definition": "把站点导航、当前文章和章节目录分开。桌面给较长目录独立滚动空间，移动端把章节入口收进容易找到的控件里。",
    "when": "适合多级帮助文档、指南与可深链的长文章。",
    "steps": [
      "使用真实标题与稳定锚点。",
      "在窄屏提供有名称的章节菜单，跳转后将焦点移到目标。",
      "长目录提示可继续滚动，文末给相关下一步。"
    ],
    "avoid": "做两个同时抢占屏幕的固定导航，或让跳转目标被固定栏盖住。",
    "prompt": "重排指定文档页导航。保留锚点 URL，分别验证桌面目录滚动、手机章节跳转、键盘焦点与文末相关入口。",
    "related": [
      "progressive-disclosure",
      "alignment"
    ]
  },
  {
    "id": "overlay-choice",
    "topic": "system",
    "title": "提示框、气泡与弹窗",
    "english": "Overlay choice",
    "category": "guideline",
    "visual": "overlay",
    "source": "s009",
    "tags": [
      "Tooltip",
      "Popover",
      "Dialog",
      "Drawer"
    ],
    "summary": "按内容和任务选浮层：解释、局部操作、确认或完整流程。",
    "definition": "Tooltip 提供简短说明。Popover 能承载局部操作。Dialog 用于需要集中处理的任务，Drawer 可在工作时保留上下文；主要任务也可以成为独立页面。",
    "when": "适合在各种浮层组件之间犹豫的产品界面。",
    "steps": [
      "先标清浮层是否包含操作。",
      "确认方式按操作后果和可撤销性选择。",
      "依赖背景信息的表单考虑侧栏，长流程优先给独立空间。"
    ],
    "avoid": "把按钮嵌入仅悬停可见的提示框，或为所有低风险操作加重确认。",
    "prompt": "审查指明的浮层，将短说明、互动面板、关键确认和长表单分别匹配组件。验证焦点、Esc、触屏和关闭后的返回位置。",
    "related": [
      "toast",
      "progressive-disclosure"
    ]
  },
  {
    "id": "liquid-glass",
    "topic": "visual",
    "title": "液态玻璃",
    "english": "Liquid glass",
    "category": "style",
    "visual": "glass",
    "source": "s010",
    "secondarySources": ["soundscapesIcon"],
    "tags": [
      "玻璃",
      "折射",
      "材质"
    ],
    "summary": "层叠透色、边缘高光和折射，建立通透的界面材质。",
    "definition": "原帖将材质拆成背景处理、阴影、折射、着色、高光和文字处理。本站示意聚焦背景与层次，折射应依据平台和性能预算另外评估。",
    "when": "适合短时浮层或面积有限的播放控件。",
    "steps": [
      "先确定浅深背景的可读性。",
      "让边缘高光只提示材质厚度。",
      "低性能和高对比场景提供可读的实体填充。"
    ],
    "avoid": "在高速滚动的长列表或文字密集表面铺满高开销滤镜。",
    "prompt": "给指定控件设计玻璃材质和实体回退。记录每层的作用，在亮暗与复杂背景下量测文字对比，测试滚动性能。",
    "related": [
      "holographic",
      "skeuomorphism"
    ]
  },
  {
    "id": "motion-easing",
    "topic": "motion",
    "title": "动画缓动",
    "english": "Motion easing",
    "category": "term",
    "visual": "easing",
    "source": "s011",
    "secondarySources": ["mistralRewind"],
    "tags": [
      "动画",
      "缓动",
      "速度曲线"
    ],
    "summary": "用速度变化让入场、位移和退场各有恰当节奏。",
    "definition": "缓动曲线决定时间与完成进度的关系。减速曲线可让浮层迅速出现后稳定落位，缓入缓出可让位置变化两端平稳。",
    "when": "适合菜单、选中指示条、通知和拖动归位。",
    "steps": [
      "从运动目的选择曲线。",
      "约束时长，确保下一次操作能立即响应。",
      "复用少量按角色命名的动效 token。"
    ],
    "avoid": "给弹窗、按钮和长时间循环套同一曲线，或夸大回弹幅度。",
    "prompt": "整理当前动效的目的与速度曲线，给入场、退场、位置切换各一个角色。验证快速反复操作与减少动态偏好。",
    "related": [
      "continuity",
      "drag-feedback"
    ]
  },
  {
    "id": "message-bubbles",
    "topic": "visual",
    "title": "消息气泡材质",
    "english": "Chat bubble material",
    "category": "style",
    "visual": "bubbles",
    "source": "s012",
    "secondarySources": ["aquaChat"],
    "tags": [
      "对话",
      "气泡",
      "材质"
    ],
    "summary": "给聊天界面选择一套表面语言和匹配的反馈。",
    "definition": "原帖以磨砂、像素、Aqua、共享渐变、拟物和纯色六种方案探索气泡。材质也要服务发言方识别、文本阅读和连续消息分组。Kieran Zhang 把气泡用于复古 Aqua 聊天主题，原帖附有两张界面截图。",
    "when": "适合需要形成清晰视觉语言的聊天或 Agent 界面。",
    "steps": [
      "从纯色方案建立正文对比。",
      "连续同一发送方用一致的间距和形状关系。",
      "让等待、发送和流式更新保持布局稳定。"
    ],
    "avoid": "用材质颜色作为发言方的唯一标记，或让长文悬浮在复杂背景上。",
    "prompt": "为指定聊天界面提出纯色基线与一种有特色的表面，对照检查长文本、流式输出、深浅背景和减少动态模式。",
    "related": [
      "liquid-glass",
      "tactile-buttons"
    ]
  },
  {
    "id": "halo-ripple",
    "topic": "motion",
    "title": "扩散光环",
    "english": "Halo ripple",
    "category": "technique",
    "visual": "halo",
    "source": "s013",
    "tags": [
      "冲击波",
      "光环",
      "动效"
    ],
    "summary": "让光环从触发位置扩散，为低频动作提供空间反馈。",
    "definition": "原帖演示把光环、局部透镜扭曲、轻微色散与边线反光结合在一起。简化时可先用单层透明环表达扩散方向。",
    "when": "适合低频入口、展示场景或一次性的界面动作。",
    "steps": [
      "把中心放在触发位置。",
      "限定在内容区单次运行，并保留可读状态。",
      "减少动态时用短暂颜色变化或可见状态替代。"
    ],
    "avoid": "使用大面积高频亮度变化，或让动画挡住操作。",
    "prompt": "为指定动作设计一次轻量扩散反馈，用单层光环作为基础。保留真实状态与独立的减少动态路径，评估低端设备开销。",
    "related": [
      "continuity",
      "motion-easing"
    ]
  },
  {
    "id": "exit-motion",
    "topic": "motion",
    "title": "退场与补位",
    "english": "Exit motion",
    "category": "technique",
    "visual": "leaving",
    "source": "s014",
    "tags": [
      "退场",
      "删除",
      "列表"
    ],
    "summary": "元素退出时，让它的位置和相邻内容一起发生可追踪的变化。",
    "definition": "退场动效既描述移除对象，也交代空位如何被填补。原帖探索多种表现方式，日常列表可以用简短淡出和自然补位表达同一因果。",
    "when": "适合可删除的卡片、队列或临时浮层。",
    "steps": [
      "先决定删除后焦点去哪里。",
      "让离场与相邻元素补位连贯，并保留撤销入口。",
      "快速连续删除与减少动态时仍应可操作。"
    ],
    "avoid": "把删除变成必须等待的长动画，或让邻居重排时选错项目。",
    "prompt": "为指定列表设计退出与补位。将实际数据操作和动画分开，检查焦点、撤销、连续删除和减少动态时的表现。",
    "related": [
      "continuity",
      "motion-easing"
    ]
  },
  {
    "id": "loading-states",
    "topic": "feedback",
    "title": "等待状态",
    "english": "Loading states",
    "category": "guideline",
    "visual": "loading",
    "source": "s017",
    "secondarySources": ["generationMotion"],
    "tags": [
      "Skeleton",
      "Spinner",
      "Progress",
      "等待"
    ],
    "summary": "按任务时间和进度可知程度选择等待反馈。",
    "definition": "短操作适合在触发处标记忙碌，已知布局可用骨架占位，可量化的长任务显示真实进度。非常短的等待可延后提示出现，避免闪烁。",
    "when": "适合首次加载、文件导入、刷新、同步等异步任务。",
    "steps": [
      "在操作触发处表达请求已收到。",
      "让骨架与真实内容尺寸接近。",
      "区分等待、成功和失败，并允许取消可以取消的操作。"
    ],
    "avoid": "绘制虚假的百分比，或让短请求反复闪现加载指示器。",
    "prompt": "列出页面里的异步操作，按可量化进度、预计时长和是否占位选择等待方式。对照检查慢网、失败和取消。",
    "related": [
      "toast",
      "notification",
      "optimistic-ui"
    ]
  },
  {
    "id": "optimistic-ui",
    "topic": "feedback",
    "title": "乐观更新",
    "english": "Optimistic UI",
    "category": "technique",
    "visual": "toast",
    "source": "s017",
    "tags": [
      "异步",
      "回滚",
      "状态"
    ],
    "summary": "对可逆且成功率高的动作，先反馈，再与服务器确认。",
    "definition": "界面先显示预期结果，同时发送保存请求。若保存失败，恢复真实状态并说明如何重试。原帖把它归入等待体验的反馈策略。",
    "when": "适合收藏、赞或个人列表调整等低风险操作。",
    "steps": [
      "只对能安全回滚的变更采用。",
      "跟踪同一对象短时间内的多次请求。",
      "失败时恢复正确版本，并给出重试入口。"
    ],
    "avoid": "让资金、权限或不可逆操作提前显示为已成功。",
    "prompt": "评估指定操作能否乐观更新。实现等待、成功、请求乱序与失败回滚，保证重复操作后的界面和真实结果一致。",
    "related": [
      "loading-states",
      "toast"
    ]
  },
  {
    "id": "scroll-cards",
    "topic": "motion",
    "title": "卡片滚动叙事",
    "english": "Scroll-driven cards",
    "category": "technique",
    "visual": "stack",
    "source": "s019",
    "secondarySources": ["motionReading"],
    "tags": [
      "滚动",
      "卡片",
      "作品集"
    ],
    "summary": "让卡片跟随滚动位置，展开、叠放或切换焦点。",
    "definition": "原帖展示层叠、飞出、横向展廊、封面轮播和图片展开。共同点是滚动进度直接决定画面，暂停时停在当前状态，反向时顺应回退。",
    "when": "适合产品功能演示或作品集中的短章节。",
    "steps": [
      "先让内容按自然顺序可读。",
      "挑一种能解释内容关系的运动。",
      "给触屏、键盘和减少动态模式保留完整内容。"
    ],
    "avoid": "劫持整页滚动或将重要信息放在必须操作特效才能到达的位置。",
    "prompt": "给指定卡片组增加一种滚动驱动效果，保持原生滚动、内容顺序和键盘可达。验证逆向滚动、窄屏及静态回退。",
    "related": [
      "continuity",
      "motion-easing"
    ]
  },
  {
    "id": "optical-alignment",
    "topic": "layout",
    "title": "光学对齐",
    "english": "Optical alignment",
    "category": "technique",
    "visual": "optical",
    "source": "optical",
    "secondarySources": ["opticalButton","buttonPadding","lineIcons"],
    "tags": [
      "图标",
      "视觉重心",
      "对齐"
    ],
    "summary": "元素的几何中心与看起来的中心有时不在同一处。",
    "definition": "尖角、不对称轮廓和字形的视觉重量会偏离边界框中心。原帖推荐观察模糊后的形状，抓住较大的明暗区域再微调。Yuki Masaki 的演示把按钮内的图标和文字模糊成一团，再比较它与左右圆弧之间的空隙，据此微调内边距或内容位置。带图标的中文按钮还要看图形自身的留白：图形没有填满图标框时，可略微收窄图标侧内边距，再与文字侧比较。",
    "when": "适合三角播放图标、文字与图标并排以及不规则品牌标志。",
    "steps": [
      "先用几何对齐建立基线。",
      "在目标大小比较视觉重量，做小幅偏移。",
      "保留点击区域与外部网格，只修正图形本身。"
    ],
    "avoid": "为每个形状使用同一个固定偏移，或同时移动整个点击区域。",
    "prompt": "检查指定图标在按钮中的视觉重心。输出几何居中与微调后的对比，保持点击区域、焦点轮廓与布局基线稳定。",
    "related": [
      "alignment",
      "tactile-buttons"
    ]
  },
  {
    "id": "onboarding-preview",
    "topic": "feedback",
    "title": "上手引导的实时预览",
    "english": "Live onboarding preview",
    "category": "technique",
    "visual": "wiki",
    "source": "onboarding",
    "tags": [
      "Onboarding",
      "预览",
      "步骤"
    ],
    "summary": "用户一选，预览就反映选择对产品的实际影响。",
    "definition": "原帖建议把选择与界面结果放在同一个过程里，并用步骤关系交代进度。实时反馈应回答「这个选项会改变什么」。",
    "when": "适合首次设置主题、工作区结构、偏好和功能组合。",
    "steps": [
      "让控件与预览使用同一份状态。",
      "用清楚的步骤名称展示进程。",
      "在移动端保持选择和结果相邻。"
    ],
    "avoid": "用固定轮播假装实时结果，或只给百分比而不告诉用户剩余任务。",
    "prompt": "为指定上手流程设计真实预览与命名步骤，支持回退、不丢失选择，并检查移动端预览是否贴近当前控件。",
    "related": [
      "wiki-navigation",
      "progressive-disclosure"
    ]
  },
  {
    "id": "bento-grid",
    "topic": "layout",
    "title": "动态便当布局",
    "english": "Animated Bento grid",
    "category": "technique",
    "visual": "bento",
    "source": "bento",
    "tags": [
      "Bento",
      "网格",
      "功能演示"
    ],
    "summary": "让每个格子说明一个真实功能，并用大小表达优先级。",
    "definition": "Bento 以共用网格组合大小不同的内容块。原帖给功能格加入小动画，用局部演示说明用户能完成什么。",
    "when": "适合产品功能页和少量彼此关联的功能说明。",
    "steps": [
      "先按重要度分配格子尺寸。",
      "每格配一段自足的标题与微型演示。",
      "窄屏保持有意义的阅读顺序。"
    ],
    "avoid": "填满等权格子或让所有动画同时争夺注意力。",
    "prompt": "将现有功能整理为 Bento 网格，按用户目标分组。用一种短动作呈现每格的真实用途，并提供静态可读版本。",
    "related": [
      "scroll-cards",
      "continuity"
    ]
  },
  {
    "id": "icon-states",
    "topic": "system",
    "title": "功能图标的状态",
    "english": "Icon states",
    "category": "guideline",
    "visual": "semantic",
    "source": "icons",
    "secondarySources": ["duotoneIcons", "folderMorph", "motionIcons", "iconFamilies", "salonIcons", "sidebarDemo", "typoraIcons"],
    "tags": [
      "图标",
      "开关",
      "语义"
    ],
    "summary": "用成组图形和明确名称表达开启、关闭、展开与禁用。",
    "definition": "功能图标延续控件语义。原帖提出用线性、实心和带斜线等变体表达状态，文字或辅助技术也应能读到状态。Kubai Icons 2.0 的原片展示了同组图标如何用双色区分图层，再让局部图形运动。在文件夹图标的演示里，作者先在 Figma 画好首帧和尾帧，再用形变连接两个轮廓。",
    "when": "适合工具栏、收藏按钮、静音和显示开关。",
    "steps": [
      "为每个状态写下动作名称与可感知区别。",
      "在小尺寸检查同组图标的形状和一致性。",
      "给控件提供可访问名称与程序可读状态。"
    ],
    "avoid": "只改颜色或只换图形，不让键盘和辅助技术知道当前状态。",
    "prompt": "核对工具栏图标的状态，优先复用同组图标。验证高对比、小尺寸、键盘和辅助技术对未选中、选中与禁用的区分。",
    "related": [
      "semantic-components",
      "icon-simplification"
    ]
  },
  {
    "id": "icon-simplification",
    "topic": "visual",
    "title": "图标的体积与简化",
    "english": "Icon simplification",
    "category": "technique",
    "visual": "optical",
    "source": "iconsimple",
    "secondarySources": ["musify", "logoGrid"],
    "tags": [
      "图标",
      "渐变",
      "小尺寸"
    ],
    "summary": "减掉次要体积线索，让小图标保留清楚的主轮廓。Musify 用倾斜的八分音符表达音乐，只在符尾加入像素阶梯。",
    "definition": "原帖从 AI 生成图标出发，建议减少不必要的高光、阴影和纹理，用更简单的色阶建立主体。",
    "when": "适合小尺寸 App 图标和被过度渲染的图形。",
    "steps": [
      "先在实际使用尺寸辨认轮廓。",
      "精简光源与主要明暗层级。",
      "用目标圆角遮罩检查裁切和边缘空间。"
    ],
    "avoid": "只在放大画布比较精细度，或让背景材质压过主体。",
    "prompt": "重审指定图标的小尺寸可读性。给出主体简化方案、实际大小对比和不同系统裁切下的预览。",
    "related": [
      "icon-states",
      "skeuomorphism"
    ]
  },
  {
    "id": "glass-fallback",
    "topic": "visual",
    "title": "玻璃材质的回退",
    "english": "Glass effect fallback",
    "category": "technique",
    "visual": "glass",
    "source": "glasswork",
    "tags": [
      "玻璃",
      "兼容",
      "性能"
    ],
    "summary": "先让控件在基础样式中可读，再按能力增加材质效果。",
    "definition": "原帖介绍 Glasswork 对浏览器和视频背景的适配。本站把这一思路整理成层层增强的做法，先保证填充和文字，再加入滤镜等视觉层。",
    "when": "适合跨浏览器发布的玻璃浮层与媒体背景控件。",
    "steps": [
      "建立不依赖效果的表面。",
      "通过 CSS 能力检测逐层增强并检查目标设备。",
      "大面积视频背景测试低速设备与滚动。"
    ],
    "avoid": "只根据浏览器名称判断支持，或将背景模糊设为文字可读的必要条件。",
    "prompt": "为指定玻璃控件建立实体回退和增强层。列出已验证的浏览器与设备，对比复杂视频背景下的可读性和帧率。",
    "related": [
      "liquid-glass",
      "continuous-corners"
    ]
  },
  {
    "id": "graphic-halftone",
    "topic": "visual",
    "title": "半调纹理",
    "english": "Halftone texture",
    "category": "technique",
    "visual": "halftone",
    "source": "halftone",
    "secondarySources": ["asciiPlugin"],
    "tags": [
      "半调",
      "印刷",
      "图像"
    ],
    "summary": "用有限的点阵密度表达影调，呈现印刷式颗粒。",
    "definition": "半调用重复单元中的点大小、密度或覆盖面积表现明暗。Kubai 点评一组落地页卡片时，把半调和 ASCII、Dither 视作不同的纹理选项。",
    "when": "适合图片处理、海报和有印刷风格的局部背景。",
    "steps": [
      "选择轮廓明确的素材。",
      "确定点径与实际显示尺寸的关系。",
      "保持前景标题与纹理区域的对比。"
    ],
    "avoid": "把半调与抖动当成完全相同的算法，或在细小文字下铺高对比点纹。",
    "prompt": "给指定装饰图试做半调版本，提供纹理开关，在实际尺寸比较主体和文字可读性。",
    "related": [
      "ordered-dither",
      "ascii"
    ]
  },
  {
    id: 'choice-controls', topic: 'system', title: '选择控件的取舍', english: 'Choice controls', category: 'guideline', visual: 'semantic',
    source: 's020', secondarySources: ['switchTiming'], tags: ['表单','开关','复选框','单选','下拉菜单','分段选择'],
    summary: '先看选择何时生效，再看它是设置一个值，还是执行一个动作。',
    definition: '在设置里拨动「允许通知」，用户预期它立即生效。表单里的订阅选项则可能要等保存后才生效。两者都只有选与不选两种状态，提交时机决定了控件给人的承诺。',
    when: '审查设置页、填写后统一提交的表单，以及工具栏里的下拉入口时。',
    steps: ['写下每个选择何时生效。独立且即时的开关项用 Switch，随表单保存的多选项用复选框。','区分值和动作。选语言后字段显示当前语言；选菜单里的「导出」则启动导出，入口名称保持原样。','比较选项数和长度。两到五个简短互斥项可平铺为分段选择；选项多或文字长时用下拉选择，必要时加入搜索和空状态。','需要同时展示所有候选项时，单选用 Radio，多选用复选框。若允许暂不决定，为单选题提供明确选项。'],
    avoid: '把「开」和「关」做成两枚单选按钮，或让本应随表单保存的选择悄悄立即生效。',
    related: ['semantic-components','overlay-choice','icon-states']
  },
  {
    id: 'ring-carousel', topic: 'motion', title: '景深环形卡片', english: 'Ring carousel', category: 'technique', visual: 'cards',
    source: 's021', tags: ['轮播','透视','景深','翻面','流体渐变'],
    summary: '沿弧线排列卡片，连续改变曲率，让视角从环内过渡到环外。',
    definition: '在 Kubai 的示例中，环内视角让两侧的卡更靠近观看者。转到环外时，正中的卡最清晰，两侧和后排逐渐失焦。两种视角共用同一条弧线，观看者可以跟住同一张卡。',
    when: '在作品集或图片浏览器里同时展示一组有前后关系的画面时。',
    steps: ['先用纯色卡片检查弧度和遮挡顺序。在环内视角下，两侧的卡应比中间的更大。','连续改变曲率切到环外，观察中心卡是否保持清晰，再给远处的卡加景深。','最后加上渐变和翻面。从中间向两边依次翻开，检查背面图片的方向。'],
    avoid: '用模糊掩盖卡片错位。先关闭景深检查几何关系，再恢复材质。',
    related: ['scroll-cards','motion-easing','parallax-card']
  },
  {
    id: 'parallax-card', topic: 'motion', title: '视差卡片', english: 'Parallax card', category: 'technique', visual: 'holo',
    source: 'parallaxCard', tags: ['卡片','视差','陀螺仪'],
    summary: '前景与背景随观看角度产生不同位移，一张平面卡片也能显出纵深。',
    definition: '前后两层移动的距离不同，眼睛就能感到它们之间有距离。Kubai 的纪念卡支持在手机上倾斜设备来改变视角，也可以把效果导出成视频或静态图片。',
    when: '展示徽章、收藏卡或纪念卡，希望用户能从不同角度观察图案时。',
    steps: ['挑一个轮廓清楚的前景，让它和背景在静止时也能区分。','缓慢改变视角，观察前景相对背景的位移。给背景留出余量，以免倾斜时露出空边。','把设备放平，检查名字与徽章是否仍然清楚，让静态卡片也能完整传达信息。'],
    avoid: '让文字移出阅读区域，或要求用户晃动设备才能读到关键信息。',
    prompt: '为现有收藏卡加入轻微的分层视差。保持卡框和文字可读，限制图案的移动范围，并提供静态呈现。',
    related: ['holographic','ring-carousel']
  },
  {
    id: 'empty-states', topic: 'feedback', title: '空状态', english: 'Empty states', category: 'guideline', visual: 'semantic', source: 's022',
    tags: ['空状态','无数据','搜索结果','首次使用','错误提示'],
    summary: '内容区空着时，告诉用户为什么是空的，以及现在能做什么。',
    definition: '刚注册的用户打开空白任务页，需要知道这里能放什么。已有任务的用户筛选出空列表，则需要知道哪些条件没有匹配。两人看到的都是零条记录，合适的标题和操作却不同。',
    when: '设计首次使用的页面、没有匹配项的搜索结果，或暂时无法显示内容的卡片时。',
    steps: ['先写出原因。首次使用可以给出「新建任务」，筛选无结果可以给出「清除筛选」，读取失败时提供重试。','再看空间。整页可用缩小的页面线框预告填充后的样子；对象明确时，一个文件或成员图标就够了。','卡片里把短标题和轻量操作排成一行。搜索下拉里保留原有行高，直接说明哪个关键词没有匹配项。'],
    avoid: '请求还在进行时就显示「暂无数据」，或者在多张空卡片里重复放醒目的主按钮。',
    related: ['loading-states','onboarding-preview','semantic-components']
  },
  {
    id: 'mobile-web-adaptation', topic: 'system', title: '移动网页适配', english: 'Mobile web adaptation', category: 'guideline', visual: 'semantic',
    source: 's023', secondarySources: ['mobileReading','readingProgress','viewportAudit','mobileDrawer'], tags: ['移动端','触控','底部导航','Safari','PWA'],
    summary: '用手机点按、滚动和打开弹窗，检查桌面布局缩窄后容易漏掉的交互。',
    definition: '桌面标签栏搬到手机后，拇指可能够不到；原本用鼠标触发的悬停效果，也可能在抬手后继续保留。Kubai 在移动阅读页里把常用导航放到底部，向下阅读时收起，向上滚动或点按时展开。在后续演示里，收起的底栏改用数字显示阅读进度，让读者在导航让出空间后仍知道自己读到了哪里。',
    when: '把已有网站适配到手机，尤其是有长文、固定导航或全屏弹窗的页面时。',
    steps: ['先在几个不同宽度下检查页面。Jakub Krehel 的 /viewport-audit 可以用截图标出布局问题，修复后再用真机复查。','点按后移开手指，检查是否留下黑块或悬停态。若关闭默认点击高亮，要提供清楚的按压反馈，并保留键盘焦点。','用一只手切换常用栏目，再上下滚动。检查收起的底栏是否容易找回，最后一行内容是否被遮住。','在 Safari 真机上打开和关闭弹窗，比较屏幕边缘、浏览器工具栏与页面背景的颜色。','如果支持添加到主屏幕，再从桌面图标冷启动一次，检查启动页、导航和底部安全区。'],
    avoid: '只在桌面浏览器里缩窄窗口，就认定触控、浏览器工具栏和独立启动都已适配。',
    related: ['wiki-navigation','tactile-buttons','continuity']
  },
  {
    id: 'dot-grid-loading', topic: 'feedback', title: '程序化点阵加载', english: 'Procedural dot-grid loading', category: 'technique', visual: 'loading', source: 's024', secondarySources: ['dotsEngine'],
    tags: ['点阵','加载','图像生成','入场动效'],
    summary: '在成图的位置先显示一片起伏的点阵，图片准备好后从同一区域显现。',
    definition: '每个点都有自己的位置。让大小或亮度随位置和时间变化，整片点阵就能形成波纹。Kubai 把等待时的点阵和成图时的揭示效果分开设置，同一种等待动画可以接上不同的入场方式。',
    when: '生成图片需要等待，并且页面已经知道图片将出现在哪里时。',
    steps: ['先给结果留出固定区域，并用文字说明正在生成。','选一种容易辨认的变化，例如让一圈点从中心向外依次变亮，观察边缘处是否仍然连贯。','图片解码完成后在原位揭示。减少动态效果时直接显示结果；失败时结束点阵并给出重试入口。'],
    avoid: '把循环的点阵当成进度条。它只能表示仍在等待，无法告诉用户还剩多久。',
    related: ['loading-states','halo-ripple','continuity']
  },
  {
    id: 'blurred-color-gradient', topic: 'visual', title: '模糊色块渐变', english: 'Blurred color gradients', category: 'technique', visual: 'holo', source: 'blurGradient',
    tags: ['渐变','模糊','混合模式','Figma'],
    summary: '把不同颜色放在独立图层上，模糊交界，就能分别控制每一片颜色的位置和范围。',
    definition: '想让左下角保留一团暖色、右侧透出冷色，可以先按构图摆放色块。模糊决定颜色过渡有多宽，图层的混合模式决定重叠处怎样显色。',
    when: '背景里有多个色彩中心，需要单独移动某个亮区或调整色块的交界时。',
    steps: ['先铺底色，再用两三个形状确定主要色区。','增加图层模糊，让色块之间留有交叠。移动其中一块，检查亮区是否仍在想强调的位置。','在实际背景上对比普通叠加和混合模式，最后放回标题检查可读性。'],
    avoid: '一次改变所有色块的透明度、模糊与混合模式，导致难以判断是哪一层让颜色变灰。',
    related: ['holographic','message-bubbles']
  },
  {
    id: 'hover-timing', topic: 'components', title: '悬停延时', english: 'Hover timing', category: 'technique', visual: 'cascade', source: 's025', secondarySources: ['s029','tooltipDemo'],
    tags: ['工具提示','悬停','延迟','浮层','工具栏'],
    summary: '光标路过时稍等，用户开始逐个查看时立即切换，移向浮层时给手留一点余地。',
    definition: '一排工具按钮若碰到就弹出提示，光标横穿时会闪过一串标签。但用户已经停下来读了第一个提示，移向相邻按钮时，再等一次就显得迟钝。可以让同组提示共享这个浏览状态。',
    when: '给工具栏加文字提示、给头像加资料卡，或设计需要移动指针进入的浮层时。',
    steps: ['先横穿工具栏，再停在一个按钮上。作者示例让首次打开等待 300–500ms，一旦打开，移到同组相邻按钮就立刻换成对应提示。','按遮挡范围调整等待时间。单行解释可以较快出现，大张预览卡可从 500ms 起试，观察是否会挡住用户正要点击的内容。','把指针从触发器移向资料卡，检查两者之间的空隙。用透明区域连通路径，并在离开时保留 150–300ms 的返回时间。','另外用键盘和触屏走一遍，确保悬停中提供的信息也能通过聚焦或点按取得。'],
    avoid: '把同一个计时器套在所有交互上，导致同组提示反复等待，或光标还没到达浮层就关闭。',
    related: ['cascade-safe-zone','overlay-choice','motion-easing']
  },
  {
    id: 'overlay-positioning', topic: 'components', title: '浮层避让', english: 'Overlay collision handling', category: 'technique', visual: 'cascade', source: 's026',
    tags: ['菜单','提示框','浮层定位','滚动','视窗'],
    summary: '按钮靠近屏幕边缘时，让菜单换到有空间的一侧；两侧都放不下时，让菜单内部滚动。',
    definition: '列表最后一行的菜单向下打开，可能只剩一行可见。定位时先量触发按钮四周的可用空间，还要扣除固定顶栏和底栏占用的高度。菜单翻到上方后，提示箭头也要重新指向触发位置。',
    when: '检查长菜单、靠边的工具提示，以及窄屏上带固定操作行的弹窗时。',
    steps: ['在列表最后一行打开菜单。下方空间不足时翻到上方，再检查菜单和触发器之间的距离。','上下都放不下时给菜单留出屏幕边距，限制容器高度并允许内部滚动。','把弹窗正文换成长内容，确认标题和底部操作始终可见。滚动页面、调整窗口尺寸，再检查提示框是否被固定栏盖住。'],
    avoid: '只提高浮层的层级。位置已经超出屏幕时，再高的层级也看不到最后一项。',
    related: ['overlay-choice','hover-timing','cascade-safe-zone']
  },
  {
    id: 'visual-reference-rating', topic: 'visual', title: '视觉参考评分', english: 'Rating visual references', category: 'technique', visual: 'optical', source: 'ratedReferences',
    tags: ['视觉方向','图标','设计沟通','参考图'],
    summary: '给参考图打分时写下喜欢哪一处，把笼统的风格偏好变成可讨论的设计选择。',
    definition: '两个客户都喜欢同一枚图标，一个看重轮廓，另一个看重材质。Kubai 接图标委托时，请客户给喜欢的参考打 1–5 星并写理由，再从重复出现的理由里找方向。',
    when: '新项目开始时，团队对“简洁”“有质感”等词有不同理解，需要先对齐视觉方向。',
    steps: ['让参与者各自挑几张参考，为每张打分并圈出影响判断的细节。','把理由按颜色、轮廓、排版或材质放在一起，找出多次出现的偏好。','用这些偏好做一版小样，再请对方对照参考说明哪些值得保留。'],
    avoid: '只算平均分。两张同分的参考可能受欢迎的原因完全不同。',
    related: ['icon-simplification','skeuomorphism']
  },
  {
    id: 'entrance-motion', topic: 'motion', title: '元素入场动效', english: 'Entrance motion', category: 'technique', visual: 'continuity', source: 's027', secondarySources: ['motionReading'],
    tags: ['菜单','回弹','展开','工具栏','入场'],
    summary: '菜单从按钮一侧展开，先看清内容，再让轮廓轻轻回落到位。',
    definition: '入场动效交代新内容从哪里来，以及它和原界面是什么关系。菜单可以从触发按钮处展开；工具栏可以先撑开容器，再让内部操作依次出现。容器与内容的起点稍有先后，人眼就能跟上展开的方向。',
    when: '调整菜单、资料卡、弹窗或工具栏首次出现的瞬间时。',
    steps: ['先找到触发位置。菜单在按钮下方打开，就把变形原点放在靠近按钮的上缘；翻到上方时同步调整。','让透明度先完成，轮廓再减速到位。小菜单可以略微回弹，大面板减小幅度，文字要尽早可读。','有前后层级时，让背景轻微退后并停稳。用减少动态效果模式再试一次，确保内容仍立即可操作。'],
    avoid: '让背景和新弹出的面板一起弹动，或让用户等整段动画结束才能点选。',
    related: ['motion-easing','continuity','overlay-positioning']
  },
  {
    id: 'brand-moodboard', topic: 'visual', title: '品牌氛围板', english: 'Brand moodboard', category: 'technique', visual: 'holo', source: 'shaderMoodboard',
    tags: ['品牌','参考图','Figma','着色器','视觉方向'],
    summary: '把同一张素材做成几种处理版本，让团队能具体比较想要的品牌气质。',
    definition: '氛围板用一组画面讨论颜色、纹理和光感。Kubai 的做法是先选照片，再用 Figma 的着色器调节效果，例如改变动态模糊，让几种视觉方向可以并排比较。',
    when: '尚未选定视觉风格，需要用少量素材和团队讨论方向时。',
    steps: ['选一张和产品主题有关的照片，保留原图作参照。','复制成几版，固定构图，每次优先改变一个参数，例如模糊的方向或强度。','把代表性的版本并排放好，记录哪种处理符合品牌，以及它在什么位置适用。'],
    avoid: '每个版本同时更换照片、配色和效果，导致团队说不清喜欢的究竟是哪一项。',
    related: ['visual-reference-rating','blurred-color-gradient']
  },
  {
    id: 'layout-shift', topic: 'layout', title: '布局偏移', english: 'Layout shift', category: 'guideline', visual: 'alignment', source: 's028', secondarySources: ['fixedActions'],
    tags: ['布局稳定性','加载','数字','表单'],
    summary: '图片加载、按钮提交或表单报错时，让用户正在读的内容和准备点击的控件留在原位。',
    definition: '布局偏移指已经显示的元素意外换了位置。例如商品图载入时撑高卡片，原本在指尖下的购买按钮就会向下跳。',
    when: '测试慢网加载、切换选项或连续提交表单时，发现附近的文字或操作目标跳动。',
    steps: ['给媒体容器设定宽高比，让封面和最终内容占用同一块空间。','提交时锁住按钮当时的宽度。输入框下的提示与报错共用一行，换文案时保住行高。','计数使用等宽数字，跨位数时预留宽度并右对齐。逐个切换导航项，检查加粗是否挤动相邻文字。'],
    avoid: '只在加载完成的静态页面上验收。用慢网、校验失败和数字从 99 变为 100 等状态复查。',
    related: ['loading-states','alignment','continuity']
  },
  {
    id: 'semantic-truncation', topic: 'layout', title: '按语义截断文本', english: 'Semantic text truncation', category: 'technique', visual: 'alignment', source: 'truncate', secondarySources: ['s029'],
    tags: ['省略号','表格','文件名','长文本'],
    summary: '一列名称放不下时，保留能让人认出每一项的部分。',
    definition: '截断的位置取决于用户靠什么区分内容。会话标题通常靠开头辨认，文件名可能要同时看开头和扩展名，连续编号则往往只差最后几位。',
    when: '表格、侧栏或文件列表空间有限，默认省略末尾会让多项看起来完全相同时。',
    steps: ['把相邻几项放在一起，找出重复部分和真正有区别的字符。','按字段选择省略位置。例如同一系列的第 004 和 005 集，可以在列标题交代系列名，行内突出编号。','缩窄窗口并检查重名情况。让用户能查看、复制完整值，读屏也能读到全称。'],
    avoid: '统一截掉固定数量的字符。两个路径可能连文件名都相同，这时还要保留能区分它们的目录。',
    related: ['alignment','progressive-disclosure','layout-shift']
  },
  {
    id: 'parallel-design', topic: 'visual', title: '多方案并行设计', english: 'Parallel design', category: 'technique', visual: 'optical', source: 'parallelDesign', secondarySources: ['landingVariants'],
    tags: ['首页','方案对比','线框图','视觉方向'],
    summary: '让几版首页展示同一组真实内容，并排比较用户先看到什么、下一步能做什么。',
    definition: '并行设计是在选定方向前，同时尝试几种不同的布局。伊恩用同一趟航班的登机信息做了三版首页，选定一版后才把它的视觉规则带到航路和客舱页面。',
    when: '新应用还没定下首页结构，团队对哪条信息最重要、主视觉该占多大有分歧时。',
    steps: ['写下用户打开页面要回答的问题，例如登机口在哪、还有多久登机。固定数据和屏幕尺寸。','并排做几版草图，分别突出时间、地点或行程。让同事逐版找登机口，记录哪里需要停下来找。','选定结构后放大检查图标边缘和间距，再用同一套样式做第二屏，验证它能否容纳不同内容。伊恩的八段提示词可按进度逐段使用。'],
    avoid: '每版都换文案和数据，最后很难判断是布局更清楚，还是那一版恰好内容更少。',
    related: ['brand-moodboard','visual-reference-rating','alignment']
  },
  {
    id: 'vector-extrusion', topic: 'visual', title: '矢量挤出与贴图', english: 'Vector extrusion and texture mapping', category: 'technique', visual: 'skeuo', source: 'vectorDepth',
    tags: ['Figma','立体图形','贴图','矢量'],
    summary: '给平面轮廓拉出厚度，再把图案贴到对应的面上。',
    definition: '挤出决定物体有多厚，贴图决定表面显示什么。Rancho 用 Simple 3D 演示了如何调整形体、放置图案，并把结果作为矢量图形放回 Figma。',
    when: '需要给包装、徽章或产品插图做立体效果，还要在设计稿里继续调整图形时。',
    steps: ['从简单轮廓开始，拉出厚度，调整角度直到正面和侧面都能辨认。','将标识贴到目标面上，检查图案方向和边缘裁切。','输出矢量图后缩到实际使用尺寸，检查文字和窄边是否仍然清楚。'],
    avoid: '让正面和侧面的图案保持相同朝向，破坏物体的透视关系。',
    prompt: '为这个产品标识设计一枚立体徽章。保留正面轮廓和文字，给侧面少量厚度，让图案沿所在面的透视方向排列。提供可编辑的矢量图，并检查缩小后的辨识度。',
    related: ['skeuomorphism','icon-simplification']
  },
  {
    id: 'game-navigation', topic: 'components', title: '游戏化导航', english: 'Game-inspired navigation', category: 'technique', visual: 'stack', source: 'gameNav',
    tags: ['首页','导航','角色','卡牌'],
    summary: '把选择工具做成选角色，让每张卡片代表一个明确的去处。',
    definition: '游戏化导航借用选角色或选关的操作方式。比如在工具集合页里，画笔角色可以代表绘图，剪刀角色代表裁剪，用户点选后直接进入对应工具。',
    when: '首页只有几个主要入口，希望用户一眼看出有哪些选择，也愿意逐个探索时。',
    steps: ['列出主要任务，为每个任务选一个能体现用途的角色或物件。','卡片上保留工具名称，让整张卡片都能打开对应页面。','用键盘和手机各走一遍，确认焦点清楚，触屏用户也能直接看到名称。'],
    avoid: '只写角色名，把实际功能藏在悬停说明里，让用户逐个猜入口。',
    related: ['progressive-disclosure','semantic-components','book-reveal']
  },
  {
    id: 'content-overflow', topic: 'layout', title: '内容溢出处理', english: 'Content overflow', category: 'technique', visual: 'alignment', source: 's029',
    tags: ['响应式布局','文本截断','滚动提示','工具提示','窄屏'],
    summary: '一行放不下时，先判断用户需要读全、区分各项，还是只要知道后面还有内容。',
    definition: '内容溢出指文字或控件超出了容器能显示的范围。比如订单列表变窄时，金额要完整显示，订单号可以省略重复前缀，一排筛选项则可以横向滚动。',
    when: '换成长文件名、其他语言或窄屏后，列表难以区分、工具栏挤成两行，或用户找不到后面的选项时。',
    steps: ['先保留金额等必须读全的信息。对照相邻项目，找出名称中能省略的重复部分。','横向列表还有内容时，在对应边缘加渐隐或滚动箭头。到达末端就撤掉该侧提示。','只有文字被截断时才补充全文提示。同组提示之间切换可直接显示，触屏也要能查看全文。','空间仍然不足时，把熟悉的次要动作缩成图标，保留可访问名称，再用最长文案复查。'],
    avoid: '给所有字段统一加省略号，或把完整信息藏在只能用鼠标触发的提示里。',
    related: ['semantic-truncation','hover-timing','layout-shift']
  },
  {
    id: 'app-icon-design', topic: 'visual', title: '应用启动图标', english: 'App launcher icon', category: 'technique', visual: 'optical', source: 'launcherIcon', secondarySources: ['brandIcons','soundscapesIcon','anorha','cromma','rockshot','vitro','moleIcon'],
    tags: ['App 图标','品牌识别','构图','深色模式','Icon Composer'],
    summary: '把图标放回手机主屏，检查用户能否从一排应用中认出它。',
    definition: '启动图标是用户打开应用时寻找的视觉标记。它可以沿用品牌符号，也可以用角色或物件表达产品特点。画面里有多个元素时，要让其中一个先被看见。',
    when: '准备发布应用、把品牌标识改成桌面图标，或需要适配深色和单色外观时。',
    steps: ['选一个容易辨认的主体，分别试居中、放大和从边角探出的构图。','把几版缩到主屏尺寸，与常用应用并排看。先检查轮廓，再决定保留哪些纹理。','对照背景调整投影颜色。例如浅黄色背景可以试橙色阴影。','在深色、浅色和单色外观下分别预览，确认裁切和明暗变化后仍能辨认主体。'],
    avoid: '让多个元素一样大、一样亮，或只在放大的画板上判断细节。',
    related: ['icon-simplification','brand-moodboard','liquid-glass']
  },
  {
    id: 'particle-slider', topic: 'components', title: '粒子滑块', english: 'Particle slider', category: 'technique', visual: 'tactile', source: 'particleSlider',
    tags: ['滑杆','拖动','档位','粒子动效','操作反馈'],
    summary: '拖动滑块时，让粒子跟着散开、聚拢，帮助用户感知档位变化。',
    definition: '滑块的位置表示当前值，粒子负责表现变化过程。zadriel 的示例把圆形滑块拆成粒子，移动时沿轨道散开，到达新位置后重新聚成圆形。',
    when: '调节强度、用量或效果等级，希望拖动过程有明显反馈，同时需要看清最终值时。',
    steps: ['先让普通滑块支持拖动、点击和键盘调节，显示当前档位。','让粒子跟随滑块的实际位置，快速反向拖动时也能立即跟上。','停下后让粒子聚回滑块。开启减少动态效果时，直接移动滑块并更新数值。'],
    avoid: '让用户等粒子聚拢后才能继续操作，或让粒子盖住刻度。',
    prompt: '为现有强度滑块加入粒子反馈。滑块和数值随输入即时更新，拖动时少量粒子向外散开，停下后聚回当前位置。保留键盘操作和可访问名称，开启减少动态效果时关闭粒子。',
    related: ['tactile-buttons','drag-feedback','motion-easing']
  },
  {
    id: 'visual-metaphor', topic: 'visual', title: '视觉隐喻', english: 'Visual metaphor', category: 'technique', visual: 'holo', source: 'energyMetaphor', secondarySources: ['anorha','languageTrip'],
    tags: ['品牌','视觉方向','渐变','动效'],
    summary: '选一个熟悉的概念，用它决定产品的颜色、形状和动作。',
    definition: '视觉隐喻借用人们熟悉的事物来表达抽象感受。Google Design 用「能量」表现智能，让标志中的光感、渐变和响应操作的动作传递同一种感觉。Anorha 则把电商包裹画成带叶片的种子，用随风传播表现商品分发到多个渠道。',
    when: '团队能说出想传达的感受，但在做图标、等待状态和页面动效时，各自选了不同的表达方式。',
    steps: ['写下产品想让人感受到什么，再选一个能让人联想到这种感受的事物。','把它拆成看得见的特征。例如光可以聚拢、扩散、变亮，分别试在选中、展开和响应输入上。','把静态图标、加载过程和完成状态并排检查，保留能帮助用户理解状态的特征。'],
    avoid: '给所有元素套上同一种发光效果，让用户分不清哪个状态发生了变化。',
    prompt: '从产品想传达的感受出发，提出两个视觉隐喻。分别说明它们会怎样影响形状、颜色和动作，用同一个输入框的空闲、处理中、完成三个状态演示。保证静止时也能区分状态。',
    related: ['brand-moodboard','parallel-design','skeuomorphism']
  },
  {
    id: 'control-hover', topic: 'components', title: '控件悬停联动', english: 'Parent hover trigger', category: 'technique', visual: 'semantic', source: 'autoHover', secondarySources: ['projectWall'],
    tags: ['图标动效','按钮','悬停','菜单'],
    summary: '鼠标移到按钮的文字或留白上，旁边的图标也能播放动效。',
    definition: '把图标的播放条件绑定到所属控件。比如一整行都能打开文件夹，光标进入这一行时，文件夹图标就可以展开。移到同一行的文字上时，动画继续播放。Kubai Icons 的项目墙把联动范围扩展到了整组图标。悬停项目标志时，该项目使用的图标会亮起，并切换到对应风格。',
    when: '按钮、链接或菜单项里有小图标，用户常把鼠标移到文字上操作时。',
    steps: ['找到真正接收点击的控件，让它负责触发动效。','使用 Kubai Icons 时可设置 trigger="auto"，让图标寻找最近的按钮、链接或菜单项。','测试从图标移到文字、移出控件和禁用三种情况，检查动画是否重复触发。'],
    avoid: '把触发范围扩大到整个工具栏，导致多个无关图标一起播放。',
    related: ['icon-states','hover-timing','tactile-buttons']
  },
  {
    id: 'bottom-sheet', topic: 'components', title: '底部抽屉', english: 'Bottom sheet', category: 'term', visual: 'stack', source: 'drawer', secondarySources: ['mobileDrawer'],
    tags: ['移动端','弹窗','Safari','安全区'],
    summary: '从屏幕底部展开临时面板，让用户在当前页面完成选择。',
    definition: '底部抽屉贴近屏幕下边缘，适合放筛选、分享或少量设置。桌面上的居中弹窗可以在手机上改用这种形式。SkyWT 的案例展示了抽屉与屏幕圆角、浏览器工具栏的衔接。',
    when: '用户需要短暂调整选项，完成后还要接着浏览原页面时。',
    steps: ['把标题、关闭入口和主要操作放在容易找到的位置。','内容变长时让面板内部滚动，给底部操作留出安全区。','在真机上切换横竖屏、展开浏览器工具栏并唤起键盘，检查最后一项能否触达。'],
    avoid: '只能下滑关闭，或让底部确认按钮被键盘遮住。',
    prompt: '把现有筛选弹窗适配为手机底部抽屉，沿用筛选状态。提供明确的关闭按钮，处理长列表、屏幕安全区和软键盘遮挡。关闭后恢复触发按钮的焦点和页面滚动位置。',
    related: ['mobile-web-adaptation','overlay-choice','overlay-positioning']
  },
  {
    id: 'onboarding-flow', topic: 'components', title: '首次使用引导', english: 'User onboarding flow', category: 'technique', visual: 'wiki', source: 'onboardingFlow', secondarySources: ['legoFlow'],
    tags: ['新手引导','产品价值','首次体验','Onboarding'],
    summary: '从用户想解决的问题开场，尽早让他们看到产品能做到什么。',
    definition: '首次使用引导帮助新用户决定下一步。diff.w 的案例先提出问题，再解释解决方法、展示核心功能，最后介绍付费选项。',
    when: '新用户打开应用后，还不清楚该从哪里开始，或注册前需要了解产品价值时。',
    steps: ['用一句用户熟悉的话描述问题。','用一项具体操作展示结果，把不影响首次体验的问题留到以后。','让最后一步通向刚演示的任务。若涉及订阅，说明哪些能力需要付费。'],
    avoid: '一开始就收集大量信息，却迟迟没有展示这些信息会怎样改善体验。',
    related: ['onboarding-preview','empty-states','progressive-disclosure']
  },
  {
    id: 'global-search', topic: 'components', title: '全局搜索', english: 'Global search', category: 'term', visual: 'wiki', source: 'globalSearch',
    tags: ['站内搜索','快捷键','浮层','导航'],
    summary: '用户在任意页面都能打开同一个搜索框，直接找到其他栏目里的内容。',
    definition: '全局搜索的范围覆盖整个产品。枯白在教程站中使用浮动输入框，桌面端可以用快捷键唤起，手机端单独适配。',
    when: '内容分散在多个栏目，用户知道关键词，却记不清目标在哪一层时。',
    steps: ['让各页的搜索入口位置一致，并提供键盘快捷键。','结果显示标题和所属栏目，帮助用户区分同名内容。','在手机上检查键盘弹出后的可用高度。关闭搜索时回到原来的阅读位置。'],
    avoid: '让当前栏目的筛选条件悄悄缩小全站搜索范围。',
    prompt: '为现有站点增加全局搜索。所有页面共用一个入口和索引，支持快捷键、键盘选择和触屏操作。结果展示标题与栏目，关闭后恢复焦点和滚动位置。',
    related: ['wiki-navigation','overlay-choice','empty-states']
  },
  {
    id: 'demo-soundtrack', topic: 'feedback', title: '演示视频配乐与交互音效', english: 'UI demo sound design', category: 'technique', visual: 'continuity', source: 'demoSound', secondarySources: ['clickSound'],
    tags: ['产品演示','音画同步','点击音效','背景音乐','录屏'],
    summary: '让点击、展开和完成提示各有声音，观众就能听出一次操作从哪里开始、何时生效。',
    definition: '背景音乐贯穿整段演示，短音效标记具体动作。打开视频声音，留意同一次操作里的两个时刻。按下按钮的声音对应输入，完成提示音对应结果。两者之间的间隔也能让人听出等待时间。',
    when: '制作产品介绍、功能演示或操作教程，画面中有连续点击、面板切换或不容易察觉的状态变化时。',
    steps: ['先静音看一遍，记下哪些操作容易错过。有动画源码就读取时间线，只有录屏就逐帧标记。','给同类动作分配一致的短音效。例如面板展开用滑动声，复制成功用提示音。让声音对准画面发生变化的那一帧。','加入背景音乐后再听一遍，检查关键提示是否清楚。需要循环播放时，连看两遍检查首尾衔接。'],
    avoid: '为了迎合音乐节拍而挪动点击声，或给每次鼠标移动都加音效，盖住真正需要注意的结果。',
    related: ['motion-easing','continuity','bento-grid']
  },
  {
    id: 'streaming-text', topic: 'motion', title: '流式文字入场', english: 'Streaming text reveal', category: 'technique', visual: 'type', source: 's030',
    tags: ['AI 对话','逐词显示','文字动效','缓冲'],
    summary: '把分批收到的文字先存起来，再按阅读节奏逐词或逐句显示。',
    definition: '模型有时只返回几个字，有时一次发来一整段。把接收和显示分开，就能在网络短暂停顿时继续显示已有文字，也能避免大段内容突然挤进页面。',
    when: '聊天回复忽快忽慢，或者生成长文时读者很容易跟丢位置。',
    steps: ['将新文字放进缓冲区。积压变多时逐渐加速，生成结束后尽快显示余下内容。','日常对话可以逐词显示，摘要可以等一句完整再出现。代码要保留缩进和换行。','模拟网络停顿、突然收到长段落和用户中途停止，检查有没有漏字、重复或滚动跳跃。'],
    avoid: '给每个字都加固定延时，让用户等动画播完才能读到已经生成的答案。',
    related: ['entrance-motion','layout-shift','loading-states']
  },
  {
    id: 'agent-loaders', topic: 'feedback', title: '智能体状态动效', english: 'Agent state animation', category: 'technique', visual: 'loading', source: 's031',
    tags: ['AI Agent','加载动画','数学曲线','等待确认'],
    summary: '让同一个图形随任务进度改变形状和速度，区分思考、执行和等待确认。',
    definition: '枯白用玫瑰线表现智能体的状态。思考时是三瓣，调用工具时变成五瓣并加速旋转，等用户确认时变为四瓣、放慢速度。',
    when: '任务包含多个阶段，用户需要知道系统仍在工作，还是轮到自己操作。',
    steps: ['先给每种真实状态配上简短文字，等待确认时同时显示操作按钮。','为每种状态指定曲线形状和速度。沿两条曲线的弧长均匀取相同数量的点，让对应点连续移动。','测试快速切换和中途取消。开启减少动态效果时，保留静态图形和状态文字。'],
    avoid: '只靠旋转速度提示用户需要确认，导致用户一直等待。',
    related: ['loading-states','dot-grid-loading','motion-easing']
  },
  {
    id: 'motion-tuning', topic: 'motion', title: '动效参数调试', english: 'Motion tuning', category: 'technique', visual: 'type', source: 'motionTuning',
    tags: ['滑块','参数化','实时预览','调试面板'],
    summary: '把动效里的数字做成滑块，边调边看，找出哪里让动作显得迟钝。',
    definition: '以流式文字为例，下一批字出现得晚，和每个字花很久才变清晰，都会让人觉得慢。分别调整出字间隔和淡入时长，就能看出是哪一项拖慢了阅读。',
    when: '你能感觉到动画不自然，却说不清该改速度、距离还是缓动曲线。',
    steps: ['选一段可以重复播放的内容，记下当前参数。','在开发环境里给每个参数加一个带单位的滑块。每次只改一项，用同一段内容重播。','对比原值和新值，再用长短不同的内容复测。把选定的数值写回组件配置。'],
    avoid: '同时改动好几个参数，最后连自己也无法复现最满意的那次预览。',
    related: ['streaming-text','motion-easing','entrance-motion']
  },
  {
    id: 'touch-gestures', topic: 'components', title: '触控手势与反馈', english: 'Touch gestures and feedback', category: 'term', visual: 'drag', source: 'gestureNames',
    tags: ['侧滑操作','下拉刷新','长按','双指缩放','边界回弹','滑动关闭'],
    summary: '同样是滑动手指，在列表行上可以露出操作，在照片预览里可以关闭大图。',
    definition: '演示里的六种交互可以按目标区分。侧滑操作（Swipe Actions）和长按（Long Press）用来调出选项。下拉刷新（Pull to Refresh）请求新内容。双指缩放（Pinch to Zoom）改变查看比例，滑动关闭（Swipe to Dismiss）退出预览。边界回弹（Rubber Banding）则是滚动到尽头后继续拖动时的阻力反馈。',
    when: '给移动端列表或图片预览加手势，需要说清楚手指移动时和松手后各发生什么。',
    steps: ['先指定手势在哪个区域生效。例如只有列表到顶后继续下拉，才进入刷新准备状态。','说明拖动时的反馈和松手条件。拉过阈值再松手才刷新，否则让列表回到原位。','测试斜向滑动和中途取消。给隐藏操作保留可点击的菜单入口。'],
    avoid: '把回弹当成刷新成功的信号，或让轻微的横向偏移打断上下滚动。',
    prompt: '检查移动端列表的侧滑操作与下拉刷新。说明触发区域、方向判断、松手阈值和取消方式，并为无法使用手势的人保留按钮入口。',
    related: ['drag-feedback','bottom-sheet','onboarding-flow']
  },
  {
    id: 'scrollbars', topic: 'components', title: '滚动条设计', english: 'Scrollbar design', category: 'technique', visual: 'drag', source: 's032',
    tags: ['侧栏','横向滚动','滑块','搜索标记','对话导航'],
    summary: '让用户一眼看出滚到了哪里，也能从滚动条直接跳到某条搜索结果。',
    definition: '轨道代表整段内容，滑块表示当前能看到的范围。长对话还可以在轨道上标出每轮提问或搜索命中的位置。用户把指针停在标记上就能预览上下文，点击后跳到原文。',
    when: '侧栏菜单很长、宽表格必须滚到底才能横向拖动，或用户经常要在对话里找回前面的内容。',
    steps: ['先保留系统的滚动行为和显示偏好。自定义滚动条出现时，检查旁边的文字是否被挤到下一行。','指针靠近时加宽滑块并显示轨道，拖动时加深滑块颜色。给短菜单的滑块设置长度上下限，既方便抓取，也留出移动空间。','把宽表格的横向滚动条放在可见区域底部。长对话按内容位置添加标记，检查窗口缩放和图片加载后点击还能否跳到正确段落。'],
    avoid: '为了让界面更干净而隐藏所有滚动提示，或让只有鼠标悬停才能发现的标记成为唯一的导航入口。',
    related: ['content-overflow','global-search','drag-feedback']
  },
  {
    id: 'type-style-transfer', topic: 'visual', title: '字形风格迁移', english: 'Font style transfer', category: 'technique', visual: 'type', source: 'mixfont',
    tags: ['字体设计','标题字','参考图','Mixfont'],
    summary: '从参考图提取笔画特征，用在另一组文字上，让新标题保留原来的视觉风格。',
    definition: '演示里，英文样字的空心轮廓和立体侧面出现在了「春风拂面」这组汉字上。换成手写体参考图后，同一组字又呈现出倾斜、连笔的效果。',
    when: '做活动页标题或海报时，已有喜欢的字样，需要换成自己的文案。',
    steps: ['选一张笔画清楚、背景简单且有权使用的参考图，先找出最有辨识度的特征。','用实际标题做小样，同时放入笔画疏密不同的字，检查描边和投影有没有堵住字内空隙。','放回手机页面看最终尺寸。逐字校对，留意缺笔、错字和标点位置。'],
    avoid: '只看几个大字的效果就把生成结果当作完整字库，直接用于小字号正文。',
    prompt: '参考我提供的字样，为活动标题生成一组字形。保留笔画粗细、转角和投影方向，优先保证每个汉字的结构正确。分别展示原尺寸和手机端实际大小的效果。',
    related: ['typography-scale','mixed-typesetting','brand-moodboard']
  },
  {
    id: 'crowded-layouts', topic: 'layout', title: '复杂信息布局', english: 'Information grouping and hierarchy', category: 'technique', visual: 'alignment', source: 's033', secondarySources: ['reduceNesting'],
    tags: ['信息层级','分组','任务卡片','信息密度'],
    summary: '让用户扫一眼任务卡片，就知道谁负责、进展如何、下一步能做什么。',
    definition: '一张任务卡可以把标题放在左上、状态放在右上，负责人和截止日期并排放在下方。每张卡都沿用这套位置，读者就能沿着同一列比较状态，无需逐行找标签。如果卡片里还有一层层带边框的小卡片，试着合并同类字段，用留白区分各组。',
    when: '详情面板、看板或设置页里，字段和操作都齐全，用户却很难迅速找到目标。',
    steps: ['先用留白分组。边界仍不清楚时，再依次尝试分割线、底色和外框。把外框留给可以单独操作的对象。','固定同类信息的位置。拿三张不同内容的卡片并排检查，确保标题换行后状态仍然好找。','把经常一起看的短字段排成一组，长描述独占一行。','成员用头像组，完成比例用进度条，可修改的状态用选择器。把高频操作放在显眼处，低频操作收进菜单。'],
    avoid: '给每个字段都套一层边框，或让所有操作按钮同样醒目，逼着用户从头读到尾。',
    related: ['spacing-scale','alignment','semantic-components']
  },
  {
    id: 'proximity', topic: 'layout', title: '亲密性原则', english: 'Proximity', category: 'guideline', visual: 'spacing', source: 'proximity', secondarySources: ['spacingPrompt'],
    tags: ['格式塔','分组','间距','表单'],
    summary: '把相关元素放得更近，让用户看出一句说明属于哪个输入框。',
    definition: '人会自然地把距离近的元素看成一组。比如密码框下的格式说明，如果离下一个字段的标题更近，就容易被误读为下一项的要求。',
    when: '表单、设置页或卡片里，每一行都对齐了，读起来却分不清哪些内容属于同一组。',
    steps: ['按任务圈出需要一起看的内容，例如标签、输入框和校验提示。','先试着让组内相隔 8px、相邻字段相隔 16px，再按现有间距规范调整。','隐藏分隔线，换成长文案并触发错误提示，检查换行后还能否一眼看出归属。'],
    avoid: '把所有间隔都设成同一个值，让标签和上下两个输入框一样近。',
    related: ['spacing-scale','crowded-layouts','alignment']
  },
  {
    id: 'oil-pastel-icons', topic: 'visual', title: '油画棒风格图标', english: 'Oil pastel icons', category: 'style', visual: 'optical', source: 'pastel',
    tags: ['手绘','颗粒','笔触','图标风格'],
    summary: '用略有起伏的轮廓和断续的颗粒，保留油画棒划过纸面的笔触。',
    definition: '看示例里的咖啡杯。杯身只用几笔勾出，笔画边缘粗糙，颜色里透出细小的纸白。辨认杯子靠的是杯口、杯身和把手的比例。',
    when: '给食谱、手账或活动页画一组轻松的分类图标，希望它们看起来出自同一支笔。',
    steps: ['先用单色画出最容易识别的轮廓，在实际尺寸下检查。','给整套图标约定相近的笔宽、颗粒密度和色板，再让笔画转角和收尾略有变化。','把图标和标签并排预览。缩小后若把手或留白消失，先减少内部纹理。'],
    avoid: '给细小图形叠太多噪点，缩小后只剩一团色块。',
    prompt: '为我的分类画一套油画棒风格图标。使用同一套色板和相近的笔宽，让边缘带少量纸张颗粒，保留物体最容易辨认的轮廓。按实际展示尺寸排成一行检查。',
    related: ['icon-simplification','icon-states','app-icon-design']
  },
  {
    id: 'layered-wave-light', topic: 'motion', title: '分层波形光', english: 'Layered wave lighting', category: 'technique', visual: 'halo', source: 's034',
    tags: ['卡片','悬停','边缘光','像素抖动','高光'],
    summary: '指针移入卡片后，宽色带在底层缓慢移动，细亮点沿边缘掠过。',
    definition: '把光拆成几层，就能分别控制它们的宽度、速度和亮度。深色底光铺出范围，两种色相沿边缘交替出现，窄高光和白色亮边勾出轮廓。像素格的疏密随光强变化。',
    when: '想突出指针所在的功能卡片，同时让用户能读清卡片里的文字。',
    steps: ['先在卡片内部沿边缘铺一层宽而暗的底光，给文字留出低亮度区域。','分别调整色带和高光的移动速度。暂时关闭其他层，确认每层单独播放时没有跳变。','最后加白色边光和少量像素颗粒。测试快速移入移出、键盘聚焦和减少动态效果模式，保留静态焦点轮廓。'],
    avoid: '所有光层一起变亮，盖住文字，或让整排卡片同时闪动。',
    related: ['bento-grid','ordered-dither','control-hover']
  },
  {
    id: 'number-transitions', topic: 'motion', title: '数字变化动效', english: 'Number transitions', category: 'technique', visual: 'type', source: 's035',
    tags: ['逐位滚动','数值计数','上下滑动','弹跳','模糊切换','翻页','等宽数字'],
    summary: '购物车从 2 件加到 3 件，可以让数字向上滑。粉丝数从 9,999 变成 10K，整组切换更容易读懂。',
    definition: '先判断用户需要看清什么。余额变化时，只滚动发生变化的数位，让人看出涨跌。周报首次打开时，可以从零计数到目标值，让数字和进度条一起停下。切换日期后，从上次的数值开始过渡。',
    when: '用户需要确认操作已生效、比较数值变化，或关注倒计时的节奏。',
    steps: ['用户手动加减数量时，增加向上滑，减少向下滑，总价跟着同向变化。点赞时让图标和数字一起轻弹一次。','格式或单位变了，用短暂的模糊切换整组文字。大号倒计时可以模拟翻页钟，每秒只翻动变化的数字。','启用等宽数字，测试从 99 到 100 时旁边的按钮是否移位。每秒更新多次或用户偏好减少动态效果时，直接显示新值。'],
    avoid: '每次刷新都从零开始计数，或把小数点、货币符号和单位一起卷走，让用户难以比较前后的数值。',
    related: ['layout-shift','motion-tuning','motion-easing']
  },
  {
    id: 'sidebar-styles', topic: 'layout', title: '侧边栏布局', english: 'Sidebar layouts', category: 'technique', visual: 'wiki', source: 's036',
    tags: ['导航','分割式','悬浮式','内嵌式','折叠','移动端抽屉'],
    summary: '表格需要让出一列放导航，地图需要保持原位。先决定侧边栏收起时，主内容要不要跟着变宽。',
    definition: '分割式把导航和内容并排放在同一层，用细线隔开，常见于控制台。悬浮式把导航盖在画布上，收起后露出原位的地图或画布。内嵌式让导航留在背景上，列表和详情各占一张并排的内容卡片。',
    when: '设计桌面应用的主导航，或要在同一屏中兼顾导航、列表和详情。',
    steps: ['用一张真实页面测试展开和收起。表格可以多显示几列，地图上的目标则应留在原位。','让折叠按钮在两种状态下保持同一高度。打开详情空间不足时，先收起导航，再决定是否把详情切到单独页面。','在手机上优先保留几个高频入口，可用底部标签栏。其余导航按数量放进抽屉或全屏菜单，关闭后把焦点还给触发按钮。'],
    avoid: '直接把桌面三栏等比缩窄，导致用户打开详情后连列表标题也读不完整。',
    related: ['wiki-navigation','mobile-web-adaptation','layout-shift']
  },
  {
    id: 'paper-cut-illustration', topic: 'visual', title: '剪纸风格插画', english: 'Paper cut illustration', category: 'style', visual: 'optical', source: 'paperSnip',
    tags: ['剪纸','拼贴','色块','SVG','插画'],
    summary: '用几块像剪刀裁出的彩纸拼出物体，让小尺寸插画也有清晰的轮廓。',
    definition: '敦本的示例把日历拆成纸页、装订条和日期格。每一块都能单独辨认，边缘略有倾斜，前后的遮挡让画面有了厚度。',
    when: '想为活动卡片、新手引导或空状态画一套轻松的插画，又需要在手机上看清主题。',
    steps: ['挑一个容易辨认的物体，只画外轮廓，缩小后检查能否认出来。','用两三块对比明显的颜色区分前后层次。保留少量不规则切角，让边缘有手工裁切感。','整套插画共用一组颜色和相近的细节密度。把它们放回卡片里，检查标题和操作是否仍然醒目。'],
    avoid: '给每块色纸都加厚阴影和纹理，缩小后反而看不出物体的形状。',
    prompt: '为日历、信封和咖啡杯各画一幅剪纸风格的 SVG 小插画。用同一套色板，以大色块、轻微不规则的切角和前后遮挡表现物体。按卡片中的实际尺寸并排展示。',
    related: ['oil-pastel-icons','visual-metaphor','brand-moodboard']
  },
  {
    id: 'ui-audit', topic: 'system', title: '界面走查', english: 'UI audit', category: 'technique', visual: 'tokens', source: 'uiAudit',
    tags: ['项目接手','交互流程','设计变量','组件库','多语言'],
    summary: '接手现有应用时，先走完一条真实任务，再把反复出现的问题追到共用组件和设计变量。',
    definition: '例如在手机上切到英文后，订单页和设置页的保存按钮都被截断。先看两处是否共用按钮组件，再判断是组件宽度、外层布局还是文案造成的。原帖截图列出了一次项目改造的具体要求，下方摘录其中可复用的段落，并保留截图中的拼写。',
    when: '准备改造已有应用，希望分清哪些问题只影响一个页面，哪些需要在整个项目里统一解决。',
    steps: ['选一条关键流程，记录每一步的入口、反馈、失败状态和返回方式。','把问题按页面、共用组件和全局变量分组，标出影响范围。先解决阻碍用户完成任务的问题。','在同一条流程上复测窄屏、深色模式和不同语言，确认修复没有破坏其他页面。'],
    avoid: '把示例里的库和尺寸直接当成项目要求。先了解已有技术栈，能在现有组件上修复的问题就优先复用。',
    related: ['design-tokens','semantic-components','mobile-web-adaptation']
  },
  {
    id: 'variable-icons', topic: 'visual', title: '可变图标', english: 'Variable icons', category: 'technique', visual: 'optical', source: 'variableIcons',
    tags: ['线性图标','圆角','曲率','线帽','光学校正'],
    summary: '用一个参数让整套图标从圆润过渡到锐利，同时保持不同图标看起来大小相近。',
    definition: '观察信封和锁。信封主要靠外框转角表达圆润程度，锁还要调整锁梁的曲线和开口。Kubai Icons 的演示把圆角、曲率、间距和线条端点联动起来，让不同结构的图标一起改变风格。',
    when: '同一套图标要适配多个品牌主题，或图标的转角与周围按钮、输入框的风格不协调。',
    steps: ['挑出矩形、弧线和开放线段各占主导的图标，先比较最圆和最锐两种状态。','在中间档检查笔画是否挤在一起，端点是否伸得过长。必要时分别补偿间距和曲率。','放回工具栏，按实际尺寸比较视觉重量。原帖视频中的命令演示锐利档，第二条来源链接给出了在线试用入口。'],
    avoid: '把所有路径的圆角设成同一个值，导致小图标的孔洞被挤掉，或者线头互相接触。',
    related: ['optical-alignment','icon-states','icon-simplification']
  },
  {
    id: 'avatar-picker', topic: 'components', title: '默认头像选择器', english: 'Avatar picker', category: 'technique', visual: 'optical', source: 'colorAvatar',
    tags: ['个人资料','几何图形','配色','随机组合','占位头像'],
    summary: '给不想上传照片的用户一组彩色图案，让他们挑一个容易认出的头像。',
    definition: '在 @aaandeverything 的演示里，圆形底色搭配阶梯、花朵或点阵等图案。用户可以换一批组合，选中一枚后再保存。即使两个人名字的首字母相同，也能靠图案区分。',
    when: '团队成员、评论作者或协作光标经常显示相同的默认头像。',
    steps: ['先准备一小组轮廓差异明显的图形，在实际列表尺寸下检查前景和底色的对比。','为新用户分配稳定的初始头像。换一批时保留当前选择，避免用户找不到上一枚喜欢的图案。','用外圈或勾号标出选中项，支持键盘选择。保存后同步更新列表和个人资料，取消时保留原头像。'],
    avoid: '每次渲染都随机换头像，或只用颜色区分选项，让用户难以认出同一个人。',
    prompt: '为个人资料页设计一个几何头像选择器。组合轮廓清楚的图形和高对比配色，支持换一批、预览、取消和保存。用键盘也能选中并确认，刷新后保持已保存的头像。',
    related: ['choice-controls','icon-states','icon-simplification']
  },
  {
    id: 'calendar-flip', topic: 'motion', title: '日历翻页动效', english: 'Calendar page flip', category: 'technique', visual: 'continuity', source: 'calendarFlip',
    tags: ['月份切换','台历','卷页','订阅管理','拟物'],
    summary: '切换月份时，让旧日历沿装订边翻起，露出下一页，再更新当月合计。',
    definition: 'Maksym Kunytsia 的订阅日历先放大月历，给翻页留出空间。旧页从下缘卷起，弯曲处的阴影扫过新页。新月份露出后，顶部金额跟着变化，日历缩回原位，下方列表重新出现。',
    when: '按月查看订阅、账单或计划，希望用户看出自己翻到了哪个月，以及哪些数字随之改变。',
    steps: ['固定顶部装订边，预先排好目标月份的日期和标记。用跨年和行数不同的月份检查位置。','让旧页的下缘向装订边卷起，阴影跟着弯曲处移动。月份标题、合计与列表始终使用同一份月份数据。','连续切换时以最后选中的月份为准。开启减少动态效果后直接换月，保留清楚的月份标题。'],
    avoid: '用户连点几个月份时仍逐页排队播放，或者新月份已显示，金额和列表却停留在上个月。',
    prompt: '给现有月历增加台历翻页效果。固定装订边，让旧页向上卷起并露出新页，确保月份、合计和列表一致。测试跨年、连续切换和减少动态效果模式。',
    related: ['number-transitions','continuity','book-reveal']
  }
];
