/**
 * 一伙人 · 结构化目录数据（v2.1）
 * ------------------------------------------------------------
 * 1. INTRO_DATA / HOME_DATA / SECTION_INTROS：首页与分板块导语
 * 2. MATERIAL_SECTIONS：教育素材与课程库（01-教育素材与课程库-v2.0.md + v2.1）
 * 3. NGO_SECTIONS & NGO_INDEX：教育 NGO 15 类图谱 + 附录（02-教育NGO机构目录-v2.1.md）
 * 4. YOUTH_SECTIONS：青年发展与学生组织目录（03-青年发展与学生组织目录-v2.1.md）
 * 5. SCHOOL_SECTIONS & SCHOOL_INDEX：创新学校目录 v2.0（05-创新学校目录-v2.0.md，已脱敏手机号）
 * 6. SPACE_SECTIONS：城市公共文化空间名录（城市公共文化空间名录.md，已脱敏手机号）
 * 7. ABOUT_DATA：关于本站（00-关于这件事情.md）
 */

const RESOURCE_META = {
  "siteName": "一伙人",
  "subtitle": "教育素材与课程 · 教育 NGO · 青年组织 · 寻找教育的更多可能 · 公共文化空间",
  "homeUrl": "https://yihuoren.junjie.live",
  "homeLabel": "返回一伙人社区"
};

const INTRO_DATA = {
  "title": "引言",
  "paragraphs": [
    "我是教育 NGO 的受益者。后来，我开始慢慢了解教育改革，关注教育里正在发生的事情。",
    "早年我关注过一个 wiki 网站——小石搭建的「第三教育工作室」（http://simple-education.org/）。我在那个网站上打开了很多视野。后来它停止更新，也下线了。我颇感遗憾。",
    "后来我才知道，第三教育工作室的内容，是照着「教育 NGO 在线」（http://edungo.org/ngo）的分类整理的。那个网站按工作领域，把教育 NGO 大致分成七类："
  ],
  "sevenCategories": [
    "公众倡导和政策影响",
    "多元教育资源开发和提供",
    "教育专业发展与技术支持",
    "志愿者组织",
    "公益学校",
    "特殊教育",
    "社会化学习组织"
  ],
  "afterParagraphs": [
    "这套分类，是 2009 年 11 月 27–28 日“应对变化：教育 NGO 的行动与思考”研讨会上，梁晓燕老师首次提出的。也是在那次会上，“社会化学习”随着教育大发现社区在中小学信息技术教育方面的探索被介绍，第一次被教育 NGO 领域认知。",
    "网站后来停止更新。2013 年和 2017 年的教育公益组织双年会，又对分类做了补充。所以现在，机构目录我是按 2017 年补充后的分类来整理的。",
    "另一条线：ABC 美好社会咨询社在《2022 中国教育公益议题扫描报告》里，按“儿童需求”列出了 14 个关键教育需求议题。我搜集到的那些好的课程资源，就按这套议题整理。"
  ]
};

const HOME_DATA = {
  "title": "一伙人",
  "paragraphs": [
    "**一个持续搜集、整理和分享有价值信息的开放项目。**",
    "我们对这个世界保持好奇，也相信有很多值得了解、值得参与、值得分享的事情，散落在不同的领域和角落。",
    "于是，我们开始主动搜集和整理那些分散的信息：有意思的组织与项目、多元的学校与教育实践、支持青年成长的机会、连接人与社区的公共文化空间，以及值得探索的课程、知识与学习资源。",
    "我们希望通过持续的发现、筛选和分享，让这些信息更容易被看见、找到和使用，也为更多人的学习、成长、探索与行动提供一些参考。",
    "这里没有预设的边界，也不打算给世界提供标准答案。",
    "**保持好奇，持续发现，和一伙人一起探索更多可能。**"
  ],
  "cards": [
    {
      "library": "material",
      "icon": "📚",
      "title": "教育素材与课程库",
      "badge": "v2.0/v2.1 · 学生 · 家长 · 教师 · 社会 + 视野工具",
      "accentBg": "#f2fff9",
      "borderColor": "#a7f3d0",
      "summary": "围绕「面向学生（孩子需要什么？）、面向家长（家庭如何支持教育？）、面向教师（如何开展教育？）、面向社会（社会如何参与教育？）」四个主要视角组织课程与素材，并单设「教育视野与方法工具」独立板块。",
      "tags": [
        "学生14项需求",
        "家庭·学校·社会",
        "教育视野与方法工具"
      ],
      "cta": "进入素材与课程库 →"
    },
    {
      "library": "ngo",
      "icon": "🏛️",
      "title": "教育 NGO 机构目录",
      "badge": "v2.1 · 15 类图谱 + 公众号",
      "accentBg": "#f2f8ff",
      "borderColor": "#bae6fd",
      "summary": "沿用 2009 年梁晓燕老师首倡七类、经 2013/2017 年教育公益双年会补充至 15 类的分类图谱，汇总国内教育公益组织、阅读推广、支教助学、全纳特教与研究支持机构，并标注核查到的官网与公众号。",
      "tags": [
        "15 类图谱式归类",
        "机构总索引反查",
        "附公众号与快照"
      ],
      "cta": "进入教育 NGO 目录 →"
    },
    {
      "library": "youth",
      "icon": "🧑‍🎓",
      "title": "青年发展与学生组织目录",
      "badge": "v2.1 · 2 大板块 + 公众号",
      "accentBg": "#faf5ff",
      "borderColor": "#e9d5ff",
      "summary": "为了让青年与在校学生找到更多实践和成长通道，调研汇总国内外青年论坛、国际交流项目、创客空间、开源技术社区以及高校和地方青年自组织，并补充核查后的公众号入口。",
      "tags": [
        "国际青年项目",
        "创客与开源社区",
        "附公众号与快照"
      ],
      "cta": "进入青年组织目录 →"
    },
    {
      "library": "schools",
      "icon": "🏫",
      "title": "寻找教育的更多可能",
      "badge": "v2.0 · 9 类图谱 · 183 所 + 官网/公众号核查",
      "accentBg": "#fff7ed",
      "borderColor": "#fed7aa",
      "summary": "教育不只有一种形态，学校也不只有一种样子。按 9 大类别图谱式梳理国内外 183 所不同教育理念与办学实践的学校及学习社区，并附全量官网与公众号核查。",
      "tags": [
        "9 类图谱式归类",
        "学校总索引反查",
        "官网 + 公众号核查"
      ],
      "cta": "进入寻找教育的更多可能 →"
    },
    {
      "library": "spaces",
      "icon": "🏙️",
      "title": "城市公共文化空间名录",
      "badge": "37 座城市 · 91 处活跃空间",
      "accentBg": "#ecfeff",
      "borderColor": "#a5f3fc",
      "summary": "汇总全国 37 座城市（含乡村共创站点）的 91 处营业中公共文化空间，涵盖独立书店、社区美术馆、城市客厅、数字游民公社与复合共创空间，标注具体地址、开放方式、文化活动与来源。",
      "tags": [
        "按城市索引",
        "空间类型标签筛选",
        "自由进入筛选"
      ],
      "cta": "进入公共文化空间名录 →"
    }
  ]
};

const SECTION_INTROS = {
  "ALL": {
    "heading": "📖 全库导语｜五大板块联合检索",
    "headingBg": "bg-[#f2f8ff]",
    "paragraphs": [
      "当前正在浏览一伙人整理的五大板块：01 教育素材与课程库（面向学生/家长/教师/社会 + 教育视野与方法工具）、02 教育 NGO 机构目录（15 类图谱）、03 青年发展与学生组织目录、寻找教育的更多可能 v2.0（9 类图谱 · 183 所）、城市公共文化空间名录（37 城 · 91 处）。",
      "你可以使用上方筛选条件按状态、媒介、学校或空间标签快速过滤，或直接在搜索框输入关键词（如“绘本”“华德福”“支教”“书店”“数字游民”）跨全库联动检索。"
    ],
    "list": []
  },
  "material": {
    "heading": "📖 导语｜教育素材与课程库（v2.0 / v2.1）",
    "headingBg": "bg-[#f2fff9]",
    "paragraphs": [
      "本库围绕教育中的四个主要视角组织资源：",
      "**① 面向学生｜孩子需要什么？**",
      "以儿童的成长与发展需求为出发点，围绕 ABC《2022 中国教育公益议题扫描报告》提出的 14 项儿童教育需求整理相关资源，包括课程、绘本、游戏、活动和学习材料等。文首另设「重要指南与研究报告索引」，方便查阅重要的政策文件、研究报告与专业指南。",
      "**② 面向家长｜家庭如何支持教育？**",
      "关注家庭教育、亲子关系、儿童养育与成长支持，整理家长可以了解、参考和实践的教育资源。",
      "**③ 面向教师｜如何开展教育？**",
      "关注课程设计、教学方法、教案、教学工具与教师专业发展，帮助教育工作者获取课程开发和教育实践所需的参考资源。",
      "**④ 面向社会｜社会如何参与教育？**",
      "关注商业机构、公益组织、社区及其他社会力量对教育的支持，收录相关项目、实践案例与社会创新资源。该板块持续扩充中。",
      "**独立板块｜教育视野与方法工具**",
      "跳出具体的儿童、家庭和学校教育场景，集中收录有助于拓展教育视野、启发教育思考的内容，如支教反思、课本改造、教育纪录片等，同时整理夏令营筹备资料及团队常用的效率工具。",
      "**关于分类与检索**",
      "以上分类依据资源的主要用途和内容属性进行组织，并非对阅读对象的限制。家长、教师及其他教育参与者都可以跨板块查阅，根据自身需要寻找资源。",
      "每条素材保留媒介形态（课程 / 绘本 / 视频 / 文章 / 工作坊 / 游戏 / 工具）、来源平台与语种标签；涉及多个议题的素材，以「兼:...」标注副议题。你也可以通过下方的媒介按钮，按照内容形式快速筛选资源。"
    ],
    "list": []
  },
  "ngo": {
    "heading": "📖 导语｜教育 NGO 机构目录（v2.1）",
    "headingBg": "bg-[#f2f8ff]",
    "paragraphs": [
      "教育公益领域一直有许多值得关注的组织和实践。从乡村儿童阅读、教师专业发展，到特殊教育、科学教育、社区学习，再到教育倡导与政策研究，不同的机构以各自的方式参与着教育生态的建设。",
      "这份目录尝试系统整理中国教育公益领域的相关机构，汇集分散在不同地区、不同领域的组织信息，呈现它们的工作方向、实践项目与相互关联。",
      "目录以教育公益组织的工作领域为线索，参考教育 NGO 领域历年来形成的分类体系，整理为 15 类机构图谱。同一家机构如果涉及多个领域，会在相应类别中重复收录，方便从不同议题和实践方向寻找相关组织。此外，还保留了国际教育机构、慈善基金会、研究机构及其他相关资源作为补充。",
      "我希望这份目录不只是一个机构查询名单，也能成为了解中国教育公益发展与实践探索的入口。无论你是教育从业者、公益行动者，还是对教育有兴趣的普通读者，都可以从中发现不同的组织、项目与教育实践。",
      "这份资料将持续更新，也欢迎补充机构信息、提供新的线索。"
    ],
    "listAfterIndex": 1,
    "list": []
  },
  "youth": {
    "heading": "📖 导语｜青年发展与学生组织目录（v2.1）",
    "headingBg": "bg-[#faf5ff]",
    "paragraphs": [
      "青年成长不只发生在学校和课堂里。参与社会议题、加入兴趣社群、组织公共活动、尝试创新项目，都是认识社会、发展能力和建立社会连接的方式。",
      "本目录系统梳理了国内外面向青年提供发展支持的机构、项目与社群，希望为高中生、大学生及其他青年提供更多了解和参与社会的入口。同时，也希望通过这些组织的实践，呈现青年如何围绕共同兴趣、公共议题和社会理想建立连接、开展行动，以及不同组织模式对青年成长的启发。",
      "**主要收录范围**包括青年议题论坛、国际青年交流与领导力项目、大学生社团、创客空间、开源软硬件社区，以及各地青年自组织和社会创新团体。以儿童基础教育公益为核心服务方向的机构，另归入「教育 NGO 机构目录」。",
      "**v2.1 更新说明：** 本次补充了目录中 280 条记录的微信公众号核查结果，在确认有公开证据的条目后标注公众号名称或微信号。对于已经停运或无法访问的早期互联网平台链接，则保留删除线标记，作为青年组织早期网络活动的历史线索。"
    ],
    "list": []
  },
  "schools": {
    "heading": "📖 导语｜寻找教育的更多可能（v2.0 · 9 类图谱）",
    "headingBg": "bg-[#fff7ed]",
    "paragraphs": [
      "教育不只有一种形态，学校也不只有一种样子。",
      "这份目录尝试搜集和整理国内外具有不同教育理念与办学实践的学校及学习社区。从公立学校的教育改革、民办学校的多元探索，到国际化教育、全人教育、自然教育，以及各种非传统的全日制学习社区，我们希望通过这份目录，让更多不同的教育实践被发现和了解。",
      "目录按照学校性质与教育实践进行分类，涵盖公立创新学校、民办学校、国际学校、全日制学习社区等不同类型，也关注项目式学习、华德福教育、自然教育、全人教育等多元教育理念。一所学校可能同时具有多种教育特色，因此采用图谱式分类，尽可能呈现不同学校之间的特点与联系。",
      "我们持续收集学校的办学介绍、教育特色、官方网站及公开信息，为家长、教育工作者和关注教育的人提供一个发现学校、了解不同教育模式的参考入口。",
      "这不是一份学校排名，也不意味着目录中的学校都经过了实地考察或办学质量认证。我们希望做的是尽可能全面地记录和呈现这些教育实践，同时保留必要的信息核查提示，让每个人都能在此基础上进一步了解、比较和判断。",
      "**让不同的教育实践被看见，让教育拥有更多被认识和讨论的可能。**",
      "（收录统计与核查说明：共收录 183 所／跨 9 类 226 条次，已完成全量官网与 112 条公众号公开核查；点击右上方「📋 学校总索引 (183)」可反查全部归属。个人手机号已作脱敏隐藏；本站未对办学资质、收费及干预效果作背书，请家长务必实地核验。）"
    ],
    "list": []
  },
  "spaces": {
    "heading": "📖 导语｜城市公共文化空间名录（37 城 · 91 处）",
    "headingBg": "bg-[#ecfeff]",
    "paragraphs": [
      "城市生活不应该只有家庭、工作和消费。我们也需要一些可以自由走进去的地方，读书、聊天、看展、听音乐、参与活动，认识新的朋友，或者只是和附近的人一起度过一段时间。",
      "这份名录关注那些承载公共文化生活的城市空间，包括独立书店、社区文化空间、艺术空间、青年共创空间、数字游民社区等。它们可能藏在街巷、居民楼、旧厂房，也可能生长在乡村社区。不同的空间有着不同的文化气质和运营方式，但都在以自己的方式创造人与人相遇、交流和共同参与的机会。",
      "我们希望通过这份名录，发现和记录这些正在发生的公共文化实践，也邀请更多人重新走进公共生活，重新认识自己生活的地方，尝试一种更开放、更有连接感的生活方式。",
      "**重返公共生活，活在附近。**",
      "（收录范围与使用提示：当前汇总全国 37 城 91 处活跃空间，支持按标签或「仅看可自由进入」过滤；具体开放时段与消费规则请出行前参考资料来源二次确认。）"
    ],
    "list": []
  }
};

const ABOUT_DATA = {
  "title": "关于本站",
  "blocks": [
    {
      "type": "paragraph",
      "segments": [
        {
          "type": "text",
          "text": "我曾经关注到一个项目：一个长期处于草根状态的教育工作室（曾用名「新阅读实验室」），主要从事开放教育和青年发展的研究与倡导。"
        }
      ]
    },
    {
      "type": "paragraph",
      "segments": [
        {
          "type": "text",
          "text": "这是一个在 Web 2.0 时代我非常喜欢逛的网站："
        }
      ]
    },
    {
      "type": "paragraph",
      "segments": [
        {
          "type": "link",
          "text": "第三教育工作室（已挂）",
          "url": "http://simple-education.org/",
          "archiveUrl": "https://web.archive.org/web/20240616054251/http://simple-education.org/"
        }
      ]
    },
    {
      "type": "paragraph",
      "segments": [
        {
          "type": "text",
          "text": "在「关于我们」里面，它这样介绍自己："
        }
      ]
    },
    {
      "type": "blockquote",
      "blocks": [
        {
          "type": "paragraph",
          "segments": [
            {
              "type": "text",
              "text": "一方面，侧重于从信息技术和学习科学的角度看未来教育的可能性，又反过来从未来教育的视角看当前的教育问题和机遇，也包括从未来教育的视角看当前的网络及社会。另一方面，侧重于从青年的视角来看教育及社会的改变，因为青年是面向未来的，青年发展即教育及社会的发展问题，所以我们关注的两个主要话题是开放教育和青年发展。"
            }
          ]
        },
        {
          "type": "paragraph",
          "segments": [
            {
              "type": "text",
              "text": "稍微展开一点来介绍的话，是几乎吞噬整个社会的问题而非仅仅是爱好，把我们吸引到了教育上：一方面是信息革命尤其是 Web2.0 让我们感受到了未来教育的召唤；另一方面是现实中各种所谓的问题和说法满天飞，而什么是真实的问题，怎么准确地描述问题，包括面对问题时有什么基本的分析方法等等，却似乎毫无头绪。因此，我们也被教育吞噬了。只能跟随自己的直觉，蹒跚前行。希望多一点宽容和理解，也希望路的尽头能看到彩虹。"
            }
          ]
        },
        {
          "type": "paragraph",
          "segments": [
            {
              "type": "bold",
              "text": "2000 年左右以来，我们遇到的主要问题有："
            }
          ]
        },
        {
          "type": "list",
          "items": [
            [
              {
                "type": "text",
                "text": "扎根农村，就能解决农村的问题吗？"
              }
            ],
            [
              {
                "type": "text",
                "text": "怎么理解「教育和社会脱节」的问题？"
              }
            ],
            [
              {
                "type": "text",
                "text": "什么是「基本的学术训练」？"
              }
            ],
            [
              {
                "type": "text",
                "text": "为什么中小学电脑课形同虚设？"
              }
            ],
            [
              {
                "type": "text",
                "text": "有了网络，乡村图书馆建设还有什么价值？"
              }
            ],
            [
              {
                "type": "text",
                "text": "怎么理解当前的大学生支教和社会实践？"
              }
            ],
            [
              {
                "type": "text",
                "text": "怎么理解当前的开放教育运动？"
              }
            ],
            [
              {
                "type": "text",
                "text": "我们这代青年向往什么样的生活方式和生活空间？"
              }
            ],
            [
              {
                "type": "text",
                "text": "青年如何落地，或如何参与教育和社会的改良？"
              }
            ]
          ]
        }
      ]
    },
    {
      "type": "paragraph",
      "segments": [
        {
          "type": "text",
          "text": "这些网站见证了 UGC 用户创造内容时代的辉煌。它们基于 WordPress 创建，后期大多没有续费服务器，导致网站下线。"
        }
      ]
    },
    {
      "type": "paragraph",
      "segments": [
        {
          "type": "text",
          "text": "我曾经在网络上大力地搜索、保存那个论坛、博客、网站留下的内容，这些资料零散地落在我的资料夹里。在 AI 时代，我用最新的技术，尝试去做那些感觉是旧时代的事情。"
        }
      ]
    },
    {
      "type": "hr"
    },
    {
      "type": "paragraph",
      "segments": [
        {
          "type": "text",
          "text": "在我看来，无论技术如何发展，关于人的讨论、那些成长的话题，我觉得依然是不变的。即使 AI 带来了新的变化，但我觉得有一些追寻本质的东西依然是不变的。有时候甚至会感慨，类似 GitHub 那种社区，反而经历各种技术迭代，反而一直保留着。"
        }
      ]
    },
    {
      "type": "paragraph",
      "segments": [
        {
          "type": "text",
          "text": "这个网站也是基于 GitHub 建立的，为了方便国内用户访问，又托管于 "
        },
        {
          "type": "link",
          "text": "Cloudflare Pages",
          "url": "https://www.cloudflare.com/products/pages/",
          "archiveUrl": null
        },
        {
          "type": "text",
          "text": "。"
        }
      ]
    },
    {
      "type": "paragraph",
      "segments": [
        {
          "type": "text",
          "text": "这样做的好处就是我几乎可以用极低的成本来保证这个网站的存续。你可以通过这个域名永久访问这些信息："
        },
        {
          "type": "link",
          "text": "https://edu.dgjj1991.workers.dev/",
          "url": "https://edu.dgjj1991.workers.dev/",
          "archiveUrl": null
        }
      ]
    },
    {
      "type": "hr"
    },
    {
      "type": "paragraph",
      "segments": [
        {
          "type": "text",
          "text": "我受益于早期的民间教育公益组织立人乡村图书馆，后来来到城市成都。这些年我用桌游、运动和游学来养活自己，但是一直在关注教育和青年大学生成长。除了 AI 带来的新的教育变化，我觉得教育在讨论的事情、在尝试推动的事情，其实很多只是在成长，但是主体依然没有改变。因为我是受益人，所以也想传递那些让我受益的事情。"
        }
      ]
    },
    {
      "type": "paragraph",
      "segments": [
        {
          "type": "text",
          "text": "我还是会看到很多家长在一直寻找教育资源，这些信息依然是有用的。我也观察到现在的年轻人依然会迷茫和无力，但同时充满探索和好奇。我也期待当年那些让我受益的项目也可以给到你支持。"
        }
      ]
    },
    {
      "type": "paragraph",
      "segments": [
        {
          "type": "text",
          "text": "我也发现很多机构和项目从 2008 年左右开始，运营到现在。"
        }
      ]
    },
    {
      "type": "paragraph",
      "segments": [
        {
          "type": "text",
          "text": "然而，在移动互联网的时代背景下，各种信息锁在各自的 APP 里面，信息传播变得不容易，也不利于检索。这也是我今天依然想要做这个事情的原因。"
        }
      ]
    },
    {
      "type": "hr"
    },
    {
      "type": "paragraph",
      "segments": [
        {
          "type": "text",
          "text": "我想要让大家看到教育的演变过程，所以很多失效的链接我并没有删除，只是标注失效。如果你愿意，还是可以按图索骥搜索到那些内容。"
        }
      ]
    },
    {
      "type": "paragraph",
      "segments": [
        {
          "type": "text",
          "text": "网站有很多不足，你可以通过底部邮箱反馈给我，我会按照大家的反馈优先更新。"
        }
      ]
    },
    {
      "type": "paragraph",
      "segments": [
        {
          "type": "text",
          "text": "愿我们每个普通人都可以过好每一天，拥有幸福又精彩的人生体验。"
        }
      ]
    },
    {
      "type": "hr"
    },
    {
      "type": "paragraph",
      "segments": [
        {
          "type": "text",
          "text": "如果你也想参与这个资料库的维护，可以通过电子邮件和我联系："
        }
      ]
    },
    {
      "type": "paragraph",
      "segments": [
        {
          "type": "link",
          "text": "junjie@junjie.live",
          "url": "mailto:junjie@junjie.live",
          "archiveUrl": null
        }
      ]
    }
  ]
};

const MATERIAL_SECTIONS = [
  {
    "id": "mat-1",
    "library": "material",
    "title": "重要指南与研究报告索引",
    "customNum": "",
    "partGroup": null,
    "partGroupDesc": "",
    "intro": [
      {
        "text": "本索引集中登记跨议题或具有总体参考价值的指南、政策文件和研究报告。它是资料索引，不属于 14 项教育议题之外的新分类；每份文件在此登记一次，并标注相关正文位置。",
        "segments": [
          {
            "type": "text",
            "text": "本索引集中登记跨议题或具有总体参考价值的指南、政策文件和研究报告。它是资料索引，不属于 14 项教育议题之外的新分类；每份文件在此登记一次，并标注相关正文位置。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "婴幼儿早期发展服务指南（试行）",
        "url": "https://app.www.gov.cn/govdata/gov/202502/09/524439/article.html",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": null,
        "platform": null,
        "lang": null,
        "secondaryTags": [],
        "rawText": "婴幼儿早期发展服务指南（试行）｜国家卫生健康委办公厅，2024 年印发｜官方服务指南，面向 0–3 岁婴幼儿及养育人；整理婴幼儿发展资源时用作范围与内容参照，不另设子类。关联位置：第一组·1. 早期大脑与感知觉发育。",
        "segments": [
          {
            "type": "link",
            "text": "婴幼儿早期发展服务指南（试行）",
            "url": "https://app.www.gov.cn/govdata/gov/202502/09/524439/article.html",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "｜国家卫生健康委办公厅，2024 年印发｜官方服务指南，面向 0–3 岁婴幼儿及养育人；整理婴幼儿发展资源时用作范围与内容参照，不另设子类。"
          },
          {
            "type": "bold",
            "text": "关联位置"
          },
          {
            "type": "text",
            "text": "：第一组·1. 早期大脑与感知觉发育。"
          }
        ],
        "children": []
      },
      {
        "name": "2021年中国家庭教育白皮书",
        "url": "https://edu.southcn.com/node_4d76952560/3007b0ad87.shtml",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": null,
        "platform": null,
        "lang": null,
        "secondaryTags": [],
        "rawText": "2021年中国家庭教育白皮书｜简知联合壹心理等发起，2021 年发布｜基于 4,259 个调研样本，讨论家长教育态度、教养方式、家庭分工、教育投入与需求等；作为家庭教育现状的调查资料，不作为官方规范。关联位置：第二部分·面向家长。",
        "segments": [
          {
            "type": "link",
            "text": "2021年中国家庭教育白皮书",
            "url": "https://edu.southcn.com/node_4d76952560/3007b0ad87.shtml",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "｜简知联合壹心理等发起，2021 年发布｜基于 4,259 个调研样本，讨论家长教育态度、教养方式、家庭分工、教育投入与需求等；作为家庭教育现状的调查资料，不作为官方规范。"
          },
          {
            "type": "bold",
            "text": "关联位置"
          },
          {
            "type": "text",
            "text": "：第二部分·面向家长。"
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "mat-2",
    "library": "material",
    "title": "早期大脑与感知觉发育",
    "customNum": "1",
    "partGroup": "第一组：生理健康发展基础（1–4）",
    "partGroupDesc": "",
    "intro": [
      {
        "text": "感觉统合、大脑发育（针对 0–3 岁视听觉、语言能力、精细动作与学习能力启蒙）。",
        "segments": [
          {
            "type": "text",
            "text": "感觉统合、大脑发育（针对 0–3 岁视听觉、语言能力、精细动作与学习能力启蒙）。"
          }
        ]
      }
    ],
    "items": [],
    "subsections": [
      {
        "id": "mat-v21-1-sub-1",
        "title": "可直接参考和使用",
        "intro": [],
        "items": [
          {
            "name": "国家卫生健康委通知",
            "url": "https://www.nhc.gov.cn/fys/c100078/202211/f0f764d18bbc4ddea3cf659df6ebf10d.shtml",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "《3岁以下婴幼儿健康养育照护指南（试行）》｜国家卫生健康委通知｜面向家庭及基层服务人员，涵盖亲子交流、游戏、喂养和日常照护。",
            "segments": [
              {
                "type": "bold",
                "text": "《3岁以下婴幼儿健康养育照护指南（试行）》"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "国家卫生健康委通知",
                "url": "https://www.nhc.gov.cn/fys/c100078/202211/f0f764d18bbc4ddea3cf659df6ebf10d.shtml",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜面向家庭及基层服务人员，涵盖亲子交流、游戏、喂养和日常照护。"
              }
            ],
            "children": []
          },
          {
            "name": "北京市卫健委文章",
            "url": "https://wjw.beijing.gov.cn/jyt2023/jytjksh/202601/t20260119_4445759.html",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "不同月龄宝宝的运动游戏｜北京市卫健委文章｜提供分月龄亲子运动和探索游戏示例。",
            "segments": [
              {
                "type": "bold",
                "text": "不同月龄宝宝的运动游戏"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "北京市卫健委文章",
                "url": "https://wjw.beijing.gov.cn/jyt2023/jytjksh/202601/t20260119_4445759.html",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜提供分月龄亲子运动和探索游戏示例。"
              }
            ],
            "children": []
          },
          {
            "name": "中国儿童中心",
            "url": "https://www.ccc.org.cn/art/2026/3/31/art_53_231784.html",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "基于回应性理念的婴幼儿照护者语言支持策略研究｜中国儿童中心｜介绍模仿扩展、命名描述、等待回应等语言互动方法。",
            "segments": [
              {
                "type": "bold",
                "text": "基于回应性理念的婴幼儿照护者语言支持策略研究"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "中国儿童中心",
                "url": "https://www.ccc.org.cn/art/2026/3/31/art_53_231784.html",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜介绍模仿扩展、命名描述、等待回应等语言互动方法。"
              }
            ],
            "children": []
          },
          {
            "name": "资源库",
            "url": "https://www.03action.org.cn/",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "0-3行动网及亲子互动指导课程｜资源库｜课程目录｜提供本土亲子互动工具和课程，主题涉及喂养、生活照护、游戏与阅读。",
            "segments": [
              {
                "type": "bold",
                "text": "0-3行动网及亲子互动指导课程"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "资源库",
                "url": "https://www.03action.org.cn/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "课程目录",
                "url": "https://www.03action.org.cn/resource/6",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜提供本土亲子互动工具和课程，主题涉及喂养、生活照护、游戏与阅读。"
              }
            ],
            "children": []
          },
          {
            "name": "UNICEF Parenting",
            "url": "https://www.unicef.org/parenting/child-care/21-learning-activities-babies-and-toddlers",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "21 learning activities for babies and toddlers｜UNICEF Parenting｜按月龄提供亲子对话、动作和探索游戏例子；英文，主要覆盖至2岁左右。",
            "segments": [
              {
                "type": "bold",
                "text": "21 learning activities for babies and toddlers"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "UNICEF Parenting",
                "url": "https://www.unicef.org/parenting/child-care/21-learning-activities-babies-and-toddlers",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜按月龄提供亲子对话、动作和探索游戏例子；英文，主要覆盖至2岁左右。"
              }
            ],
            "children": []
          },
          {
            "name": "可打印材料",
            "url": "https://www.vroom.org/for-professionals/vroom-materials?tab=Vroom+Tip+Sheets",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "Vroom Tips：日常互动提示卡｜可打印材料｜把吃饭、洗澡和游戏等日常时刻转成简短互动活动；英文。",
            "segments": [
              {
                "type": "bold",
                "text": "Vroom Tips：日常互动提示卡"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "可打印材料",
                "url": "https://www.vroom.org/for-professionals/vroom-materials?tab=Vroom+Tip+Sheets",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜把吃饭、洗澡和游戏等日常时刻转成简短互动活动；英文。"
              }
            ],
            "children": []
          },
          {
            "name": "里程碑页面",
            "url": "https://www.cdc.gov/act-early/milestones/",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "CDC Developmental Milestones 与 Milestone Tracker App｜里程碑页面｜应用介绍｜帮助家庭观察、记录发展并准备与医务人员沟通；英文，不是诊断工具。",
            "segments": [
              {
                "type": "bold",
                "text": "CDC Developmental Milestones 与 Milestone Tracker App"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "里程碑页面",
                "url": "https://www.cdc.gov/act-early/milestones/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "应用介绍",
                "url": "https://www.cdc.gov/act-early/milestones-app/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜帮助家庭观察、记录发展并准备与医务人员沟通；英文，不是诊断工具。"
              }
            ],
            "children": []
          },
          {
            "name": "旧版原链接",
            "url": "http://mp.weixin.qq.com/s/cZvQPB6UOhX0werHszHPew",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "“低幼0-3岁”微信绘本条目（旧版保留）｜旧版原链接｜原条目标注为绘本、兼语言能力；标题、发布方和内容待核，暂保留旧版线索。",
            "segments": [
              {
                "type": "bold",
                "text": "“低幼0-3岁”微信绘本条目（旧版保留）"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "旧版原链接",
                "url": "http://mp.weixin.qq.com/s/cZvQPB6UOhX0werHszHPew",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜原条目标注为绘本、兼语言能力；标题、发布方和内容待核，暂保留旧版线索。"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "mat-v21-1-sub-2",
        "title": "本土服务案例",
        "intro": [],
        "items": [
          {
            "name": "心和公益基金会、ABC PDF",
            "url": "https://www.xinhe.org.cn/Home/Info/download/file_id/494/file_name/0-3%E5%B2%81%E5%84%BF%E7%AB%A5%E6%97%A9%E6%9C%9F%E5%8F%91%E5%B1%95%E6%A1%88%E4%BE%8B%E9%9B%86%EF%BC%88%E5%BF%83%E5%92%8C%E4%B8%8EABC%EF%BC%89.pdf",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "《0-3岁儿童早期发展议题案例集》｜心和公益基金会、ABC PDF｜国内早期发展公益项目案例，帮助了解不同服务模式。",
            "segments": [
              {
                "type": "bold",
                "text": "《0-3岁儿童早期发展议题案例集》"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "心和公益基金会、ABC PDF",
                "url": "https://www.xinhe.org.cn/Home/Info/download/file_id/494/file_name/0-3%E5%B2%81%E5%84%BF%E7%AB%A5%E6%97%A9%E6%9C%9F%E5%8F%91%E5%B1%95%E6%A1%88%E4%BE%8B%E9%9B%86%EF%BC%88%E5%BF%83%E5%92%8C%E4%B8%8EABC%EF%BC%89.pdf",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜国内早期发展公益项目案例，帮助了解不同服务模式。"
              }
            ],
            "children": []
          },
          {
            "name": "中国发展研究基金会PDF",
            "url": "https://www.cdrf.org.cn/jjh/pdf/2023zhongguoertongfazhanbaogao1217.pdf",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "《中国儿童发展报告2023——促进农村儿童高质量发展》｜中国发展研究基金会PDF｜从研究和项目角度呈现农村儿童发展与早期养育背景。",
            "segments": [
              {
                "type": "bold",
                "text": "《中国儿童发展报告2023——促进农村儿童高质量发展》"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "中国发展研究基金会PDF",
                "url": "https://www.cdrf.org.cn/jjh/pdf/2023zhongguoertongfazhanbaogao1217.pdf",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜从研究和项目角度呈现农村儿童发展与早期养育背景。"
              }
            ],
            "children": []
          },
          {
            "name": "报告相关页",
            "url": "https://img.cfpa.org.cn/gwfiles/file/20250416/20250416151445_1727.pdf#page=37",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "中国乡村发展基金会2024年度报告：儿童早期发展项目｜报告相关页｜介绍“慧育希望”和“千天童行”等项目的年度服务情况；机构报告数据不等同于发展效果评估。",
            "segments": [
              {
                "type": "bold",
                "text": "中国乡村发展基金会2024年度报告：儿童早期发展项目"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "报告相关页",
                "url": "https://img.cfpa.org.cn/gwfiles/file/20250416/20250416151445_1727.pdf#page=37",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜介绍“慧育希望”和“千天童行”等项目的年度服务情况；机构报告数据不等同于发展效果评估。"
              }
            ],
            "children": []
          },
          {
            "name": "项目阶段性报道",
            "url": "https://app.xinhuanet.com/news/article.html?articleId=20260720b1ce7e8bc4ff4aec8f6c99815f14665b",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "“照亮0—3”中国儿童早期发展共建项目｜项目阶段性报道｜展示本土养育队伍、县级中心与村镇服务点的协作模式。",
            "segments": [
              {
                "type": "bold",
                "text": "“照亮0—3”中国儿童早期发展共建项目"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "项目阶段性报道",
                "url": "https://app.xinhuanet.com/news/article.html?articleId=20260720b1ce7e8bc4ff4aec8f6c99815f14665b",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜展示本土养育队伍、县级中心与村镇服务点的协作模式。"
              }
            ],
            "children": []
          },
          {
            "name": "项目介绍",
            "url": "https://www.ccc.org.cn/art/2025/12/25/art_474_231032.html",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "中国儿童中心早期儿童发展部亲子班｜项目介绍｜展示游戏化亲子课程与家长指导的组合；未提供完整教案。",
            "segments": [
              {
                "type": "bold",
                "text": "中国儿童中心早期儿童发展部亲子班"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "项目介绍",
                "url": "https://www.ccc.org.cn/art/2025/12/25/art_474_231032.html",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜展示游戏化亲子课程与家长指导的组合；未提供完整教案。"
              }
            ],
            "children": []
          },
          {
            "name": "中山市妇联项目介绍",
            "url": "https://www.zswoman.gov.cn/Home/Templategen/article?id=35623",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "“小脚印”家庭养护支持项目｜中山市妇联项目介绍｜长期社区亲子服务案例，并介绍家庭游戏读本《亲子这样玩 宝贝更聪明》；读本获取方式待核。",
            "segments": [
              {
                "type": "bold",
                "text": "“小脚印”家庭养护支持项目"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "中山市妇联项目介绍",
                "url": "https://www.zswoman.gov.cn/Home/Templategen/article?id=35623",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜长期社区亲子服务案例，并介绍家庭游戏读本《亲子这样玩 宝贝更聪明》；读本获取方式待核。"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "mat-v21-1-sub-3",
        "title": "专业与理念参考",
        "intro": [],
        "items": [
          {
            "name": "国家卫生健康委办公厅",
            "url": "https://app.www.gov.cn/govdata/gov/202502/09/524439/article.html",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "《婴幼儿早期发展服务指南（试行）》｜国家卫生健康委办公厅，2024年印发｜面向0—3岁婴幼儿及养育人，为本类资源提供服务范围和内容参照。",
            "segments": [
              {
                "type": "bold",
                "text": "《婴幼儿早期发展服务指南（试行）》"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "国家卫生健康委办公厅",
                "url": "https://app.www.gov.cn/govdata/gov/202502/09/524439/article.html",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "，2024年印发｜面向0—3岁婴幼儿及养育人，为本类资源提供服务范围和内容参照。"
              }
            ],
            "children": []
          },
          {
            "name": "哈佛大学发展中儿童中心",
            "url": "https://developingchild.harvard.edu/key-concept/serve-and-return/",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "Serve and Return：回应式互动｜哈佛大学发展中儿童中心｜解释成人回应婴幼儿信号和来回互动的意义；英文理论材料。",
            "segments": [
              {
                "type": "bold",
                "text": "Serve and Return：回应式互动"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "哈佛大学发展中儿童中心",
                "url": "https://developingchild.harvard.edu/key-concept/serve-and-return/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜解释成人回应婴幼儿信号和来回互动的意义；英文理论材料。"
              }
            ],
            "children": []
          },
          {
            "name": "WHO官方文件页",
            "url": "https://www.who.int/publications/i/item/9789241514064",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "Nurturing Care Framework（养育照护框架）｜WHO官方文件页｜从健康、营养、安全、回应性照护和早期学习理解儿童发展；英文。",
            "segments": [
              {
                "type": "bold",
                "text": "Nurturing Care Framework（养育照护框架）"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "WHO官方文件页",
                "url": "https://www.who.int/publications/i/item/9789241514064",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜从健康、营养、安全、回应性照护和早期学习理解儿童发展；英文。"
              }
            ],
            "children": []
          },
          {
            "name": "WHO实践指南资料页",
            "url": "https://resourcecentre.savethechildren.net/document/nurturing-care-practice-guide-strengthening-nurturing-care-through-health-and-nutrition-services/",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "Nurturing Care Practice Guide｜WHO实践指南资料页｜为卫生和营养服务人员提供回应性照护、早期学习及照护者支持建议；英文专业材料。",
            "segments": [
              {
                "type": "bold",
                "text": "Nurturing Care Practice Guide"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "WHO实践指南资料页",
                "url": "https://resourcecentre.savethechildren.net/document/nurturing-care-practice-guide-strengthening-nurturing-care-through-health-and-nutrition-services/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜为卫生和营养服务人员提供回应性照护、早期学习及照护者支持建议；英文专业材料。"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      }
    ]
  },
  {
    "id": "mat-3",
    "library": "material",
    "title": "营养与体格发展",
    "customNum": "2",
    "partGroup": "第一组：生理健康发展基础（1–4）",
    "partGroupDesc": "",
    "intro": [
      {
        "text": "营养状况、体格发展、参与体育运动的方法与习惯。",
        "segments": [
          {
            "type": "text",
            "text": "营养状况、体格发展、参与体育运动的方法与习惯。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "Kid's Healthy Eating Plate（儿童健康餐盘指南）",
        "url": "https://nutritionsource.hsph.harvard.edu/kids-healthy-eating-plate/",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工具",
        "platform": "哈佛",
        "lang": "英文",
        "secondaryTags": [],
        "rawText": "哈佛公共卫生学院：Kid's Healthy Eating Plate（儿童健康餐盘指南）",
        "segments": [
          {
            "type": "text",
            "text": "哈佛公共卫生学院："
          },
          {
            "type": "link",
            "text": "Kid's Healthy Eating Plate（儿童健康餐盘指南）",
            "url": "https://nutritionsource.hsph.harvard.edu/kids-healthy-eating-plate/",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "5岁以下儿童身体活动、久坐行为与睡眠指南",
        "url": "https://www.who.int/publications/i/item/9789241550536",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "文章",
        "platform": "WHO",
        "lang": "英文",
        "secondaryTags": [],
        "rawText": "世界卫生组织：5岁以下儿童身体活动、久坐行为与睡眠指南",
        "segments": [
          {
            "type": "text",
            "text": "世界卫生组织："
          },
          {
            "type": "link",
            "text": "5岁以下儿童身体活动、久坐行为与睡眠指南",
            "url": "https://www.who.int/publications/i/item/9789241550536",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "Active for Life：分龄儿童身体素养与基础动作游戏库",
        "url": "https://activeforlife.com/activities",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "游戏",
        "platform": "官网",
        "lang": "英文",
        "secondaryTags": [],
        "rawText": "Active for Life：分龄儿童身体素养与基础动作游戏库",
        "segments": [
          {
            "type": "link",
            "text": "Active for Life：分龄儿童身体素养与基础动作游戏库",
            "url": "https://activeforlife.com/activities",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "PHE Canada：加拿大体育与健康教育教学资源",
        "url": "https://phecanada.ca",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工具",
        "platform": "官网",
        "lang": "英文",
        "secondaryTags": [],
        "rawText": "PHE Canada：加拿大体育与健康教育教学资源",
        "segments": [
          {
            "type": "link",
            "text": "PHE Canada：加拿大体育与健康教育教学资源",
            "url": "https://phecanada.ca",
            "archiveUrl": null
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "mat-4",
    "library": "material",
    "title": "生命教育",
    "customNum": "3",
    "partGroup": "第一组：生理健康发展基础（1–4）",
    "partGroupDesc": "",
    "intro": [
      {
        "text": "儿童健康与安全、身体与性教育、性别平等、心理支持，以及对生命、失落和死亡的认识。",
        "segments": [
          {
            "type": "text",
            "text": "儿童健康与安全、身体与性教育、性别平等、心理支持，以及对生命、失落和死亡的认识。"
          }
        ]
      }
    ],
    "items": [],
    "subsections": [
      {
        "id": "mat-v21-2-sub-1",
        "title": "可直接参考和使用",
        "intro": [],
        "items": [
          {
            "name": "课程演示与课件",
            "url": "https://safetynetchina.org/interactive-edu/courses/",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "安域儿童与青少年性教育课程｜课程演示与课件｜提供分龄课程，涉及身体发育、人际关系、性别平等、心理健康与自我保护；页面说明课件可用于教学。",
            "segments": [
              {
                "type": "bold",
                "text": "安域儿童与青少年性教育课程"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "课程演示与课件",
                "url": "https://safetynetchina.org/interactive-edu/courses/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜提供分龄课程，涉及身体发育、人际关系、性别平等、心理健康与自我保护；页面说明课件可用于教学。"
              }
            ],
            "children": []
          },
          {
            "name": "教育者资源",
            "url": "https://amaze.org/educators/",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "AMAZE：青春期与身体界限教育资源｜教育者资源｜分主题课程｜提供配合动画使用的教案、讨论问题和活动材料；主要为英文资源，页面提供简体中文语言选项。",
            "segments": [
              {
                "type": "bold",
                "text": "AMAZE：青春期与身体界限教育资源"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "教育者资源",
                "url": "https://amaze.org/educators/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "分主题课程",
                "url": "https://amaze.org/lessons/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜提供配合动画使用的教案、讨论问题和活动材料；主要为英文资源，页面提供简体中文语言选项。"
              }
            ],
            "children": []
          },
          {
            "name": "Always 官方频道视频",
            "url": "https://www.youtube.com/watch?v=joRjb5WOmbM",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "#LikeAGirl：挑战性别刻板印象｜Always 官方频道视频｜通过成人与女孩对“像女孩一样跑、投掷”等指令的不同表现，引出语言如何强化性别刻板印象；可作为讨论引子，不应当作生理性别差异的证据。",
            "segments": [
              {
                "type": "bold",
                "text": "#LikeAGirl：挑战性别刻板印象"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "Always 官方频道视频",
                "url": "https://www.youtube.com/watch?v=joRjb5WOmbM",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜通过成人与女孩对“像女孩一样跑、投掷”等指令的不同表现，引出语言如何强化性别刻板印象；可作为讨论引子，不应当作生理性别差异的证据。"
              }
            ],
            "children": []
          },
          {
            "name": "原公众号链接",
            "url": "https://mp.weixin.qq.com/s/WnQx5rddbRhrPSOtbiWrPA",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "关爱农村留守女孩，关注生理困惑｜原公众号链接｜保留旧版资源入口；正文和发布机构尚未核实，使用前需确认内容、服务对象与实际建议。",
            "segments": [
              {
                "type": "bold",
                "text": "关爱农村留守女孩，关注生理困惑"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "原公众号链接",
                "url": "https://mp.weixin.qq.com/s/WnQx5rddbRhrPSOtbiWrPA",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜保留旧版资源入口；正文和发布机构尚未核实，使用前需确认内容、服务对象与实际建议。"
              }
            ],
            "children": []
          },
          {
            "name": "绘本书目信息",
            "url": "https://www.xiaohuasheng.cn/book?id=8720680b09b6cd73",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "《当鸭子遇见死神》｜绘本书目信息｜以鸭子与死神的相遇展开生死对话，可由成人陪伴孩子讨论死亡、告别与失落。",
            "segments": [
              {
                "type": "bold",
                "text": "《当鸭子遇见死神》"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "绘本书目信息",
                "url": "https://www.xiaohuasheng.cn/book?id=8720680b09b6cd73",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜以鸭子与死神的相遇展开生死对话，可由成人陪伴孩子讨论死亡、告别与失落。"
              }
            ],
            "children": []
          },
          {
            "name": "旧版公众号介绍",
            "url": "https://mp.weixin.qq.com/s/0_6UI5nkOaRqevNCJWn7uw",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "《好好哭泣》（Cry, Heart, But Never Break）｜旧版公众号介绍｜绘本内容介绍｜围绕孩子面对祖母离世的故事，呈现哀伤与告别；绘本活动单含表达悲伤和陪伴他人的讨论问题。",
            "segments": [
              {
                "type": "bold",
                "text": "《好好哭泣》（Cry, Heart, But Never Break）"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "旧版公众号介绍",
                "url": "https://mp.weixin.qq.com/s/0_6UI5nkOaRqevNCJWn7uw",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "绘本内容介绍",
                "url": "https://www.qingdaonews.com/content/2016-04/09/content_11555096.htm",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜围绕孩子面对祖母离世的故事，呈现哀伤与告别；"
              },
              {
                "type": "link",
                "text": "绘本活动单",
                "url": "https://counseling.just.edu.tw/ezfiles/49/1049/img/374/181655506.pdf#page=116",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "含表达悲伤和陪伴他人的讨论问题。"
              }
            ],
            "children": []
          },
          {
            "name": "Grief Resources",
            "url": "https://sesameworkshop.org/topics/grief/",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "芝麻街工作室：儿童哀伤支持资源｜Grief Resources｜为幼儿及照护者提供视频、互动活动和可打印材料；主要为英语和西班牙语。",
            "segments": [
              {
                "type": "bold",
                "text": "芝麻街工作室：儿童哀伤支持资源"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "Grief Resources",
                "url": "https://sesameworkshop.org/topics/grief/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜为幼儿及照护者提供视频、互动活动和可打印材料；主要为英语和西班牙语。"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "mat-v21-2-sub-2",
        "title": "专业与理念参考",
        "intro": [],
        "items": [
          {
            "name": "UNESCO 指南介绍",
            "url": "https://www.unesco.org/en/articles/international-technical-guidance-sexuality-education-evidence-informed-approach",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "《国际性教育技术指导纲要》｜UNESCO 指南介绍｜按年龄阶段提出循序渐进的性教育主题与学习目标，可用于参照课程内容和年龄适宜性。",
            "segments": [
              {
                "type": "bold",
                "text": "《国际性教育技术指导纲要》"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "UNESCO 指南介绍",
                "url": "https://www.unesco.org/en/articles/international-technical-guidance-sexuality-education-evidence-informed-approach",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜按年龄阶段提出循序渐进的性教育主题与学习目标，可用于参照课程内容和年龄适宜性。"
              }
            ],
            "children": []
          },
          {
            "name": "教育部通知",
            "url": "https://www.moe.gov.cn/srcsite/A26/s8001/202111/t20211115_579815.html",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "《生命安全与健康教育进中小学课程教材指南》｜教育部通知｜提供中小学课程和教材建设的政策框架，涵盖健康、安全、青春期和自我保护等内容；适合作为课程覆盖范围参照，不是直接教案。",
            "segments": [
              {
                "type": "bold",
                "text": "《生命安全与健康教育进中小学课程教材指南》"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "教育部通知",
                "url": "https://www.moe.gov.cn/srcsite/A26/s8001/202111/t20211115_579815.html",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜提供中小学课程和教材建设的政策框架，涵盖健康、安全、青春期和自我保护等内容；适合作为课程覆盖范围参照，不是直接教案。"
              }
            ],
            "children": []
          },
          {
            "name": "日本网“日本的性教育”专题",
            "url": "https://www.nippon.com/cn/series/c066",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "日本性教育｜日本网“日本的性教育”专题｜作为日本性教育背景和争议的比较阅读，不是儿童课程。",
            "segments": [
              {
                "type": "bold",
                "text": "日本性教育"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "日本网“日本的性教育”专题",
                "url": "https://www.nippon.com/cn/series/c066",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜作为日本性教育背景和争议的比较阅读，不是儿童课程。"
              }
            ],
            "children": []
          },
          {
            "name": "公众号文章",
            "url": "https://mp.weixin.qq.com/s?__biz=MzI1NzE4ODA5Ng==&mid=2651012439&idx=1&sn=81f8253d7335485d805d8ca9695d5f71&source=41&poc_token=HD5PK2ujx3FMTsiqeGgQYTpZkHEyy_wZuBBQmlqP",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "性骚扰实验｜公众号文章｜可核对到的同主题报道是职场反性骚扰实验，讨论成人同事间的言语边界，并非儿童课程；相关报道。",
            "segments": [
              {
                "type": "bold",
                "text": "性骚扰实验"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "公众号文章",
                "url": "https://mp.weixin.qq.com/s?__biz=MzI1NzE4ODA5Ng==&mid=2651012439&idx=1&sn=81f8253d7335485d805d8ca9695d5f71&source=41&poc_token=HD5PK2ujx3FMTsiqeGgQYTpZkHEyy_wZuBBQmlqP",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜可核对到的同主题报道是职场反性骚扰实验，讨论成人同事间的言语边界，并非儿童课程；"
              },
              {
                "type": "link",
                "text": "相关报道",
                "url": "https://m.huxiu.com/article/454565.html",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "。"
              }
            ],
            "children": []
          },
          {
            "name": "B站视频",
            "url": "https://www.bilibili.com/video/BV1s7411v75C/",
            "archiveUrl": null,
            "status": "listed",
            "mediaType": null,
            "platform": null,
            "lang": null,
            "secondaryTags": [],
            "rawText": "洪兰：男女脑结构差异｜B站视频",
            "segments": [
              {
                "type": "bold",
                "text": "洪兰：男女脑结构差异"
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "B站视频",
                "url": "https://www.bilibili.com/video/BV1s7411v75C/",
                "archiveUrl": null
              }
            ],
            "children": []
          }
        ],
        "groups": []
      }
    ]
  },
  {
    "id": "mat-5",
    "library": "material",
    "title": "动手与劳动",
    "customNum": "4",
    "partGroup": "第一组：生理健康发展基础（1–4）",
    "partGroupDesc": "",
    "intro": [
      {
        "text": "劳动技能（生活化、实验操作、艺术技能）与动手把创意转化为有形物品的能力。",
        "segments": [
          {
            "type": "text",
            "text": "劳动技能（生活化、实验操作、艺术技能）与动手把创意转化为有形物品的能力。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "蜂窝：学生制作自己村子的旅行指南",
        "url": "http://mp.weixin.qq.com/s/7ErBQYCAYw4O-0zR3HIqZw",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [
          "兼:解决问题能力"
        ],
        "rawText": "蜂窝：学生制作自己村子的旅行指南 课程设计",
        "segments": [
          {
            "type": "link",
            "text": "蜂窝：学生制作自己村子的旅行指南",
            "url": "http://mp.weixin.qq.com/s/7ErBQYCAYw4O-0zR3HIqZw",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " "
          },
          {
            "type": "link",
            "text": "课程设计",
            "url": "http://fengwo.org.cn/2015/11/07/journal/",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "这个准备了6年的节目让孩子觉得设计很好玩",
        "url": "http://mp.weixin.qq.com/s/hSBuAdNSYhia5AkqpM810g",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "视频",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [
          "兼:解决问题能力"
        ],
        "rawText": "啊！设计：这个准备了6年的节目让孩子觉得设计很好玩",
        "segments": [
          {
            "type": "text",
            "text": "啊！设计："
          },
          {
            "type": "link",
            "text": "这个准备了6年的节目让孩子觉得设计很好玩",
            "url": "http://mp.weixin.qq.com/s/hSBuAdNSYhia5AkqpM810g",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "自然游戏",
        "url": "http://mp.weixin.qq.com/s/6zPqyd_AG6Ne-fkeltIw3w",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "游戏",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [
          "兼:乐学善学"
        ],
        "rawText": "自然游戏",
        "segments": [
          {
            "type": "link",
            "text": "自然游戏",
            "url": "http://mp.weixin.qq.com/s/6zPqyd_AG6Ne-fkeltIw3w",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "玩·画",
        "url": "http://mp.weixin.qq.com/s/e7OxbC98FoHhtexXtKuaEA",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "游戏",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [
          "兼:人文素养"
        ],
        "rawText": "玩·画",
        "segments": [
          {
            "type": "link",
            "text": "玩·画",
            "url": "http://mp.weixin.qq.com/s/e7OxbC98FoHhtexXtKuaEA",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "The Tinkering Studio：低成本动手造物与科学探究项目库",
        "url": "https://www.exploratorium.edu/tinkering/projects",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "Exploratorium",
        "lang": "英文",
        "secondaryTags": [
          "兼:解决问题能力"
        ],
        "rawText": "旧金山探索馆：The Tinkering Studio：低成本动手造物与科学探究项目库",
        "segments": [
          {
            "type": "text",
            "text": "旧金山探索馆："
          },
          {
            "type": "link",
            "text": "The Tinkering Studio：低成本动手造物与科学探究项目库",
            "url": "https://www.exploratorium.edu/tinkering/projects",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "Scratch：儿童图形化创意编程与故事制作平台",
        "url": "https://scratch.mit.edu/",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工具",
        "platform": "MIT",
        "lang": "多语种",
        "secondaryTags": [
          "兼:解决问题能力"
        ],
        "rawText": "MIT 媒体实验室：Scratch：儿童图形化创意编程与故事制作平台",
        "segments": [
          {
            "type": "text",
            "text": "MIT 媒体实验室："
          },
          {
            "type": "link",
            "text": "Scratch：儿童图形化创意编程与故事制作平台",
            "url": "https://scratch.mit.edu/",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "The Edible Schoolyard Project：菜园种植与厨房劳动开源教案库",
        "url": "https://edibleschoolyard.org/curriculum",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "官网",
        "lang": "英文",
        "secondaryTags": [
          "兼:营养与体格发展"
        ],
        "rawText": "The Edible Schoolyard Project：菜园种植与厨房劳动开源教案库",
        "segments": [
          {
            "type": "link",
            "text": "The Edible Schoolyard Project：菜园种植与厨房劳动开源教案库",
            "url": "https://edibleschoolyard.org/curriculum",
            "archiveUrl": null
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "mat-6",
    "library": "material",
    "title": "乐学善学",
    "customNum": "5",
    "partGroup": "第二组：教育过程的能力塑形（5–8）",
    "partGroupDesc": "",
    "intro": [
      {
        "text": "学习兴趣、好奇心、探索精神、学习习惯、自主学习与终身学习意识。",
        "segments": [
          {
            "type": "text",
            "text": "学习兴趣、好奇心、探索精神、学习习惯、自主学习与终身学习意识。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "TED丨作业答案网上一秒就找到了，孩子为啥还要去上学？",
        "url": "http://mp.weixin.qq.com/s/TbwGdXoWba3gCt6KNY4DRA",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "视频",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [
          "兼:解决问题能力"
        ],
        "rawText": "TED丨作业答案网上一秒就找到了，孩子为啥还要去上学？",
        "segments": [
          {
            "type": "link",
            "text": "TED丨作业答案网上一秒就找到了，孩子为啥还要去上学？",
            "url": "http://mp.weixin.qq.com/s/TbwGdXoWba3gCt6KNY4DRA",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "墙中洞",
        "url": "http://mp.weixin.qq.com/s/BwMp9auZUsEWBdWWY97zpA",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "视频",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [
          "兼:解决问题能力"
        ],
        "rawText": "孩子们可以自己教会自己知识吗：墙中洞",
        "segments": [
          {
            "type": "text",
            "text": "孩子们可以自己教会自己知识吗："
          },
          {
            "type": "link",
            "text": "墙中洞",
            "url": "http://mp.weixin.qq.com/s/BwMp9auZUsEWBdWWY97zpA",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "超能力卡大合集",
        "url": "https://shimo.im/doc/CaM71NAjWJQjb9VH",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工具",
        "platform": "石墨文档",
        "lang": null,
        "secondaryTags": [
          "兼:自我认知"
        ],
        "rawText": "超能力卡大合集",
        "segments": [
          {
            "type": "link",
            "text": "超能力卡大合集",
            "url": "https://shimo.im/doc/CaM71NAjWJQjb9VH",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "Thinking Routines Toolbox（思维惯例工具箱）",
        "url": "https://pz.harvard.edu/thinking-routines",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工具",
        "platform": "哈佛",
        "lang": "英文",
        "secondaryTags": [
          "兼:解决问题能力"
        ],
        "rawText": "哈佛 Project Zero：Thinking Routines Toolbox（思维惯例工具箱）",
        "segments": [
          {
            "type": "text",
            "text": "哈佛 Project Zero："
          },
          {
            "type": "link",
            "text": "Thinking Routines Toolbox（思维惯例工具箱）",
            "url": "https://pz.harvard.edu/thinking-routines",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "TED-Ed：全球教师与动画师共创的启发式微课库",
        "url": "https://ed.ted.com",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "视频",
        "platform": "TED",
        "lang": "多语种",
        "secondaryTags": [
          "兼:基础课程"
        ],
        "rawText": "TED-Ed：全球教师与动画师共创的启发式微课库",
        "segments": [
          {
            "type": "link",
            "text": "TED-Ed：全球教师与动画师共创的启发式微课库",
            "url": "https://ed.ted.com",
            "archiveUrl": null
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "mat-7",
    "library": "material",
    "title": "基础课程",
    "customNum": "6",
    "partGroup": "第二组：教育过程的能力塑形（5–8）",
    "partGroupDesc": "",
    "intro": [
      {
        "text": "在校期间基础文化知识课程及综合开源课包。",
        "segments": [
          {
            "type": "text",
            "text": "在校期间基础文化知识课程及综合开源课包。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "http://fengwo.org.cn/",
        "url": "http://fengwo.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "蜂窝",
        "lang": null,
        "secondaryTags": [
          "兼:乐学善学"
        ],
        "rawText": "蜂窝开源课程合集：http://fengwo.org.cn/",
        "segments": [
          {
            "type": "text",
            "text": "蜂窝开源课程合集："
          },
          {
            "type": "link",
            "text": "http://fengwo.org.cn/",
            "url": "http://fengwo.org.cn/",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "一年级一学期数学",
        "url": "http://mp.weixin.qq.com/s/6_eWEJIJ-KSB4oAah9rQ1w",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "一年级一学期数学",
        "segments": [
          {
            "type": "link",
            "text": "一年级一学期数学",
            "url": "http://mp.weixin.qq.com/s/6_eWEJIJ-KSB4oAah9rQ1w",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "Khan Academy（可汗学院）：免费 K-12 全学科自学课程",
        "url": "https://www.khanacademy.org",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "官网",
        "lang": "多语种",
        "secondaryTags": [
          "兼:乐学善学"
        ],
        "rawText": "Khan Academy（可汗学院）：免费 K-12 全学科自学课程",
        "segments": [
          {
            "type": "link",
            "text": "Khan Academy（可汗学院）：免费 K-12 全学科自学课程",
            "url": "https://www.khanacademy.org",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "PhET Interactive Simulations：物理/化学/数学互动仿真实验",
        "url": "https://phet.colorado.edu/",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工具",
        "platform": "CU Boulder",
        "lang": "多语种",
        "secondaryTags": [
          "兼:动手与劳动"
        ],
        "rawText": "科罗拉多大学：PhET Interactive Simulations：物理/化学/数学互动仿真实验",
        "segments": [
          {
            "type": "text",
            "text": "科罗拉多大学："
          },
          {
            "type": "link",
            "text": "PhET Interactive Simulations：物理/化学/数学互动仿真实验",
            "url": "https://phet.colorado.edu/",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "国家中小学智慧教育平台：官方免费基础教育数字课程库",
        "url": "https://basic.smartedu.cn/",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "官网",
        "lang": null,
        "secondaryTags": [],
        "rawText": "国家中小学智慧教育平台：官方免费基础教育数字课程库",
        "segments": [
          {
            "type": "link",
            "text": "国家中小学智慧教育平台：官方免费基础教育数字课程库",
            "url": "https://basic.smartedu.cn/",
            "archiveUrl": null
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "mat-8",
    "library": "material",
    "title": "人文素养",
    "customNum": "7",
    "partGroup": "第二组：教育过程的能力塑形（5–8）",
    "partGroupDesc": "",
    "intro": [
      {
        "text": "人文领域积累、艺术知识技能、审美感知欣赏与艺术创意表达。",
        "segments": [
          {
            "type": "text",
            "text": "人文领域积累、艺术知识技能、审美感知欣赏与艺术创意表达。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "蜂窝：音乐主题课",
        "url": "http://fengwo.org.cn/2016/06/01/music/",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "蜂窝",
        "lang": null,
        "secondaryTags": [],
        "rawText": "蜂窝：音乐主题课",
        "segments": [
          {
            "type": "link",
            "text": "蜂窝：音乐主题课",
            "url": "http://fengwo.org.cn/2016/06/01/music/",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "家庭音乐会",
        "url": "http://mp.weixin.qq.com/s/bUgQFfhCyMBfT29wUAxDwA",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "家庭音乐会",
        "segments": [
          {
            "type": "link",
            "text": "家庭音乐会",
            "url": "http://mp.weixin.qq.com/s/bUgQFfhCyMBfT29wUAxDwA",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "自然美与感恩",
        "url": "https://www.bilibili.com/video/av21988347?from=search&seid=8477999353826840604",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "视频",
        "platform": "B站",
        "lang": null,
        "secondaryTags": [],
        "rawText": "TED演讲：自然美与感恩",
        "segments": [
          {
            "type": "text",
            "text": "TED演讲："
          },
          {
            "type": "link",
            "text": "自然美与感恩",
            "url": "https://www.bilibili.com/video/av21988347?from=search&seid=8477999353826840604",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "秋天",
        "url": "http://mp.weixin.qq.com/s/g8_5RhgP2DrFo5MmXByW2Q",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "绘本",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [
          "兼:语言能力"
        ],
        "rawText": "秋天",
        "segments": [
          {
            "type": "link",
            "text": "秋天",
            "url": "http://mp.weixin.qq.com/s/g8_5RhgP2DrFo5MmXByW2Q",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "Tate Kids：艺术游戏、手工创意与名画探索",
        "url": "https://www.tate.org.uk/kids",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "游戏",
        "platform": "Tate",
        "lang": "英文",
        "secondaryTags": [
          "兼:动手与劳动"
        ],
        "rawText": "泰特美术馆：Tate Kids：艺术游戏、手工创意与名画探索",
        "segments": [
          {
            "type": "text",
            "text": "泰特美术馆："
          },
          {
            "type": "link",
            "text": "Tate Kids：艺术游戏、手工创意与名画探索",
            "url": "https://www.tate.org.uk/kids",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "Chrome Music Lab：零门槛互动音乐实验工具",
        "url": "https://musiclab.chromeexperiments.com/",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工具",
        "platform": "Google",
        "lang": "英文",
        "secondaryTags": [],
        "rawText": "Google：Chrome Music Lab：零门槛互动音乐实验工具",
        "segments": [
          {
            "type": "text",
            "text": "Google："
          },
          {
            "type": "link",
            "text": "Chrome Music Lab：零门槛互动音乐实验工具",
            "url": "https://musiclab.chromeexperiments.com/",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "NGA Education：儿童艺术互动与教师教案库",
        "url": "https://www.nga.gov/education.html",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "NGA",
        "lang": "英文",
        "secondaryTags": [],
        "rawText": "美国国家美术馆：NGA Education：儿童艺术互动与教师教案库",
        "segments": [
          {
            "type": "text",
            "text": "美国国家美术馆："
          },
          {
            "type": "link",
            "text": "NGA Education：儿童艺术互动与教师教案库",
            "url": "https://www.nga.gov/education.html",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "故宫博物院青少网站：传统文化、古建科普与互动手账",
        "url": "https://young.dpm.org.cn",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "故宫",
        "lang": null,
        "secondaryTags": [
          "兼:爱国意识"
        ],
        "rawText": "故宫博物院青少网站：传统文化、古建科普与互动手账",
        "segments": [
          {
            "type": "link",
            "text": "故宫博物院青少网站：传统文化、古建科普与互动手账",
            "url": "https://young.dpm.org.cn",
            "archiveUrl": null
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "mat-9",
    "library": "material",
    "title": "语言能力",
    "customNum": "8",
    "partGroup": "第二组：教育过程的能力塑形（5–8）",
    "partGroupDesc": "",
    "intro": [
      {
        "text": "阅读能力、写作能力与沟通表达能力（ABC 报告重点筛选议题之一）。",
        "segments": [
          {
            "type": "text",
            "text": "阅读能力、写作能力与沟通表达能力（ABC 报告重点筛选议题之一）。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "0-18岁阅读发展路径",
        "url": "http://mp.weixin.qq.com/s/M8xl68Bq82xw5wFp7wkoGA",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "文章",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "张守礼：0-18岁阅读发展路径",
        "segments": [
          {
            "type": "text",
            "text": "张守礼："
          },
          {
            "type": "link",
            "text": "0-18岁阅读发展路径",
            "url": "http://mp.weixin.qq.com/s/M8xl68Bq82xw5wFp7wkoGA",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "《石头汤》的2周上法",
        "url": "https://mp.weixin.qq.com/s/yga1XOssxYtC5jZ1s0uGFw",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [
          "兼:社会情感"
        ],
        "rawText": "美国老师讲绘本：《石头汤》的2周上法",
        "segments": [
          {
            "type": "text",
            "text": "美国老师讲绘本："
          },
          {
            "type": "link",
            "text": "《石头汤》的2周上法",
            "url": "https://mp.weixin.qq.com/s/yga1XOssxYtC5jZ1s0uGFw",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "《我的地图书》",
        "url": "http://mp.weixin.qq.com/s/xlsHFYm40edAont0KoaKhw",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [
          "兼:人文素养"
        ],
        "rawText": "开学第一课：《我的地图书》",
        "segments": [
          {
            "type": "text",
            "text": "开学第一课："
          },
          {
            "type": "link",
            "text": "《我的地图书》",
            "url": "http://mp.weixin.qq.com/s/xlsHFYm40edAont0KoaKhw",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "如何与四十个孩子一起读绘本：《城里最漂亮的巨人》",
        "url": "http://mp.weixin.qq.com/s/GXFtHBug7TThnMViNxNIHg",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [
          "兼:社会情感"
        ],
        "rawText": "如何与四十个孩子一起读绘本：《城里最漂亮的巨人》",
        "segments": [
          {
            "type": "link",
            "text": "如何与四十个孩子一起读绘本：《城里最漂亮的巨人》",
            "url": "http://mp.weixin.qq.com/s/GXFtHBug7TThnMViNxNIHg",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "如何给孩子上一堂绘本阅读课：《家》",
        "url": "http://mp.weixin.qq.com/s/bBapG3brI-KLs7oWKDmFoQ",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "如何给孩子上一堂绘本阅读课：《家》",
        "segments": [
          {
            "type": "link",
            "text": "如何给孩子上一堂绘本阅读课：《家》",
            "url": "http://mp.weixin.qq.com/s/bBapG3brI-KLs7oWKDmFoQ",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "男孩的宇宙",
        "url": "http://mp.weixin.qq.com/s/07yBs21menuV7pQVsPuyUA",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "绘本",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [
          "兼:人文素养"
        ],
        "rawText": "男孩的宇宙",
        "segments": [
          {
            "type": "link",
            "text": "男孩的宇宙",
            "url": "http://mp.weixin.qq.com/s/07yBs21menuV7pQVsPuyUA",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "StoryWeaver：开源多语种儿童绘本共读与翻译平台",
        "url": "https://storyweaver.org.in",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "绘本",
        "platform": "官网",
        "lang": "多语种",
        "secondaryTags": [],
        "rawText": "Pratham Books：StoryWeaver：开源多语种儿童绘本共读与翻译平台",
        "segments": [
          {
            "type": "text",
            "text": "Pratham Books："
          },
          {
            "type": "link",
            "text": "StoryWeaver：开源多语种儿童绘本共读与翻译平台",
            "url": "https://storyweaver.org.in",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "Literacy Cloud：免费儿童绘本与阅读教学视频库",
        "url": "https://literacycloud.org",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "绘本",
        "platform": "官网",
        "lang": "多语种",
        "secondaryTags": [],
        "rawText": "Room to Read：Literacy Cloud：免费儿童绘本与阅读教学视频库",
        "segments": [
          {
            "type": "text",
            "text": "Room to Read："
          },
          {
            "type": "link",
            "text": "Literacy Cloud：免费儿童绘本与阅读教学视频库",
            "url": "https://literacycloud.org",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "Storyline Online：演员朗读英文经典绘本与配套活动指南",
        "url": "https://storylineonline.net",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "视频",
        "platform": "官网",
        "lang": "英文",
        "secondaryTags": [],
        "rawText": "SAG-AFTRA Foundation：Storyline Online：演员朗读英文经典绘本与配套活动指南",
        "segments": [
          {
            "type": "text",
            "text": "SAG-AFTRA Foundation："
          },
          {
            "type": "link",
            "text": "Storyline Online：演员朗读英文经典绘本与配套活动指南",
            "url": "https://storylineonline.net",
            "archiveUrl": null
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "mat-10",
    "library": "material",
    "title": "自我认知",
    "customNum": "9",
    "partGroup": "第三组：面向未来的教育（9–14）",
    "partGroupDesc": "",
    "intro": [
      {
        "text": "了解自己、自我管理、明确个人发展方向与心理健康。",
        "segments": [
          {
            "type": "text",
            "text": "了解自己、自我管理、明确个人发展方向与心理健康。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "1",
        "url": "http://mp.weixin.qq.com/s/RXW3LhIbnD72AHWBdG1-hQ",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工作坊",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [
          "兼:社会情感"
        ],
        "rawText": "青年水卫士自我觉察：1 2 3 4",
        "segments": [
          {
            "type": "text",
            "text": "青年水卫士自我觉察："
          },
          {
            "type": "link",
            "text": "1",
            "url": "http://mp.weixin.qq.com/s/RXW3LhIbnD72AHWBdG1-hQ",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " "
          },
          {
            "type": "link",
            "text": "2",
            "url": "http://mp.weixin.qq.com/s/PpiQkVxTHhBejXrOoZWAnw",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " "
          },
          {
            "type": "link",
            "text": "3",
            "url": "http://mp.weixin.qq.com/s/o8F6hQeTU7uVoR5JXf2E_A",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " "
          },
          {
            "type": "link",
            "text": "4",
            "url": "http://mp.weixin.qq.com/s/rvSYiNgw5mKpwcmS0SM1GQ",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "职业",
        "url": "http://mp.weixin.qq.com/s/LKGdjPTLqSREUaYKgzaOAg",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "绘本",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [
          "兼:语言能力"
        ],
        "rawText": "职业",
        "segments": [
          {
            "type": "link",
            "text": "职业",
            "url": "http://mp.weixin.qq.com/s/LKGdjPTLqSREUaYKgzaOAg",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "Child Mind Institute：儿童青少年心理健康与情绪管理资料库",
        "url": "https://childmind.org/resources/",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "文章",
        "platform": "官网",
        "lang": "英文",
        "secondaryTags": [
          "兼:生命教育"
        ],
        "rawText": "Child Mind Institute：儿童青少年心理健康与情绪管理资料库",
        "segments": [
          {
            "type": "link",
            "text": "Child Mind Institute：儿童青少年心理健康与情绪管理资料库",
            "url": "https://childmind.org/resources/",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "RULER Approach：情绪识别与自我调节框架",
        "url": "https://rulerapproach.org/",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工具",
        "platform": "耶鲁",
        "lang": "英文",
        "secondaryTags": [
          "兼:社会情感"
        ],
        "rawText": "耶鲁情商中心：RULER Approach：情绪识别与自我调节框架",
        "segments": [
          {
            "type": "text",
            "text": "耶鲁情商中心："
          },
          {
            "type": "link",
            "text": "RULER Approach：情绪识别与自我调节框架",
            "url": "https://rulerapproach.org/",
            "archiveUrl": null
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "mat-11",
    "library": "material",
    "title": "社会情感",
    "customNum": "10",
    "partGroup": "第三组：面向未来的教育（9–14）",
    "partGroupDesc": "",
    "intro": [
      {
        "text": "共情能力、同伴关系、团队合作、道德观念与文明行为（ABC 报告重点筛选议题之一）。",
        "segments": [
          {
            "type": "text",
            "text": "共情能力、同伴关系、团队合作、道德观念与文明行为（ABC 报告重点筛选议题之一）。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "校园暴力",
        "url": "http://mp.weixin.qq.com/s/Z8VbEVxQmC6mMWOzPmEdrQ",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "文章",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [
          "兼:生命教育"
        ],
        "rawText": "校园暴力",
        "segments": [
          {
            "type": "link",
            "text": "校园暴力",
            "url": "http://mp.weixin.qq.com/s/Z8VbEVxQmC6mMWOzPmEdrQ",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "外国人、聋人、以及多元视角的普世性",
        "url": "http://mp.weixin.qq.com/s/Yx_5XVyNTRdc6wr4fFHDnw",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "文章",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [
          "兼:国际理解"
        ],
        "rawText": "外国人、聋人、以及多元视角的普世性",
        "segments": [
          {
            "type": "link",
            "text": "外国人、聋人、以及多元视角的普世性",
            "url": "http://mp.weixin.qq.com/s/Yx_5XVyNTRdc6wr4fFHDnw",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "红绿灯",
        "url": "https://shimo.im/doc/uE3F9NpH9GcecYC2",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "石墨文档",
        "lang": null,
        "secondaryTags": [],
        "rawText": "董祈奇：红绿灯",
        "segments": [
          {
            "type": "text",
            "text": "董祈奇："
          },
          {
            "type": "link",
            "text": "红绿灯",
            "url": "https://shimo.im/doc/uE3F9NpH9GcecYC2",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "为什么有歧视",
        "url": "https://shimo.im/doc/ta09zCRtGagG1pMz",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "石墨文档",
        "lang": null,
        "secondaryTags": [
          "兼:解决问题能力"
        ],
        "rawText": "章鱼哥：为什么有歧视",
        "segments": [
          {
            "type": "text",
            "text": "章鱼哥："
          },
          {
            "type": "link",
            "text": "为什么有歧视",
            "url": "https://shimo.im/doc/ta09zCRtGagG1pMz",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "通过互联网一起探讨“友情”，TA们知道了如何与现实中的朋友相处",
        "url": "http://mp.weixin.qq.com/s/0BcDgfekk570dWZaC10Oeg",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "蜂窝：通过互联网一起探讨“友情”，TA们知道了如何与现实中的朋友相处",
        "segments": [
          {
            "type": "text",
            "text": "蜂窝："
          },
          {
            "type": "link",
            "text": "通过互联网一起探讨“友情”，TA们知道了如何与现实中的朋友相处",
            "url": "http://mp.weixin.qq.com/s/0BcDgfekk570dWZaC10Oeg",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "泰国公益广告：弄脏衣服的孩子",
        "url": "http://m.weibo.cn/status/4033855574608932?wm=3333_2001&from=1069193010&sourcetype=weixin",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "视频",
        "platform": "微博",
        "lang": null,
        "secondaryTags": [],
        "rawText": "泰国公益广告：弄脏衣服的孩子",
        "segments": [
          {
            "type": "link",
            "text": "泰国公益广告：弄脏衣服的孩子",
            "url": "http://m.weibo.cn/status/4033855574608932?wm=3333_2001&from=1069193010&sourcetype=weixin",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "head over heel头朝下的生活",
        "url": "https://www.bilibili.com/video/av2567846?from=search&seid=8752990624070062557",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "视频",
        "platform": "B站",
        "lang": null,
        "secondaryTags": [],
        "rawText": "你的世界我不懂，但我知道我爱你：head over heel头朝下的生活",
        "segments": [
          {
            "type": "text",
            "text": "你的世界我不懂，但我知道我爱你："
          },
          {
            "type": "link",
            "text": "head over heel头朝下的生活",
            "url": "https://www.bilibili.com/video/av2567846?from=search&seid=8752990624070062557",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "？闭嘴，听别人说",
        "url": "http://v.youku.com/v_show/id_XODAzMzA5NTcy.html",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "视频",
        "platform": "优酷",
        "lang": null,
        "secondaryTags": [
          "兼:解决问题能力"
        ],
        "rawText": "想要帮助别人？闭嘴，听别人说",
        "segments": [
          {
            "type": "text",
            "text": "想要帮助别人"
          },
          {
            "type": "link",
            "text": "？闭嘴，听别人说",
            "url": "http://v.youku.com/v_show/id_XODAzMzA5NTcy.html",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "几个游戏",
        "url": "http://mp.weixin.qq.com/s/DswPxUidSmgdUz3ZCnLc-A",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "游戏",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "几个游戏",
        "segments": [
          {
            "type": "link",
            "text": "几个游戏",
            "url": "http://mp.weixin.qq.com/s/DswPxUidSmgdUz3ZCnLc-A",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "Greater Good in Education：社会情感学习课堂练习与活动库",
        "url": "https://ggie.berkeley.edu/",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "伯克利",
        "lang": "英文",
        "secondaryTags": [],
        "rawText": "UC Berkeley 大善科学中心：Greater Good in Education：社会情感学习课堂练习与活动库",
        "segments": [
          {
            "type": "text",
            "text": "UC Berkeley 大善科学中心："
          },
          {
            "type": "link",
            "text": "Greater Good in Education：社会情感学习课堂练习与活动库",
            "url": "https://ggie.berkeley.edu/",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "CASEL Framework：国际通用社会情感学习五大核心能力框架",
        "url": "https://casel.org/what-is-sel/the-casel-framework",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工具",
        "platform": "CASEL",
        "lang": "英文",
        "secondaryTags": [],
        "rawText": "CASEL Framework：国际通用社会情感学习五大核心能力框架",
        "segments": [
          {
            "type": "link",
            "text": "CASEL Framework：国际通用社会情感学习五大核心能力框架",
            "url": "https://casel.org/what-is-sel/the-casel-framework",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "Making Caring Common：共情力与品格培养家校资源",
        "url": "https://mcc.gse.harvard.edu/",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工具",
        "platform": "哈佛",
        "lang": "英文",
        "secondaryTags": [],
        "rawText": "哈佛教育学院：Making Caring Common：共情力与品格培养家校资源",
        "segments": [
          {
            "type": "text",
            "text": "哈佛教育学院："
          },
          {
            "type": "link",
            "text": "Making Caring Common：共情力与品格培养家校资源",
            "url": "https://mcc.gse.harvard.edu/",
            "archiveUrl": null
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "mat-12",
    "library": "material",
    "title": "信息获取与认知",
    "customNum": "11",
    "partGroup": "第三组：面向未来的教育（9–14）",
    "partGroupDesc": "",
    "intro": [
      {
        "text": "信息收集与鉴别能力、信息利用能力与理性思维。",
        "segments": [
          {
            "type": "text",
            "text": "信息收集与鉴别能力、信息利用能力与理性思维。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "“百度一下”就会搜索信息了？孩子需要知道更多搜索策略丨网络素养锦囊",
        "url": "http://mp.weixin.qq.com/s/neY9gQvQPut2YYdBOgx75g",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工具",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "“百度一下”就会搜索信息了？孩子需要知道更多搜索策略丨网络素养锦囊",
        "segments": [
          {
            "type": "link",
            "text": "“百度一下”就会搜索信息了？孩子需要知道更多搜索策略丨网络素养锦囊",
            "url": "http://mp.weixin.qq.com/s/neY9gQvQPut2YYdBOgx75g",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "Digital Citizenship Curriculum（K-12 数字公民课程）",
        "url": "https://www.commonsense.org/education/digital-citizenship/curriculum",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "官网",
        "lang": "英文",
        "secondaryTags": [
          "兼:社会情感"
        ],
        "rawText": "Common Sense Education：Digital Citizenship Curriculum（K-12 数字公民课程）",
        "segments": [
          {
            "type": "text",
            "text": "Common Sense Education："
          },
          {
            "type": "link",
            "text": "Digital Citizenship Curriculum（K-12 数字公民课程）",
            "url": "https://www.commonsense.org/education/digital-citizenship/curriculum",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "Checkology：信息核查与新闻素养虚拟课堂",
        "url": "https://checkology.org",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "官网",
        "lang": "英文",
        "secondaryTags": [],
        "rawText": "News Literacy Project：Checkology：信息核查与新闻素养虚拟课堂",
        "segments": [
          {
            "type": "text",
            "text": "News Literacy Project："
          },
          {
            "type": "link",
            "text": "Checkology：信息核查与新闻素养虚拟课堂",
            "url": "https://checkology.org",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "Day of AI：零基础 K-12 人工智能素养免费课程",
        "url": "https://dayofai.org",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "MIT",
        "lang": "英文",
        "secondaryTags": [
          "兼:解决问题能力"
        ],
        "rawText": "MIT RAISE：Day of AI：零基础 K-12 人工智能素养免费课程",
        "segments": [
          {
            "type": "text",
            "text": "MIT RAISE："
          },
          {
            "type": "link",
            "text": "Day of AI：零基础 K-12 人工智能素养免费课程",
            "url": "https://dayofai.org",
            "archiveUrl": null
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "mat-13",
    "library": "material",
    "title": "解决问题能力",
    "customNum": "12",
    "partGroup": "第三组：面向未来的教育（9–14）",
    "partGroupDesc": "",
    "intro": [
      {
        "text": "问题意识与行动力、想象创新与批判性思维（ABC 报告重点筛选议题之一）。",
        "segments": [
          {
            "type": "text",
            "text": "问题意识与行动力、想象创新与批判性思维（ABC 报告重点筛选议题之一）。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "d.school Resources：K-12 设计思维方法卡与创意工具包",
        "url": "https://dschool.stanford.edu/resources/",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工具",
        "platform": "斯坦福",
        "lang": "英文",
        "secondaryTags": [],
        "rawText": "斯坦福设计学院：d.school Resources：K-12 设计思维方法卡与创意工具包",
        "segments": [
          {
            "type": "text",
            "text": "斯坦福设计学院："
          },
          {
            "type": "link",
            "text": "d.school Resources：K-12 设计思维方法卡与创意工具包",
            "url": "https://dschool.stanford.edu/resources/",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "Design for Change（DFC）：全球儿童“I CAN”四步社会创新工具包",
        "url": "https://www.dfcworld.com",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工具",
        "platform": "官网",
        "lang": "多语种",
        "secondaryTags": [
          "兼:社会情感"
        ],
        "rawText": "Design for Change（DFC）：全球儿童“I CAN”四步社会创新工具包",
        "segments": [
          {
            "type": "link",
            "text": "Design for Change（DFC）：全球儿童“I CAN”四步社会创新工具包",
            "url": "https://www.dfcworld.com",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "PBLWorks：项目式学习（PBL）设计与实施指南",
        "url": "https://www.pblworks.org",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "官网",
        "lang": "英文",
        "secondaryTags": [
          "兼:乐学善学"
        ],
        "rawText": "Buck Institute for Education：PBLWorks：项目式学习（PBL）设计与实施指南",
        "segments": [
          {
            "type": "text",
            "text": "Buck Institute for Education："
          },
          {
            "type": "link",
            "text": "PBLWorks：项目式学习（PBL）设计与实施指南",
            "url": "https://www.pblworks.org",
            "archiveUrl": null
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "mat-14",
    "library": "material",
    "title": "爱国意识",
    "customNum": "13",
    "partGroup": "第三组：面向未来的教育（9–14）",
    "partGroupDesc": "",
    "intro": [
      {
        "text": "国家认同与社会责任。",
        "segments": [
          {
            "type": "text",
            "text": "国家认同与社会责任。"
          }
        ]
      },
      {
        "text": "交叉参考：`7. 人文素养` 中[故宫博物院青少网站](https://young.dpm.org.cn)（中华传统文化与历史认同，`兼:爱国意识`）。",
        "segments": [
          {
            "type": "text",
            "text": "交叉参考：`7. 人文素养` 中"
          },
          {
            "type": "link",
            "text": "故宫博物院青少网站",
            "url": "https://young.dpm.org.cn",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（中华传统文化与历史认同，`兼:爱国意识`）。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "Roots & Shoots（根与芽）：青年/儿童社区关怀与环境行动项目",
        "url": "https://rootsandshoots.global/",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工具",
        "platform": "官网",
        "lang": "多语种",
        "secondaryTags": [
          "兼:国际理解"
        ],
        "rawText": "珍·古道尔研究会：Roots & Shoots（根与芽）：青年/儿童社区关怀与环境行动项目",
        "segments": [
          {
            "type": "text",
            "text": "珍·古道尔研究会："
          },
          {
            "type": "link",
            "text": "Roots & Shoots（根与芽）：青年/儿童社区关怀与环境行动项目",
            "url": "https://rootsandshoots.global/",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "Learning to Give：K-12 公益精神、社区服务与公民责任教案库",
        "url": "https://www.learningtogive.org",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "官网",
        "lang": "英文",
        "secondaryTags": [
          "兼:社会情感"
        ],
        "rawText": "Learning to Give：K-12 公益精神、社区服务与公民责任教案库",
        "segments": [
          {
            "type": "link",
            "text": "Learning to Give：K-12 公益精神、社区服务与公民责任教案库",
            "url": "https://www.learningtogive.org",
            "archiveUrl": null
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "mat-15",
    "library": "material",
    "title": "国际理解",
    "customNum": "14",
    "partGroup": "第三组：面向未来的教育（9–14）",
    "partGroupDesc": "",
    "intro": [
      {
        "text": "开放心态与国际理解视野。",
        "segments": [
          {
            "type": "text",
            "text": "开放心态与国际理解视野。"
          }
        ]
      },
      {
        "text": "交叉参考：`10. 社会情感`《外国人、聋人、以及多元视角的普世性》；`13. 爱国意识`《Roots & Shoots（根与芽）》。",
        "segments": [
          {
            "type": "text",
            "text": "交叉参考：`10. 社会情感`《外国人、聋人、以及多元视角的普世性》；`13. 爱国意识`《Roots & Shoots（根与芽）》。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "The World's Largest Lesson：联合国可持续发展目标（SDGs）开源教案与动画",
        "url": "https://worldslargestlesson.globalgoals.org/",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "UNICEF/UNESCO",
        "lang": "多语种",
        "secondaryTags": [
          "兼:解决问题能力"
        ],
        "rawText": "The World's Largest Lesson：联合国可持续发展目标（SDGs）开源教案与动画",
        "segments": [
          {
            "type": "link",
            "text": "The World's Largest Lesson：联合国可持续发展目标（SDGs）开源教案与动画",
            "url": "https://worldslargestlesson.globalgoals.org/",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "Dollar Street：用照片看全球不同收入家庭的真实日常",
        "url": "https://www.gapminder.org/dollar-street/",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工具",
        "platform": "官网",
        "lang": "英文",
        "secondaryTags": [
          "兼:社会情感"
        ],
        "rawText": "Gapminder：Dollar Street：用照片看全球不同收入家庭的真实日常",
        "segments": [
          {
            "type": "text",
            "text": "Gapminder："
          },
          {
            "type": "link",
            "text": "Dollar Street：用照片看全球不同收入家庭的真实日常",
            "url": "https://www.gapminder.org/dollar-street/",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "Global Citizenship Education（全球公民与和平教育资源）",
        "url": "https://www.unesco.org/en/global-citizenship-peace-education",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工具",
        "platform": "UNESCO",
        "lang": "英文",
        "secondaryTags": [],
        "rawText": "联合国教科文组织：Global Citizenship Education（全球公民与和平教育资源）",
        "segments": [
          {
            "type": "text",
            "text": "联合国教科文组织："
          },
          {
            "type": "link",
            "text": "Global Citizenship Education（全球公民与和平教育资源）",
            "url": "https://www.unesco.org/en/global-citizenship-peace-education",
            "archiveUrl": null
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "mat-16",
    "library": "material",
    "title": "家庭与亲子陪伴",
    "customNum": "",
    "partGroup": "面向家长",
    "partGroupDesc": "教育在家庭：亲子关系模式、儿童心理发展参考、家庭沟通与亲子互动游戏。",
    "intro": [],
    "items": [
      {
        "name": "你的N岁孩子",
        "url": "http://9181.367edu.com/?a=wap.article&uid=9181&id=106555&share_wxid=&share_openid=",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "文章",
        "platform": null,
        "lang": null,
        "secondaryTags": [],
        "rawText": "7-12岁儿童心理发展：你的N岁孩子",
        "segments": [
          {
            "type": "text",
            "text": "7-12岁儿童心理发展："
          },
          {
            "type": "link",
            "text": "你的N岁孩子",
            "url": "http://9181.367edu.com/?a=wap.article&uid=9181&id=106555&share_wxid=&share_openid=",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "家长-孩子关系模式",
        "url": "http://mp.weixin.qq.com/s/mI7XWQNEzwMOFoH7kCfFDA",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "文章",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "家长-孩子关系模式",
        "segments": [
          {
            "type": "link",
            "text": "家长-孩子关系模式",
            "url": "http://mp.weixin.qq.com/s/mI7XWQNEzwMOFoH7kCfFDA",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "泰国出走女孩",
        "url": "https://www.bilibili.com/video/av10633851/",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "视频",
        "platform": "B站",
        "lang": null,
        "secondaryTags": [],
        "rawText": "理解父母对自己的付出，泰国出走女孩",
        "segments": [
          {
            "type": "text",
            "text": "理解父母对自己的付出，"
          },
          {
            "type": "link",
            "text": "泰国出走女孩",
            "url": "https://www.bilibili.com/video/av10633851/",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "先别着急骂孩子",
        "url": "https://www.bilibili.com/video/av8844994/",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "视频",
        "platform": "B站",
        "lang": null,
        "secondaryTags": [],
        "rawText": "泰国广告片：先别着急骂孩子",
        "segments": [
          {
            "type": "text",
            "text": "泰国广告片："
          },
          {
            "type": "link",
            "text": "先别着急骂孩子",
            "url": "https://www.bilibili.com/video/av8844994/",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "亲子游戏",
        "url": "http://mp.weixin.qq.com/s/yTHZwQgXME0Wq7AhZqCXOA",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "游戏",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "亲子游戏",
        "segments": [
          {
            "type": "link",
            "text": "亲子游戏",
            "url": "http://mp.weixin.qq.com/s/yTHZwQgXME0Wq7AhZqCXOA",
            "archiveUrl": null
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "mat-17",
    "library": "material",
    "title": "教师成长与课堂实践",
    "customNum": "",
    "partGroup": "面向教师",
    "partGroupDesc": "学习在学校：课堂观察、教学方法、班级管理、教师工作坊与故事/戏剧/美感赋能。",
    "intro": [],
    "items": [
      {
        "name": "我在大陆上课很紧张，因为这里见不得冷场|独家",
        "url": "http://mp.weixin.qq.com/s/vkNuv0a4nd5U6p4FFT6LXg",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "文章",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "李玉贵：我在大陆上课很紧张，因为这里见不得冷场|独家",
        "segments": [
          {
            "type": "text",
            "text": "李玉贵："
          },
          {
            "type": "link",
            "text": "我在大陆上课很紧张，因为这里见不得冷场|独家",
            "url": "http://mp.weixin.qq.com/s/vkNuv0a4nd5U6p4FFT6LXg",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "美国小学老师的一天是怎么过的",
        "url": "http://mp.weixin.qq.com/s/m0WF7Se4Yze2i8McB7ERPA",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "文章",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "美国小学老师的一天是怎么过的",
        "segments": [
          {
            "type": "link",
            "text": "美国小学老师的一天是怎么过的",
            "url": "http://mp.weixin.qq.com/s/m0WF7Se4Yze2i8McB7ERPA",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "如何进行儿童观察",
        "url": "http://mp.weixin.qq.com/s/MAAbwn0fhHDlHH7XTGv-Mg",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "文章",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "华德福：如何进行儿童观察",
        "segments": [
          {
            "type": "text",
            "text": "华德福："
          },
          {
            "type": "link",
            "text": "如何进行儿童观察",
            "url": "http://mp.weixin.qq.com/s/MAAbwn0fhHDlHH7XTGv-Mg",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "Sally谈治疗艺术",
        "url": "http://mp.weixin.qq.com/mp/appmsg/show?__biz=MjM5NTgxMjE4MQ%3D%3D&appmsgid=10000317&itemidx=1&sign=6cfcfd6ff01d24d24e972b30&scene=2#wechat_redirect",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "文章",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "华德福：Sally谈治疗艺术",
        "segments": [
          {
            "type": "text",
            "text": "华德福："
          },
          {
            "type": "link",
            "text": "Sally谈治疗艺术",
            "url": "http://mp.weixin.qq.com/mp/appmsg/show?__biz=MjM5NTgxMjE4MQ%3D%3D&appmsgid=10000317&itemidx=1&sign=6cfcfd6ff01d24d24e972b30&scene=2#wechat_redirect",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "华德福：课堂管理观察笔记",
        "url": "http://mp.weixin.qq.com/mp/appmsg/show?__biz=MjM5NTgxMjE4MQ%3D%3D&appmsgid=10000321&itemidx=1&sign=4703feed1dde7470109ef4644e972b30&scene=2#wechat_redirect",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "文章",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "华德福：课堂管理观察笔记",
        "segments": [
          {
            "type": "link",
            "text": "华德福：课堂管理观察笔记",
            "url": "http://mp.weixin.qq.com/mp/appmsg/show?__biz=MjM5NTgxMjE4MQ%3D%3D&appmsgid=10000321&itemidx=1&sign=4703feed1dde7470109ef4644e972b30&scene=2#wechat_redirect",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "华德福：给不同气质类型的孩子讲故事",
        "url": "http://mp.weixin.qq.com/s/UgCyCW4PTvbbp5gnAgZi5A",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "文章",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [
          "兼:语言能力"
        ],
        "rawText": "华德福：给不同气质类型的孩子讲故事",
        "segments": [
          {
            "type": "link",
            "text": "华德福：给不同气质类型的孩子讲故事",
            "url": "http://mp.weixin.qq.com/s/UgCyCW4PTvbbp5gnAgZi5A",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "滋养童年工作坊",
        "url": "http://mp.weixin.qq.com/s/p6s8EWAdseC1Rn_9Ak2M8Q",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工作坊",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "希子：滋养童年工作坊",
        "segments": [
          {
            "type": "text",
            "text": "希子："
          },
          {
            "type": "link",
            "text": "滋养童年工作坊",
            "url": "http://mp.weixin.qq.com/s/p6s8EWAdseC1Rn_9Ak2M8Q",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "Jessica讲故事工作坊",
        "url": "http://mp.weixin.qq.com/s/_Dree2msMNn6rIIcGhc5ow",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工作坊",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [
          "兼:语言能力"
        ],
        "rawText": "Jessica讲故事工作坊",
        "segments": [
          {
            "type": "link",
            "text": "Jessica讲故事工作坊",
            "url": "http://mp.weixin.qq.com/s/_Dree2msMNn6rIIcGhc5ow",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "Vbus：应用戏剧新公益体验式工作坊",
        "url": "http://mp.weixin.qq.com/s/vONc5ALv_PeGSFUy5JpR_w",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工作坊",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "Vbus：应用戏剧新公益体验式工作坊",
        "segments": [
          {
            "type": "link",
            "text": "Vbus：应用戏剧新公益体验式工作坊",
            "url": "http://mp.weixin.qq.com/s/vONc5ALv_PeGSFUy5JpR_w",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "恭明：共生舞",
        "url": "http://mp.weixin.qq.com/s/Sgrydao-GrZqjOS0d4OQGA",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工作坊",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "恭明：共生舞",
        "segments": [
          {
            "type": "link",
            "text": "恭明：共生舞",
            "url": "http://mp.weixin.qq.com/s/Sgrydao-GrZqjOS0d4OQGA",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "协作与教学工作坊",
        "url": "http://mp.weixin.qq.com/s/gG9scd55VWaNaOX581XaGw",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工作坊",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "恭明：协作与教学工作坊",
        "segments": [
          {
            "type": "text",
            "text": "恭明："
          },
          {
            "type": "link",
            "text": "协作与教学工作坊",
            "url": "http://mp.weixin.qq.com/s/gG9scd55VWaNaOX581XaGw",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "恭明：协作与教学工作坊vol2-2角色扮演",
        "url": "http://mp.weixin.qq.com/s/TbzoTINBMJBwC74Rr88_TA",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工作坊",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "恭明：协作与教学工作坊vol2-2角色扮演",
        "segments": [
          {
            "type": "link",
            "text": "恭明：协作与教学工作坊vol2-2角色扮演",
            "url": "http://mp.weixin.qq.com/s/TbzoTINBMJBwC74Rr88_TA",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "协作与教学工作坊vol2-1激活课堂",
        "url": "http://mp.weixin.qq.com/s/avWjGLf4n8bxF6yNMdZ-_A",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工作坊",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "恭明：协作与教学工作坊vol2-1激活课堂",
        "segments": [
          {
            "type": "text",
            "text": "恭明："
          },
          {
            "type": "link",
            "text": "协作与教学工作坊vol2-1激活课堂",
            "url": "http://mp.weixin.qq.com/s/avWjGLf4n8bxF6yNMdZ-_A",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "恭明：合木第二期",
        "url": "http://mp.weixin.qq.com/s/u_PRjzYkjyhyjEtFZcgdNQ",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工作坊",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "恭明：合木第二期",
        "segments": [
          {
            "type": "link",
            "text": "恭明：合木第二期",
            "url": "http://mp.weixin.qq.com/s/u_PRjzYkjyhyjEtFZcgdNQ",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "协作与教学工作坊",
        "url": "http://mp.weixin.qq.com/s/bwVnXVEZjcXpvjSLw3TgZg",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工作坊",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "协作与教学工作坊",
        "segments": [
          {
            "type": "link",
            "text": "协作与教学工作坊",
            "url": "http://mp.weixin.qq.com/s/bwVnXVEZjcXpvjSLw3TgZg",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "美感教育工作坊",
        "url": "http://mp.weixin.qq.com/s/P2WrXqG1KklP4jO4T5Lf5w",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工作坊",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [
          "兼:人文素养"
        ],
        "rawText": "乐生源：美感教育工作坊",
        "segments": [
          {
            "type": "text",
            "text": "乐生源："
          },
          {
            "type": "link",
            "text": "美感教育工作坊",
            "url": "http://mp.weixin.qq.com/s/P2WrXqG1KklP4jO4T5Lf5w",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "师说",
        "url": "http://mp.weixin.qq.com/s/DfU9Aj33eUrZ6-_FXXKwhA",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "视频",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "爱思：师说合集",
        "segments": [
          {
            "type": "text",
            "text": "爱思："
          },
          {
            "type": "link",
            "text": "师说",
            "url": "http://mp.weixin.qq.com/s/DfU9Aj33eUrZ6-_FXXKwhA",
            "archiveUrl": null
          },
          {
            "type": "link",
            "text": "合集",
            "url": "http://mp.weixin.qq.com/s/DyIE1DE5rs-uV7kfEhJ1ZQ",
            "archiveUrl": null
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "mat-18",
    "library": "material",
    "title": "商业与社会支持教育",
    "customNum": "",
    "partGroup": "面向社会",
    "partGroupDesc": "商业与社会力量支持教育：企业社会责任（CSR）、商业向善实践、教育公益合作平台与跨界社会支持网络。",
    "intro": [
      {
        "text": "商业企业、社会企业与跨界资源如何参与并支持一线教育发展。",
        "segments": [
          {
            "type": "text",
            "text": "商业企业、社会企业与跨界资源如何参与并支持一线教育发展。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "课程介绍",
        "url": "https://mp.weixin.qq.com/s/L3VWWlEF3699HHrlPFFUWA",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": null,
        "platform": null,
        "lang": null,
        "secondaryTags": [],
        "rawText": "C计划思辨课｜课程介绍｜通过绘本、经典读物和现实议题讨论，引导儿童深度阅读、独立思考、论证表达与写作；课程类型及适用年龄因课型而异。",
        "segments": [
          {
            "type": "bold",
            "text": "C计划思辨课"
          },
          {
            "type": "text",
            "text": "｜"
          },
          {
            "type": "link",
            "text": "课程介绍",
            "url": "https://mp.weixin.qq.com/s/L3VWWlEF3699HHrlPFFUWA",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "｜通过绘本、经典读物和现实议题讨论，引导儿童深度阅读、独立思考、论证表达与写作；课程类型及适用年龄因课型而异。"
          }
        ],
        "children": []
      },
      {
        "name": "介绍文章（微信公众号）",
        "url": "https://mp.weixin.qq.com/s/iHOxnUYrpaWGS3hg1xxp8g",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": null,
        "platform": null,
        "lang": null,
        "secondaryTags": [],
        "rawText": "Domath 数学实验室｜介绍文章（微信公众号）｜面向学校、家庭与教育从业者开展数学课程、主题营会、工程项目和数学文化活动，通过游戏、制作、表达和真实问题，引导孩子探索数学与工程。",
        "segments": [
          {
            "type": "bold",
            "text": "Domath 数学实验室"
          },
          {
            "type": "text",
            "text": "｜"
          },
          {
            "type": "link",
            "text": "介绍文章（微信公众号）",
            "url": "https://mp.weixin.qq.com/s/iHOxnUYrpaWGS3hg1xxp8g",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "｜面向学校、家庭与教育从业者开展数学课程、主题营会、工程项目和数学文化活动，通过游戏、制作、表达和真实问题，引导孩子探索数学与工程。"
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "mat-19",
    "library": "material",
    "title": "教育视野与教改记录",
    "customNum": "",
    "partGroup": "教育视野与方法工具",
    "partGroupDesc": "独立板块：跳出具体课堂与家庭之外，提供打开教育视野的教改记录、纪录片与影单，以及营会组织与团队效率工具。",
    "intro": [
      {
        "text": "支教反思、新教育选择、课本改造、教育纪录片与影单。",
        "segments": [
          {
            "type": "text",
            "text": "支教反思、新教育选择、课本改造、教育纪录片与影单。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "面对新教育，家长该如何选择",
        "url": "http://mp.weixin.qq.com/s/oVG1ncdd_sj7fr509iwXzg",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "文章",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "王晓峰：面对新教育，家长该如何选择",
        "segments": [
          {
            "type": "text",
            "text": "王晓峰："
          },
          {
            "type": "link",
            "text": "面对新教育，家长该如何选择",
            "url": "http://mp.weixin.qq.com/s/oVG1ncdd_sj7fr509iwXzg",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "我们在什么样的教育局势下再谈支教",
        "url": "http://mp.weixin.qq.com/s/0SVvs8sztD2F48O-Het2LQ",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "文章",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "梁晓燕：我们在什么样的教育局势下再谈支教",
        "segments": [
          {
            "type": "text",
            "text": "梁晓燕："
          },
          {
            "type": "link",
            "text": "我们在什么样的教育局势下再谈支教",
            "url": "http://mp.weixin.qq.com/s/0SVvs8sztD2F48O-Het2LQ",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "陈慕天：改造课本",
        "url": "http://mp.weixin.qq.com/s/JiOzsreONc82nPYYQMUxFg",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "文章",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "陈慕天：改造课本",
        "segments": [
          {
            "type": "link",
            "text": "陈慕天：改造课本",
            "url": "http://mp.weixin.qq.com/s/JiOzsreONc82nPYYQMUxFg",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "第二集教育",
        "url": "https://www.bilibili.com/video/av6009278?from=search&seid=4209498631688759003",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "视频",
        "platform": "B站",
        "lang": null,
        "secondaryTags": [],
        "rawText": "你所不了解的西方故事第二集教育",
        "segments": [
          {
            "type": "text",
            "text": "你所不了解的西方故事"
          },
          {
            "type": "link",
            "text": "第二集教育",
            "url": "https://www.bilibili.com/video/av6009278?from=search&seid=4209498631688759003",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "教育能改变吗？",
        "url": "https://www.bilibili.com/video/av7149234?from=search&seid=3180975651527305952",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "视频",
        "platform": "B站",
        "lang": null,
        "secondaryTags": [],
        "rawText": "纪录片：教育能改变吗？",
        "segments": [
          {
            "type": "text",
            "text": "纪录片："
          },
          {
            "type": "link",
            "text": "教育能改变吗？",
            "url": "https://www.bilibili.com/video/av7149234?from=search&seid=3180975651527305952",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "中国教育改革调查",
        "url": "https://www.bilibili.com/video/av2217757?from=search&seid=18038445388680233978",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "视频",
        "platform": "B站",
        "lang": null,
        "secondaryTags": [],
        "rawText": "盗火者：中国教育改革调查",
        "segments": [
          {
            "type": "text",
            "text": "盗火者："
          },
          {
            "type": "link",
            "text": "中国教育改革调查",
            "url": "https://www.bilibili.com/video/av2217757?from=search&seid=18038445388680233978",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "豆列",
        "url": "https://www.douban.com/doulist/49250700/",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "视频",
        "platform": "豆瓣",
        "lang": null,
        "secondaryTags": [],
        "rawText": "教育电影：豆列",
        "segments": [
          {
            "type": "text",
            "text": "教育电影："
          },
          {
            "type": "link",
            "text": "豆列",
            "url": "https://www.douban.com/doulist/49250700/",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "爱奇艺播放",
        "url": "https://www.iqiyi.com/a_2d80m0p3v2d.html",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": null,
        "platform": null,
        "lang": null,
        "secondaryTags": [],
        "rawText": "纪录片《斯民小学》｜爱奇艺播放｜哔哩哔哩播放｜以传唱数代的校歌、儿歌串起百年校史，通过老校友寻访与孩子们的校园生活，呈现一所乡村小学从生源低谷到开放办学、重新吸引城市家庭的经历。",
        "segments": [
          {
            "type": "bold",
            "text": "纪录片《斯民小学》"
          },
          {
            "type": "text",
            "text": "｜"
          },
          {
            "type": "link",
            "text": "爱奇艺播放",
            "url": "https://www.iqiyi.com/a_2d80m0p3v2d.html",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "｜"
          },
          {
            "type": "link",
            "text": "哔哩哔哩播放",
            "url": "https://www.bilibili.com/video/BV1Bh4y117Rf/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "｜以传唱数代的校歌、儿歌串起百年校史，通过老校友寻访与孩子们的校园生活，呈现一所乡村小学从生源低谷到开放办学、重新吸引城市家庭的经历。"
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "mat-20",
    "library": "material",
    "title": "营会组织与通用工具",
    "customNum": "",
    "partGroup": "教育视野与方法工具",
    "partGroupDesc": "独立板块：跳出具体课堂与家庭之外，提供打开教育视野的教改记录、纪录片与影单，以及营会组织与团队效率工具。",
    "intro": [
      {
        "text": "乡村夏令营筹备、营会体验与团队通用效率工具。",
        "segments": [
          {
            "type": "text",
            "text": "乡村夏令营筹备、营会体验与团队通用效率工具。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "乡村夏令营干货汇总",
        "url": "http://mp.weixin.qq.com/s/kjQB8zbHH8OEqgIkRBAjlA",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "文章",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "ev论坛：乡村夏令营干货汇总",
        "segments": [
          {
            "type": "text",
            "text": "ev论坛："
          },
          {
            "type": "link",
            "text": "乡村夏令营干货汇总",
            "url": "http://mp.weixin.qq.com/s/kjQB8zbHH8OEqgIkRBAjlA",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "夏令营一日课程",
        "url": "http://mp.weixin.qq.com/s/gcBVVZeJV93FJJR_dx7Hgw",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "课程",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "EV：夏令营一日课程",
        "segments": [
          {
            "type": "text",
            "text": "EV："
          },
          {
            "type": "link",
            "text": "夏令营一日课程",
            "url": "http://mp.weixin.qq.com/s/gcBVVZeJV93FJJR_dx7Hgw",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "夏令营一日体验",
        "url": "http://mp.weixin.qq.com/s/iFH7CLTvuy5OAxt52pgEVQ",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工作坊",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "夏令营一日体验",
        "segments": [
          {
            "type": "link",
            "text": "夏令营一日体验",
            "url": "http://mp.weixin.qq.com/s/iFH7CLTvuy5OAxt52pgEVQ",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "EXCEL",
        "url": "http://mp.weixin.qq.com/s/8WTUr0UftFmPMuP_-wyl0g",
        "archiveUrl": null,
        "status": "listed",
        "mediaType": "工具",
        "platform": "公众号",
        "lang": null,
        "secondaryTags": [],
        "rawText": "EXCEL",
        "segments": [
          {
            "type": "link",
            "text": "EXCEL",
            "url": "http://mp.weixin.qq.com/s/8WTUr0UftFmPMuP_-wyl0g",
            "archiveUrl": null
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  }
];

const NGO_SECTIONS = [
  {
    "id": "ngo-1",
    "library": "ngo",
    "title": "公众倡导和政策影响",
    "customNum": "1",
    "intro": [
      {
        "text": "不直接服务孩子，而是通过研究、政策建言、行业平台、传播倡导影响教育生态。",
        "segments": [
          {
            "type": "text",
            "text": "不直接服务孩子，而是通过研究、政策建言、行业平台、传播倡导影响教育生态。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "21世纪教育研究院",
        "url": "http://www.eduinnovations.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "21世纪教育研究院（\"教育公平\"倡导，民办教育政策研究与谏言，杨东平创办）⚠️ 据 2026 线索：2025.4 因\"未经登记擅自以民非名义活动\"被北京市民政部门取缔，\"二十一世纪教育研究院\"名义仍以其他形态活动，法律主体待核实",
        "segments": [
          {
            "type": "link",
            "text": "21世纪教育研究院",
            "url": "http://www.eduinnovations.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（\"教育公平\"倡导，民办教育政策研究与谏言，杨东平创办）⚠️ 据 2026 线索：2025.4 因\"未经登记擅自以民非名义活动\"被北京市民政部门取缔，\"二十一世纪教育研究院\"名义仍以其他形态活动，法律主体待核实"
          }
        ],
        "children": [],
        "wechat": "21世纪教育研究院（eduyanjiuyuan）"
      },
      {
        "name": "立场-教育对话",
        "url": "http://www.lichang.org/geqizazhi.html",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "《立场-教育对话》（电子杂志，观点与资讯）",
        "segments": [
          {
            "type": "text",
            "text": "《"
          },
          {
            "type": "link",
            "text": "立场-教育对话",
            "url": "http://www.lichang.org/geqizazhi.html",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "》（电子杂志，观点与资讯）"
          }
        ],
        "children": []
      },
      {
        "name": "益学会",
        "url": "http://fanyi.edu2do.com/",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://fanyi.edu2do.com/",
        "status": "archived",
        "isPending": false,
        "rawText": "益学会（教育中文翻译、资讯，已挂）",
        "segments": [
          {
            "type": "link",
            "text": "益学会",
            "url": "http://fanyi.edu2do.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://fanyi.edu2do.com/"
          },
          {
            "type": "text",
            "text": "（教育中文翻译、资讯，已挂）"
          }
        ],
        "children": []
      },
      {
        "name": "科学松鼠会",
        "url": "http://songshuhui.com/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "科学松鼠会 ｜ 果壳网（另类科普、科学传播）",
        "segments": [
          {
            "type": "link",
            "text": "科学松鼠会",
            "url": "http://songshuhui.com/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "果壳网",
            "url": "http://guokr.com/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（另类科普、科学传播）"
          }
        ],
        "children": [],
        "wechat": "果壳（Guokr42）/ 果壳阅读（gk_reading）"
      },
      {
        "name": "达尔问自然求知社",
        "url": "http://www.bjep.org.cn/",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.bjep.org.cn/",
        "status": "archived",
        "isPending": false,
        "rawText": "达尔问自然求知社（挂）",
        "segments": [
          {
            "type": "link",
            "text": "达尔问自然求知社",
            "url": "http://www.bjep.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.bjep.org.cn/"
          },
          {
            "type": "text",
            "text": "（挂）"
          }
        ],
        "children": []
      },
      {
        "name": "中文网志年会·教育圆桌",
        "url": "http://cnbloggercon.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "中文网志年会·教育圆桌（多元对话平台）",
        "segments": [
          {
            "type": "link",
            "text": "中文网志年会·教育圆桌",
            "url": "http://cnbloggercon.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（多元对话平台）"
          }
        ],
        "children": []
      },
      {
        "name": "新阅读实验室",
        "url": "https://web.archive.org/web/20240616053520/http://simple-education.org/",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/",
        "status": "listed",
        "isPending": false,
        "rawText": "新阅读实验室（研究和倡导）",
        "segments": [
          {
            "type": "link",
            "text": "新阅读实验室",
            "url": "https://web.archive.org/web/20240616053520/http://simple-education.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/"
          },
          {
            "type": "text",
            "text": "（研究和倡导）"
          }
        ],
        "children": []
      },
      {
        "name": "教育在线论坛",
        "url": "http://bbs.eduol.cn/portal.php?mod=list&catid=26",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "教育在线论坛（新教育实验）",
        "segments": [
          {
            "type": "link",
            "text": "教育在线论坛",
            "url": "http://bbs.eduol.cn/portal.php?mod=list&catid=26",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（新教育实验）"
          }
        ],
        "children": [],
        "wechat": "守望新教育（swxjy_cdq）"
      },
      {
        "name": "中国教育三十人论坛",
        "url": "https://mp.sohu.com/profile?xpt=RTlBOTY1N0ZFOEE0RTQxNjI2MUY5NzJCRkU5MEFBMDRAcXEuc29odS5jb20=&spm=smpc.content.author.1.1798088610545TuPNUeV",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "中国教育三十人论坛：2014 成立，跨界教育智库，已办至第十三届（2025 主题\"人工智能与教育变革\"），指导\"炬光\"教育公益奖。 ｜ 论坛搜狐主页",
        "segments": [
          {
            "type": "text",
            "text": "中国教育三十人论坛：2014 成立，跨界教育智库，已办至第十三届（2025 主题\"人工智能与教育变革\"），指导\"炬光\"教育公益奖。 ｜ "
          },
          {
            "type": "link",
            "text": "论坛搜狐主页",
            "url": "https://mp.sohu.com/profile?xpt=RTlBOTY1N0ZFOEE0RTQxNjI2MUY5NzJCRkU5MEFBMDRAcXEuc29odS5jb20=&spm=smpc.content.author.1.1798088610545TuPNUeV",
            "archiveUrl": null
          }
        ],
        "children": [],
        "wechat": "中国教育三十人论坛（ce30ce）"
      },
      {
        "name": "善达网",
        "url": "https://www.shanda960.com/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "善达网：公益媒体/传播平台，2025 发起\"炬光\"教育公益奖。 ｜ 官网",
        "segments": [
          {
            "type": "text",
            "text": "善达网：公益媒体/传播平台，2025 发起\"炬光\"教育公益奖。 ｜ "
          },
          {
            "type": "link",
            "text": "官网",
            "url": "https://www.shanda960.com/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "wechat": "善达网"
      },
      {
        "name": "中国教育公益组织双年会",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "中国教育公益组织双年会：西部阳光 + 21世纪教育研究院发起，每两年一届；第五届 2018 杭州 → 第六届 2020 线上 → 第七届 2023 长沙 → 第八届 2026 郑州。历届议程是挖机构的金矿。",
        "segments": [
          {
            "type": "text",
            "text": "中国教育公益组织双年会：西部阳光 + 21世纪教育研究院发起，每两年一届；第五届 2018 杭州 → 第六届 2020 线上 → 第七届 2023 长沙 → 第八届 2026 郑州。历届议程是挖机构的金矿。"
          }
        ],
        "children": [],
        "wechat": "21世纪教育研究院：21世纪教育研究院（eduyanjiuyuan）；中国教育公益组织双年会：教育公益组织双年会"
      },
      {
        "name": "深圳国际公益学院",
        "url": "https://www.cgpi.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "深圳国际公益学院、北师大中国教育创新研究院、东北师大中国农村教育发展研究院、现代教育研究院（储朝晖） ｜ 官网 ｜ 官网 ｜ 研究平台 ｜ 同名微信公众号（入口待补）",
        "segments": [
          {
            "type": "text",
            "text": "深圳国际公益学院、北师大中国教育创新研究院、东北师大中国农村教育发展研究院、现代教育研究院（储朝晖） ｜ "
          },
          {
            "type": "link",
            "text": "官网",
            "url": "https://www.cgpi.org.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "官网",
            "url": "http://www.esidea.bnu.edu.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "研究平台",
            "url": "https://edu.nenu.edu.cn/xkxs/yjpt.htm",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ 同名微信公众号（入口待补）"
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "ngo-2",
    "library": "ngo",
    "title": "多元教育资源开发和提供",
    "customNum": "2",
    "intro": [
      {
        "text": "直接开发图书、课程、教案、绘本、教具等教育资源并推广。",
        "segments": [
          {
            "type": "text",
            "text": "直接开发图书、课程、教案、绘本、教具等教育资源并推广。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "中国滋根乡村教育与发展促进会",
        "url": "http://www.zigen.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "中国滋根乡村教育与发展促进会 ｜ 滋根基金会（爱的书库，班级阅读）",
        "segments": [
          {
            "type": "link",
            "text": "中国滋根乡村教育与发展促进会",
            "url": "http://www.zigen.org.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "滋根基金会",
            "url": "http://www.zigen.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（爱的书库，班级阅读）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源",
        "wechat": "中国滋根"
      },
      {
        "name": "乡村教育促进会（OCEF）",
        "url": "http://www.ruralchina.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "乡村教育促进会（OCEF）（图书室和阅读项目，综合实践课，乡村少儿文化研究）",
        "segments": [
          {
            "type": "link",
            "text": "乡村教育促进会（OCEF）",
            "url": "http://www.ruralchina.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（图书室和阅读项目，综合实践课，乡村少儿文化研究）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源",
        "wechat": "OCEF（OCEFOCEF）"
      },
      {
        "name": "海外中国教育基金会（RCEF）",
        "url": "http://www.ocef.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "海外中国教育基金会（RCEF）（图书馆，教师项目）",
        "segments": [
          {
            "type": "link",
            "text": "海外中国教育基金会（RCEF）",
            "url": "http://www.ocef.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（图书馆，教师项目）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源",
        "wechat": "OCEF"
      },
      {
        "name": "青树教育基金会",
        "url": "http://www.evergreeneducation.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "青树教育基金会（图书馆）",
        "segments": [
          {
            "type": "link",
            "text": "青树教育基金会",
            "url": "http://www.evergreeneducation.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（图书馆）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源"
      },
      {
        "name": "微笑图书室",
        "url": "http://www.smilinglibrary.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "微笑图书室",
        "segments": [
          {
            "type": "link",
            "text": "微笑图书室",
            "url": "http://www.smilinglibrary.org/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源",
        "wechat": "上海微笑区域阅读中心（微笑图书室）"
      },
      {
        "name": "梦想行动",
        "url": "http://www.dreamcorps.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "梦想行动（图书室，海外志愿者网络）",
        "segments": [
          {
            "type": "link",
            "text": "梦想行动",
            "url": "http://www.dreamcorps.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（图书室，海外志愿者网络）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源",
        "wechat": "梦想行动"
      },
      {
        "name": "立人乡村图书馆",
        "url": "http://www.xctsg.org/",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.xctsg.org/",
        "status": "archived",
        "isPending": false,
        "rawText": "立人乡村图书馆 ｜ 李英强的立人教育札记（图书室，公民教育）",
        "segments": [
          {
            "type": "link",
            "text": "立人乡村图书馆",
            "url": "http://www.xctsg.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.xctsg.org/"
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "李英强的立人教育札记",
            "url": "http://blog.sina.com.cn/lirenjiaoyu",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（图书室，公民教育）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源"
      },
      {
        "name": "爱心传递慈善基金会（PLP）·蒲公英图书馆",
        "url": "http://passlove.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "爱心传递慈善基金会（PLP）·蒲公英图书馆（图书馆，儿童绘本，海外志愿者网络）",
        "segments": [
          {
            "type": "link",
            "text": "爱心传递慈善基金会（PLP）·蒲公英图书馆",
            "url": "http://passlove.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（图书馆，儿童绘本，海外志愿者网络）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源",
        "wechat": "上海蒲公英儿童图书馆"
      },
      {
        "name": "健华图书馆",
        "url": "http://lib.nit.net.cn/jianhua/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "健华图书馆（图书馆，海外捐助网络）",
        "segments": [
          {
            "type": "link",
            "text": "健华图书馆",
            "url": "http://lib.nit.net.cn/jianhua/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（图书馆，海外捐助网络）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源"
      },
      {
        "name": "西雅图明日中华教育基金会",
        "url": "http://www.chinatomorrow.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "西雅图明日中华教育基金会（乡村图书馆，教师培训，校舍援建）",
        "segments": [
          {
            "type": "link",
            "text": "西雅图明日中华教育基金会",
            "url": "http://www.chinatomorrow.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（乡村图书馆，教师培训，校舍援建）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源"
      },
      {
        "name": "格桑花西部助学",
        "url": "http://www.gesanghua.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "格桑花西部助学（图书室，一对一资助平台）",
        "segments": [
          {
            "type": "link",
            "text": "格桑花西部助学",
            "url": "http://www.gesanghua.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（图书室，一对一资助平台）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源",
        "wechat": "格桑花西部助学"
      },
      {
        "name": "启明书社",
        "url": "http://www.sunriselibrary.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "启明书社",
        "segments": [
          {
            "type": "link",
            "text": "启明书社",
            "url": "http://www.sunriselibrary.org/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源",
        "wechat": "上海启明书社 / qimingyuejuan"
      },
      {
        "name": "真爱梦想基金会",
        "url": "http://www.adream.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "真爱梦想基金会（图书室，梦想课）",
        "segments": [
          {
            "type": "link",
            "text": "真爱梦想基金会",
            "url": "http://www.adream.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（图书室，梦想课）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源",
        "wechat": "真爱梦想"
      },
      {
        "name": "麦田计划",
        "url": "http://www.mowo.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "麦田计划（图书馆，庞大的志愿者网络）",
        "segments": [
          {
            "type": "link",
            "text": "麦田计划",
            "url": "http://www.mowo.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（图书馆，庞大的志愿者网络）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源",
        "wechat": "麦田计划（maitianjihua）/ 麦田教育基金会（mtjy2014）"
      },
      {
        "name": "乐助会",
        "url": "http://www.ahelp.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "乐助会（乐助图书室）",
        "segments": [
          {
            "type": "link",
            "text": "乐助会",
            "url": "http://www.ahelp.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（乐助图书室）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源",
        "wechat": "ahelp2004"
      },
      {
        "name": "广州小蜜蜂文化传播中心",
        "url": "http://www.littlebee.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "广州小蜜蜂文化传播中心（小蜜蜂图书馆、爱心中国行计划/支教、青年成长计划）",
        "segments": [
          {
            "type": "link",
            "text": "广州小蜜蜂文化传播中心",
            "url": "http://www.littlebee.org.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（小蜜蜂图书馆、爱心中国行计划/支教、青年成长计划）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源",
        "wechat": "华南师大小蜜蜂图书馆"
      },
      {
        "name": "担当者行动",
        "url": "http://www.dandang.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "担当者行动（班级图书角，科学盒子课程，橡果书院）",
        "segments": [
          {
            "type": "link",
            "text": "担当者行动",
            "url": "http://www.dandang.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（班级图书角，科学盒子课程，橡果书院）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源",
        "wechat": "担当者行动（dandangzhe2004）"
      },
      {
        "name": "纯山教育基金会",
        "url": "http://www.chunshan.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "纯山教育基金会（乡村图书馆，大学生资助）",
        "segments": [
          {
            "type": "link",
            "text": "纯山教育基金会",
            "url": "http://www.chunshan.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（乡村图书馆，大学生资助）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源",
        "wechat": "chunshan0609"
      },
      {
        "name": "华益助弱服务中心",
        "url": "http://www.huayicn.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "华益助弱服务中心（图书室，自主管理）",
        "segments": [
          {
            "type": "link",
            "text": "华益助弱服务中心",
            "url": "http://www.huayicn.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（图书室，自主管理）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源"
      },
      {
        "name": "农家女文化发展中心",
        "url": "http://www.nongjianv.org/web/Html/njnshsh/index.html",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "农家女文化发展中心（农家女书社）",
        "segments": [
          {
            "type": "link",
            "text": "农家女文化发展中心",
            "url": "http://www.nongjianv.org/web/Html/njnshsh/index.html",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（农家女书社）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源"
      },
      {
        "name": "北京桂馨慈善基金会",
        "url": "http://www.greenandshine.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "北京桂馨慈善基金会（乡村图书室，乡村科学课教师培训，桂馨之桥奖学金）",
        "segments": [
          {
            "type": "link",
            "text": "北京桂馨慈善基金会",
            "url": "http://www.greenandshine.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（乡村图书室，乡村科学课教师培训，桂馨之桥奖学金）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源",
        "wechat": "北京桂馨慈善基金会（greenandshine）"
      },
      {
        "name": "一书一时代",
        "url": "http://www.library-project.org/zhongwen/about_us.html",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "一书一时代（支持中国和越南的图书馆项目）",
        "segments": [
          {
            "type": "link",
            "text": "一书一时代",
            "url": "http://www.library-project.org/zhongwen/about_us.html",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（支持中国和越南的图书馆项目）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源"
      },
      {
        "name": "棒棒糖儿童阅读导航",
        "url": "http://blog.sina.com.cn/51duorg",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "棒棒糖儿童阅读导航",
        "segments": [
          {
            "type": "link",
            "text": "棒棒糖儿童阅读导航",
            "url": "http://blog.sina.com.cn/51duorg",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源"
      },
      {
        "name": "天下溪教育文化发展中心",
        "url": "http://www.brooks.ngo.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "天下溪教育文化发展中心（公益图书采购、乡土教材开发）",
        "segments": [
          {
            "type": "link",
            "text": "天下溪教育文化发展中心",
            "url": "http://www.brooks.ngo.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（公益图书采购、乡土教材开发）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源"
      },
      {
        "name": "快乐阅读咨询",
        "url": "http://t.sina.com.cn/kuaileyuedu",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "快乐阅读咨询（建馆咨询，地方助学委员会）",
        "segments": [
          {
            "type": "link",
            "text": "快乐阅读咨询",
            "url": "http://t.sina.com.cn/kuaileyuedu",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（建馆咨询，地方助学委员会）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源"
      },
      {
        "name": "一公斤捐书网",
        "url": "http://1kgbook.org/",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://1kgbook.org/",
        "status": "archived",
        "isPending": false,
        "rawText": "一公斤捐书网（图书管理软件，已挂起）",
        "segments": [
          {
            "type": "link",
            "text": "一公斤捐书网",
            "url": "http://1kgbook.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://1kgbook.org/"
          },
          {
            "type": "text",
            "text": "（图书管理软件，已挂起）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源",
        "wechat": "上海一公斤（依托）"
      },
      {
        "name": "多背一公斤",
        "url": "http://1kg.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "多背一公斤 ｜ 爱聚 ｜ 盒子工厂（乡村学校信息平台，一公斤盒子）",
        "segments": [
          {
            "type": "link",
            "text": "多背一公斤",
            "url": "http://1kg.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "爱聚",
            "url": "http://igeey.com/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "盒子工厂",
            "url": "http://bigboxfactory.com/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（乡村学校信息平台，一公斤盒子）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源",
        "wechat": "一公斤盒子"
      },
      {
        "name": "我们的自由天空",
        "url": "http://www.ourfreesky.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "我们的自由天空（支教，图书室）",
        "segments": [
          {
            "type": "link",
            "text": "我们的自由天空",
            "url": "http://www.ourfreesky.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（支教，图书室）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源",
        "wechat": "我们的自由天空（OFS-info）/ 北京成英公益基金会"
      },
      {
        "name": "贵州人公益行动网络",
        "url": "http://www.guizhouren.net/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "贵州人公益行动网络（支教，图书室，助学）",
        "segments": [
          {
            "type": "link",
            "text": "贵州人公益行动网络",
            "url": "http://www.guizhouren.net/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（支教，图书室，助学）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源"
      },
      {
        "name": "守望志愿团体",
        "url": "http://www.tohope.net/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "守望志愿团体（ToHope 奖学金，一对一资助，课外书计划）",
        "segments": [
          {
            "type": "link",
            "text": "守望志愿团体",
            "url": "http://www.tohope.net/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（ToHope 奖学金，一对一资助，课外书计划）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源"
      },
      {
        "name": "壹个村小",
        "url": "http://www.one-school.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "壹个村小（一对一资助、图书室、支教）",
        "segments": [
          {
            "type": "link",
            "text": "壹个村小",
            "url": "http://www.one-school.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（一对一资助、图书室、支教）"
          }
        ],
        "children": [],
        "groupTag": "图书室与阅读资源",
        "wechat": "cunxiao4u"
      },
      {
        "name": "满天星青少年公益发展中心",
        "url": "https://www.starscn.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "满天星青少年公益发展中心：星囊阅读包、县域儿童阅读推广联盟、分级阅读课程；\"阅同行计划\"发起方；2024 取得公募资质。starscn.org ｜ 官网",
        "segments": [
          {
            "type": "text",
            "text": "满天星青少年公益发展中心：星囊阅读包、县域儿童阅读推广联盟、分级阅读课程；\"阅同行计划\"发起方；2024 取得公募资质。starscn.org ｜ "
          },
          {
            "type": "link",
            "text": "官网",
            "url": "https://www.starscn.org.cn/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "更多阅读与资源开发机构",
        "wechat": "满天星公益（mtx_stars）"
      },
      {
        "name": "上海多阅公益",
        "url": "https://www.duoyue.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "上海多阅公益（多阅阅读桥）：书香城市、苗苗阅读、远程阅读课；服务云南等地 30 校 4.1 万儿童。 ｜ 官网",
        "segments": [
          {
            "type": "text",
            "text": "上海多阅公益（多阅阅读桥）：书香城市、苗苗阅读、远程阅读课；服务云南等地 30 校 4.1 万儿童。 ｜ "
          },
          {
            "type": "link",
            "text": "官网",
            "url": "https://www.duoyue.org/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "更多阅读与资源开发机构",
        "wechat": "多阅公益"
      },
      {
        "name": "成都书语公益",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "成都书语公益（书语小屋）：社区儿童阅读空间，居民志愿运营，好公益平台。",
        "segments": [
          {
            "type": "text",
            "text": "成都书语公益（书语小屋）：社区儿童阅读空间，居民志愿运营，好公益平台。"
          }
        ],
        "children": [],
        "groupTag": "更多阅读与资源开发机构",
        "wechat": "成都书语（具体微信号未公开）"
      },
      {
        "name": "亲近母语公益",
        "url": "https://www.qjmy.cn/gongyi/aboutus/jgjj/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "亲近母语公益（星星点灯书香校园）、远川教育阅读研究院 ｜ 机构介绍",
        "segments": [
          {
            "type": "text",
            "text": "亲近母语公益（星星点灯书香校园）、远川教育阅读研究院 ｜ "
          },
          {
            "type": "link",
            "text": "机构介绍",
            "url": "https://www.qjmy.cn/gongyi/aboutus/jgjj/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "更多阅读与资源开发机构",
        "wechat": "亲近母语公益：亲近母语公益（qjmy_gy）/ 点灯人教育（qjmyddr）/ 亲近母语（qjmygfwx）；远川教育阅读研究院：四川远川教育（订阅号）/ 远川教育（服务号）"
      },
      {
        "name": "浙江三门有为图书馆",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "浙江三门有为图书馆：社区图书馆。",
        "segments": [
          {
            "type": "text",
            "text": "浙江三门有为图书馆：社区图书馆。"
          }
        ],
        "children": [],
        "groupTag": "更多阅读与资源开发机构",
        "wechat": "smxywtsg（三门县有为图书馆）"
      },
      {
        "name": "是光四季诗歌",
        "url": "http://www.shiguang.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "是光四季诗歌（大山里的小诗人）：以现代诗歌做乡村儿童情感表达；覆盖 30 省、4000+ 教师、22 万+ 学生。 ｜ 官网",
        "segments": [
          {
            "type": "text",
            "text": "是光四季诗歌（大山里的小诗人）：以现代诗歌做乡村儿童情感表达；覆盖 30 省、4000+ 教师、22 万+ 学生。 ｜ "
          },
          {
            "type": "link",
            "text": "官网",
            "url": "http://www.shiguang.org.cn/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "更多阅读与资源开发机构",
        "wechat": "是光诗歌"
      },
      {
        "name": "上海晨光公益基金会",
        "url": "https://www.mgrainbowfund.com/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "上海晨光公益基金会（美时美课）：标准化视频教案 + 课程包、\"心理+美育\"；覆盖 1076 所乡村小学。 ｜ 官网 ｜ 美时美课",
        "segments": [
          {
            "type": "text",
            "text": "上海晨光公益基金会（美时美课）：标准化视频教案 + 课程包、\"心理+美育\"；覆盖 1076 所乡村小学。 ｜ "
          },
          {
            "type": "link",
            "text": "官网",
            "url": "https://www.mgrainbowfund.com/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "美时美课",
            "url": "https://www.mgrainbowfund.com/news/18/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "更多阅读与资源开发机构",
        "wechat": "晨光公益基金会"
      },
      {
        "name": "田字格公益",
        "url": "https://tianzigengo.com/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "田字格公益：肖诗坚创办；乡土人本教育、\"吾乡吾土\"丛书、\"1+5\"课程。 ｜ 官网",
        "segments": [
          {
            "type": "text",
            "text": "田字格公益：肖诗坚创办；乡土人本教育、\"吾乡吾土\"丛书、\"1+5\"课程。 ｜ "
          },
          {
            "type": "link",
            "text": "官网",
            "url": "https://tianzigengo.com/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "更多阅读与资源开发机构",
        "wechat": "田字格公益"
      },
      {
        "name": "向荣公益基金会",
        "url": "https://www.nhfoundation.cn/index.php",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "向荣公益基金会：\"乡土育未来\"、\"云上的诗田\"乡村诗教；2023 十大华夏公益项目。 ｜ 官网",
        "segments": [
          {
            "type": "text",
            "text": "向荣公益基金会：\"乡土育未来\"、\"云上的诗田\"乡村诗教；2023 十大华夏公益项目。 ｜ "
          },
          {
            "type": "link",
            "text": "官网",
            "url": "https://www.nhfoundation.cn/index.php",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "更多阅读与资源开发机构",
        "wechat": "北京向荣公益"
      },
      {
        "name": "简基金",
        "url": "http://www.sdfpa.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "简基金（乡村合唱美育）、浙江传爱公益基金会（艺术疗愈）、西安小葵花乡村儿童戏剧公益行 ｜ 官网",
        "segments": [
          {
            "type": "text",
            "text": "简基金（乡村合唱美育）、浙江传爱公益基金会（艺术疗愈）、西安小葵花乡村儿童戏剧公益行 ｜ "
          },
          {
            "type": "link",
            "text": "官网",
            "url": "http://www.sdfpa.org.cn/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "更多阅读与资源开发机构",
        "wechat": "传爱基金会（基金会公众号）"
      },
      {
        "name": "善淘 Buy42\"大问题小公民\"",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": true,
        "rawText": "善淘 Buy42\"大问题小公民\"：慈善通识教育课程。 ｜ 微信公众号（入口待补）",
        "segments": [
          {
            "type": "text",
            "text": "善淘 Buy42\"大问题小公民\"：慈善通识教育课程。 ｜ 微信公众号（入口待补）"
          }
        ],
        "children": [],
        "groupTag": "更多阅读与资源开发机构"
      },
      {
        "name": "百道网",
        "url": "http://ereading.bookdao.com/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "*附：数字阅读导航*（百道网，商业公司）",
        "segments": [
          {
            "type": "text",
            "text": "*附：数字阅读导航*（"
          },
          {
            "type": "link",
            "text": "百道网",
            "url": "http://ereading.bookdao.com/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "，商业公司）"
          }
        ],
        "children": [],
        "groupTag": "更多阅读与资源开发机构"
      }
    ],
    "subsections": []
  },
  {
    "id": "ngo-3",
    "library": "ngo",
    "title": "教育专业发展与技术支持",
    "customNum": "3",
    "intro": [
      {
        "text": "不直接面对孩子，而是\"赋能赋能者\"——培训教师、研发教法、搭建教研网络、提供数字化/科学/AI 技术支持。",
        "segments": [
          {
            "type": "text",
            "text": "不直接面对孩子，而是\"赋能赋能者\"——培训教师、研发教法、搭建教研网络、提供数字化/科学/AI 技术支持。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "乡村教育促进会（OCEF）",
        "url": "http://www.ruralchina.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "乡村教育促进会（OCEF）（关注课程和教学方法及乡村少儿文化研究）",
        "segments": [
          {
            "type": "link",
            "text": "乡村教育促进会（OCEF）",
            "url": "http://www.ruralchina.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（关注课程和教学方法及乡村少儿文化研究）"
          }
        ],
        "children": [],
        "groupTag": "教师培训与专业发展",
        "wechat": "OCEF（OCEFOCEF）"
      },
      {
        "name": "西雅图明日中华教育基金会",
        "url": "http://www.chinatomorrow.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "西雅图明日中华教育基金会（教师培训）",
        "segments": [
          {
            "type": "link",
            "text": "西雅图明日中华教育基金会",
            "url": "http://www.chinatomorrow.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（教师培训）"
          }
        ],
        "children": [],
        "groupTag": "教师培训与专业发展"
      },
      {
        "name": "担当者行动",
        "url": "http://www.dandang.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "担当者行动（橡果书院——阅读指导师成长平台）",
        "segments": [
          {
            "type": "link",
            "text": "担当者行动",
            "url": "http://www.dandang.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（橡果书院——阅读指导师成长平台）"
          }
        ],
        "children": [],
        "groupTag": "教师培训与专业发展",
        "wechat": "担当者行动（dandangzhe2004）"
      },
      {
        "name": "北京桂馨慈善基金会",
        "url": "http://www.greenandshine.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "北京桂馨慈善基金会（乡村科学课教师培训）",
        "segments": [
          {
            "type": "link",
            "text": "北京桂馨慈善基金会",
            "url": "http://www.greenandshine.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（乡村科学课教师培训）"
          }
        ],
        "children": [],
        "groupTag": "教师培训与专业发展",
        "wechat": "北京桂馨慈善基金会（greenandshine）"
      },
      {
        "name": "活知识立群社",
        "url": "http://www.likecom.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "活知识立群社（四川灾区教师培训）",
        "segments": [
          {
            "type": "link",
            "text": "活知识立群社",
            "url": "http://www.likecom.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（四川灾区教师培训）"
          }
        ],
        "children": [],
        "groupTag": "教师培训与专业发展"
      },
      {
        "name": "北京泓德中育文化发展中心",
        "url": "http://www.hdzy.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "北京泓德中育文化发展中心（西部少数民族地区教师培训）",
        "segments": [
          {
            "type": "link",
            "text": "北京泓德中育文化发展中心",
            "url": "http://www.hdzy.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（西部少数民族地区教师培训）"
          }
        ],
        "children": [],
        "groupTag": "教师培训与专业发展"
      },
      {
        "name": "崔永元公益基金",
        "url": "http://www.xiaocui.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "崔永元公益基金（乡村教师培训）",
        "segments": [
          {
            "type": "link",
            "text": "崔永元公益基金",
            "url": "http://www.xiaocui.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（乡村教师培训）"
          }
        ],
        "children": [],
        "groupTag": "教师培训与专业发展"
      },
      {
        "name": "为中国而教",
        "url": "http://www.21tfc.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "为中国而教（支教，平民教育，教师发展）",
        "segments": [
          {
            "type": "link",
            "text": "为中国而教",
            "url": "http://www.21tfc.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（支教，平民教育，教师发展）"
          }
        ],
        "children": [],
        "groupTag": "教师培训与专业发展",
        "wechat": "为中国而教 / 为华而教支教老师 / TFC未来教育家"
      },
      {
        "name": "社区参与行动服务中心",
        "url": "http://www.communityaction.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "社区参与行动服务中心（议事规则与参与式培训）",
        "segments": [
          {
            "type": "link",
            "text": "社区参与行动服务中心",
            "url": "http://www.communityaction.org.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（议事规则与参与式培训）"
          }
        ],
        "children": [],
        "groupTag": "教师培训与专业发展",
        "wechat": "社区参与行动（myssca）"
      },
      {
        "name": "罗伯特议事规则",
        "url": "http://hi.baidu.com/rrnr",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "罗伯特议事规则（参与式培训）",
        "segments": [
          {
            "type": "link",
            "text": "罗伯特议事规则",
            "url": "http://hi.baidu.com/rrnr",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（参与式培训）"
          }
        ],
        "children": [],
        "groupTag": "教师培训与专业发展",
        "wechat": "《罗伯特议事规则》"
      },
      {
        "name": "未来教育家工作坊",
        "url": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/%E9%A6%96%E9%A1%B5",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/%E9%A6%96%E9%A1%B5",
        "status": "listed",
        "isPending": false,
        "rawText": "未来教育家工作坊",
        "segments": [
          {
            "type": "link",
            "text": "未来教育家工作坊",
            "url": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/%E9%A6%96%E9%A1%B5",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/%E9%A6%96%E9%A1%B5"
          }
        ],
        "children": [],
        "groupTag": "教师培训与专业发展"
      },
      {
        "name": "青椒计划",
        "url": "https://cter.bnu.edu.cn/skfw/gyfw/qjjh/index.html",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "青椒计划：友成企业家乡村发展基金会 + 北师大 2017 发起，一年制线上陪伴成长，重点特岗教师，已办至第十届。 ｜ 北师大项目页 ｜ 友成项目介绍",
        "segments": [
          {
            "type": "text",
            "text": "青椒计划：友成企业家乡村发展基金会 + 北师大 2017 发起，一年制线上陪伴成长，重点特岗教师，已办至第十届。 ｜ "
          },
          {
            "type": "link",
            "text": "北师大项目页",
            "url": "https://cter.bnu.edu.cn/skfw/gyfw/qjjh/index.html",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "友成项目介绍",
            "url": "https://www.youcheng.org/news_detail.php?id=1186",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "教师培训与专业发展"
      },
      {
        "name": "强师在线",
        "url": "https://qsgc.bnu.edu.cn/xwdt/36795784658440319c46167b21c8aa5f.htm",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "强师在线（高师基础教育支持乡村振兴平台）：北师大\"强师工程\"线上举措，2022 上线，40 余所高师院校共建。 ｜ 北师大介绍",
        "segments": [
          {
            "type": "text",
            "text": "强师在线（高师基础教育支持乡村振兴平台）：北师大\"强师工程\"线上举措，2022 上线，40 余所高师院校共建。 ｜ "
          },
          {
            "type": "link",
            "text": "北师大介绍",
            "url": "https://qsgc.bnu.edu.cn/xwdt/36795784658440319c46167b21c8aa5f.htm",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "教师培训与专业发展"
      },
      {
        "name": "希沃教师数字化能力提升项目",
        "url": "https://www.seewo.com/article/detail/1723",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "希沃教师数字化能力提升项目：教育部教师工作司 + 中国教育发展基金会 + 视源股份；中华慈善奖。 ｜ 项目介绍",
        "segments": [
          {
            "type": "text",
            "text": "希沃教师数字化能力提升项目：教育部教师工作司 + 中国教育发展基金会 + 视源股份；中华慈善奖。 ｜ "
          },
          {
            "type": "link",
            "text": "项目介绍",
            "url": "https://www.seewo.com/article/detail/1723",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "教师培训与专业发展",
        "wechat": "CEDF2006"
      },
      {
        "name": "中国教师发展基金会",
        "url": "https://www.ctdf.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "中国教师发展基金会（县中头雁、星星计划、未来教师 AI 素养） ｜ 官网",
        "segments": [
          {
            "type": "text",
            "text": "中国教师发展基金会（县中头雁、星星计划、未来教师 AI 素养） ｜ "
          },
          {
            "type": "link",
            "text": "官网",
            "url": "https://www.ctdf.org.cn/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "教师培训与专业发展",
        "wechat": "中国教师发展基金会 / 感谢思师你我同行"
      },
      {
        "name": "流浪教研",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "流浪教研（流浪花卷）：社群、非注册机构；发起人蓝晋；\"教研走在真实教学现场\"；产出教育九问、特刊《花卷》、2050 青少年导览计划、教育 AI 黑客松、城市课程地图。",
        "segments": [
          {
            "type": "text",
            "text": "流浪教研（流浪花卷）：社群、非注册机构；发起人蓝晋；\"教研走在真实教学现场\"；产出教育九问、特刊《花卷》、2050 青少年导览计划、教育 AI 黑客松、城市课程地图。"
          }
        ],
        "children": [],
        "groupTag": "教师培训与专业发展",
        "wechat": "流浪花卷"
      },
      {
        "name": "九坤科学启航",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "九坤科学启航：中国乡村发展基金会 + 九坤公益基金会 2023 发起；科创空间 + 科学课程 + 教师赋能；惠及 9 省 11 县 100 校。",
        "segments": [
          {
            "type": "text",
            "text": "九坤科学启航：中国乡村发展基金会 + 九坤公益基金会 2023 发起；科创空间 + 科学课程 + 教师赋能；惠及 9 省 11 县 100 校。"
          }
        ],
        "children": [],
        "groupTag": "科学教育与 STEM",
        "wechat": "九坤科学启航：北京九坤公益基金会（微信公众号）（依托）；九坤公益基金会：北京九坤公益基金会"
      },
      {
        "name": "青少年科技素养提升计划",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "青少年科技素养提升计划（下一代教育基金会 × 中国平安）、雪域科教·点亮未来（西藏发展公益基金会）",
        "segments": [
          {
            "type": "text",
            "text": "青少年科技素养提升计划（下一代教育基金会 × 中国平安）、雪域科教·点亮未来（西藏发展公益基金会）"
          }
        ],
        "children": [],
        "groupTag": "科学教育与 STEM",
        "wechat": "青少年科技素养Junior Science"
      },
      {
        "name": "启智未来学堂",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "启智未来学堂（北京快手公益基金会 2023）、乡村学堂《AI 第一课》（广发希望慈善基金 × 青基会）、\"梦想未来\"（中国儿童少年基金会 × 联想 2022）、无界方舟（港科大上海中心等）、智能星火（中关村智能科技发展促进会等）",
        "segments": [
          {
            "type": "text",
            "text": "启智未来学堂（北京快手公益基金会 2023）、乡村学堂《AI 第一课》（广发希望慈善基金 × 青基会）、\"梦想未来\"（中国儿童少年基金会 × 联想 2022）、无界方舟（港科大上海中心等）、智能星火（中关村智能科技发展促进会等）"
          }
        ],
        "children": [],
        "groupTag": "AI / 数字化教育（2022 后新爆发）",
        "wechat": "快手公益基金会"
      },
      {
        "name": "趋势",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "趋势：均为 2022 后新项目，\"从建教室转向育师资\"，多由企业基金会 + 官方基金会主导。",
        "segments": [
          {
            "type": "text",
            "text": "趋势：均为 2022 后新项目，\"从建教室转向育师资\"，多由企业基金会 + 官方基金会主导。"
          }
        ],
        "children": [],
        "groupTag": "AI / 数字化教育（2022 后新爆发）"
      },
      {
        "name": "教育大发现",
        "url": "http://sociallearnlab.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "教育大发现 ｜ 鸢尾花项目 ｜ 惟存教育（网络教研老牌）",
        "segments": [
          {
            "type": "link",
            "text": "教育大发现",
            "url": "http://sociallearnlab.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "鸢尾花项目",
            "url": "http://blog.iiris.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "惟存教育",
            "url": "http://beijing.org.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（网络教研老牌）"
          }
        ],
        "children": [],
        "groupTag": "教研网络与教师共同体"
      },
      {
        "name": "桂馨\"毛毛虫阅读共同体\"",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "桂馨\"毛毛虫阅读共同体\"、担当者\"橡果书院\"、慢学校（安猪/余志海）",
        "segments": [
          {
            "type": "text",
            "text": "桂馨\"毛毛虫阅读共同体\"、担当者\"橡果书院\"、慢学校（安猪/余志海）"
          }
        ],
        "children": [],
        "groupTag": "教研网络与教师共同体",
        "wechat": "桂馨毛毛虫阅读共同体：毛毛虫桂馨阅读联盟（具体号名待核实）；慢学校（安猪）：SlowSchool"
      }
    ],
    "subsections": []
  },
  {
    "id": "ngo-4",
    "library": "ngo",
    "title": "志愿者组织（支教、助学）",
    "customNum": "4",
    "intro": [
      {
        "text": "从\"派遣型支教\"走向\"线上云支教/陪伴、企业高校组织化、赋能当地教育者\"。",
        "segments": [
          {
            "type": "text",
            "text": "从\"派遣型支教\"走向\"线上云支教/陪伴、企业高校组织化、赋能当地教育者\"。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "梦想行动",
        "url": "http://www.dreamcorps.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "梦想行动（图书室，海外志愿者网络）",
        "segments": [
          {
            "type": "link",
            "text": "梦想行动",
            "url": "http://www.dreamcorps.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（图书室，海外志愿者网络）"
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴",
        "wechat": "梦想行动"
      },
      {
        "name": "立人乡村图书馆",
        "url": "http://www.xctsg.org/",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.xctsg.org/",
        "status": "archived",
        "isPending": false,
        "rawText": "立人乡村图书馆",
        "segments": [
          {
            "type": "link",
            "text": "立人乡村图书馆",
            "url": "http://www.xctsg.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.xctsg.org/"
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴"
      },
      {
        "name": "蒲公英图书馆",
        "url": "http://passlove.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "蒲公英图书馆（海外志愿者网络）",
        "segments": [
          {
            "type": "link",
            "text": "蒲公英图书馆",
            "url": "http://passlove.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（海外志愿者网络）"
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴",
        "wechat": "上海蒲公英儿童图书馆"
      },
      {
        "name": "健华图书馆",
        "url": "http://lib.nit.net.cn/jianhua/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "健华图书馆（海外捐助网络）",
        "segments": [
          {
            "type": "link",
            "text": "健华图书馆",
            "url": "http://lib.nit.net.cn/jianhua/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（海外捐助网络）"
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴"
      },
      {
        "name": "麦田计划",
        "url": "http://www.mowo.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "麦田计划（庞大的志愿者网络）",
        "segments": [
          {
            "type": "link",
            "text": "麦田计划",
            "url": "http://www.mowo.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（庞大的志愿者网络）"
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴",
        "wechat": "麦田计划（maitianjihua）/ 麦田教育基金会（mtjy2014）"
      },
      {
        "name": "广州小蜜蜂文化传播中心",
        "url": "http://www.littlebee.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "广州小蜜蜂文化传播中心（爱心中国行计划/支教）",
        "segments": [
          {
            "type": "link",
            "text": "广州小蜜蜂文化传播中心",
            "url": "http://www.littlebee.org.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（爱心中国行计划/支教）"
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴",
        "wechat": "华南师大小蜜蜂图书馆"
      },
      {
        "name": "纯山教育基金会",
        "url": "http://www.chunshan.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "纯山教育基金会（大学生资助）",
        "segments": [
          {
            "type": "link",
            "text": "纯山教育基金会",
            "url": "http://www.chunshan.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（大学生资助）"
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴",
        "wechat": "chunshan0609"
      },
      {
        "name": "我们的自由天空",
        "url": "http://www.ourfreesky.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "我们的自由天空（支教）",
        "segments": [
          {
            "type": "link",
            "text": "我们的自由天空",
            "url": "http://www.ourfreesky.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（支教）"
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴",
        "wechat": "我们的自由天空（OFS-info）/ 北京成英公益基金会"
      },
      {
        "name": "北京益微青年公益发展中心",
        "url": "http://www.yiweiqingnian.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "北京益微青年公益发展中心（支教组织培训）",
        "segments": [
          {
            "type": "link",
            "text": "北京益微青年公益发展中心",
            "url": "http://www.yiweiqingnian.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（支教组织培训）"
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴",
        "wechat": "evlife / 益微青年"
      },
      {
        "name": "PEER 毅恒挚友",
        "url": "http://www.peerchina.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "PEER 毅恒挚友（支教，新型教育）",
        "segments": [
          {
            "type": "link",
            "text": "PEER 毅恒挚友",
            "url": "http://www.peerchina.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（支教，新型教育）"
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴",
        "wechat": "PEER毅恒挚友"
      },
      {
        "name": "为中国而教",
        "url": "http://www.21tfc.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "为中国而教（支教，平民教育）",
        "segments": [
          {
            "type": "link",
            "text": "为中国而教",
            "url": "http://www.21tfc.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（支教，平民教育）"
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴",
        "wechat": "为中国而教 / 为华而教支教老师 / TFC未来教育家"
      },
      {
        "name": "美丽中国",
        "url": "http://www.meilizhongguo.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "美丽中国（支教，转型教育赋能）",
        "segments": [
          {
            "type": "link",
            "text": "美丽中国",
            "url": "http://www.meilizhongguo.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（支教，转型教育赋能）"
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴",
        "wechat": "美丽中国"
      },
      {
        "name": "灯塔计划",
        "url": "http://www.lighthouse.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "灯塔计划（短期支教，夏令营课程）",
        "segments": [
          {
            "type": "link",
            "text": "灯塔计划",
            "url": "http://www.lighthouse.org.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（短期支教，夏令营课程）"
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴",
        "wechat": "Lighthouse_Union"
      },
      {
        "name": "贵州人公益行动网络",
        "url": "http://www.guizhouren.net/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "贵州人公益行动网络（支教，助学）",
        "segments": [
          {
            "type": "link",
            "text": "贵州人公益行动网络",
            "url": "http://www.guizhouren.net/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（支教，助学）"
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴"
      },
      {
        "name": "另一个美丽的世界",
        "url": "http://www.abworld.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "另一个美丽的世界（外教接力课，一对一助学，夏令营）",
        "segments": [
          {
            "type": "link",
            "text": "另一个美丽的世界",
            "url": "http://www.abworld.org.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（外教接力课，一对一助学，夏令营）"
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴"
      },
      {
        "name": "传递童年教育促进会",
        "url": "http://www.transmitchildhood.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "传递童年教育促进会（大学生支教，网络教室）",
        "segments": [
          {
            "type": "link",
            "text": "传递童年教育促进会",
            "url": "http://www.transmitchildhood.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（大学生支教，网络教室）"
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴",
        "wechat": "Edu-Future / itongnian2009 / i-tongnian"
      },
      {
        "name": "希望之光",
        "url": "http://www.lohcn.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "希望之光",
        "segments": [
          {
            "type": "link",
            "text": "希望之光",
            "url": "http://www.lohcn.org/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴",
        "wechat": "希望之光助学网（loh_cn）"
      },
      {
        "name": "心守家园",
        "url": "http://www.you2v.com/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "心守家园",
        "segments": [
          {
            "type": "link",
            "text": "心守家园",
            "url": "http://www.you2v.com/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴",
        "wechat": "you2v-xsjy（心守家园）"
      },
      {
        "name": "守望志愿团体",
        "url": "http://www.tohope.net/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "守望志愿团体（一对一资助）",
        "segments": [
          {
            "type": "link",
            "text": "守望志愿团体",
            "url": "http://www.tohope.net/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（一对一资助）"
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴"
      },
      {
        "name": "百溪助学网",
        "url": "http://www.baixi.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "百溪助学网（一对一资助、团体认捐，助教金）",
        "segments": [
          {
            "type": "link",
            "text": "百溪助学网",
            "url": "http://www.baixi.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（一对一资助、团体认捐，助教金）"
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴",
        "wechat": "百蹊助学（baixingo）/ 百蹊教育基金会服务号（有（已更名））"
      },
      {
        "name": "华中师大·圣兵爱心社",
        "url": "http://shengbing.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "华中师大·圣兵爱心社（大学生送报、义卖、废品回收和联合资助）",
        "segments": [
          {
            "type": "link",
            "text": "华中师大·圣兵爱心社",
            "url": "http://shengbing.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（大学生送报、义卖、废品回收和联合资助）"
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴",
        "wechat": "圣兵爱心社（具体号名待核实）"
      },
      {
        "name": "壹个村小",
        "url": "http://www.one-school.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "壹个村小（一对一资助，支教）",
        "segments": [
          {
            "type": "link",
            "text": "壹个村小",
            "url": "http://www.one-school.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（一对一资助，支教）"
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴",
        "wechat": "cunxiao4u"
      },
      {
        "name": "北京美新路公益基金会",
        "url": "http://www.newpathfound.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "北京美新路公益基金会（大朋友项目）",
        "segments": [
          {
            "type": "link",
            "text": "北京美新路公益基金会",
            "url": "http://www.newpathfound.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（大朋友项目）"
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴",
        "wechat": "newpathfound"
      },
      {
        "name": "大学生支教",
        "url": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/Supporting_Education",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/Supporting_Education",
        "status": "listed",
        "isPending": false,
        "rawText": "另参大学生支教",
        "segments": [
          {
            "type": "text",
            "text": "另参"
          },
          {
            "type": "link",
            "text": "大学生支教",
            "url": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/Supporting_Education",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/Supporting_Education"
          }
        ],
        "children": [],
        "groupTag": "支教与陪伴"
      },
      {
        "name": "中国大学生知行促进计划·云支教",
        "url": "https://www.zhixingjihua.com/project.asp",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "中国大学生知行促进计划·云支教：2018 设\"云支教助学计划\"，覆盖 1400+ 高校。 ｜ 云支教项目",
        "segments": [
          {
            "type": "text",
            "text": "中国大学生知行促进计划·云支教：2018 设\"云支教助学计划\"，覆盖 1400+ 高校。 ｜ "
          },
          {
            "type": "link",
            "text": "云支教项目",
            "url": "https://www.zhixingjihua.com/project.asp",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "更多支教与助学机构",
        "wechat": "知行计划官微"
      },
      {
        "name": "童年一课",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "童年一课（北京童年一课助学发展中心）：2018 注册；双师直播素质课\"云教室\"，服务乡村儿童 10 万+、授课 13.6 万节、志愿者 1.5 万+。",
        "segments": [
          {
            "type": "text",
            "text": "童年一课（北京童年一课助学发展中心）：2018 注册；双师直播素质课\"云教室\"，服务乡村儿童 10 万+、授课 13.6 万节、志愿者 1.5 万+。"
          }
        ],
        "children": [],
        "groupTag": "更多支教与助学机构",
        "wechat": "童年一课 / 北京童年一课助学发展中心"
      },
      {
        "name": "山育未来",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": true,
        "rawText": "山育未来（尚思行发起，云南红河）、吾辈青年计划（云南青年志愿者） ｜ 微信公众号（入口待补）",
        "segments": [
          {
            "type": "text",
            "text": "山育未来（尚思行发起，云南红河）、吾辈青年计划（云南青年志愿者） ｜ 微信公众号（入口待补）"
          }
        ],
        "children": [],
        "groupTag": "更多支教与助学机构"
      },
      {
        "name": "中华支教与助学信息网",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "中华支教与助学信息网（CTA）",
        "segments": [
          {
            "type": "text",
            "text": "中华支教与助学信息网（CTA）"
          }
        ],
        "children": [],
        "groupTag": "更多支教与助学机构",
        "wechat": "CTA助学与助教"
      },
      {
        "name": "由我教育 WoW Education",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": true,
        "rawText": "由我教育 WoW Education：服务式学习，2011 起。",
        "segments": [
          {
            "type": "text",
            "text": "由我教育 WoW Education：服务式学习，2011 起。"
          }
        ],
        "children": [],
        "groupTag": "更多支教与助学机构"
      },
      {
        "name": "有爱有未来企业志愿行动",
        "url": "https://www.sharethecare.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "有爱有未来企业志愿行动、CSR 中国教育联盟 ｜ 官网 ｜ 官网",
        "segments": [
          {
            "type": "text",
            "text": "有爱有未来企业志愿行动、CSR 中国教育联盟 ｜ "
          },
          {
            "type": "link",
            "text": "官网",
            "url": "https://www.sharethecare.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "官网",
            "url": "http://www.csraward.cn/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "更多支教与助学机构",
        "wechat": "有爱有未来企业志愿行动：有爱有未来企业志愿行动；CSR 中国教育联盟：责任100（CSR中国教育榜）（依托）"
      }
    ],
    "subsections": []
  },
  {
    "id": "ngo-5",
    "library": "ngo",
    "title": "公益学校",
    "customNum": "5",
    "intro": [],
    "items": [
      {
        "name": "北京光爱学校",
        "url": "http://www.bjgaxx.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "北京光爱学校（流浪孤残贫困失学儿童，免费寄宿制，心理艺术文化素质教育）",
        "segments": [
          {
            "type": "link",
            "text": "北京光爱学校",
            "url": "http://www.bjgaxx.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（流浪孤残贫困失学儿童，免费寄宿制，心理艺术文化素质教育）"
          }
        ],
        "children": [],
        "wechat": "北京光爱学校（具体微信号未公开）"
      },
      {
        "name": "青海吉美坚赞福利学校",
        "url": "http://www.nppcn.com/topic/fulixx/jingcai.html",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "青海吉美坚赞福利学校（为牧童和年轻僧人提供特色教育，4 年小学 + 2 年初中）",
        "segments": [
          {
            "type": "link",
            "text": "青海吉美坚赞福利学校",
            "url": "http://www.nppcn.com/topic/fulixx/jingcai.html",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（为牧童和年轻僧人提供特色教育，4 年小学 + 2 年初中）"
          }
        ],
        "children": []
      },
      {
        "name": "富平学校",
        "url": "http://www.fdi.ngo.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "富平学校（家政）",
        "segments": [
          {
            "type": "link",
            "text": "富平学校",
            "url": "http://www.fdi.ngo.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（家政）"
          }
        ],
        "children": [],
        "wechat": "北京富平学校（具体微信号待核实）"
      },
      {
        "name": "百年职校",
        "url": "http://www.bnvs.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "百年职校",
        "segments": [
          {
            "type": "link",
            "text": "百年职校",
            "url": "http://www.bnvs.cn/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "wechat": "百年职校（BNVS2005）"
      },
      {
        "name": "浙江省义乌工商职业技术学院",
        "url": "http://www.baidu.com/link?url=inoNGJqjJ4zBBpC8yDF8xDh8vibi4E69SmUBra",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "浙江省义乌工商职业技术学院（\"淘宝大学\"）| 知乎讨论",
        "segments": [
          {
            "type": "link",
            "text": "浙江省义乌工商职业技术学院",
            "url": "http://www.baidu.com/link?url=inoNGJqjJ4zBBpC8yDF8xDh8vibi4E69SmUBra",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（\"淘宝大学\"）| 知乎"
          },
          {
            "type": "link",
            "text": "讨论",
            "url": "http://www.zhihu.com/question/19893599",
            "archiveUrl": null
          }
        ],
        "children": [],
        "wechat": "义乌工商职业技术学院（另设「义乌工商学院信息中心」「义乌工商职业技术学院图书馆」等）"
      },
      {
        "name": "工人大学",
        "url": "https://www.chinadevelopmentbrief.org.cn/abutment/detail/4356.html",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "工人大学 ｜ 机构介绍",
        "segments": [
          {
            "type": "text",
            "text": "工人大学 ｜ "
          },
          {
            "type": "link",
            "text": "机构介绍",
            "url": "https://www.chinadevelopmentbrief.org.cn/abutment/detail/4356.html",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "国华纪念中学",
        "url": "http://www.sdgh.net/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "国华纪念中学（碧桂园创办，面向全国招收品学兼优的贫困学生，免费）",
        "segments": [
          {
            "type": "link",
            "text": "国华纪念中学",
            "url": "http://www.sdgh.net/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（碧桂园创办，面向全国招收品学兼优的贫困学生，免费）"
          }
        ],
        "children": [],
        "wechat": "guohuazhongxue（国华纪念中学）"
      },
      {
        "name": "南科大",
        "url": "http://www.sustc.edu.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "南科大 ｜ 凤凰网专题",
        "segments": [
          {
            "type": "link",
            "text": "南科大",
            "url": "http://www.sustc.edu.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "凤凰网专题",
            "url": "http://edu.ifeng.com/news/special/nanfangkeda/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "wechat": "南方科技大学（另有「南科大招生」等）"
      },
      {
        "name": "工友之家",
        "url": "",
        "archiveUrl": null,
        "status": "archived",
        "isPending": false,
        "rawText": "工友之家（同心学校）、打工之友/打工子弟学校 、科蚪实务学堂（打工子弟职业教育探索，欧阳艳琴等）、千乡万才工程（职业中学，电脑课） ｜ 微信公众号（入口待补；联劝记录显示项目已结束）",
        "segments": [
          {
            "type": "text",
            "text": "工友之家（同心学校）、打工之友/打工子弟学校 、科蚪实务学堂（打工子弟职业教育探索，欧阳艳琴等）、千乡万才工程（职业中学，电脑课） ｜ 微信公众号（入口待补；联劝记录显示项目已结束）"
          }
        ],
        "children": [],
        "wechat": "kidsdoit（科蚪实务学堂）"
      },
      {
        "name": "田字格兴隆实验小学",
        "url": "https://www.tianzigengo.com/h-col-202.html",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "田字格兴隆实验小学（贵州正安）：接手公办村小做教改，未来村小/乡土人本。 ｜ 学校介绍",
        "segments": [
          {
            "type": "text",
            "text": "田字格兴隆实验小学（贵州正安）：接手公办村小做教改，未来村小/乡土人本。 ｜ "
          },
          {
            "type": "link",
            "text": "学校介绍",
            "url": "https://www.tianzigengo.com/h-col-202.html",
            "archiveUrl": null
          }
        ],
        "children": [],
        "wechat": "田字格公益：田字格公益；田字格兴隆实验小学：田字格公益官方公众号（具体号名待核实）（依托）"
      },
      {
        "name": "南明教育晨山学校",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "南明教育晨山学校（安徽休宁）",
        "segments": [
          {
            "type": "text",
            "text": "南明教育晨山学校（安徽休宁）"
          }
        ],
        "children": [],
        "wechat": "chenshan_school（晨山学校双语部）"
      },
      {
        "name": "金龙鱼烹饪班",
        "url": "https://jjh.jinlongyu.cn/project/jinlongyupengban",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "金龙鱼烹饪班：金龙鱼慈善公益基金会 × 中国烹协，2016 起，职业教育，累计帮扶乡村少年 970 名。 ｜ 项目介绍",
        "segments": [
          {
            "type": "text",
            "text": "金龙鱼烹饪班：金龙鱼慈善公益基金会 × 中国烹协，2016 起，职业教育，累计帮扶乡村少年 970 名。 ｜ "
          },
          {
            "type": "link",
            "text": "项目介绍",
            "url": "https://jjh.jinlongyu.cn/project/jinlongyupengban",
            "archiveUrl": null
          }
        ],
        "children": [],
        "wechat": "金龙鱼慈善公益基金会"
      }
    ],
    "subsections": []
  },
  {
    "id": "ngo-6",
    "library": "ngo",
    "title": "特殊教育",
    "customNum": "6",
    "intro": [
      {
        "text": "公益主体很大一块是\"心智障碍者家长自组织\"——由家长抱团发起，是与其他类别很不同的线索。",
        "segments": [
          {
            "type": "text",
            "text": "公益主体很大一块是\"心智障碍者家长自组织\"——由家长抱团发起，是与其他类别很不同的线索。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "北京乐朗乐读教育培训中心",
        "url": "http://www.123langlang.com/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "北京乐朗乐读教育培训中心（读写困难）",
        "segments": [
          {
            "type": "link",
            "text": "北京乐朗乐读教育培训中心",
            "url": "http://www.123langlang.com/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（读写困难）"
          }
        ],
        "children": [],
        "groupTag": "行业枢纽与技术支持层",
        "wechat": "乐朗乐读"
      },
      {
        "name": "北京星星雨教育研究所",
        "url": "http://www.guduzh.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "北京星星雨教育研究所（孤独症、自闭症，创办于 1993 年，田惠萍；国内首家孤独症服务机构；电影《海洋天堂》原型）",
        "segments": [
          {
            "type": "link",
            "text": "北京星星雨教育研究所",
            "url": "http://www.guduzh.org.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（孤独症、自闭症，创办于 1993 年，田惠萍；国内首家孤独症服务机构；电影《海洋天堂》原型）"
          }
        ],
        "children": [],
        "groupTag": "行业枢纽与技术支持层",
        "wechat": "xxy19930315（星星雨）/ ActionForAutism（志愿者服务号）"
      },
      {
        "name": "北京市盲人学校",
        "url": "http://mrxx.bjedu.gov.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "北京市盲人学校（建于 1874 年，北京市唯一一所盲人学校）",
        "segments": [
          {
            "type": "link",
            "text": "北京市盲人学校",
            "url": "http://mrxx.bjedu.gov.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（建于 1874 年，北京市唯一一所盲人学校）"
          }
        ],
        "children": [],
        "groupTag": "行业枢纽与技术支持层"
      },
      {
        "name": "西藏盲童学校",
        "url": "http://blog.sina.com.cn/xizangmangtong",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "西藏盲童学校 ｜ 豆瓣小组（萨布瑞亚和保罗 1999 年创办，拉萨唯一一所盲童学校）",
        "segments": [
          {
            "type": "link",
            "text": "西藏盲童学校",
            "url": "http://blog.sina.com.cn/xizangmangtong",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "豆瓣小组",
            "url": "http://www.douban.com/group/Sabriye/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（萨布瑞亚和保罗 1999 年创办，拉萨唯一一所盲童学校）"
          }
        ],
        "children": [],
        "groupTag": "行业枢纽与技术支持层"
      },
      {
        "name": "中国金钥匙视障教育研究中心",
        "url": "http://www.goldenkey.org.cn/cn/Intro/knowus_cn.html",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "中国金钥匙视障教育研究中心（全纳教育）",
        "segments": [
          {
            "type": "link",
            "text": "中国金钥匙视障教育研究中心",
            "url": "http://www.goldenkey.org.cn/cn/Intro/knowus_cn.html",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（全纳教育）"
          }
        ],
        "children": [],
        "groupTag": "行业枢纽与技术支持层"
      },
      {
        "name": "北京培奇全纳教育",
        "url": "http://blog.sina.com.cn/peiqiquanna",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "北京培奇全纳教育（早教专家王书荃）",
        "segments": [
          {
            "type": "link",
            "text": "北京培奇全纳教育",
            "url": "http://blog.sina.com.cn/peiqiquanna",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（早教专家王书荃）"
          }
        ],
        "children": [],
        "groupTag": "行业枢纽与技术支持层"
      },
      {
        "name": "心盟孤独症儿童关爱网络",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": true,
        "rawText": "心盟孤独症儿童关爱网络：星星雨 2005 发起，2022 达 313 家机构。",
        "segments": [
          {
            "type": "text",
            "text": "心盟孤独症儿童关爱网络：星星雨 2005 发起，2022 达 313 家机构。"
          }
        ],
        "children": [],
        "groupTag": "行业枢纽与技术支持层"
      },
      {
        "name": "融合中国 / 北京市晓更助残基金会",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "融合中国 / 北京市晓更助残基金会：家长组织培育计划，支持家长组织近 350 家、政策提案 125 个。",
        "segments": [
          {
            "type": "text",
            "text": "融合中国 / 北京市晓更助残基金会：家长组织培育计划，支持家长组织近 350 家、政策提案 125 个。"
          }
        ],
        "children": [],
        "groupTag": "行业枢纽与技术支持层",
        "wechat": "gengfoundation（北京市晓更助残基金会）"
      },
      {
        "name": "融爱融乐",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "融爱融乐（海淀区心智障碍者家庭支持中心）：展心计划（16–25 岁心智障碍青年融合就业）。",
        "segments": [
          {
            "type": "text",
            "text": "融爱融乐（海淀区心智障碍者家庭支持中心）：展心计划（16–25 岁心智障碍青年融合就业）。"
          }
        ],
        "children": [],
        "groupTag": "行业枢纽与技术支持层",
        "wechat": "融爱融乐（具体号名待核实）"
      },
      {
        "name": "中国残疾人福利基金会",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "中国残疾人福利基金会 （另见附录 B 基金会）：助学/助听/我送盲童一本书/孤独症社区支持；国家级孤独症儿童（南方）康复基地（海口）。",
        "segments": [
          {
            "type": "text",
            "text": "中国残疾人福利基金会 （另见附录 B 基金会）：助学/助听/我送盲童一本书/孤独症社区支持；国家级孤独症儿童（南方）康复基地（海口）。"
          }
        ],
        "children": [],
        "groupTag": "行业枢纽与技术支持层",
        "wechat": "中国残疾人福利基金会：中国残疾人福利基金会；中国残疾人福利基金会：cfdp1984 / 中国残疾人福利基金会"
      },
      {
        "name": "北京光爱学校",
        "url": "http://www.bjgaxx.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "北京光爱学校（流浪孤残贫困失学儿童）",
        "segments": [
          {
            "type": "link",
            "text": "北京光爱学校",
            "url": "http://www.bjgaxx.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（流浪孤残贫困失学儿童）"
          }
        ],
        "children": [],
        "groupTag": "孤残、流浪、特殊病儿童教育",
        "wechat": "北京光爱学校（具体微信号未公开）"
      },
      {
        "name": "丽江人子生活馆",
        "url": "http://sonofman.blog.sohu.com/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "丽江人子生活馆（流浪儿童，成人伴读）",
        "segments": [
          {
            "type": "link",
            "text": "丽江人子生活馆",
            "url": "http://sonofman.blog.sohu.com/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（流浪儿童，成人伴读）"
          }
        ],
        "children": [],
        "groupTag": "孤残、流浪、特殊病儿童教育"
      },
      {
        "name": "半边天基金会",
        "url": "http://www.halfthesky.org/sc/index.php",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "半边天基金会（孤儿院，春晖承办）",
        "segments": [
          {
            "type": "link",
            "text": "半边天基金会",
            "url": "http://www.halfthesky.org/sc/index.php",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（孤儿院，春晖承办）"
          }
        ],
        "children": [],
        "groupTag": "孤残、流浪、特殊病儿童教育"
      },
      {
        "name": "太阳村",
        "url": "http://www.sunvillage.com.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "太阳村（服刑人员子女教育项目）",
        "segments": [
          {
            "type": "link",
            "text": "太阳村",
            "url": "http://www.sunvillage.com.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（服刑人员子女教育项目）"
          }
        ],
        "children": [],
        "groupTag": "孤残、流浪、特殊病儿童教育"
      },
      {
        "name": "瓷娃娃",
        "url": "http://blog.sina.com.cn/chinadollscn",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "瓷娃娃（脆骨病人家庭小型互助网络）",
        "segments": [
          {
            "type": "link",
            "text": "瓷娃娃",
            "url": "http://blog.sina.com.cn/chinadollscn",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（脆骨病人家庭小型互助网络）"
          }
        ],
        "children": [],
        "groupTag": "孤残、流浪、特殊病儿童教育",
        "wechat": "chinadollscn"
      },
      {
        "name": "资源手册",
        "url": "https://www.gengfoundation.com/zysc",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "心智障碍者家庭资源中心网络：重庆汇爱、广州扬爱、都江堰锦康唐氏、宁波星宝、肇庆自闭症互助、厦门小蜗牛、唐山蓝凤凰、温州同星园、合肥春雨、福州心启航、上海星乐家园、大连爱纳、沈阳康纳洲、兰州德爱、长沙唐果之家、融爱融乐、惠州星望、西安满天星、郑州汇爱、杭州星觉醒。（壹基金《心智障碍者家庭支持资源手册》） ｜ 资源手册",
        "segments": [
          {
            "type": "text",
            "text": "心智障碍者家庭资源中心网络：重庆汇爱、广州扬爱、都江堰锦康唐氏、宁波星宝、肇庆自闭症互助、厦门小蜗牛、唐山蓝凤凰、温州同星园、合肥春雨、福州心启航、上海星乐家园、大连爱纳、沈阳康纳洲、兰州德爱、长沙唐果之家、融爱融乐、惠州星望、西安满天星、郑州汇爱、杭州星觉醒。（壹基金《心智障碍者家庭支持资源手册》） ｜ "
          },
          {
            "type": "link",
            "text": "资源手册",
            "url": "https://www.gengfoundation.com/zysc",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "家长自组织网络与大龄服务",
        "wechat": "融爱融乐：融爱融乐（具体号名待核实）；壹基金：壹基金"
      },
      {
        "name": "大龄心智障碍者就业/托养",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": true,
        "rawText": "大龄心智障碍者就业/托养：济南乐橄儿、银川蜗牛之家、苏州星善聚能、淮安星语全纳、太仓中德融创工场（全员心智障碍就业企业）、星星小镇（金寨，家长自筹建终身托养 + 父母养老社区）。",
        "segments": [
          {
            "type": "text",
            "text": "大龄心智障碍者就业/托养：济南乐橄儿、银川蜗牛之家、苏州星善聚能、淮安星语全纳、太仓中德融创工场（全员心智障碍就业企业）、星星小镇（金寨，家长自筹建终身托养 + 父母养老社区）。"
          }
        ],
        "children": [],
        "groupTag": "家长自组织网络与大龄服务"
      },
      {
        "name": "奇色花福利幼儿园",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": true,
        "rawText": "奇色花福利幼儿园（郑州）：学前融合教育同行计划，赋能河南 194 所试点园。",
        "segments": [
          {
            "type": "text",
            "text": "奇色花福利幼儿园（郑州）：学前融合教育同行计划，赋能河南 194 所试点园。"
          }
        ],
        "children": [],
        "groupTag": "家长自组织网络与大龄服务"
      },
      {
        "name": "金盲杖",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "金盲杖（视障独立出行训练营）、声波残障社会服务中心（北京丰台）、武汉清晨创新社工（社区精康）",
        "segments": [
          {
            "type": "text",
            "text": "金盲杖（视障独立出行训练营）、声波残障社会服务中心（北京丰台）、武汉清晨创新社工（社区精康）"
          }
        ],
        "children": [],
        "groupTag": "家长自组织网络与大龄服务",
        "wechat": "金盲杖：金盲杖自立生活；声波残障社会服务中心：金盲杖自立生活（依托）"
      }
    ],
    "subsections": []
  },
  {
    "id": "ngo-7",
    "library": "ngo",
    "title": "社会化学习组织",
    "customNum": "7",
    "intro": [
      {
        "text": "走出校园的、社区/营地/项目式/实践共同体的学习。与 2017 年新增的第 14 类\"县域儿童学习中心\"相邻。",
        "segments": [
          {
            "type": "text",
            "text": "走出校园的、社区/营地/项目式/实践共同体的学习。与 2017 年新增的第 14 类\"县域儿童学习中心\"相邻。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "立人乡村图书馆",
        "url": "http://www.xctsg.org/",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.xctsg.org/",
        "status": "archived",
        "isPending": false,
        "rawText": "立人乡村图书馆（公民教育）",
        "segments": [
          {
            "type": "link",
            "text": "立人乡村图书馆",
            "url": "http://www.xctsg.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.xctsg.org/"
          },
          {
            "type": "text",
            "text": "（公民教育）"
          }
        ],
        "children": []
      },
      {
        "name": "四环游戏小组",
        "url": "http://blog.sina.com.cn/mysihuan",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "四环游戏小组（妈妈老师，社区托幼）",
        "segments": [
          {
            "type": "link",
            "text": "四环游戏小组",
            "url": "http://blog.sina.com.cn/mysihuan",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（妈妈老师，社区托幼）"
          }
        ],
        "children": []
      },
      {
        "name": "北京农民之子文化发展中心",
        "url": "http://www.bjnmzz.org/",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.bjnmzz.org/",
        "status": "archived",
        "isPending": false,
        "rawText": "北京农民之子文化发展中心（自然教育-燕山学堂，流动儿童教育，社区教育-半塔社区学习中心）",
        "segments": [
          {
            "type": "link",
            "text": "北京农民之子文化发展中心",
            "url": "http://www.bjnmzz.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.bjnmzz.org/"
          },
          {
            "type": "text",
            "text": "（自然教育-燕山学堂，流动儿童教育，社区教育-半塔社区学习中心）"
          }
        ],
        "children": [],
        "wechat": "北京农民之子文化发展中心：农民之子（微信号 bjnmzz；亦称「北京农民之子」）；半塔社区学习中心：农民之子（微信号 bjnmzz；亦称「北京农民之子」）（依托）"
      },
      {
        "name": "活力社区",
        "url": "http://www.vcommunities.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "活力社区（活力亲子园，活力学堂）",
        "segments": [
          {
            "type": "link",
            "text": "活力社区",
            "url": "http://www.vcommunities.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（活力亲子园，活力学堂）"
          }
        ],
        "children": [],
        "wechat": "活力社区（具体号名待核实）"
      },
      {
        "name": "常青藤社会工作服务中心",
        "url": "http://www.evergreen.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "常青藤社会工作服务中心 / 常青藤可持续发展研究所（在城长生活馆、小木屋成长营、校外艺术教育）",
        "segments": [
          {
            "type": "link",
            "text": "常青藤社会工作服务中心",
            "url": "http://www.evergreen.org.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " / 常青藤可持续发展研究所（在城长生活馆、小木屋成长营、校外艺术教育）"
          }
        ],
        "children": [],
        "wechat": "常青藤公众号 / 小木屋公众号"
      },
      {
        "name": "上海久牵志愿者服务社",
        "url": "http://www.jiuqian.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "上海久牵志愿者服务社（音乐艺术、人文阅读，家乡拼图、回乡之旅）",
        "segments": [
          {
            "type": "link",
            "text": "上海久牵志愿者服务社",
            "url": "http://www.jiuqian.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（音乐艺术、人文阅读，家乡拼图、回乡之旅）"
          }
        ],
        "children": [],
        "wechat": "上海久牵志愿者服务社"
      },
      {
        "name": "我学网",
        "url": "http://5xue.com/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "我学网（开复学生网，网络学习社区）",
        "segments": [
          {
            "type": "link",
            "text": "我学网",
            "url": "http://5xue.com/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（开复学生网，网络学习社区）"
          }
        ],
        "children": []
      },
      {
        "name": "在家上学联盟",
        "url": "http://www.bsxlm.com/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "在家上学联盟（homeschooling）",
        "segments": [
          {
            "type": "link",
            "text": "在家上学联盟",
            "url": "http://www.bsxlm.com/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（homeschooling）"
          }
        ],
        "children": [],
        "wechat": "在家上学联盟（微信号 chinahomeschooling）"
      },
      {
        "name": "华德福教育网络",
        "url": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/Waldorf_Education",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/Waldorf_Education",
        "status": "listed",
        "isPending": false,
        "rawText": "华德福教育网络 ｜ HiWaldorf",
        "segments": [
          {
            "type": "link",
            "text": "华德福教育网络",
            "url": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/Waldorf_Education",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/Waldorf_Education"
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "HiWaldorf",
            "url": "http://hiwaldorf.com/",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "晏阳初平民教育发展中心",
        "url": "http://www.massedu.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "晏阳初平民教育发展中心 ｜ 爱故乡计划（平民教育与乡村建设）",
        "segments": [
          {
            "type": "link",
            "text": "晏阳初平民教育发展中心",
            "url": "http://www.massedu.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "爱故乡计划",
            "url": "http://iguxiang.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（平民教育与乡村建设）"
          }
        ],
        "children": []
      },
      {
        "name": "教育大发现",
        "url": "http://sociallearnlab.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "教育大发现（网络教研、社会化学习）",
        "segments": [
          {
            "type": "link",
            "text": "教育大发现",
            "url": "http://sociallearnlab.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（网络教研、社会化学习）"
          }
        ],
        "children": []
      },
      {
        "name": "成都武侯区新空间青少年发展中心",
        "url": "http://www.t-zone21.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "成都武侯区新空间青少年发展中心",
        "segments": [
          {
            "type": "link",
            "text": "成都武侯区新空间青少年发展中心",
            "url": "http://www.t-zone21.cn/",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "培田社区大学",
        "url": "http://peitiandaxue.blog.sohu.com/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "社区大学群：福建连城培田社区大学、莆田汀塘社区大学、厦门安兜社区大学、福州关源里社区大学、江西南昌大湖社区大学等",
        "segments": [
          {
            "type": "text",
            "text": "社区大学群：福建连城"
          },
          {
            "type": "link",
            "text": "培田社区大学",
            "url": "http://peitiandaxue.blog.sohu.com/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "、莆田"
          },
          {
            "type": "link",
            "text": "汀塘社区大学",
            "url": "http://blog.sina.com.cn/tingtangshequdaxue",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "、厦门"
          },
          {
            "type": "link",
            "text": "安兜社区大学",
            "url": "http://www.guoren.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "、福州"
          },
          {
            "type": "link",
            "text": "关源里社区大学",
            "url": "http://blog.sina.com.cn/u/3210392921",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "、江西南昌"
          },
          {
            "type": "link",
            "text": "大湖社区大学",
            "url": "http://blog.sina.com.cn/dahusheda",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "等"
          }
        ],
        "children": []
      },
      {
        "name": "福前文化中心",
        "url": "http://fuqian.blog.sohu.com/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "福前文化中心（社区文化中心）、半塔社区学习中心",
        "segments": [
          {
            "type": "link",
            "text": "福前文化中心",
            "url": "http://fuqian.blog.sohu.com/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（社区文化中心）、半塔社区学习中心"
          }
        ],
        "children": [],
        "wechat": "农民之子（微信号 bjnmzz；亦称「北京农民之子」）（依托）"
      },
      {
        "name": "新阅读实验室",
        "url": "https://web.archive.org/web/20240616053520/http://simple-education.org/",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/",
        "status": "listed",
        "isPending": false,
        "rawText": "新阅读实验室",
        "segments": [
          {
            "type": "link",
            "text": "新阅读实验室",
            "url": "https://web.archive.org/web/20240616053520/http://simple-education.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/"
          }
        ],
        "children": []
      },
      {
        "name": "巴别梦想家实践共同体",
        "url": "https://www.naradafoundation.org/content/9962?type=org",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "巴别梦想家实践共同体 （广西，2009 支教志愿者创立、2016 注册）：乡村留守儿童社会化学习实践共同体，好公益平台。 ｜ 南都机构介绍",
        "segments": [
          {
            "type": "text",
            "text": "巴别梦想家实践共同体 （广西，2009 支教志愿者创立、2016 注册）：乡村留守儿童社会化学习实践共同体，好公益平台。 ｜ "
          },
          {
            "type": "link",
            "text": "南都机构介绍",
            "url": "https://www.naradafoundation.org/content/9962?type=org",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "更多社会化学习机构",
        "wechat": "巴别梦想家（具体号名待核实）"
      },
      {
        "name": "种太阳",
        "url": "https://www.naradafoundation.org/content/10344?type=org",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "种太阳（种太阳社会发展与创新中心）：2008 李可欣发起，乡村儿童素质教育，PBL + 乡村营地；17 年覆盖 99 城 489 校。 ｜ 南都机构介绍",
        "segments": [
          {
            "type": "text",
            "text": "种太阳（种太阳社会发展与创新中心）：2008 李可欣发起，乡村儿童素质教育，PBL + 乡村营地；17 年覆盖 99 城 489 校。 ｜ "
          },
          {
            "type": "link",
            "text": "南都机构介绍",
            "url": "https://www.naradafoundation.org/content/10344?type=org",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "更多社会化学习机构",
        "wechat": "种太阳Sunners"
      },
      {
        "name": "大问题小公民",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": true,
        "rawText": "大问题小公民（善淘 Buy42 发起，南都支持）：慈善通识教育课程，PBL + 营地课 + 公益桌游。 ｜ 微信公众号（入口待补）",
        "segments": [
          {
            "type": "text",
            "text": "大问题小公民（善淘 Buy42 发起，南都支持）：慈善通识教育课程，PBL + 营地课 + 公益桌游。 ｜ 微信公众号（入口待补）"
          }
        ],
        "children": [],
        "groupTag": "更多社会化学习机构"
      },
      {
        "name": "在地自然",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "在地自然：本地化生活化自然教育，共同学习陪伴平台。",
        "segments": [
          {
            "type": "text",
            "text": "在地自然：本地化生活化自然教育，共同学习陪伴平台。"
          }
        ],
        "children": [],
        "groupTag": "更多社会化学习机构",
        "wechat": "在地自然教育"
      },
      {
        "name": "农村社区学习中心",
        "url": "https://inruled.bnu.edu.cn/zw/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "农村社区学习中心（CLC）能力建设：联合国教科文组织 + 中国成人教育协会 + 国家开放大学，第五期 2026–2030。 ｜ 北师大项目入口",
        "segments": [
          {
            "type": "text",
            "text": "农村社区学习中心（CLC）能力建设：联合国教科文组织 + 中国成人教育协会 + 国家开放大学，第五期 2026–2030。 ｜ "
          },
          {
            "type": "link",
            "text": "北师大项目入口",
            "url": "https://inruled.bnu.edu.cn/zw/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "更多社会化学习机构"
      },
      {
        "name": "社区共学养老",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": true,
        "rawText": "社区共学养老（杭州范式 2018 起）、成都益邻课堂",
        "segments": [
          {
            "type": "text",
            "text": "社区共学养老（杭州范式 2018 起）、成都益邻课堂"
          }
        ],
        "children": [],
        "groupTag": "更多社会化学习机构"
      },
      {
        "name": "广州善导公益发展中心/社工中心",
        "url": "https://www.shandaogongyi.com/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "广州善导公益发展中心/社工中心 （2008，参与式/协作技术，累计 200+ 伙伴、20+ 议题网络）。 ｜ 官网",
        "segments": [
          {
            "type": "text",
            "text": "广州善导公益发展中心/社工中心 （2008，参与式/协作技术，累计 200+ 伙伴、20+ 议题网络）。 ｜ "
          },
          {
            "type": "link",
            "text": "官网",
            "url": "https://www.shandaogongyi.com/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "更多社会化学习机构",
        "wechat": "善导公益发展（v-bus1205）"
      }
    ],
    "subsections": []
  },
  {
    "id": "ngo-8",
    "library": "ngo",
    "title": "基于学科或综合素养的课程发展（2013 新增）",
    "customNum": "8",
    "intro": [],
    "items": [
      {
        "name": "真爱梦想基金会",
        "url": "http://www.adream.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "真爱梦想基金会（梦想课）",
        "segments": [
          {
            "type": "link",
            "text": "真爱梦想基金会",
            "url": "http://www.adream.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（梦想课）"
          }
        ],
        "children": [],
        "wechat": "真爱梦想"
      },
      {
        "name": "多背一公斤",
        "url": "http://1kg.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "多背一公斤 ｜ 盒子工厂（一公斤盒子，课程盒子）",
        "segments": [
          {
            "type": "link",
            "text": "多背一公斤",
            "url": "http://1kg.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "盒子工厂",
            "url": "http://bigboxfactory.com/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（一公斤盒子，课程盒子）"
          }
        ],
        "children": [],
        "wechat": "一公斤盒子"
      },
      {
        "name": "中国孩子合唱队",
        "url": "http://blog.sina.com.cn/s/blog_6627f3390100op9n.html",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "中国孩子合唱队",
        "segments": [
          {
            "type": "link",
            "text": "中国孩子合唱队",
            "url": "http://blog.sina.com.cn/s/blog_6627f3390100op9n.html",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "DFC 中国",
        "url": "http://www.dfcworld.com/dfc/china/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "DFC 中国（中国孩童创意行动挑战赛）",
        "segments": [
          {
            "type": "link",
            "text": "DFC 中国",
            "url": "http://www.dfcworld.com/dfc/china/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（中国孩童创意行动挑战赛）"
          }
        ],
        "children": []
      },
      {
        "name": "花旦工作室",
        "url": "http://weibo.com/n/%E8%8A%B1%E6%97%A6%E5%B7%A5%E4%BD%9C%E5%AE%A4",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "花旦工作室、木棉剧团",
        "segments": [
          {
            "type": "link",
            "text": "花旦工作室",
            "url": "http://weibo.com/n/%E8%8A%B1%E6%97%A6%E5%B7%A5%E4%BD%9C%E5%AE%A4",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "、"
          },
          {
            "type": "link",
            "text": "木棉剧团",
            "url": "http://weibo.com/n/%E6%9C%A8%E6%A3%89%E5%89%A7%E5%9B%A2",
            "archiveUrl": null
          }
        ],
        "children": [],
        "wechat": "gzmmjt"
      },
      {
        "name": "音画梦想",
        "url": "https://www.artdream.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "北京音画梦想（艺术教育）",
        "segments": [
          {
            "type": "text",
            "text": "北京"
          },
          {
            "type": "link",
            "text": "音画梦想",
            "url": "https://www.artdream.org.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（艺术教育）"
          }
        ],
        "children": [],
        "wechat": "artdreambeijing"
      },
      {
        "name": "北京荷风艺术基金会",
        "url": "http://www.hefeng.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "北京荷风艺术基金会（李风发起）",
        "segments": [
          {
            "type": "link",
            "text": "北京荷风艺术基金会",
            "url": "http://www.hefeng.org.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（李风发起）"
          }
        ],
        "children": [],
        "wechat": "HeFengService（北京荷风艺术基金会）"
      },
      {
        "name": "北京阳光未来艺术教育基金会",
        "url": "http://www.sunfoundation.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "北京阳光未来艺术教育基金会（杨澜发起，\"爱的启蒙\"儿童美育）",
        "segments": [
          {
            "type": "link",
            "text": "北京阳光未来艺术教育基金会",
            "url": "http://www.sunfoundation.org.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（杨澜发起，\"爱的启蒙\"儿童美育）"
          }
        ],
        "children": [],
        "wechat": "阳光未来艺术教育基金会"
      },
      {
        "name": "天下溪教育咨询中心",
        "url": "http://www.brooks.ngo.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "天下溪教育咨询中心（乡土教材开发）",
        "segments": [
          {
            "type": "link",
            "text": "天下溪教育咨询中心",
            "url": "http://www.brooks.ngo.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（乡土教材开发）"
          }
        ],
        "children": []
      },
      {
        "name": "和公益",
        "url": "http://weibo.com/ihegongyi",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "成都和公益（爷爷奶奶一堂课）",
        "segments": [
          {
            "type": "text",
            "text": "成都"
          },
          {
            "type": "link",
            "text": "和公益",
            "url": "http://weibo.com/ihegongyi",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（爷爷奶奶一堂课）"
          }
        ],
        "children": [],
        "wechat": "爷爷奶奶一堂课"
      },
      {
        "name": "成都蝶趣文化中心",
        "url": "http://caidie.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "成都蝶趣文化中心 ｜ 孩子们（童谣工程，儿童专题翻译）",
        "segments": [
          {
            "type": "link",
            "text": "成都蝶趣文化中心",
            "url": "http://caidie.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "孩子们",
            "url": "http://haizimen.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（童谣工程，儿童专题翻译）"
          }
        ],
        "children": []
      },
      {
        "name": "禾邻社",
        "url": "https://site.douban.com/helinshe/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "上海禾邻社（乡土艺术教育课程体系、《全民植物地图》）",
        "segments": [
          {
            "type": "text",
            "text": "上海"
          },
          {
            "type": "link",
            "text": "禾邻社",
            "url": "https://site.douban.com/helinshe/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（乡土艺术教育课程体系、《全民植物地图》）"
          }
        ],
        "children": [],
        "wechat": "helinshe（禾邻社）"
      },
      {
        "name": "台湾宜兰乡土教材",
        "url": "http://media.ilc.edu.tw/6y/h600.htm",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "附：台湾宜兰乡土教材",
        "segments": [
          {
            "type": "text",
            "text": "附："
          },
          {
            "type": "link",
            "text": "台湾宜兰乡土教材",
            "url": "http://media.ilc.edu.tw/6y/h600.htm",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "满天星分级阅读课程",
        "url": "http://www.shiguang.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "满天星分级阅读课程、担当者科学盒子/橡果科学课堂、是光四季诗歌、晨光美时美课、田字格\"1+5\"课程、向荣\"乡土育未来\" ｜ 官网",
        "segments": [
          {
            "type": "text",
            "text": "满天星分级阅读课程、担当者科学盒子/橡果科学课堂、是光四季诗歌、晨光美时美课、田字格\"1+5\"课程、向荣\"乡土育未来\" ｜ "
          },
          {
            "type": "link",
            "text": "官网",
            "url": "http://www.shiguang.org.cn/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "更多素养与主题课程",
        "wechat": "是光诗歌"
      },
      {
        "name": "简基金",
        "url": "http://www.sdfpa.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "简基金（乡村合唱美育）、浙江传爱公益基金会（艺术疗愈）、西安小葵花乡村儿童戏剧 ｜ 官网",
        "segments": [
          {
            "type": "text",
            "text": "简基金（乡村合唱美育）、浙江传爱公益基金会（艺术疗愈）、西安小葵花乡村儿童戏剧 ｜ "
          },
          {
            "type": "link",
            "text": "官网",
            "url": "http://www.sdfpa.org.cn/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "更多素养与主题课程",
        "wechat": "传爱基金会（基金会公众号）"
      },
      {
        "name": "善淘 Buy42\"大问题小公民\"",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "善淘 Buy42\"大问题小公民\"（慈善通识课程）、九坤科学启航课程、青少年科技素养提升计划",
        "segments": [
          {
            "type": "text",
            "text": "善淘 Buy42\"大问题小公民\"（慈善通识课程）、九坤科学启航课程、青少年科技素养提升计划"
          }
        ],
        "children": [],
        "groupTag": "更多素养与主题课程",
        "wechat": "九坤科学启航：北京九坤公益基金会（微信公众号）（依托）；青少年科技素养提升计划：青少年科技素养Junior Science"
      },
      {
        "name": "北京歌路营教育咨询中心",
        "url": "http://www.growinghome.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "北京歌路营教育咨询中心（住校生睡前故事项目\"一千零一夜\"）",
        "segments": [
          {
            "type": "link",
            "text": "北京歌路营教育咨询中心",
            "url": "http://www.growinghome.org.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（住校生睡前故事项目\"一千零一夜\"）"
          }
        ],
        "children": [],
        "groupTag": "更多素养与主题课程",
        "wechat": "歌路营（北京歌路营慈善基金会；具体号名待核实）（有（已更名））"
      }
    ],
    "subsections": []
  },
  {
    "id": "ngo-9",
    "library": "ngo",
    "title": "以留守关爱为中心的综合支持（2013 新增）",
    "customNum": "9",
    "intro": [],
    "items": [
      {
        "name": "北京歌路营教育咨询中心",
        "url": "http://www.growinghome.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "北京歌路营教育咨询中心（留守儿童/住校生，\"一千零一夜\"睡前故事）",
        "segments": [
          {
            "type": "link",
            "text": "北京歌路营教育咨询中心",
            "url": "http://www.growinghome.org.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（留守儿童/住校生，\"一千零一夜\"睡前故事）"
          }
        ],
        "children": [],
        "wechat": "歌路营（北京歌路营慈善基金会；具体号名待核实）（有（已更名））"
      },
      {
        "name": "新公民计划",
        "url": "http://www.xingongmin.org.cn/",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.xingongmin.org.cn/",
        "status": "listed",
        "isPending": false,
        "rawText": "新公民计划（流动儿童综合支持；园丁奖-已挂，微澜计划运行中）",
        "segments": [
          {
            "type": "link",
            "text": "新公民计划",
            "url": "http://www.xingongmin.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.xingongmin.org.cn/"
          },
          {
            "type": "text",
            "text": "（流动儿童综合支持；园丁奖-已挂，微澜计划运行中）"
          }
        ],
        "children": [],
        "wechat": "新公民计划"
      },
      {
        "name": "活力社区",
        "url": "http://www.vcommunities.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "活力社区（活力亲子园）",
        "segments": [
          {
            "type": "link",
            "text": "活力社区",
            "url": "http://www.vcommunities.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（活力亲子园）"
          }
        ],
        "children": [],
        "wechat": "活力社区（具体号名待核实）"
      },
      {
        "name": "广州青草青少年成长服务中心",
        "url": "https://cloveryouth.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "广州青草青少年成长服务中心 ｜ 官网",
        "segments": [
          {
            "type": "text",
            "text": "广州青草青少年成长服务中心 ｜ "
          },
          {
            "type": "link",
            "text": "官网",
            "url": "https://cloveryouth.org/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "wechat": "cloveryouth"
      },
      {
        "name": "太阳村",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": true,
        "rawText": "太阳村（服刑人员子女）",
        "segments": [
          {
            "type": "text",
            "text": "太阳村（服刑人员子女）"
          }
        ],
        "children": []
      },
      {
        "name": "巴别梦想家实践共同体",
        "url": "https://www.naradafoundation.org/content/9962?type=org",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "巴别梦想家实践共同体（乡村留守儿童社会化学习） ｜ 南都机构介绍",
        "segments": [
          {
            "type": "text",
            "text": "巴别梦想家实践共同体（乡村留守儿童社会化学习） ｜ "
          },
          {
            "type": "link",
            "text": "南都机构介绍",
            "url": "https://www.naradafoundation.org/content/9962?type=org",
            "archiveUrl": null
          }
        ],
        "children": [],
        "wechat": "巴别梦想家（具体号名待核实）"
      },
      {
        "name": "山育未来",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": true,
        "rawText": "山育未来（云南红河教育支持） ｜ 微信公众号（入口待补）",
        "segments": [
          {
            "type": "text",
            "text": "山育未来（云南红河教育支持） ｜ 微信公众号（入口待补）"
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "ngo-10",
    "library": "ngo",
    "title": "3–6 岁学前教育（2013 新增）",
    "customNum": "10",
    "intro": [
      {
        "text": "2009 年前关注学前教育的公益组织几乎没有，到 2013 年已具相当规模。此类机构在目录中偏少，多与特教、社区教育交叉。",
        "segments": [
          {
            "type": "text",
            "text": "2009 年前关注学前教育的公益组织几乎没有，到 2013 年已具相当规模。此类机构在目录中偏少，多与特教、社区教育交叉。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "四环游戏小组",
        "url": "http://blog.sina.com.cn/mysihuan",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "四环游戏小组（妈妈老师，社区托幼）",
        "segments": [
          {
            "type": "link",
            "text": "四环游戏小组",
            "url": "http://blog.sina.com.cn/mysihuan",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（妈妈老师，社区托幼）"
          }
        ],
        "children": []
      },
      {
        "name": "北京培奇全纳教育",
        "url": "http://blog.sina.com.cn/peiqiquanna",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "北京培奇全纳教育（全纳早教）",
        "segments": [
          {
            "type": "link",
            "text": "北京培奇全纳教育",
            "url": "http://blog.sina.com.cn/peiqiquanna",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（全纳早教）"
          }
        ],
        "children": []
      },
      {
        "name": "奇色花福利幼儿园",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": true,
        "rawText": "奇色花福利幼儿园（学前融合教育同行计划）",
        "segments": [
          {
            "type": "text",
            "text": "奇色花福利幼儿园（学前融合教育同行计划）"
          }
        ],
        "children": []
      },
      {
        "name": "活力社区·活力亲子园",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "活力社区·活力亲子园",
        "segments": [
          {
            "type": "text",
            "text": "活力社区·活力亲子园"
          }
        ],
        "children": [],
        "wechat": "活力社区（具体号名待核实）"
      }
    ],
    "subsections": []
  },
  {
    "id": "ngo-11",
    "library": "ngo",
    "title": "教育信息化手段的技术支持与培训（2013 新增）",
    "customNum": "11",
    "intro": [],
    "items": [
      {
        "name": "E惠社",
        "url": "http://www.ecauses.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "E惠社（新媒体技术传播）",
        "segments": [
          {
            "type": "link",
            "text": "E惠社",
            "url": "http://www.ecauses.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（新媒体技术传播）"
          }
        ],
        "children": []
      },
      {
        "name": "中国公益 2.0",
        "url": "http://www.ngo20.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "中国公益 2.0（Web2.0 技术培训）",
        "segments": [
          {
            "type": "link",
            "text": "中国公益 2.0",
            "url": "http://www.ngo20.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（Web2.0 技术培训）"
          }
        ],
        "children": []
      },
      {
        "name": "ICT 专业志愿者联盟",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": true,
        "rawText": "ICT 专业志愿者联盟（由百度、英特尔、神州数码等联合发起）",
        "segments": [
          {
            "type": "text",
            "text": "ICT 专业志愿者联盟（由百度、英特尔、神州数码等联合发起）"
          }
        ],
        "children": []
      },
      {
        "name": "震旦纪公益数据库技术中心",
        "url": "http://www.ch-aurora.org/vision1.html",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "震旦纪公益数据库技术中心（公益组织信息化咨询、系统开发维护）",
        "segments": [
          {
            "type": "link",
            "text": "震旦纪公益数据库技术中心",
            "url": "http://www.ch-aurora.org/vision1.html",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（公益组织信息化咨询、系统开发维护）"
          }
        ],
        "children": []
      },
      {
        "name": "千乡万才工程",
        "url": "http://www.yellowsheepriver.com/plan/index.php",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "千乡万才工程（电脑课）",
        "segments": [
          {
            "type": "link",
            "text": "千乡万才工程",
            "url": "http://www.yellowsheepriver.com/plan/index.php",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（电脑课）"
          }
        ],
        "children": []
      },
      {
        "name": "西部故事",
        "url": "http://www.westchinastory.com/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "西部故事（电脑课）",
        "segments": [
          {
            "type": "link",
            "text": "西部故事",
            "url": "http://www.westchinastory.com/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（电脑课）"
          }
        ],
        "children": []
      },
      {
        "name": "让影像发声",
        "url": "http://1416.me/category/%E8%A7%86%E8%A7%89%E6%96%87%E5%8C%96/%E8%AE%A9%E5%BD%B1%E5%83%8F%E5%8F%91%E5%A3%B0",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "1416 教室：让影像发声",
        "segments": [
          {
            "type": "text",
            "text": "1416 教室："
          },
          {
            "type": "link",
            "text": "让影像发声",
            "url": "http://1416.me/category/%E8%A7%86%E8%A7%89%E6%96%87%E5%8C%96/%E8%AE%A9%E5%BD%B1%E5%83%8F%E5%8F%91%E5%A3%B0",
            "archiveUrl": null
          }
        ],
        "children": [],
        "wechat": "renyue1416（1416教室）"
      },
      {
        "name": "教育大发现",
        "url": "http://sociallearnlab.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "教育大发现 ｜ 鸢尾花项目 ｜ 惟存教育（网络教研）",
        "segments": [
          {
            "type": "link",
            "text": "教育大发现",
            "url": "http://sociallearnlab.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "鸢尾花项目",
            "url": "http://blog.iiris.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "惟存教育",
            "url": "http://beijing.org.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（网络教研）"
          }
        ],
        "children": []
      },
      {
        "name": "传递童年教育促进会",
        "url": "http://www.transmitchildhood.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "传递童年教育促进会（网络教室）",
        "segments": [
          {
            "type": "link",
            "text": "传递童年教育促进会",
            "url": "http://www.transmitchildhood.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（网络教室）"
          }
        ],
        "children": [],
        "wechat": "Edu-Future / itongnian2009 / i-tongnian"
      },
      {
        "name": "强师在线",
        "url": "https://qsgc.bnu.edu.cn/xwdt/36795784658440319c46167b21c8aa5f.htm",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "强师在线、希沃教师数字化能力提升项目 ｜ 北师大介绍 ｜ 项目介绍",
        "segments": [
          {
            "type": "text",
            "text": "强师在线、希沃教师数字化能力提升项目 ｜ "
          },
          {
            "type": "link",
            "text": "北师大介绍",
            "url": "https://qsgc.bnu.edu.cn/xwdt/36795784658440319c46167b21c8aa5f.htm",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "项目介绍",
            "url": "https://www.seewo.com/article/detail/1723",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "AI/数字化教育群",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": true,
        "rawText": "AI/数字化教育群：启智未来学堂、乡村学堂《AI 第一课》、\"梦想未来\"、无界方舟、智能星火",
        "segments": [
          {
            "type": "text",
            "text": "AI/数字化教育群：启智未来学堂、乡村学堂《AI 第一课》、\"梦想未来\"、无界方舟、智能星火"
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "ngo-12",
    "library": "ngo",
    "title": "规模化的教育产品研发与推广（2017）",
    "customNum": "12",
    "intro": [
      {
        "text": "与第 2、3、8 类重叠，突出的是\"可复制、可推广的产品\"这一运作特征，而非单纯捐资源。",
        "segments": [
          {
            "type": "text",
            "text": "与第 2、3、8 类重叠，突出的是\"可复制、可推广的产品\"这一运作特征，而非单纯捐资源。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "满天星\"县域儿童阅读推广联盟\"",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": true,
        "rawText": "满天星\"县域儿童阅读推广联盟\"（星囊阅读包 + 分级课程）",
        "segments": [
          {
            "type": "text",
            "text": "满天星\"县域儿童阅读推广联盟\"（星囊阅读包 + 分级课程）"
          }
        ],
        "children": []
      },
      {
        "name": "上海晨光公益基金会\"美时美课\"",
        "url": "https://www.mgrainbowfund.com/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "上海晨光公益基金会\"美时美课\"（标准化视频教案 + 课程包，覆盖 1076 校） ｜ 官网 ｜ 美时美课",
        "segments": [
          {
            "type": "text",
            "text": "上海晨光公益基金会\"美时美课\"（标准化视频教案 + 课程包，覆盖 1076 校） ｜ "
          },
          {
            "type": "link",
            "text": "官网",
            "url": "https://www.mgrainbowfund.com/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "美时美课",
            "url": "https://www.mgrainbowfund.com/news/18/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "wechat": "晨光公益基金会"
      },
      {
        "name": "一公斤盒子",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "一公斤盒子（课程盒子 + 教师成长赋能 + \"区域创育者共同体\"）",
        "segments": [
          {
            "type": "text",
            "text": "一公斤盒子（课程盒子 + 教师成长赋能 + \"区域创育者共同体\"）"
          }
        ],
        "children": [],
        "wechat": "一公斤盒子"
      },
      {
        "name": "青椒计划",
        "url": "https://cter.bnu.edu.cn/skfw/gyfw/qjjh/index.html",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "青椒计划（一年制线上陪伴，已办十届） ｜ 北师大项目页 ｜ 友成项目介绍",
        "segments": [
          {
            "type": "text",
            "text": "青椒计划（一年制线上陪伴，已办十届） ｜ "
          },
          {
            "type": "link",
            "text": "北师大项目页",
            "url": "https://cter.bnu.edu.cn/skfw/gyfw/qjjh/index.html",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "友成项目介绍",
            "url": "https://www.youcheng.org/news_detail.php?id=1186",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "桂馨\"县域科学教师培养体系\"",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": true,
        "rawText": "桂馨\"县域科学教师培养体系\"（覆盖 50 县域）",
        "segments": [
          {
            "type": "text",
            "text": "桂馨\"县域科学教师培养体系\"（覆盖 50 县域）"
          }
        ],
        "children": []
      },
      {
        "name": "童年一课\"云教室\"",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "童年一课\"云教室\"（双师直播素质课，规模化授课）",
        "segments": [
          {
            "type": "text",
            "text": "童年一课\"云教室\"（双师直播素质课，规模化授课）"
          }
        ],
        "children": [],
        "wechat": "童年一课 / 北京童年一课助学发展中心"
      }
    ],
    "subsections": []
  },
  {
    "id": "ngo-13",
    "library": "ngo",
    "title": "基于创新的综合业务（互联网支教、新型学校、多元学习空间）（2017）",
    "customNum": "13",
    "intro": [],
    "items": [
      {
        "name": "PEER 毅恒挚友",
        "url": "http://www.peerchina.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "PEER 毅恒挚友（支教、挚友计划）",
        "segments": [
          {
            "type": "link",
            "text": "PEER 毅恒挚友",
            "url": "http://www.peerchina.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（支教、挚友计划）"
          }
        ],
        "children": [],
        "wechat": "PEER毅恒挚友"
      },
      {
        "name": "美丽中国",
        "url": "http://www.meilizhongguo.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "美丽中国（派遣型支教，转型教育赋能）",
        "segments": [
          {
            "type": "link",
            "text": "美丽中国",
            "url": "http://www.meilizhongguo.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（派遣型支教，转型教育赋能）"
          }
        ],
        "children": [],
        "wechat": "美丽中国"
      },
      {
        "name": "灯塔计划",
        "url": "http://www.lighthouse.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "灯塔计划（短期支教，夏令营课程）",
        "segments": [
          {
            "type": "link",
            "text": "灯塔计划",
            "url": "http://www.lighthouse.org.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（短期支教，夏令营课程）"
          }
        ],
        "children": [],
        "wechat": "Lighthouse_Union"
      },
      {
        "name": "另一个美丽的世界",
        "url": "http://www.abworld.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "另一个美丽的世界（外教接力、夏令营）",
        "segments": [
          {
            "type": "link",
            "text": "另一个美丽的世界",
            "url": "http://www.abworld.org.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（外教接力、夏令营）"
          }
        ],
        "children": []
      },
      {
        "name": "ICE: Inter Cultural Education",
        "url": "http://www.icehongkong.com/index.php?option=com_content&view=article&id=72&Itemid=13&lang=zh",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "ICE: Inter Cultural Education（跨文化教育工作坊，香港）",
        "segments": [
          {
            "type": "link",
            "text": "ICE: Inter Cultural Education",
            "url": "http://www.icehongkong.com/index.php?option=com_content&view=article&id=72&Itemid=13&lang=zh",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（跨文化教育工作坊，香港）"
          }
        ],
        "children": []
      },
      {
        "name": "华德福教育网络",
        "url": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/Waldorf_Education",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/Waldorf_Education",
        "status": "listed",
        "isPending": false,
        "rawText": "华德福教育网络（另类教育）",
        "segments": [
          {
            "type": "link",
            "text": "华德福教育网络",
            "url": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/Waldorf_Education",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/Waldorf_Education"
          },
          {
            "type": "text",
            "text": "（另类教育）"
          }
        ],
        "children": []
      },
      {
        "name": "晏阳初平民教育发展中心",
        "url": "http://www.massedu.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "晏阳初平民教育发展中心（平民教育）",
        "segments": [
          {
            "type": "link",
            "text": "晏阳初平民教育发展中心",
            "url": "http://www.massedu.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（平民教育）"
          }
        ],
        "children": []
      },
      {
        "name": "DFC 中国",
        "url": "http://www.dfcworld.com/dfc/china/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "DFC 中国（创意行动）",
        "segments": [
          {
            "type": "link",
            "text": "DFC 中国",
            "url": "http://www.dfcworld.com/dfc/china/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（创意行动）"
          }
        ],
        "children": []
      },
      {
        "name": "上海新单位",
        "url": "http://xindanwei.com/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "创客空间群（多元学习空间）：上海新单位、上海蘑菇云、杭州创客空间、Make for Kids、北京创客空间、南京创客空间、西安泥巴创客空间、深圳柴火创客空间、上海 STEM 运中心",
        "segments": [
          {
            "type": "text",
            "text": "创客空间群（多元学习空间）："
          },
          {
            "type": "link",
            "text": "上海新单位",
            "url": "http://xindanwei.com/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "、"
          },
          {
            "type": "link",
            "text": "上海蘑菇云",
            "url": "http://www.weibo.com/u/3863476809",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "、"
          },
          {
            "type": "link",
            "text": "杭州创客空间",
            "url": "http://weibo.com/HZHackerspac",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "、"
          },
          {
            "type": "link",
            "text": "Make for Kids",
            "url": "http://makeforkids.com/wp/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "、"
          },
          {
            "type": "link",
            "text": "北京创客空间",
            "url": "http://www.bjmakerspace.com/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "、"
          },
          {
            "type": "link",
            "text": "南京创客空间",
            "url": "http://www.do-idea.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "、"
          },
          {
            "type": "link",
            "text": "西安泥巴创客空间",
            "url": "http://www.xianmakerspace.com/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "、"
          },
          {
            "type": "link",
            "text": "深圳柴火创客空间",
            "url": "http://www.chaihuo.org/blog/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "、"
          },
          {
            "type": "link",
            "text": "上海 STEM 运中心",
            "url": "https://www.stemcloud.cn/",
            "archiveUrl": null
          }
        ],
        "children": [
          {
            "name": "Fab Foundation",
            "url": "http://www.fabfoundation.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "附国外：Fab Foundation ｜ Fab Central ｜ PBS STEM ｜ 教学工程",
            "segments": [
              {
                "type": "text",
                "text": "附国外："
              },
              {
                "type": "link",
                "text": "Fab Foundation",
                "url": "http://www.fabfoundation.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "Fab Central",
                "url": "http://fab.cba.mit.edu/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "PBS STEM",
                "url": "http://www.pbs.org/teachers/stem",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "教学工程",
                "url": "http://www.teachengineering.org/",
                "archiveUrl": null
              }
            ],
            "children": []
          }
        ]
      },
      {
        "name": "视野中国",
        "url": "http://www.cyeachina.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "视野中国（职前教育）",
        "segments": [
          {
            "type": "link",
            "text": "视野中国",
            "url": "http://www.cyeachina.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（职前教育）"
          }
        ],
        "children": []
      },
      {
        "name": "知行计划云支教",
        "url": "https://www.naradafoundation.org/content/10344?type=org",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "知行计划云支教、童年一课（互联网支教）、南明教育晨山学校（新型学校）、种太阳（PBL + 乡村营地）、中关村互联网教育创新中心 ｜ 南都机构介绍",
        "segments": [
          {
            "type": "text",
            "text": "知行计划云支教、童年一课（互联网支教）、南明教育晨山学校（新型学校）、种太阳（PBL + 乡村营地）、中关村互联网教育创新中心 ｜ "
          },
          {
            "type": "link",
            "text": "南都机构介绍",
            "url": "https://www.naradafoundation.org/content/10344?type=org",
            "archiveUrl": null
          }
        ],
        "children": [],
        "wechat": "童年一课：童年一课 / 北京童年一课助学发展中心；南明教育晨山学校：chenshan_school（晨山学校双语部）；种太阳：种太阳Sunners；中关村互联网教育创新中心：zgc-mtb（中关村互联网教育创新中心）"
      }
    ],
    "subsections": []
  },
  {
    "id": "ngo-14",
    "library": "ngo",
    "title": "县城乡镇社区的儿童学习中心（2017）",
    "customNum": "14",
    "intro": [
      {
        "text": "梁晓燕 2017 年称作\"未来教育公益非常大的增长点\"。与第 7 类\"社区学习中心\"名称接近。",
        "segments": [
          {
            "type": "text",
            "text": "梁晓燕 2017 年称作\"未来教育公益非常大的增长点\"。与第 7 类\"社区学习中心\"名称接近。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "成都武侯区新空间青少年发展中心",
        "url": "http://www.t-zone21.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "成都武侯区新空间青少年发展中心",
        "segments": [
          {
            "type": "link",
            "text": "成都武侯区新空间青少年发展中心",
            "url": "http://www.t-zone21.cn/",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "社区大学群",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": true,
        "rawText": "社区大学群（培田、汀塘、安兜、关源里、大湖等）",
        "segments": [
          {
            "type": "text",
            "text": "社区大学群（培田、汀塘、安兜、关源里、大湖等）"
          }
        ],
        "children": []
      },
      {
        "name": "半塔社区学习中心",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "半塔社区学习中心",
        "segments": [
          {
            "type": "text",
            "text": "半塔社区学习中心"
          }
        ],
        "children": [],
        "wechat": "农民之子（微信号 bjnmzz；亦称「北京农民之子」）（依托）"
      },
      {
        "name": "常青藤\"在城长生活馆\"",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "常青藤\"在城长生活馆\"（0–12 岁流动儿童社区公益空间）",
        "segments": [
          {
            "type": "text",
            "text": "常青藤\"在城长生活馆\"（0–12 岁流动儿童社区公益空间）"
          }
        ],
        "children": [],
        "wechat": "常青藤公众号 / 小木屋公众号"
      },
      {
        "name": "浙江三门有为图书馆",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "浙江三门有为图书馆",
        "segments": [
          {
            "type": "text",
            "text": "浙江三门有为图书馆"
          }
        ],
        "children": [],
        "wechat": "smxywtsg（三门县有为图书馆）"
      },
      {
        "name": "农村社区学习中心",
        "url": "https://inruled.bnu.edu.cn/zw/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "农村社区学习中心（CLC）能力建设、社区共学养老、成都益邻课堂、在地自然 ｜ 北师大项目入口",
        "segments": [
          {
            "type": "text",
            "text": "农村社区学习中心（CLC）能力建设、社区共学养老、成都益邻课堂、在地自然 ｜ "
          },
          {
            "type": "link",
            "text": "北师大项目入口",
            "url": "https://inruled.bnu.edu.cn/zw/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "wechat": "在地自然教育"
      },
      {
        "name": "满天星县域儿童阅读推广联盟",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": true,
        "rawText": "满天星县域儿童阅读推广联盟",
        "segments": [
          {
            "type": "text",
            "text": "满天星县域儿童阅读推广联盟"
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "ngo-15",
    "library": "ngo",
    "title": "社会企业和教师自组织（2017）",
    "customNum": "15",
    "intro": [],
    "items": [
      {
        "name": "西部阳光农村发展基金会",
        "url": "http://www.westsa.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "西部阳光农村发展基金会（教育公益组织支持平台，项目型基金会）",
        "segments": [
          {
            "type": "link",
            "text": "西部阳光农村发展基金会",
            "url": "http://www.westsa.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（教育公益组织支持平台，项目型基金会）"
          }
        ],
        "children": [],
        "wechat": "bwsf2006"
      },
      {
        "name": "NPP 新公益伙伴",
        "url": "http://www.nppcn.com/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "NPP 新公益伙伴 ｜ NPP 援助标准",
        "segments": [
          {
            "type": "link",
            "text": "NPP 新公益伙伴",
            "url": "http://www.nppcn.com/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": " ｜ "
          },
          {
            "type": "link",
            "text": "NPP 援助标准",
            "url": "http://www.nppfoundation.org/html/item/default.html",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "ABC 美好社会咨询社",
        "url": "http://www.theabconline.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "ABC 美好社会咨询社（公益咨询，本报告出品方）",
        "segments": [
          {
            "type": "link",
            "text": "ABC 美好社会咨询社",
            "url": "http://www.theabconline.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（公益咨询，本报告出品方）"
          }
        ],
        "children": [],
        "wechat": "ABC美好社会咨询社（具体微信号未公开）"
      },
      {
        "name": "NPI 公益组织发展中心",
        "url": "http://www.npi.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "NPI 公益组织发展中心",
        "segments": [
          {
            "type": "link",
            "text": "NPI 公益组织发展中心",
            "url": "http://www.npi.org.cn/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "wechat": "NPI恩派 / 恩派基金会 / 吕朝说公益 / 社会创业家"
      },
      {
        "name": "北京益微青年公益发展中心",
        "url": "http://www.yiweiqingnian.org/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "北京益微青年公益发展中心（支教组织培训）",
        "segments": [
          {
            "type": "link",
            "text": "北京益微青年公益发展中心",
            "url": "http://www.yiweiqingnian.org/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（支教组织培训）"
          }
        ],
        "children": [],
        "wechat": "evlife / 益微青年"
      },
      {
        "name": "北京青少年社团发展促进中心",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": true,
        "rawText": "北京青少年社团发展促进中心",
        "segments": [
          {
            "type": "text",
            "text": "北京青少年社团发展促进中心"
          }
        ],
        "children": []
      },
      {
        "name": "社区参与行动服务中心",
        "url": "http://www.communityaction.org.cn/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "社区参与行动服务中心（参与式培训）",
        "segments": [
          {
            "type": "link",
            "text": "社区参与行动服务中心",
            "url": "http://www.communityaction.org.cn/",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（参与式培训）"
          }
        ],
        "children": [],
        "wechat": "社区参与行动（myssca）"
      },
      {
        "name": "流浪教研",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "流浪教研（教师自组织）",
        "segments": [
          {
            "type": "text",
            "text": "流浪教研（教师自组织）"
          }
        ],
        "children": [],
        "wechat": "流浪花卷"
      },
      {
        "name": "广州善导公益发展中心",
        "url": "https://www.shandaogongyi.com/",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "广州善导公益发展中心 ｜ 官网",
        "segments": [
          {
            "type": "text",
            "text": "广州善导公益发展中心 ｜ "
          },
          {
            "type": "link",
            "text": "官网",
            "url": "https://www.shandaogongyi.com/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "wechat": "善导公益发展（v-bus1205）"
      },
      {
        "name": "中国教育公益组织双年会",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "中国教育公益组织双年会（行业平台）",
        "segments": [
          {
            "type": "text",
            "text": "中国教育公益组织双年会（行业平台）"
          }
        ],
        "children": [],
        "wechat": "教育公益组织双年会"
      },
      {
        "name": "心智障碍者家长自组织网络",
        "url": "",
        "archiveUrl": null,
        "status": "listed",
        "isPending": false,
        "rawText": "心智障碍者家长自组织网络",
        "segments": [
          {
            "type": "text",
            "text": "心智障碍者家长自组织网络"
          }
        ],
        "children": [],
        "wechat": "gengfoundation（融合中国项目网络）（依托）"
      }
    ],
    "subsections": []
  },
  {
    "id": "ngo-16",
    "library": "ngo",
    "title": "国际机构、基金会、研究与补充目录（附录 B）",
    "customNum": "16",
    "intro": [],
    "items": [],
    "subsections": [
      {
        "id": "ngo-16-sub-1",
        "title": "B1. 国际教育 NGOs",
        "intro": [
          {
            "text": "有些项目有中文服务，有的是对国际项目的翻译或本土化，有的只是国外的教育项目，列此仅供参考。",
            "segments": [
              {
                "type": "text",
                "text": "有些项目有中文服务，有的是对国际项目的翻译或本土化，有的只是国外的教育项目，列此仅供参考。"
              }
            ]
          }
        ],
        "items": [
          {
            "name": "维基百科",
            "url": "http://wikipedia.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "维基百科",
            "segments": [
              {
                "type": "link",
                "text": "维基百科",
                "url": "http://wikipedia.org/",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "经典项目"
          },
          {
            "name": "四健会（4-H Club）",
            "url": "http://www.4-h.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "四健会（4-H Club）（1902 美国农业部发起，农村青年教育网络）",
            "segments": [
              {
                "type": "link",
                "text": "四健会（4-H Club）",
                "url": "http://www.4-h.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（1902 美国农业部发起，农村青年教育网络）"
              }
            ],
            "children": [],
            "groupTag": "经典项目"
          },
          {
            "name": "Big Sister Big Brother",
            "url": "http://www.bbbs.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "Big Sister Big Brother ｜ 加拿大站（大哥哥大姐姐）",
            "segments": [
              {
                "type": "link",
                "text": "Big Sister Big Brother",
                "url": "http://www.bbbs.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "加拿大站",
                "url": "http://www.bbbsy.ca/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（大哥哥大姐姐）"
              }
            ],
            "children": [],
            "groupTag": "经典项目"
          },
          {
            "name": "KaBOOM!",
            "url": "http://kaboom.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "KaBOOM!（儿童游乐场与社区建设）",
            "segments": [
              {
                "type": "link",
                "text": "KaBOOM!",
                "url": "http://kaboom.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（儿童游乐场与社区建设）"
              }
            ],
            "children": [],
            "groupTag": "经典项目"
          },
          {
            "name": "根与芽小组",
            "url": "http://www.genyuya.org.cn/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "根与芽小组（青少年社区与环境教育）",
            "segments": [
              {
                "type": "link",
                "text": "根与芽小组",
                "url": "http://www.genyuya.org.cn/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（青少年社区与环境教育）"
              }
            ],
            "children": [],
            "groupTag": "经典项目",
            "wechat": "上海根与芽（依托）"
          },
          {
            "name": "JAChina 国际青年成就",
            "url": "http://jachina.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "JAChina 国际青年成就（青少年商业与经济教育）",
            "segments": [
              {
                "type": "link",
                "text": "JAChina 国际青年成就",
                "url": "http://jachina.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（青少年商业与经济教育）"
              }
            ],
            "children": [],
            "groupTag": "经典项目",
            "wechat": "JA中国（JAChina）"
          },
          {
            "name": "雷励计划",
            "url": "http://www.raleigh.org.cn/?fpage/c000011",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "雷励计划（青少年远征项目）",
            "segments": [
              {
                "type": "link",
                "text": "雷励计划",
                "url": "http://www.raleigh.org.cn/?fpage/c000011",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（青少年远征项目）"
              }
            ],
            "children": [],
            "groupTag": "经典项目",
            "wechat": "Raleighcn / 雷励公益"
          },
          {
            "name": "2061 计划",
            "url": "http://www.project2061.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "2061 计划（科学教育）",
            "segments": [
              {
                "type": "link",
                "text": "2061 计划",
                "url": "http://www.project2061.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（科学教育）"
              }
            ],
            "children": [],
            "groupTag": "经典项目"
          },
          {
            "name": "开放式课程计划",
            "url": "http://myoops.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "开放式课程计划（国外大学公开课翻译）",
            "segments": [
              {
                "type": "link",
                "text": "开放式课程计划",
                "url": "http://myoops.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（国外大学公开课翻译）"
              }
            ],
            "children": [],
            "groupTag": "经典项目"
          },
          {
            "name": "学术地球",
            "url": "http://www.academicearth.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "学术地球",
            "segments": [
              {
                "type": "link",
                "text": "学术地球",
                "url": "http://www.academicearth.org/",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "经典项目"
          },
          {
            "name": "TEDtoChina",
            "url": "http://tedtochina.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "TEDtoChina（TED 中文版）",
            "segments": [
              {
                "type": "link",
                "text": "TEDtoChina",
                "url": "http://tedtochina.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（TED 中文版）"
              }
            ],
            "children": [],
            "groupTag": "经典项目",
            "wechat": "TEDtoChina"
          },
          {
            "name": "Teach For America",
            "url": "http://www.teachforamerica.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "Teach For America（美国援教）",
            "segments": [
              {
                "type": "link",
                "text": "Teach For America",
                "url": "http://www.teachforamerica.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（美国援教）"
              }
            ],
            "children": [],
            "groupTag": "经典项目"
          },
          {
            "name": "KIPP",
            "url": "http://www.kipp.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "KIPP（知识就是力量项目，特许学校体系）",
            "segments": [
              {
                "type": "link",
                "text": "KIPP",
                "url": "http://www.kipp.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（知识就是力量项目，特许学校体系）"
              }
            ],
            "children": [],
            "groupTag": "经典项目"
          },
          {
            "name": "香港乐施会",
            "url": "http://www.oxfam.org.hk/sc/globalcitizenshipeducation.aspx",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "香港乐施会（世界公民教育）",
            "segments": [
              {
                "type": "link",
                "text": "香港乐施会",
                "url": "http://www.oxfam.org.hk/sc/globalcitizenshipeducation.aspx",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（世界公民教育）"
              }
            ],
            "children": [],
            "groupTag": "经典项目",
            "wechat": "香港乐施会Oxfam（oxfamhongkong_china）"
          },
          {
            "name": "联合国教科文组织的教育统计",
            "url": "http://www.uis.unesco.org/Education/Pages/default.aspx",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "联合国教科文组织的教育统计",
            "segments": [
              {
                "type": "link",
                "text": "联合国教科文组织的教育统计",
                "url": "http://www.uis.unesco.org/Education/Pages/default.aspx",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "经典项目"
          },
          {
            "name": "eldis 的教育主题资源",
            "url": "http://www.eldis.org/go/topics/resource-guides/education/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "eldis 的教育主题资源",
            "segments": [
              {
                "type": "link",
                "text": "eldis 的教育主题资源",
                "url": "http://www.eldis.org/go/topics/resource-guides/education/",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "经典项目"
          },
          {
            "name": "Right to Education",
            "url": "http://www.right-to-education.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "Right to Education（弱势群体教育）",
            "segments": [
              {
                "type": "link",
                "text": "Right to Education",
                "url": "http://www.right-to-education.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（弱势群体教育）"
              }
            ],
            "children": [],
            "groupTag": "经典项目"
          },
          {
            "name": "解放儿童",
            "url": "http://freethechildren.com/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "解放儿童（\"孩子帮孩子\"）",
            "segments": [
              {
                "type": "link",
                "text": "解放儿童",
                "url": "http://freethechildren.com/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（\"孩子帮孩子\"）"
              }
            ],
            "children": [],
            "groupTag": "经典项目"
          },
          {
            "name": "WISE Awards",
            "url": "http://www.wise-qatar.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "WISE Awards（世界教育创新峰会，卡塔尔）｜ 网易公开课专区",
            "segments": [
              {
                "type": "link",
                "text": "WISE Awards",
                "url": "http://www.wise-qatar.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（世界教育创新峰会，卡塔尔）｜ "
              },
              {
                "type": "link",
                "text": "网易公开课专区",
                "url": "http://open.163.com/special/openclass/wise.html",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "新锐项目",
            "wechat": "网易公开课（open163）/ 网易公开课服务号（gkk_163）"
          },
          {
            "name": "Vigyan Ashram（学生之家）",
            "url": "http://www.vigyanashram.com/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "Vigyan Ashram（学生之家）（印度乡村科学教育，Fab Lab）",
            "segments": [
              {
                "type": "link",
                "text": "Vigyan Ashram（学生之家）",
                "url": "http://www.vigyanashram.com/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（印度乡村科学教育，Fab Lab）"
              }
            ],
            "children": [],
            "groupTag": "新锐项目"
          },
          {
            "name": "Agastya",
            "url": "http://www.agastyal.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "Agastya（印度乡村科学教育）",
            "segments": [
              {
                "type": "link",
                "text": "Agastya",
                "url": "http://www.agastyal.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（印度乡村科学教育）"
              }
            ],
            "children": [],
            "groupTag": "新锐项目"
          },
          {
            "name": "等待超人",
            "url": "http://waitingforsuperman.com/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "等待超人｜教育乌托邦",
            "segments": [
              {
                "type": "link",
                "text": "等待超人",
                "url": "http://waitingforsuperman.com/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "教育乌托邦",
                "url": "http://edutopia.org/",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "新锐项目"
          },
          {
            "name": "选择捐赠",
            "url": "http://www.donorschoose.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "选择捐赠｜Khan Academy｜Classroom 2.0｜MadeHow｜把相机交给孩子",
            "segments": [
              {
                "type": "link",
                "text": "选择捐赠",
                "url": "http://www.donorschoose.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "Khan Academy",
                "url": "http://www.khanacademy.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "Classroom 2.0",
                "url": "http://www.classroom20.com/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "MadeHow",
                "url": "http://www.madehow.com/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "把相机交给孩子",
                "url": "http://www.kids-with-cameras.org/home/",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "新锐项目"
          },
          {
            "name": "另立全球化知识合作社",
            "url": "http://www.alter-globalization.org.tw/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "另立全球化知识合作社",
            "segments": [
              {
                "type": "link",
                "text": "另立全球化知识合作社",
                "url": "http://www.alter-globalization.org.tw/",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "其他项目"
          },
          {
            "name": "阅读之家（Room to Read）",
            "url": "http://www.roomtoread.org/Page.aspx?pid=279",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "阅读之家（Room to Read）（图书室，援建学校）",
            "segments": [
              {
                "type": "link",
                "text": "阅读之家（Room to Read）",
                "url": "http://www.roomtoread.org/Page.aspx?pid=279",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（图书室，援建学校）"
              }
            ],
            "children": [],
            "groupTag": "其他项目"
          },
          {
            "name": "BRAC",
            "url": "http://www.brac.net/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "BRAC（孟加拉、阿富汗、非洲）｜ASHA（印度）｜Agastya International（印度科学教育）",
            "segments": [
              {
                "type": "link",
                "text": "BRAC",
                "url": "http://www.brac.net/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（孟加拉、阿富汗、非洲）｜"
              },
              {
                "type": "link",
                "text": "ASHA",
                "url": "http://www.ashanet.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（印度）｜"
              },
              {
                "type": "link",
                "text": "Agastya International",
                "url": "http://agastya.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（印度科学教育）"
              }
            ],
            "children": [],
            "groupTag": "其他项目"
          },
          {
            "name": "Aflatoun Child Social & Financial Education",
            "url": "http://aflatoun.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "Aflatoun Child Social & Financial Education｜Save the Children｜Global Campaign for Education｜Girls and Women｜Idasa（待查）",
            "segments": [
              {
                "type": "link",
                "text": "Aflatoun Child Social & Financial Education",
                "url": "http://aflatoun.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "Save the Children",
                "url": "http://www.savethechildren.org.uk/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "Global Campaign for Education",
                "url": "http://www.campaignforeducation.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "Girls and Women",
                "url": "http://www.girlsandwomen.com/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "Idasa",
                "url": "http://www.idasa.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（待查）"
              }
            ],
            "children": [],
            "groupTag": "其他项目",
            "wechat": "救助儿童会"
          },
          {
            "name": "瑟谷学校（Sudbury Valley School）",
            "url": "http://en.wikipedia.org/wiki/Sudbury_Valley_School",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "瑟谷学校（Sudbury Valley School）｜种籽学苑｜自主学习促进会（台湾另类教育、在家上学；均属中国台湾地区）",
            "segments": [
              {
                "type": "link",
                "text": "瑟谷学校（Sudbury Valley School）",
                "url": "http://en.wikipedia.org/wiki/Sudbury_Valley_School",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "种籽学苑",
                "url": "http://www.seedling.tw/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "自主学习促进会",
                "url": "http://www.alearn.org.tw/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（台湾另类教育、在家上学；均属中国台湾地区）"
              }
            ],
            "children": [],
            "groupTag": "其他项目"
          },
          {
            "name": "Bookstart",
            "url": "http://www.bookstart.org.uk/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "Bookstart｜BookTime（儿童阅读）",
            "segments": [
              {
                "type": "link",
                "text": "Bookstart",
                "url": "http://www.bookstart.org.uk/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "BookTime",
                "url": "http://www.booktime.org.uk/sitemap/#/d/readingjourney/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（儿童阅读）"
              }
            ],
            "children": [],
            "groupTag": "其他项目"
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-16-sub-2",
        "title": "B2. 慈善基金会",
        "intro": [
          {
            "text": "v1.0 注：部分\"项目型基金会\"（滋根、桂馨、真爱梦想等）因项目占比重，已在 15 类机构中列出，此处不重复。",
            "segments": [
              {
                "type": "text",
                "text": "v1.0 注：部分\"项目型基金会\"（滋根、桂馨、真爱梦想等）因项目占比重，已在 15 类机构中列出，此处不重复。"
              }
            ]
          }
        ],
        "items": [
          {
            "name": "心平公益基金会",
            "url": "http://www.xinping.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "心平公益基金会（图书馆项目）",
            "segments": [
              {
                "type": "link",
                "text": "心平公益基金会",
                "url": "http://www.xinping.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（图书馆项目）"
              }
            ],
            "children": [],
            "groupTag": "国内专项",
            "wechat": "心和公益基金会（有（已更名））"
          },
          {
            "name": "香港陈一心家族基金会",
            "url": "http://www.chenyetsenfoundation.org/index_sc.html",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "香港陈一心家族基金会（儿童阅读和图书馆建设）",
            "segments": [
              {
                "type": "link",
                "text": "香港陈一心家族基金会",
                "url": "http://www.chenyetsenfoundation.org/index_sc.html",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（儿童阅读和图书馆建设）"
              }
            ],
            "children": [],
            "groupTag": "国内专项"
          },
          {
            "name": "康运基金会",
            "url": "http://blog.sina.com.cn/kangyunfoundation",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "康运基金会",
            "segments": [
              {
                "type": "link",
                "text": "康运基金会",
                "url": "http://blog.sina.com.cn/kangyunfoundation",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "国内专项"
          },
          {
            "name": "华民慈善基金会",
            "url": "http://www.chinahuamin.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "华民慈善基金会（大学生就业扶助项目）",
            "segments": [
              {
                "type": "link",
                "text": "华民慈善基金会",
                "url": "http://www.chinahuamin.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（大学生就业扶助项目）"
              }
            ],
            "children": [],
            "groupTag": "国内专项",
            "wechat": "华民慈善基金会"
          },
          {
            "name": "友成企业家扶贫基金会",
            "url": "http://www.youcheng.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "友成企业家扶贫基金会（友成大学）",
            "segments": [
              {
                "type": "link",
                "text": "友成企业家扶贫基金会",
                "url": "http://www.youcheng.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（友成大学）"
              }
            ],
            "children": [],
            "groupTag": "国内专项",
            "wechat": "友成基金会 / 友成小鹰计划（有（已更名））"
          },
          {
            "name": "光华基金会",
            "url": "http://www.ghstf.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "光华基金会（农家书屋、书海工程）",
            "segments": [
              {
                "type": "link",
                "text": "光华基金会",
                "url": "http://www.ghstf.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（农家书屋、书海工程）"
              }
            ],
            "children": [],
            "groupTag": "国内专项",
            "wechat": "光华网"
          },
          {
            "name": "中国青少年发展基金会",
            "url": "http://www.cydf.org.cn/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "中国青少年发展基金会",
            "segments": [
              {
                "type": "link",
                "text": "中国青少年发展基金会",
                "url": "http://www.cydf.org.cn/",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "国内专项",
            "wechat": "中国青少年发展基金会（服务号）"
          },
          {
            "name": "中国少年儿童基金会",
            "url": "http://www.cctf.org.cn/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "中国少年儿童基金会（春蕾计划、安康计划）",
            "segments": [
              {
                "type": "link",
                "text": "中国少年儿童基金会",
                "url": "http://www.cctf.org.cn/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（春蕾计划、安康计划）"
              }
            ],
            "children": [],
            "groupTag": "国内专项",
            "wechat": "中国儿童少年基金会 / 新家长学院"
          },
          {
            "name": "宋庆龄基金会",
            "url": "http://www.sclf.org/gysy/gyxmf/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "宋庆龄基金会｜北京华育助学基金会",
            "segments": [
              {
                "type": "link",
                "text": "宋庆龄基金会",
                "url": "http://www.sclf.org/gysy/gyxmf/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "北京华育助学基金会",
                "url": "http://www.huayv.org.cn/",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "国内专项",
            "wechat": "宋庆龄基金会：中国宋庆龄基金会（微信服务号 / 订阅号）；北京华育助学基金会：华育助学基金会"
          },
          {
            "name": "公益360网",
            "url": "http://www.chinag360.com/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "公益360网｜南都基金会｜壹基金｜中国扶贫基金会｜中国妇女发展基金会",
            "segments": [
              {
                "type": "link",
                "text": "公益360网",
                "url": "http://www.chinag360.com/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "南都基金会",
                "url": "http://www.naradafoundation.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "壹基金",
                "url": "http://www.onefoundation.cn/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "中国扶贫基金会",
                "url": "http://www.fupin.org.cn/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "中国妇女发展基金会",
                "url": "http://www.cwdf.org.cn/",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "国内综合",
            "wechat": "南都基金会：narada_foundation；壹基金：壹基金；中国扶贫基金会：全民公益 / 加油一起成长；中国妇女发展基金会：中国妇女发展基金会 / @她创业计划"
          },
          {
            "name": "非公募基金发展论坛",
            "url": "http://www.cpff.org.cn/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "非公募基金发展论坛｜基金会中心网",
            "segments": [
              {
                "type": "link",
                "text": "非公募基金发展论坛",
                "url": "http://www.cpff.org.cn/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "基金会中心网",
                "url": "http://www.foundationcenter.org.cn/",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "相关论坛",
            "wechat": "非公募基金发展论坛：CFF2008（中国基金会发展论坛）（有（已更名））；基金会中心网：CFC中心网"
          },
          {
            "name": "联合国儿童基金会（UNICEF）",
            "url": "http://www.unicef.org/chinese/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "联合国儿童基金会（UNICEF）｜福特基金会｜比尔和梅琳达·盖茨基金会",
            "segments": [
              {
                "type": "link",
                "text": "联合国儿童基金会（UNICEF）",
                "url": "http://www.unicef.org/chinese/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "福特基金会",
                "url": "http://www.fordfoundation.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "比尔和梅琳达·盖茨基金会",
                "url": "http://www.gatesfoundation.org/",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "国际",
            "wechat": "联合国儿童基金会（UNICEF）：unicefchina；比尔和梅琳达·盖茨基金会：盖茨基金会（gatesfoundation）/ 乐天行动派"
          },
          {
            "name": "中国教育发展基金会",
            "url": "",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "中国教育发展基金会（教育部主管公募，滋蕙计划、走教支持计划、希沃教师数字化项目）、中国下一代教育基金会（2010 成立，关工委发起）、中国残疾人福利基金会、湖南省教育基金会、湖南弘慧教育发展基金会、东润公益基金会、快手公益基金会、金龙鱼慈善公益基金会、九坤公益基金会",
            "segments": [
              {
                "type": "text",
                "text": "中国教育发展基金会（教育部主管公募，滋蕙计划、走教支持计划、希沃教师数字化项目）、中国下一代教育基金会（2010 成立，关工委发起）、中国残疾人福利基金会、湖南省教育基金会、湖南弘慧教育发展基金会、东润公益基金会、快手公益基金会、金龙鱼慈善公益基金会、九坤公益基金会"
              }
            ],
            "children": [],
            "groupTag": "国内教育类基金会",
            "wechat": "中国残疾人福利基金会：中国残疾人福利基金会；中国教育发展基金会：CEDF2006；中国下一代教育基金会：中国下一代教育基金会（服务号/订阅号）；中国残疾人福利基金会：cfdp1984 / 中国残疾人福利基金会；湖南省教育基金会：湖南省教育基金会（官方微信服务号）；湖南弘慧教育发展基金会：wispringofficial（弘慧教育基金会）/ wispring2008（弘慧教育发展基金会）；东润公益基金会：DongRun_Foundation；快手公益基金会：快手公益基金会；金龙鱼慈善公益基金会：金龙鱼慈善公益基金会；九坤公益基金会：北京九坤公益基金会"
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-16-sub-3",
        "title": "B3. NGO 研究机构",
        "intro": [],
        "items": [
          {
            "name": "中国人民大学非营利组织研究所",
            "url": "http://www.nporuc.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "中国人民大学非营利组织研究所 ｜ 康晓光",
            "segments": [
              {
                "type": "link",
                "text": "中国人民大学非营利组织研究所",
                "url": "http://www.nporuc.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": " ｜ 康晓光"
              }
            ],
            "children": []
          },
          {
            "name": "北大公民社会研究中心",
            "url": "http://www.ccsspku.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "北大公民社会研究中心 ｜ 研究团队",
            "segments": [
              {
                "type": "link",
                "text": "北大公民社会研究中心",
                "url": "http://www.ccsspku.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "研究团队",
                "url": "http://www.ccsspku.org/about/group",
                "archiveUrl": null
              }
            ],
            "children": []
          },
          {
            "name": "清华大学 NGO 研究所",
            "url": "http://www.ngorc.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ngorc.org.cn/",
            "status": "archived",
            "isPending": false,
            "rawText": "清华大学 NGO 研究所（网址失效）｜ 贾西津",
            "segments": [
              {
                "type": "link",
                "text": "清华大学 NGO 研究所",
                "url": "http://www.ngorc.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ngorc.org.cn/"
              },
              {
                "type": "text",
                "text": "（网址失效）｜ 贾西津"
              }
            ],
            "children": []
          },
          {
            "name": "清华大学创新与社会责任研究中心",
            "url": "http://www.cisr-tsinghua.com/Index.asp",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "清华大学创新与社会责任研究中心 ｜ 邓国胜",
            "segments": [
              {
                "type": "link",
                "text": "清华大学创新与社会责任研究中心",
                "url": "http://www.cisr-tsinghua.com/Index.asp",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": " ｜ 邓国胜"
              }
            ],
            "children": []
          },
          {
            "name": "中山大学公民社会中心",
            "url": "http://ics.sysu.edu.cn/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "中山大学公民社会中心 ｜ 朱健刚",
            "segments": [
              {
                "type": "link",
                "text": "中山大学公民社会中心",
                "url": "http://ics.sysu.edu.cn/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": " ｜ 朱健刚"
              }
            ],
            "children": []
          },
          {
            "name": "浙大公民社会研究中心",
            "url": "http://www.icsd.org.cn/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "浙大公民社会研究中心",
            "segments": [
              {
                "type": "link",
                "text": "浙大公民社会研究中心",
                "url": "http://www.icsd.org.cn/",
                "archiveUrl": null
              }
            ],
            "children": []
          },
          {
            "name": "社科院社会政策研究中心",
            "url": "http://www.chinasocialpolicy.org/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "社科院社会政策研究中心 ｜ 杨团",
            "segments": [
              {
                "type": "link",
                "text": "社科院社会政策研究中心",
                "url": "http://www.chinasocialpolicy.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": " ｜ 杨团"
              }
            ],
            "children": [],
            "wechat": "社会政策研究前沿"
          },
          {
            "name": "北师大壹基金公益研究院",
            "url": "http://www.onefoundation.cn/zhuanti/bnu/index.htm",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "北师大壹基金公益研究院",
            "segments": [
              {
                "type": "link",
                "text": "北师大壹基金公益研究院",
                "url": "http://www.onefoundation.cn/zhuanti/bnu/index.htm",
                "archiveUrl": null
              }
            ],
            "children": [],
            "wechat": "壹基金"
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-16-sub-4",
        "title": "B4. 青年发展（另参 03）",
        "intro": [
          {
            "text": "v1.0 注：作为\"教育NGO\"的补充，个别项目由商业组织办的公益类项目。完整青年与学生组织见 [03-青年发展与学生组织目录](03-青年发展与学生组织目录.md)。",
            "segments": [
              {
                "type": "text",
                "text": "v1.0 注：作为\"教育NGO\"的补充，个别项目由商业组织办的公益类项目。完整青年与学生组织见 "
              },
              {
                "type": "link",
                "text": "03-青年发展与学生组织目录",
                "url": "03-青年发展与学生组织目录.md",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "。"
              }
            ]
          }
        ],
        "items": [
          {
            "name": "中国青年创业国际计划（YBC）",
            "url": "http://www.ybc.org.cn/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "中国青年创业国际计划（YBC）｜世界创业实验室",
            "segments": [
              {
                "type": "link",
                "text": "中国青年创业国际计划（YBC）",
                "url": "http://www.ybc.org.cn/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "世界创业实验室",
                "url": "http://elab.icxo.com/",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "未来企业家项目"
          },
          {
            "name": "单向街沙龙",
            "url": "http://www.mindmeters.com/blogind.asp?id=20",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "单向街沙龙、社会预科、黄油青年论坛、CAPE 全球青年实践网络、AIESEC（海外实习）、CNature（创意环保）、iJoin（公益咨询）、VJoin（公益实践）、TEDtoChina、大未青年（公益社交）、我可比（竞赛资讯）、新四年研究院、易社计划（社会企业家）、追梦网（众包筹款）、青年壮游（创意旅行）",
            "segments": [
              {
                "type": "link",
                "text": "单向街沙龙",
                "url": "http://www.mindmeters.com/blogind.asp?id=20",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "、"
              },
              {
                "type": "link",
                "text": "社会预科",
                "url": "http://www.growup.org.cn/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "、"
              },
              {
                "type": "link",
                "text": "黄油青年论坛",
                "url": "http://site.douban.com/cy023/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "、"
              },
              {
                "type": "link",
                "text": "CAPE 全球青年实践网络",
                "url": "http://hicape.com/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "、"
              },
              {
                "type": "link",
                "text": "AIESEC",
                "url": "http://aiesec.cn/china",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（海外实习）、"
              },
              {
                "type": "link",
                "text": "CNature",
                "url": "http://cnature.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（创意环保）、"
              },
              {
                "type": "link",
                "text": "iJoin",
                "url": "http://ijoin2012.iperry.cn/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（公益咨询）、"
              },
              {
                "type": "link",
                "text": "VJoin",
                "url": "http://www.vjoinunion.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（公益实践）、"
              },
              {
                "type": "link",
                "text": "TEDtoChina",
                "url": "http://tedtochina.com/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "、"
              },
              {
                "type": "link",
                "text": "大未青年",
                "url": "http://bigappetite.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（公益社交）、"
              },
              {
                "type": "link",
                "text": "我可比",
                "url": "http://www.wecancompete.com/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（竞赛资讯）、"
              },
              {
                "type": "link",
                "text": "新四年研究院",
                "url": "http://www.xinsinian.com/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "、"
              },
              {
                "type": "link",
                "text": "易社计划",
                "url": "http://www.ecselfellows.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（社会企业家）、"
              },
              {
                "type": "link",
                "text": "追梦网",
                "url": "http://www.dreamore.cn/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（众包筹款）、"
              },
              {
                "type": "link",
                "text": "青年壮游",
                "url": "http://www.youthgt.com/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（创意旅行）"
              }
            ],
            "children": [],
            "groupTag": "青年发展项目",
            "wechat": "TEDtoChina：TEDtoChina；单向街沙龙：单向街书店（onewaystreet2013）；单读（dandureading）；单向空间OWSPACE（onewayclub）；黄油青年论坛：青年志Youthology（openyouthology001）（依托）；CAPE 全球青年实践网络：CAPEChina；AIESEC：AIESECMoC；AIESEC 全球机会平台"
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-16-sub-5",
        "title": "B5. 媒体的参与",
        "intro": [],
        "items": [
          {
            "name": "21世纪报系公益网",
            "url": "http://www.21gongyi.org/axkt/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "21世纪报系公益网｜红粉笔计划｜小桔灯图书馆｜爱普生·多媒体爱心课堂",
            "segments": [
              {
                "type": "link",
                "text": "21世纪报系公益网",
                "url": "http://www.21gongyi.org/axkt/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜红粉笔计划｜小桔灯图书馆｜爱普生·多媒体爱心课堂"
              }
            ],
            "children": [],
            "wechat": "雪佛兰·红粉笔教育计划"
          },
          {
            "name": "腾讯新乡村行动",
            "url": "http://news.qq.com/zt/2009/xxcyl/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "腾讯新乡村行动｜搜狐公益（含 2009\"应对变化：教育NGO的行动与思考\"专题）｜网易公开课｜新浪公益·扶贫助学｜城市画报·快乐实习生",
            "segments": [
              {
                "type": "link",
                "text": "腾讯新乡村行动",
                "url": "http://news.qq.com/zt/2009/xxcyl/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "搜狐公益",
                "url": "http://gongyi.sohu.com/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（含 2009\""
              },
              {
                "type": "link",
                "text": "应对变化：教育NGO的行动与思考",
                "url": "http://learning.sohu.com/s2009/jyngo/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "\"专题）｜"
              },
              {
                "type": "link",
                "text": "网易公开课",
                "url": "http://v.163.com/open",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "新浪公益·扶贫助学",
                "url": "http://gongyi.sina.com.cn/gyzx/zx.html",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "｜"
              },
              {
                "type": "link",
                "text": "城市画报·快乐实习生",
                "url": "http://sxs.imartcc.com/",
                "archiveUrl": null
              }
            ],
            "children": [],
            "wechat": "网易公开课（open163）/ 网易公开课服务号（gkk_163）"
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-16-sub-6",
        "title": "B6. 聚合目录",
        "intro": [],
        "items": [
          {
            "name": "NGO 网址列表·教育类",
            "url": "http://www.chinadevelopmentbrief.org.cn/ngoweblinklist.php?newclass=204000000",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "中国发展简报：NGO 网址列表·教育类",
            "segments": [
              {
                "type": "text",
                "text": "中国发展简报："
              },
              {
                "type": "link",
                "text": "NGO 网址列表·教育类",
                "url": "http://www.chinadevelopmentbrief.org.cn/ngoweblinklist.php?newclass=204000000",
                "archiveUrl": null
              }
            ],
            "children": []
          },
          {
            "name": "教育 NGO 在线",
            "url": "http://www.edungo.org/ngo/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "21世纪教育研究院：教育 NGO 在线（七类分法原始出处）",
            "segments": [
              {
                "type": "text",
                "text": "21世纪教育研究院："
              },
              {
                "type": "link",
                "text": "教育 NGO 在线",
                "url": "http://www.edungo.org/ngo/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（七类分法原始出处）"
              }
            ],
            "children": [],
            "wechat": "21世纪教育研究院（eduyanjiuyuan）"
          },
          {
            "name": "资源",
            "url": "http://zh.ruralchina.org/%E8%B5%84%E6%BA%90",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "乡村教育促进会：资源",
            "segments": [
              {
                "type": "text",
                "text": "乡村教育促进会："
              },
              {
                "type": "link",
                "text": "资源",
                "url": "http://zh.ruralchina.org/%E8%B5%84%E6%BA%90",
                "archiveUrl": null
              }
            ],
            "children": []
          },
          {
            "name": "教育助学类 NGO",
            "url": "http://www.hudong.com/categorypage/show/%E6%95%99%E8%82%B2%E5%8A%A9%E5%AD%A6%E7%B1%BBNGO/?prd=fenleishequ_zifenlei#focus",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "互动百科：教育助学类 NGO",
            "segments": [
              {
                "type": "text",
                "text": "互动百科："
              },
              {
                "type": "link",
                "text": "教育助学类 NGO",
                "url": "http://www.hudong.com/categorypage/show/%E6%95%99%E8%82%B2%E5%8A%A9%E5%AD%A6%E7%B1%BBNGO/?prd=fenleishequ_zifenlei#focus",
                "archiveUrl": null
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-16-sub-7",
        "title": "B7. 背景资料",
        "intro": [],
        "items": [
          {
            "name": "京师论坛探索全民公益教育体系",
            "url": "http://gongyi.sina.com.cn/gyzx/2010-11-08/115421325.html",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "京师论坛探索全民公益教育体系（邓国胜论公益教育的四点挑战）",
            "segments": [
              {
                "type": "link",
                "text": "京师论坛探索全民公益教育体系",
                "url": "http://gongyi.sina.com.cn/gyzx/2010-11-08/115421325.html",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（邓国胜论公益教育的四点挑战）"
              }
            ],
            "children": []
          },
          {
            "name": "教育 NGO 在线",
            "url": "http://edungo.org/ngo",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "教育 NGO 在线 七类分法原始记载（梁晓燕 2009 研讨会提出，\"社会化学习\"随教育大发现社区首次被教育 NGO 领域认知）——完整出处与 15 类演化见分类依据文件",
            "segments": [
              {
                "type": "link",
                "text": "教育 NGO 在线",
                "url": "http://edungo.org/ngo",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": " 七类分法原始记载（梁晓燕 2009 研讨会提出，\"社会化学习\"随教育大发现社区首次被教育 NGO 领域认知）——完整出处与 15 类演化见"
              },
              {
                "type": "link",
                "text": "分类依据文件",
                "url": "分类依据-15类机构类型与14项教育议题.md",
                "archiveUrl": null
              }
            ],
            "children": []
          },
          {
            "name": "中国慈善，在等一条鞭子",
            "url": "http://www.nfcmag.com/articles/3145/",
            "archiveUrl": null,
            "status": "listed",
            "isPending": false,
            "rawText": "中国慈善，在等一条鞭子（南风窗，2011.9）｜中国公益慈善网（民政部主办）",
            "segments": [
              {
                "type": "link",
                "text": "中国慈善，在等一条鞭子",
                "url": "http://www.nfcmag.com/articles/3145/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（南风窗，2011.9）｜"
              },
              {
                "type": "link",
                "text": "中国公益慈善网",
                "url": "http://www.juanzhu.gov.cn/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（民政部主办）"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      }
    ]
  }
];

const NGO_INDEX = [
  {
    "name": "21世纪教育研究院",
    "categories": "1",
    "source": "旧（2025 状态待核实）"
  },
  {
    "name": "中国教育三十人论坛",
    "categories": "1",
    "source": "公开补充"
  },
  {
    "name": "善达网",
    "categories": "1",
    "source": "公开补充"
  },
  {
    "name": "中国教育公益组织双年会",
    "categories": "1、15",
    "source": "公开补充"
  },
  {
    "name": "立场-教育对话",
    "categories": "1",
    "source": "原目录"
  },
  {
    "name": "益学会",
    "categories": "1",
    "source": "已停办/失效"
  },
  {
    "name": "科学松鼠会 / 果壳",
    "categories": "1",
    "source": "原目录"
  },
  {
    "name": "达尔问自然求知社",
    "categories": "1",
    "source": "已停办/失效"
  },
  {
    "name": "中文网志年会·教育圆桌",
    "categories": "1",
    "source": "原目录"
  },
  {
    "name": "新阅读实验室",
    "categories": "1、7",
    "source": "原目录"
  },
  {
    "name": "教育在线论坛（新教育实验）",
    "categories": "1",
    "source": "原目录"
  },
  {
    "name": "中国滋根 / 滋根基金会",
    "categories": "2",
    "source": "原目录"
  },
  {
    "name": "乡村教育促进会 OCEF",
    "categories": "2、3",
    "source": "原目录"
  },
  {
    "name": "海外中国教育基金会 RCEF",
    "categories": "2",
    "source": "原目录"
  },
  {
    "name": "青树教育基金会",
    "categories": "2",
    "source": "原目录"
  },
  {
    "name": "微笑图书室",
    "categories": "2",
    "source": "原目录"
  },
  {
    "name": "梦想行动",
    "categories": "2、4",
    "source": "原目录"
  },
  {
    "name": "立人乡村图书馆",
    "categories": "2、4、7",
    "source": "已停办/失效"
  },
  {
    "name": "蒲公英图书馆 PLP",
    "categories": "2、4",
    "source": "原目录"
  },
  {
    "name": "健华图书馆",
    "categories": "2、4",
    "source": "原目录"
  },
  {
    "name": "西雅图明日中华教育基金会",
    "categories": "2、3",
    "source": "原目录"
  },
  {
    "name": "格桑花西部助学",
    "categories": "2、4",
    "source": "原目录"
  },
  {
    "name": "启明书社",
    "categories": "2",
    "source": "原目录"
  },
  {
    "name": "真爱梦想基金会",
    "categories": "2、8",
    "source": "原目录"
  },
  {
    "name": "麦田计划",
    "categories": "2、4",
    "source": "原目录"
  },
  {
    "name": "乐助会",
    "categories": "2",
    "source": "原目录"
  },
  {
    "name": "广州小蜜蜂",
    "categories": "2、4",
    "source": "原目录"
  },
  {
    "name": "担当者行动",
    "categories": "2、3、8",
    "source": "原目录"
  },
  {
    "name": "纯山教育基金会",
    "categories": "2、4",
    "source": "原目录"
  },
  {
    "name": "华益助弱服务中心",
    "categories": "2",
    "source": "原目录"
  },
  {
    "name": "农家女文化发展中心",
    "categories": "2",
    "source": "原目录"
  },
  {
    "name": "北京桂馨慈善基金会",
    "categories": "2、3、8",
    "source": "原目录"
  },
  {
    "name": "一书一时代",
    "categories": "2",
    "source": "原目录"
  },
  {
    "name": "棒棒糖儿童阅读导航",
    "categories": "2",
    "source": "原目录"
  },
  {
    "name": "天下溪教育文化发展中心",
    "categories": "2、8",
    "source": "原目录"
  },
  {
    "name": "快乐阅读咨询",
    "categories": "2",
    "source": "原目录"
  },
  {
    "name": "一公斤捐书网",
    "categories": "2",
    "source": "已停办/失效"
  },
  {
    "name": "多背一公斤 / 爱聚 / 盒子工厂",
    "categories": "2、8",
    "source": "原目录"
  },
  {
    "name": "我们的自由天空",
    "categories": "2、4",
    "source": "原目录"
  },
  {
    "name": "贵州人公益行动网络",
    "categories": "2、4",
    "source": "原目录"
  },
  {
    "name": "守望志愿团体",
    "categories": "2、4",
    "source": "原目录"
  },
  {
    "name": "壹个村小",
    "categories": "2、4",
    "source": "原目录"
  },
  {
    "name": "满天星青少年公益发展中心",
    "categories": "2、8、12、14",
    "source": "公开补充"
  },
  {
    "name": "上海多阅公益",
    "categories": "2",
    "source": "公开补充"
  },
  {
    "name": "成都书语公益",
    "categories": "2、7",
    "source": "公开补充"
  },
  {
    "name": "亲近母语公益",
    "categories": "2",
    "source": "公开补充"
  },
  {
    "name": "远川教育阅读研究院",
    "categories": "2",
    "source": "公开补充"
  },
  {
    "name": "浙江三门有为图书馆",
    "categories": "2、14",
    "source": "公开补充"
  },
  {
    "name": "是光四季诗歌",
    "categories": "2、8",
    "source": "公开补充"
  },
  {
    "name": "上海晨光公益基金会（美时美课）",
    "categories": "2、8、12",
    "source": "公开补充"
  },
  {
    "name": "田字格公益",
    "categories": "2、5、8",
    "source": "公开补充"
  },
  {
    "name": "向荣公益基金会",
    "categories": "2、8",
    "source": "公开补充"
  },
  {
    "name": "简基金",
    "categories": "2、8",
    "source": "公开补充"
  },
  {
    "name": "浙江传爱公益基金会",
    "categories": "2、8",
    "source": "公开补充"
  },
  {
    "name": "西安小葵花乡村儿童戏剧",
    "categories": "2、8",
    "source": "公开补充"
  },
  {
    "name": "善淘 Buy42 大问题小公民",
    "categories": "2、8、7",
    "source": "公开补充"
  },
  {
    "name": "活知识立群社",
    "categories": "3",
    "source": "原目录"
  },
  {
    "name": "北京泓德中育",
    "categories": "3",
    "source": "原目录"
  },
  {
    "name": "崔永元公益基金",
    "categories": "3",
    "source": "原目录"
  },
  {
    "name": "社区参与行动服务中心",
    "categories": "3、15",
    "source": "原目录"
  },
  {
    "name": "罗伯特议事规则",
    "categories": "3",
    "source": "原目录"
  },
  {
    "name": "未来教育家工作坊",
    "categories": "3",
    "source": "原目录"
  },
  {
    "name": "青椒计划",
    "categories": "3、12",
    "source": "公开补充"
  },
  {
    "name": "强师在线",
    "categories": "3、11",
    "source": "公开补充"
  },
  {
    "name": "希沃教师数字化能力提升项目",
    "categories": "3、11",
    "source": "公开补充"
  },
  {
    "name": "中国教师发展基金会",
    "categories": "3",
    "source": "公开补充"
  },
  {
    "name": "九坤科学启航",
    "categories": "3、8",
    "source": "公开补充"
  },
  {
    "name": "青少年科技素养提升计划",
    "categories": "3、8",
    "source": "公开补充"
  },
  {
    "name": "雪域科教·点亮未来",
    "categories": "3",
    "source": "公开补充"
  },
  {
    "name": "流浪教研（流浪花卷）",
    "categories": "3、7、15",
    "source": "公开补充"
  },
  {
    "name": "桂馨毛毛虫阅读共同体",
    "categories": "3",
    "source": "公开补充"
  },
  {
    "name": "教育大发现",
    "categories": "3、7、11",
    "source": "原目录"
  },
  {
    "name": "鸢尾花项目",
    "categories": "3、11",
    "source": "原目录"
  },
  {
    "name": "惟存教育",
    "categories": "3、11",
    "source": "原目录"
  },
  {
    "name": "慢学校（安猪）",
    "categories": "3、7",
    "source": "公开补充"
  },
  {
    "name": "启智未来学堂（快手公益）",
    "categories": "3、11",
    "source": "公开补充"
  },
  {
    "name": "乡村学堂《AI第一课》",
    "categories": "3、11",
    "source": "公开补充"
  },
  {
    "name": "梦想未来（儿基会×联想）",
    "categories": "3、11",
    "source": "公开补充"
  },
  {
    "name": "无界方舟",
    "categories": "3、11",
    "source": "公开补充"
  },
  {
    "name": "智能星火",
    "categories": "3、11",
    "source": "公开补充"
  },
  {
    "name": "北京益微青年",
    "categories": "4、15",
    "source": "原目录"
  },
  {
    "name": "PEER 毅恒挚友",
    "categories": "4、13",
    "source": "原目录"
  },
  {
    "name": "为中国而教",
    "categories": "4、3",
    "source": "原目录"
  },
  {
    "name": "美丽中国",
    "categories": "4、13、3",
    "source": "原目录"
  },
  {
    "name": "灯塔计划",
    "categories": "4、13",
    "source": "原目录"
  },
  {
    "name": "另一个美丽的世界",
    "categories": "4、13",
    "source": "原目录"
  },
  {
    "name": "传递童年教育促进会",
    "categories": "4、11",
    "source": "原目录"
  },
  {
    "name": "希望之光",
    "categories": "4",
    "source": "原目录"
  },
  {
    "name": "心守家园",
    "categories": "4",
    "source": "原目录"
  },
  {
    "name": "百溪助学网",
    "categories": "4",
    "source": "原目录"
  },
  {
    "name": "华中师大·圣兵爱心社",
    "categories": "4",
    "source": "原目录"
  },
  {
    "name": "北京美新路公益基金会",
    "categories": "4",
    "source": "原目录"
  },
  {
    "name": "知行促进计划·云支教",
    "categories": "4、13",
    "source": "公开补充"
  },
  {
    "name": "童年一课",
    "categories": "4、12、13",
    "source": "公开补充"
  },
  {
    "name": "山育未来",
    "categories": "4、9",
    "source": "公开补充"
  },
  {
    "name": "吾辈青年计划",
    "categories": "4",
    "source": "公开补充"
  },
  {
    "name": "中华支教与助学信息网 CTA",
    "categories": "4",
    "source": "公开补充"
  },
  {
    "name": "由我教育 WoW",
    "categories": "4、7",
    "source": "公开补充"
  },
  {
    "name": "有爱有未来企业志愿行动",
    "categories": "4",
    "source": "公开补充"
  },
  {
    "name": "CSR 中国教育联盟",
    "categories": "4",
    "source": "公开补充"
  },
  {
    "name": "北京光爱学校",
    "categories": "5、6",
    "source": "原目录"
  },
  {
    "name": "青海吉美坚赞福利学校",
    "categories": "5",
    "source": "原目录"
  },
  {
    "name": "富平学校",
    "categories": "5",
    "source": "原目录"
  },
  {
    "name": "百年职校",
    "categories": "5",
    "source": "原目录"
  },
  {
    "name": "义乌工商职业技术学院",
    "categories": "5",
    "source": "原目录"
  },
  {
    "name": "工人大学",
    "categories": "5",
    "source": "原目录"
  },
  {
    "name": "国华纪念中学",
    "categories": "5",
    "source": "原目录"
  },
  {
    "name": "南科大",
    "categories": "5",
    "source": "原目录"
  },
  {
    "name": "打工之友 / 打工子弟学校",
    "categories": "5",
    "source": "已停办/失效"
  },
  {
    "name": "科蚪实务学堂",
    "categories": "5",
    "source": "原目录"
  },
  {
    "name": "千乡万才工程",
    "categories": "5、11",
    "source": "原目录"
  },
  {
    "name": "田字格兴隆实验小学",
    "categories": "5",
    "source": "公开补充"
  },
  {
    "name": "南明教育晨山学校",
    "categories": "5、13",
    "source": "公开补充"
  },
  {
    "name": "金龙鱼烹饪班",
    "categories": "5",
    "source": "公开补充"
  },
  {
    "name": "北京乐朗乐读",
    "categories": "6",
    "source": "原目录"
  },
  {
    "name": "北京星星雨教育研究所",
    "categories": "6",
    "source": "原目录"
  },
  {
    "name": "北京市盲人学校",
    "categories": "6",
    "source": "原目录"
  },
  {
    "name": "西藏盲童学校",
    "categories": "6",
    "source": "原目录"
  },
  {
    "name": "中国金钥匙视障教育研究中心",
    "categories": "6",
    "source": "原目录"
  },
  {
    "name": "北京培奇全纳教育",
    "categories": "6、10",
    "source": "原目录"
  },
  {
    "name": "丽江人子生活馆",
    "categories": "6",
    "source": "原目录"
  },
  {
    "name": "半边天基金会",
    "categories": "6",
    "source": "原目录"
  },
  {
    "name": "太阳村",
    "categories": "6、9",
    "source": "原目录"
  },
  {
    "name": "瓷娃娃",
    "categories": "6",
    "source": "原目录"
  },
  {
    "name": "心盟孤独症网络",
    "categories": "6",
    "source": "公开补充"
  },
  {
    "name": "融合中国 / 晓更助残基金会",
    "categories": "6、15",
    "source": "公开补充"
  },
  {
    "name": "融爱融乐",
    "categories": "6、15",
    "source": "公开补充"
  },
  {
    "name": "中国残疾人福利基金会",
    "categories": "6",
    "source": "公开补充"
  },
  {
    "name": "心智障碍者家长自组织网络",
    "categories": "6、15",
    "source": "公开补充"
  },
  {
    "name": "大龄心智障碍者就业/托养机构",
    "categories": "6",
    "source": "公开补充"
  },
  {
    "name": "奇色花福利幼儿园",
    "categories": "6、10",
    "source": "公开补充"
  },
  {
    "name": "金盲杖",
    "categories": "6",
    "source": "公开补充"
  },
  {
    "name": "声波残障社会服务中心",
    "categories": "6",
    "source": "公开补充"
  },
  {
    "name": "武汉清晨创新社工",
    "categories": "6",
    "source": "公开补充"
  },
  {
    "name": "四环游戏小组",
    "categories": "7、10",
    "source": "原目录"
  },
  {
    "name": "北京农民之子文化发展中心",
    "categories": "7",
    "source": "已停办/失效"
  },
  {
    "name": "活力社区",
    "categories": "7、9、10",
    "source": "原目录"
  },
  {
    "name": "常青藤 / 在城长生活馆",
    "categories": "7、14",
    "source": "原目录"
  },
  {
    "name": "上海久牵志愿者服务社",
    "categories": "7",
    "source": "原目录"
  },
  {
    "name": "我学网",
    "categories": "7",
    "source": "原目录"
  },
  {
    "name": "在家上学联盟",
    "categories": "7",
    "source": "原目录"
  },
  {
    "name": "华德福教育网络",
    "categories": "7、13",
    "source": "原目录"
  },
  {
    "name": "晏阳初平民教育发展中心",
    "categories": "7、13",
    "source": "原目录"
  },
  {
    "name": "成都武侯新空间青少年发展中心",
    "categories": "7、14",
    "source": "原目录"
  },
  {
    "name": "社区大学群（培田等）",
    "categories": "7、14",
    "source": "原目录"
  },
  {
    "name": "福前文化中心",
    "categories": "7",
    "source": "原目录"
  },
  {
    "name": "半塔社区学习中心",
    "categories": "7、14",
    "source": "原目录"
  },
  {
    "name": "巴别梦想家实践共同体",
    "categories": "7、9",
    "source": "公开补充"
  },
  {
    "name": "种太阳",
    "categories": "7、13",
    "source": "公开补充"
  },
  {
    "name": "在地自然",
    "categories": "7、14",
    "source": "公开补充"
  },
  {
    "name": "农村社区学习中心 CLC",
    "categories": "7、14",
    "source": "公开补充"
  },
  {
    "name": "社区共学养老",
    "categories": "7、14",
    "source": "公开补充"
  },
  {
    "name": "成都益邻课堂",
    "categories": "7、14",
    "source": "公开补充"
  },
  {
    "name": "广州善导公益发展中心",
    "categories": "7、15",
    "source": "公开补充"
  },
  {
    "name": "中国孩子合唱队",
    "categories": "8",
    "source": "原目录"
  },
  {
    "name": "DFC 中国",
    "categories": "8、13",
    "source": "原目录"
  },
  {
    "name": "花旦工作室",
    "categories": "8",
    "source": "原目录"
  },
  {
    "name": "木棉剧团",
    "categories": "8",
    "source": "原目录"
  },
  {
    "name": "音画梦想",
    "categories": "8",
    "source": "原目录"
  },
  {
    "name": "北京荷风艺术基金会",
    "categories": "8",
    "source": "原目录"
  },
  {
    "name": "北京阳光未来艺术教育基金会",
    "categories": "8",
    "source": "原目录"
  },
  {
    "name": "成都和公益（爷爷奶奶一堂课）",
    "categories": "8",
    "source": "原目录"
  },
  {
    "name": "成都蝶趣文化中心",
    "categories": "8",
    "source": "原目录"
  },
  {
    "name": "上海禾邻社",
    "categories": "8",
    "source": "原目录"
  },
  {
    "name": "北京歌路营教育咨询中心",
    "categories": "8、9",
    "source": "原目录"
  },
  {
    "name": "新公民计划",
    "categories": "9",
    "source": "原目录"
  },
  {
    "name": "广州青草青少年成长服务中心",
    "categories": "9",
    "source": "原目录"
  },
  {
    "name": "E惠社",
    "categories": "11",
    "source": "原目录"
  },
  {
    "name": "中国公益2.0",
    "categories": "11",
    "source": "原目录"
  },
  {
    "name": "ICT 专业志愿者联盟",
    "categories": "11",
    "source": "原目录"
  },
  {
    "name": "震旦纪公益数据库技术中心",
    "categories": "11",
    "source": "原目录"
  },
  {
    "name": "西部故事",
    "categories": "11",
    "source": "原目录"
  },
  {
    "name": "1416 教室",
    "categories": "11",
    "source": "原目录"
  },
  {
    "name": "一公斤盒子",
    "categories": "8、12",
    "source": "原目录"
  },
  {
    "name": "创客空间群（新单位、蘑菇云等）",
    "categories": "13",
    "source": "原目录"
  },
  {
    "name": "视野中国",
    "categories": "13",
    "source": "原目录"
  },
  {
    "name": "中关村互联网教育创新中心",
    "categories": "13",
    "source": "公开补充"
  },
  {
    "name": "西部阳光农村发展基金会",
    "categories": "15",
    "source": "原目录"
  },
  {
    "name": "NPP 新公益伙伴",
    "categories": "15",
    "source": "原目录"
  },
  {
    "name": "ABC 美好社会咨询社",
    "categories": "15",
    "source": "原目录"
  },
  {
    "name": "NPI 公益组织发展中心",
    "categories": "15",
    "source": "原目录"
  },
  {
    "name": "北京青少年社团发展促进中心",
    "categories": "15",
    "source": "原目录"
  }
];

const YOUTH_SECTIONS = [
  {
    "id": "youth-1",
    "library": "youth",
    "title": "青年发展概览与议题",
    "customNum": "1",
    "intro": [
      {
        "text": "青年发展组织和相关资源：为了让国内青年能够通过各种渠道和机会进行实践，特对国内外提供青年发展的各类机构做一个调研，一方面是汇总各种散落在各处的资源，另外一方面也在搜集资源过程发掘各类机构和项目对于青年发展过程的一些参考和价值。",
        "segments": [
          {
            "type": "text",
            "text": "青年发展组织和相关资源：为了让国内青年能够通过各种渠道和机会进行实践，特对国内外提供青年发展的各类机构做一个调研，一方面是汇总各种散落在各处的资源，另外一方面也在搜集资源过程发掘各类机构和项目对于青年发展过程的一些参考和价值。"
          }
        ]
      }
    ],
    "items": [],
    "subsections": [
      {
        "id": "youth-1-sub-1",
        "title": "青年议题",
        "intro": [],
        "items": [
          {
            "name": "第七届教科文组织青年论坛聚焦“青年与变革”",
            "url": "http://www.unesco.org/new/zh/media-services/single-view/news/how_youth_drive_change_unesco_youth_forum_2011/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.unesco.org/new/zh/media-services/single-view/news/how_youth_drive_change_unesco_youth_forum_2011/",
            "status": "listed",
            "rawText": "第七届教科文组织青年论坛聚焦“青年与变革”（by联合国教科文组织，2011年10月17日至20日，巴黎）",
            "segments": [
              {
                "type": "link",
                "text": "第七届教科文组织青年论坛聚焦“青年与变革”",
                "url": "http://www.unesco.org/new/zh/media-services/single-view/news/how_youth_drive_change_unesco_youth_forum_2011/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.unesco.org/new/zh/media-services/single-view/news/how_youth_drive_change_unesco_youth_forum_2011/"
              },
              {
                "type": "text",
                "text": "（by联合国教科文组织，2011年10月17日至20日，巴黎）"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      }
    ]
  },
  {
    "id": "youth-2",
    "library": "youth",
    "title": "青年组织",
    "customNum": "2",
    "intro": [],
    "items": [],
    "subsections": [
      {
        "id": "youth-2-sub-1",
        "title": "维基列表",
        "intro": [],
        "items": [
          {
            "name": "List of youth organizations",
            "url": "http://en.wikipedia.org/wiki/List_of_youth_organizations",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://en.wikipedia.org/wiki/List_of_youth_organizations",
            "status": "listed",
            "rawText": "List of youth organizations",
            "segments": [
              {
                "type": "link",
                "text": "List of youth organizations",
                "url": "http://en.wikipedia.org/wiki/List_of_youth_organizations",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://en.wikipedia.org/wiki/List_of_youth_organizations"
              }
            ],
            "children": []
          },
          {
            "name": "Youth_development",
            "url": "http://en.wikipedia.org/wiki/Youth_development",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://en.wikipedia.org/wiki/Youth_development",
            "status": "listed",
            "rawText": "Youth_development",
            "segments": [
              {
                "type": "link",
                "text": "Youth_development",
                "url": "http://en.wikipedia.org/wiki/Youth_development",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://en.wikipedia.org/wiki/Youth_development"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "youth-2-sub-2",
        "title": "TED中国（陆续丰富）",
        "intro": [
          {
            "text": "[TED官方活动目录](https://www.ted.com/tedx/events)",
            "segments": [
              {
                "type": "link",
                "text": "TED官方活动目录",
                "url": "https://www.ted.com/tedx/events",
                "archiveUrl": null
              }
            ]
          },
          {
            "text": "若有疏漏，还请大家联系[@ActionThinker](http://weibo.com/chenluaihr)进行添加。",
            "segments": [
              {
                "type": "text",
                "text": "若有疏漏，还请大家联系"
              },
              {
                "type": "link",
                "text": "@ActionThinker",
                "url": "http://weibo.com/chenluaihr",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "进行添加。"
              }
            ]
          }
        ],
        "items": [
          {
            "name": "TEDtoChina",
            "url": "http://www.weibo.com/tedtochina",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/tedtochina",
            "status": "listed",
            "rawText": "TEDtoChina： 微博 | 网站 （TED是一个“跨界精英演讲，尖峰创想分享”的国际性盛会。TEDtoChina.Com将不仅带给你TED演讲，开拓跨界视野，更为你提供多元交流的 平台。）",
            "segments": [
              {
                "type": "text",
                "text": "TEDtoChina： "
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/tedtochina",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/tedtochina"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://tedtochina.com/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://tedtochina.com/"
              },
              {
                "type": "text",
                "text": " （TED是一个“跨界精英演讲，尖峰创想分享”的国际性盛会。TEDtoChina.Com将不仅带给你TED演讲，开拓跨界视野，更为你提供多元交流的 平台。）"
              }
            ],
            "children": []
          },
          {
            "name": "TEDxBeijing",
            "url": "http://weibo.com/tedxbeijing",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxbeijing",
            "status": "listed",
            "rawText": "TEDxBeijing（北京）：微博（荐） ｜ TED官方活动页",
            "segments": [
              {
                "type": "text",
                "text": "TEDxBeijing（北京）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxbeijing",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxbeijing"
              },
              {
                "type": "text",
                "text": "（荐） ｜ "
              },
              {
                "type": "link",
                "text": "TED官方活动页",
                "url": "https://www.ted.com/tedx/events/9826",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "地区汇总",
            "wechat": "TEDxBeijing"
          },
          {
            "name": "TEDxChengdu",
            "url": "http://weibo.com/tedxchengdu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxchengdu",
            "status": "listed",
            "rawText": "TEDxChengdu(成都）：微博 ｜ TED官方活动页 ｜ TED官方活动页",
            "segments": [
              {
                "type": "text",
                "text": "TEDxChengdu(成都）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxchengdu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxchengdu"
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "TED官方活动页",
                "url": "https://www.ted.com/tedx/events/54969",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "TED官方活动页",
                "url": "https://www.ted.com/tedx/events/22456",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "地区汇总",
            "wechat": "TEDxChengdu"
          },
          {
            "name": "TEDxCanton",
            "url": "http://weibo.com/tedxsouthchina",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxsouthchina",
            "status": "listed",
            "rawText": "TEDxCanton（广州）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxCanton（广州）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxsouthchina",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxsouthchina"
              }
            ],
            "children": [],
            "groupTag": "地区汇总"
          },
          {
            "name": "TEDxNanjing",
            "url": "http://www.weibo.com/tedxnanjing",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/tedxnanjing",
            "status": "listed",
            "rawText": "TEDxNanjing（南京）：微博（荐) ｜ TED官方活动页",
            "segments": [
              {
                "type": "text",
                "text": "TEDxNanjing（南京）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/tedxnanjing",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/tedxnanjing"
              },
              {
                "type": "text",
                "text": "（荐) ｜ "
              },
              {
                "type": "link",
                "text": "TED官方活动页",
                "url": "https://www.ted.com/tedx/events/68275",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "地区汇总",
            "wechat": "TEDxNanjing"
          },
          {
            "name": "TED演讲",
            "url": "http://weibo.com/tedtalks",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedtalks",
            "status": "listed",
            "rawText": "TED演讲（香港）：微博（荐）",
            "segments": [
              {
                "type": "text",
                "text": "TED演讲（香港）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedtalks",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedtalks"
              },
              {
                "type": "text",
                "text": "（荐）"
              }
            ],
            "children": [],
            "groupTag": "地区汇总"
          },
          {
            "name": "TEDxYUE",
            "url": "http://weibo.com/tedxyue",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxyue",
            "status": "listed",
            "rawText": "TEDxYUE（广东）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxYUE（广东）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxyue",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxyue"
              }
            ],
            "children": [],
            "groupTag": "地区汇总"
          },
          {
            "name": "TEDxWuxi",
            "url": "http://www.weibo.com/tedxwuxi",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/tedxwuxi",
            "status": "listed",
            "rawText": "TEDxWuxi（无锡）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxWuxi（无锡）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/tedxwuxi",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/tedxwuxi"
              }
            ],
            "children": [],
            "groupTag": "地区汇总"
          },
          {
            "name": "TEDxFuzhou",
            "url": "http://weibo.com/tedxfuzhou",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxfuzhou",
            "status": "listed",
            "rawText": "TEDxFuzhou（福州）：微博 ｜ TED官方活动页",
            "segments": [
              {
                "type": "text",
                "text": "TEDxFuzhou（福州）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxfuzhou",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxfuzhou"
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "TED官方活动页",
                "url": "https://www.ted.com/tedx/events/6757",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "地区汇总"
          },
          {
            "name": "TEDxSuzhou",
            "url": "http://weibo.com/tedxsuzhou",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxsuzhou",
            "status": "listed",
            "rawText": "TEDxSuzhou（苏州）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxSuzhou（苏州）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxsuzhou",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxsuzhou"
              }
            ],
            "children": [],
            "groupTag": "地区汇总",
            "wechat": "TEDxSuzhou"
          },
          {
            "name": "TEDxChongqing",
            "url": "http://weibo.com/tedxchongqing",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxchongqing",
            "status": "listed",
            "rawText": "TEDxChongqing（重庆）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxChongqing（重庆）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxchongqing",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxchongqing"
              }
            ],
            "children": [],
            "groupTag": "地区汇总"
          },
          {
            "name": "TEDx上海",
            "url": "http://weibo.com/tedxshanghai",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxshanghai",
            "status": "listed",
            "rawText": "TEDx上海:微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDx上海:"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxshanghai",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxshanghai"
              }
            ],
            "children": [],
            "groupTag": "地区汇总",
            "wechat": "TEDxShanghai"
          },
          {
            "name": "TEDxFactory798",
            "url": "http://weibo.com/tedxfactory798",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxfactory798",
            "status": "listed",
            "rawText": "TEDxFactory798（北京798艺术区）：微博（荐）",
            "segments": [
              {
                "type": "text",
                "text": "TEDxFactory798（北京798艺术区）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxfactory798",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxfactory798"
              },
              {
                "type": "text",
                "text": "（荐）"
              }
            ],
            "children": [],
            "groupTag": "城市地标",
            "wechat": "TEDxFactory798"
          },
          {
            "name": "TEDxFSS",
            "url": "http://weibo.com/tedxfss",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxfss",
            "status": "listed",
            "rawText": "TEDxFSS（上海创智天地）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxFSS（上海创智天地）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxfss",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxfss"
              }
            ],
            "children": [],
            "groupTag": "城市地标"
          },
          {
            "name": "TEDx大学汇",
            "url": "http://www.weibo.com/tedxuday",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/tedxuday",
            "status": "listed",
            "rawText": "TEDx大学汇（广州）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDx大学汇（广州）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/tedxuday",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/tedxuday"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxUIC",
            "url": "http://weibo.com/tedxuic",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxuic",
            "status": "listed",
            "rawText": "TEDxUIC（北师大-香港浸会大学联合国际学院）：微博（荐）",
            "segments": [
              {
                "type": "text",
                "text": "TEDxUIC（北师大-香港浸会大学联合国际学院）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxuic",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxuic"
              },
              {
                "type": "text",
                "text": "（荐）"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxGZU",
            "url": "http://www.weibo.com/tedxgzuniversity",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/tedxgzuniversity",
            "status": "listed",
            "rawText": "TEDxGZU（贵州大学）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxGZU（贵州大学）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/tedxgzuniversity",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/tedxgzuniversity"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxGDUFS",
            "url": "http://www.weibo.com/tedxgdufs",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/tedxgdufs",
            "status": "listed",
            "rawText": "TEDxGDUFS（广外）：微博 | 网站（致力打造广外人自己的分享盛会和公益平台，是以“校园NGO”为定位的公益团体）（荐）",
            "segments": [
              {
                "type": "text",
                "text": "TEDxGDUFS（广外）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/tedxgdufs",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/tedxgdufs"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://tedxgdufs.com/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://tedxgdufs.com/"
              },
              {
                "type": "text",
                "text": "（致力打造广外人自己的分享盛会和公益平台，是以“校园NGO”为定位的公益团体）（荐）"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxUIC",
            "url": "http://www.weibo.com/tedxuic",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/tedxuic",
            "status": "listed",
            "rawText": "TEDxUIC（珠海，北师大-港浸大联合国际学院） 微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxUIC（珠海，北师大-港浸大联合国际学院） "
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/tedxuic",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/tedxuic"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxSCCC",
            "url": "http://www.weibo.com/tedxsccc",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/tedxsccc",
            "status": "listed",
            "rawText": "TEDxSCCC（四川，泸州）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxSCCC（四川，泸州）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/tedxsccc",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/tedxsccc"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxBLCU",
            "url": "http://weibo.com/tedxblcu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxblcu",
            "status": "listed",
            "rawText": "TEDxBLCU（北语）:微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxBLCU（北语）:"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxblcu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxblcu"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDx山东大学",
            "url": "http://weibo.com/u/2620286691",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2620286691",
            "status": "listed",
            "rawText": "TEDx山东大学：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDx山东大学："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/u/2620286691",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2620286691"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDx黑龙江大学",
            "url": "http://weibo.com/tedxhlju",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxhlju",
            "status": "listed",
            "rawText": "TEDx黑龙江大学：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDx黑龙江大学："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxhlju",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxhlju"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDx_NCIST",
            "url": "http://weibo.com/tedxncist",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxncist",
            "status": "listed",
            "rawText": "TEDx_NCIST(华北科技学院）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDx_NCIST(华北科技学院）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxncist",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxncist"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDx湖南大学",
            "url": "http://weibo.com/tedxhnu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxhnu",
            "status": "listed",
            "rawText": "TEDx湖南大学：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDx湖南大学："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxhnu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxhnu"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDx青岛",
            "url": "",
            "archiveUrl": null,
            "status": "listed",
            "rawText": "TEDx青岛（青岛科技大学）：[[2]](http://weibo.com/u/2042228150)",
            "segments": [
              {
                "type": "text",
                "text": "TEDx青岛（青岛科技大学）：[[2]](http://weibo.com/u/2042228150)"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDx_山政_PMA",
            "url": "http://weibo.com/u/2078985245",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2078985245",
            "status": "listed",
            "rawText": "TEDx_山政_PMA（山东政法学院）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDx_山政_PMA（山东政法学院）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/u/2078985245",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2078985245"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxHZ",
            "url": "http://weibo.com/tedxhz",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxhz",
            "status": "listed",
            "rawText": "TEDxHZ（杭州）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxHZ（杭州）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxhz",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxhz"
              }
            ],
            "children": [],
            "groupTag": "大学汇总",
            "wechat": "TEDxHangzhou（TEDx杭州）"
          },
          {
            "name": "TEDxGuangzhou",
            "url": "http://weibo.com/tedxguangzhou",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxguangzhou",
            "status": "listed",
            "rawText": "TEDxGuangzhou：微博 ｜ TED官方活动页",
            "segments": [
              {
                "type": "text",
                "text": "TEDxGuangzhou："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxguangzhou",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxguangzhou"
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "TED官方活动页",
                "url": "https://www.ted.com/tedx/events/68141",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "大学汇总",
            "wechat": "TEDxGZ → Idea Echo（idea_echo）（有（已更名/原团队结束））"
          },
          {
            "name": "TEDxRUC",
            "url": "http://weibo.com/tedxruc",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxruc",
            "status": "listed",
            "rawText": "TEDxRUC（人大）：微博 ｜ TED官方活动页 ｜ TED官方活动页",
            "segments": [
              {
                "type": "text",
                "text": "TEDxRUC（人大）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxruc",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxruc"
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "TED官方活动页",
                "url": "https://www.ted.com/tedx/events/9774",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "TED官方活动页",
                "url": "https://www.ted.com/tedx/events/1653",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxFDU",
            "url": "http://weibo.com/tedxfdu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxfdu",
            "status": "listed",
            "rawText": "TEDxFDU（复旦大学）：微博 ｜ TED官方活动页",
            "segments": [
              {
                "type": "text",
                "text": "TEDxFDU（复旦大学）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxfdu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxfdu"
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "TED官方活动页",
                "url": "https://www.ted.com/tedx/events/10995",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxGZAC",
            "url": "http://weibo.com/u/1795196194",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/1795196194",
            "status": "listed",
            "rawText": "TEDxGZAC（华南理工大学广州学院）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxGZAC（华南理工大学广州学院）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/u/1795196194",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/1795196194"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxBNU",
            "url": "http://weibo.com/tedxbnu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxbnu",
            "status": "listed",
            "rawText": "TEDxBNU（北京师范大学）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxBNU（北京师范大学）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxbnu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxbnu"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxNNU",
            "url": "http://weibo.com/tedxnnu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxnnu",
            "status": "listed",
            "rawText": "TEDxNNU（南京师范大学）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxNNU（南京师范大学）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxnnu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxnnu"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxBFU",
            "url": "http://weibo.com/tedxbfu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxbfu",
            "status": "listed",
            "rawText": "TEDxBFU（北京林业大学）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxBFU（北京林业大学）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxbfu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxbfu"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxXMU",
            "url": "http://weibo.com/tedxxmu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxxmu",
            "status": "listed",
            "rawText": "TEDxXMU（厦门大学）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxXMU（厦门大学）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxxmu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxxmu"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxTJU",
            "url": "http://weibo.com/tedxtju",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxtju",
            "status": "listed",
            "rawText": "TEDxTJU（天津大学）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxTJU（天津大学）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxtju",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxtju"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxYouth_GuangZhou",
            "url": "http://weibo.com/tedxyouthgz",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxyouthgz",
            "status": "listed",
            "rawText": "TEDxYouth_GuangZhou：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxYouth_GuangZhou："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxyouthgz",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxyouthgz"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxTangjiabay",
            "url": "http://weibo.com/tedxtangjiabay",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxtangjiabay",
            "status": "listed",
            "rawText": "TEDxTangjiabay（珠海）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxTangjiabay（珠海）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxtangjiabay",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxtangjiabay"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxSYSU",
            "url": "http://weibo.com/tedxsysusouth",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxsysusouth",
            "status": "listed",
            "rawText": "TEDxSYSU（中山大学）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxSYSU（中山大学）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxsysusouth",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxsysusouth"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxGDUT",
            "url": "http://weibo.com/tedxgdut",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxgdut",
            "status": "listed",
            "rawText": "TEDxGDUT（广东工业大学）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxGDUT（广东工业大学）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxgdut",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxgdut"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxFICZU",
            "url": "http://weibo.com/tedxficzu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxficzu",
            "status": "listed",
            "rawText": "TEDxFICZU（郑州大学佛罗里达国际学院）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxFICZU（郑州大学佛罗里达国际学院）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxficzu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxficzu"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxTUC",
            "url": "http://weibo.com/tedxtuc",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxtuc",
            "status": "listed",
            "rawText": "TEDxTUC（天津商业大学）:微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxTUC（天津商业大学）:"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxtuc",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxtuc"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxHUST",
            "url": "http://weibo.com/tedxhust",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxhust",
            "status": "listed",
            "rawText": "TEDxHUST（华中科技大学）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxHUST（华中科技大学）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxhust",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxhust"
              }
            ],
            "children": [],
            "groupTag": "大学汇总",
            "wechat": "TEDxHUST"
          },
          {
            "name": "TEDxZUFE",
            "url": "http://weibo.com/tedxzufe",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxzufe",
            "status": "listed",
            "rawText": "TEDxZUFE（浙财）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxZUFE（浙财）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxzufe",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxzufe"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxSWUST",
            "url": "http://weibo.com/u/2043912107",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2043912107",
            "status": "listed",
            "rawText": "TEDxSWUST（西南科大）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxSWUST（西南科大）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/u/2043912107",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2043912107"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxCCNU",
            "url": "http://weibo.com/tedxccnu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxccnu",
            "status": "listed",
            "rawText": "TEDxCCNU（华中师范大学）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxCCNU（华中师范大学）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxccnu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxccnu"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxMUC",
            "url": "http://weibo.com/u/2671010273",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2671010273",
            "status": "listed",
            "rawText": "TEDxMUC：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxMUC："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/u/2671010273",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2671010273"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxCUMT",
            "url": "http://weibo.com/tedxcumt",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxcumt",
            "status": "listed",
            "rawText": "TEDxCUMT（中国矿业大学）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxCUMT（中国矿业大学）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxcumt",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxcumt"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxECNU",
            "url": "http://weibo.com/tedxecnu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxecnu",
            "status": "listed",
            "rawText": "TEDxECNU（华东师范大学）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxECNU（华东师范大学）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxecnu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxecnu"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxWHU",
            "url": "http://weibo.com/tedxwhu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxwhu",
            "status": "listed",
            "rawText": "TEDxWHU（武汉大学）：微博 ｜ TED官方活动页",
            "segments": [
              {
                "type": "text",
                "text": "TEDxWHU（武汉大学）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxwhu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxwhu"
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "TED官方活动页",
                "url": "https://www.ted.com/tedx/events/8105",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxNJU",
            "url": "http://weibo.com/tedxnju",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxnju",
            "status": "listed",
            "rawText": "TEDxNJU（南京大学）：微博 ｜ TED官方活动页 ｜ TED官方活动页",
            "segments": [
              {
                "type": "text",
                "text": "TEDxNJU（南京大学）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxnju",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxnju"
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "TED官方活动页",
                "url": "https://www.ted.com/tedx/events/2719",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "TED官方活动页",
                "url": "https://www.ted.com/tedx/events/17772",
                "archiveUrl": null
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxCCNU",
            "url": "http://weibo.com/tedxccnu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxccnu",
            "status": "listed",
            "rawText": "TEDxCCNU（华中师范大学）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxCCNU（华中师范大学）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxccnu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxccnu"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TedxSHzU",
            "url": "http://weibo.com/u/2087660531",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2087660531",
            "status": "listed",
            "rawText": "TedxSHzU（石河子大学）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TedxSHzU（石河子大学）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/u/2087660531",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2087660531"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxGUBS",
            "url": "http://weibo.com/tedxgubs",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxgubs",
            "status": "listed",
            "rawText": "TEDxGUBS（广东商学院）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxGUBS（广东商学院）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxgubs",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxgubs"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxCSIT",
            "url": "http://weibo.com/tedxcsit",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxcsit",
            "status": "listed",
            "rawText": "TEDxCSIT（常熟理工学院）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxCSIT（常熟理工学院）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxcsit",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxcsit"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxJYU",
            "url": "http://weibo.com/tedxjyu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxjyu",
            "status": "listed",
            "rawText": "TEDxJYU（嘉应学院）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxJYU（嘉应学院）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxjyu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxjyu"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          },
          {
            "name": "TEDxHEU",
            "url": "http://weibo.com/tedxheu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxheu",
            "status": "listed",
            "rawText": "TEDxHEU（哈尔滨工程大学）：微博",
            "segments": [
              {
                "type": "text",
                "text": "TEDxHEU（哈尔滨工程大学）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/tedxheu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tedxheu"
              }
            ],
            "children": [],
            "groupTag": "大学汇总"
          }
        ],
        "groups": []
      },
      {
        "id": "youth-2-sub-3",
        "title": "青年成就JAChina",
        "intro": [
          {
            "text": "体系入口：[JA中国官网](https://www.jachina.org/) ｜ [JA校园事务平台](https://community.jachina.org/) ｜ [责任创业中心](https://cpe.jachina.org/)（分会入口）",
            "segments": [
              {
                "type": "text",
                "text": "体系入口："
              },
              {
                "type": "link",
                "text": "JA中国官网",
                "url": "https://www.jachina.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "JA校园事务平台",
                "url": "https://community.jachina.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "责任创业中心",
                "url": "https://cpe.jachina.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（分会入口）"
              }
            ]
          },
          {
            "text": "（既面向大学，也面向中小学）",
            "segments": [
              {
                "type": "text",
                "text": "（既面向大学，也面向中小学）"
              }
            ]
          }
        ],
        "items": [
          {
            "name": "JA 中国",
            "url": "http://www.weibo.com/juniorachievement",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/juniorachievement",
            "status": "listed",
            "rawText": "JA 中国：微博 | 博客 | 网站（JA是全球最大的致力于青少年职业、创业和理财教育的非营利教育机构。JA中国与百余所高校合作，培养大学生的品格、创造力和领导力）",
            "segments": [
              {
                "type": "text",
                "text": "JA 中国："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/juniorachievement",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/juniorachievement"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "博客",
                "url": "http://blog.sina.com.cn/juniorachievement",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://blog.sina.com.cn/juniorachievement"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://www.jachina.org/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.jachina.org/"
              },
              {
                "type": "text",
                "text": "（JA是全球最大的致力于青少年职业、创业和理财教育的非营利教育机构。JA中国与百余所高校合作，培养大学生的品格、创造力和领导力）"
              }
            ],
            "children": [],
            "wechat": "JA中国"
          },
          {
            "name": "JABCCC",
            "url": "http://www.weibo.com/jabccc",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jabccc",
            "status": "listed",
            "rawText": "JABCCC（JA北京高校校园大使委员会）：微博",
            "segments": [
              {
                "type": "text",
                "text": "JABCCC（JA北京高校校园大使委员会）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/jabccc",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jabccc"
              }
            ],
            "children": []
          },
          {
            "name": "JA北京SVC",
            "url": "http://www.weibo.com/jabjsvc",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jabjsvc",
            "status": "listed",
            "rawText": "JA北京SVC（北京大学生志愿者委员会）：微博",
            "segments": [
              {
                "type": "text",
                "text": "JA北京SVC（北京大学生志愿者委员会）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/jabjsvc",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jabjsvc"
              }
            ],
            "children": []
          },
          {
            "name": "我是首师大JA人",
            "url": "http://www.weibo.com/2092789871",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2092789871",
            "status": "listed",
            "rawText": "我是首师大JA人：微博",
            "segments": [
              {
                "type": "text",
                "text": "我是首师大JA人："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/2092789871",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2092789871"
              }
            ],
            "children": []
          },
          {
            "name": "JA石化",
            "url": "http://www.weibo.com/1757357553",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/1757357553",
            "status": "listed",
            "rawText": "JA石化（北京）：微博",
            "segments": [
              {
                "type": "text",
                "text": "JA石化（北京）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/1757357553",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/1757357553"
              }
            ],
            "children": []
          },
          {
            "name": "JASCCC",
            "url": "http://www.weibo.com/jasccc",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jasccc",
            "status": "listed",
            "rawText": "JASCCC（JA中国上海校园大使委员会）：微博",
            "segments": [
              {
                "type": "text",
                "text": "JASCCC（JA中国上海校园大使委员会）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/jasccc",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jasccc"
              }
            ],
            "children": []
          },
          {
            "name": "申城JASVC",
            "url": "http://www.weibo.com/jashsvc",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jashsvc",
            "status": "listed",
            "rawText": "申城JASVC（JA上海大学生志愿者委员会）：微博",
            "segments": [
              {
                "type": "text",
                "text": "申城JASVC（JA上海大学生志愿者委员会）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/jashsvc",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jashsvc"
              }
            ],
            "children": []
          },
          {
            "name": "我爱JAFD",
            "url": "http://www.weibo.com/jafudan",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jafudan",
            "status": "listed",
            "rawText": "我爱JAFD（复旦大学）：微博",
            "segments": [
              {
                "type": "text",
                "text": "我爱JAFD（复旦大学）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/jafudan",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jafudan"
              }
            ],
            "children": []
          },
          {
            "name": "JASISU",
            "url": "http://www.weibo.com/2136005653",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2136005653",
            "status": "listed",
            "rawText": "JASISU（上外，松江区）：微博",
            "segments": [
              {
                "type": "text",
                "text": "JASISU（上外，松江区）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/2136005653",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2136005653"
              }
            ],
            "children": []
          },
          {
            "name": "JA外贸团队",
            "url": "http://www.weibo.com/jasift",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jasift",
            "status": "listed",
            "rawText": "JA外贸团队（上海，松江区）：微博",
            "segments": [
              {
                "type": "text",
                "text": "JA外贸团队（上海，松江区）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/jasift",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jasift"
              }
            ],
            "children": []
          },
          {
            "name": "东华JA",
            "url": "http://www.weibo.com/jadhu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jadhu",
            "status": "listed",
            "rawText": "东华JA（上海，长宁区）：微博",
            "segments": [
              {
                "type": "text",
                "text": "东华JA（上海，长宁区）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/jadhu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jadhu"
              }
            ],
            "children": []
          },
          {
            "name": "JA中科院长宁",
            "url": "http://www.weibo.com/2386671011",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2386671011",
            "status": "listed",
            "rawText": "JA中科院长宁（上海，长宁区）：微博",
            "segments": [
              {
                "type": "text",
                "text": "JA中科院长宁（上海，长宁区）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/2386671011",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2386671011"
              }
            ],
            "children": []
          },
          {
            "name": "金汇JAE",
            "url": "http://www.weibo.com/1960973660",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/1960973660",
            "status": "listed",
            "rawText": "金汇JAE（上海，闵行区）：微博",
            "segments": [
              {
                "type": "text",
                "text": "金汇JAE（上海，闵行区）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/1960973660",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/1960973660"
              }
            ],
            "children": []
          },
          {
            "name": "上海师范大学JA国际青年成就",
            "url": "http://www.weibo.com/2426789554",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2426789554",
            "status": "listed",
            "rawText": "上海师范大学JA国际青年成就：微博",
            "segments": [
              {
                "type": "text",
                "text": "上海师范大学JA国际青年成就："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/2426789554",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2426789554"
              }
            ],
            "children": []
          },
          {
            "name": "同济JA",
            "url": "http://www.weibo.com/2053593567",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2053593567",
            "status": "listed",
            "rawText": "同济JA：微博",
            "segments": [
              {
                "type": "text",
                "text": "同济JA："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/2053593567",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2053593567"
              }
            ],
            "children": []
          },
          {
            "name": "同济JA大学生志愿者",
            "url": "http://www.weibo.com/2060996581",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2060996581",
            "status": "listed",
            "rawText": "同济JA大学生志愿者：微博",
            "segments": [
              {
                "type": "text",
                "text": "同济JA大学生志愿者："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/2060996581",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2060996581"
              }
            ],
            "children": []
          },
          {
            "name": "上海电力JA",
            "url": "http://www.weibo.com/jashiep",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jashiep",
            "status": "listed",
            "rawText": "上海电力JA：微博",
            "segments": [
              {
                "type": "text",
                "text": "上海电力JA："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/jashiep",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jashiep"
              }
            ],
            "children": []
          },
          {
            "name": "二工大JA",
            "url": "http://www.weibo.com/sspuja",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/sspuja",
            "status": "listed",
            "rawText": "二工大JA（浦东新区）：微博",
            "segments": [
              {
                "type": "text",
                "text": "二工大JA（浦东新区）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/sspuja",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/sspuja"
              }
            ],
            "children": []
          },
          {
            "name": "海洋JASHOU",
            "url": "http://www.weibo.com/jashou",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jashou",
            "status": "listed",
            "rawText": "海洋JASHOU：微博",
            "segments": [
              {
                "type": "text",
                "text": "海洋JASHOU："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/jashou",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jashou"
              }
            ],
            "children": []
          },
          {
            "name": "上海南汇中学JA社",
            "url": "http://www.weibo.com/2332751850",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2332751850",
            "status": "listed",
            "rawText": "上海南汇中学JA社：微博",
            "segments": [
              {
                "type": "text",
                "text": "上海南汇中学JA社："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/2332751850",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2332751850"
              }
            ],
            "children": []
          },
          {
            "name": "JA广外",
            "url": "http://www.weibo.com/jagdufs",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jagdufs",
            "status": "listed",
            "rawText": "JA广外：微博",
            "segments": [
              {
                "type": "text",
                "text": "JA广外："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/jagdufs",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jagdufs"
              }
            ],
            "children": []
          },
          {
            "name": "JA华工",
            "url": "http://www.weibo.com/2075467071",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2075467071",
            "status": "listed",
            "rawText": "JA华工（广州）：微博",
            "segments": [
              {
                "type": "text",
                "text": "JA华工（广州）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/2075467071",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2075467071"
              }
            ],
            "children": []
          },
          {
            "name": "华农JA校园大使团队",
            "url": "http://www.weibo.com/jaccscau",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jaccscau",
            "status": "listed",
            "rawText": "华农JA校园大使团队（广州）：微博",
            "segments": [
              {
                "type": "text",
                "text": "华农JA校园大使团队（广州）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/jaccscau",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jaccscau"
              }
            ],
            "children": []
          },
          {
            "name": "佛山一中JA社",
            "url": "http://www.weibo.com/foshanja",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/foshanja",
            "status": "listed",
            "rawText": "佛山一中JA社：微博",
            "segments": [
              {
                "type": "text",
                "text": "佛山一中JA社："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/foshanja",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/foshanja"
              }
            ],
            "children": []
          },
          {
            "name": "JA成都",
            "url": "http://www.weibo.com/jachengdu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jachengdu",
            "status": "listed",
            "rawText": "JA成都：微博",
            "segments": [
              {
                "type": "text",
                "text": "JA成都："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/jachengdu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jachengdu"
              }
            ],
            "children": []
          },
          {
            "name": "西南财经大学JA团队",
            "url": "http://www.weibo.com/2090200945",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2090200945",
            "status": "listed",
            "rawText": "西南财经大学JA团队：微博",
            "segments": [
              {
                "type": "text",
                "text": "西南财经大学JA团队："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/2090200945",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2090200945"
              }
            ],
            "children": []
          },
          {
            "name": "西华师大JA",
            "url": "http://www.weibo.com/2143851051",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2143851051",
            "status": "listed",
            "rawText": "西华师大JA（四川，南充）：微博",
            "segments": [
              {
                "type": "text",
                "text": "西华师大JA（四川，南充）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/2143851051",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2143851051"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "youth-2-sub-4",
        "title": "创客空间",
        "intro": [
          {
            "text": "教育向 STEM / 创客项目另见 [02-教育NGO机构目录 · 创客空间和STEM教育](./02-教育NGO机构目录.md#1161-创客空间和stem教育)",
            "segments": [
              {
                "type": "text",
                "text": "教育向 STEM / 创客项目另见 "
              },
              {
                "type": "link",
                "text": "02-教育NGO机构目录 · 创客空间和STEM教育",
                "url": "/ngo?q=创客空间",
                "archiveUrl": null
              }
            ]
          }
        ],
        "items": [
          {
            "name": "新车间",
            "url": "http://www.weibo.com/xinchejian",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/xinchejian",
            "status": "listed",
            "rawText": "新车间：微博 | 网站（上海的创客空间Hackerspace - 非盈利：提供让大家实现梦想、寻找快乐和充实自己的交流平台！）",
            "segments": [
              {
                "type": "text",
                "text": "新车间："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/xinchejian",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/xinchejian"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://xinchejian.com/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://xinchejian.com/"
              },
              {
                "type": "text",
                "text": "（上海的创客空间Hackerspace - 非盈利：提供让大家实现梦想、寻找快乐和充实自己的交流平台！）"
              }
            ],
            "children": [],
            "wechat": "新车间（XinCheJian，具体微信号未公开）"
          },
          {
            "name": "OnionCapsule",
            "url": "http://www.weibo.com/onioncapsule",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/onioncapsule",
            "status": "listed",
            "rawText": "OnionCapsule：微博（hackerspace @ HangZhou／杭州创客空间 从霸占一张桌子开始）",
            "segments": [
              {
                "type": "text",
                "text": "OnionCapsule："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/onioncapsule",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/onioncapsule"
              },
              {
                "type": "text",
                "text": "（hackerspace @ HangZhou／杭州创客空间 从霸占一张桌子开始）"
              }
            ],
            "children": []
          },
          {
            "name": "北京创客空间",
            "url": "http://www.weibo.com/bjmakerspace",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/bjmakerspace",
            "status": "listed",
            "rawText": "北京创客空间：微博",
            "segments": [
              {
                "type": "text",
                "text": "北京创客空间："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/bjmakerspace",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/bjmakerspace"
              }
            ],
            "children": [],
            "wechat": "bjmakerspace / bjmaker"
          },
          {
            "name": "柴火创客空间",
            "url": "http://www.weibo.com/chaihuomakerspace",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/chaihuomakerspace",
            "status": "listed",
            "rawText": "柴火创客空间（深圳）：微博",
            "segments": [
              {
                "type": "text",
                "text": "柴火创客空间（深圳）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/chaihuomakerspace",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/chaihuomakerspace"
              }
            ],
            "children": [],
            "wechat": "ChaiHuoMakerSpace"
          }
        ],
        "groups": []
      },
      {
        "id": "youth-2-sub-5",
        "title": "开源运动",
        "intro": [],
        "items": [
          {
            "name": "知识共享中国大陆",
            "url": "http://www.weibo.com/ccchina",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/ccchina",
            "status": "listed",
            "rawText": "知识共享中国大陆：微博",
            "segments": [
              {
                "type": "text",
                "text": "知识共享中国大陆："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/ccchina",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/ccchina"
              }
            ],
            "children": []
          },
          {
            "name": "北京Open Party",
            "url": "http://www.beijing-open-party.org/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.beijing-open-party.org/",
            "status": "listed",
            "rawText": "北京Open Party：网站",
            "segments": [
              {
                "type": "text",
                "text": "北京Open Party："
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://www.beijing-open-party.org/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.beijing-open-party.org/"
              }
            ],
            "children": []
          },
          {
            "name": "北京Linux用户组",
            "url": "http://www.beijinglug.org/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.beijinglug.org/",
            "status": "listed",
            "rawText": "北京Linux用户组：网站",
            "segments": [
              {
                "type": "text",
                "text": "北京Linux用户组："
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://www.beijinglug.org/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.beijinglug.org/"
              }
            ],
            "children": []
          },
          {
            "name": "上海Linux用户组",
            "url": "http://www.shlug.org/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.shlug.org/",
            "status": "listed",
            "rawText": "上海Linux用户组：网站",
            "segments": [
              {
                "type": "text",
                "text": "上海Linux用户组："
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://www.shlug.org/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.shlug.org/"
              }
            ],
            "children": []
          },
          {
            "name": "青岛Linux用户组",
            "url": "http://qingdaolug.org/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://qingdaolug.org/",
            "status": "listed",
            "rawText": "青岛Linux用户组：网站",
            "segments": [
              {
                "type": "text",
                "text": "青岛Linux用户组："
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://qingdaolug.org/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://qingdaolug.org/"
              }
            ],
            "children": []
          },
          {
            "name": "Linux公社",
            "url": "http://www.linuxidc.com/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.linuxidc.com/",
            "status": "listed",
            "rawText": "Linux公社：网站",
            "segments": [
              {
                "type": "text",
                "text": "Linux公社："
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://www.linuxidc.com/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.linuxidc.com/"
              }
            ],
            "children": []
          },
          {
            "name": "Ubuntu/Linux 中文社区一览表",
            "url": "http://wowubuntu.com/community.html",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://wowubuntu.com/community.html",
            "status": "listed",
            "rawText": "附：Ubuntu/Linux 中文社区一览表",
            "segments": [
              {
                "type": "text",
                "text": "附："
              },
              {
                "type": "link",
                "text": "Ubuntu/Linux 中文社区一览表",
                "url": "http://wowubuntu.com/community.html",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://wowubuntu.com/community.html"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "youth-2-sub-6",
        "title": "北京",
        "intro": [],
        "items": [
          {
            "name": "多背一公斤",
            "url": "http://weibo.com/1kgorg",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/1kgorg",
            "status": "listed",
            "rawText": "多背一公斤（1kg）：微博 | 网站",
            "segments": [
              {
                "type": "text",
                "text": "多背一公斤（1kg）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/1kgorg",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/1kgorg"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://1kg.org/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://1kg.org/"
              }
            ],
            "children": []
          },
          {
            "name": "穷游网",
            "url": "http://www.weibo.com/go2eu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/go2eu",
            "status": "listed",
            "rawText": "穷游网：微博 ｜ 官网",
            "segments": [
              {
                "type": "text",
                "text": "穷游网："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/go2eu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/go2eu"
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "官网",
                "url": "https://www.qyer.com/",
                "archiveUrl": null
              }
            ],
            "children": [],
            "wechat": "穷游网（qyer2012）"
          },
          {
            "name": "WildAid",
            "url": "http://www.weibo.com/1960155261",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/1960155261",
            "status": "listed",
            "rawText": "WildAid（野生救援）：微博 ｜ 官网",
            "segments": [
              {
                "type": "text",
                "text": "WildAid（野生救援）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/1960155261",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/1960155261"
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "官网",
                "url": "https://wildaidchina.org.cn/",
                "archiveUrl": null
              }
            ],
            "children": [],
            "wechat": "野生救援WildAid（wildaid）"
          },
          {
            "name": "讲座控",
            "url": "http://www.weibo.com/jiangzuokong",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jiangzuokong",
            "status": "listed",
            "rawText": "讲座控：微博 | 网站 | 特色项目： CrazyU控友青年提升计划（北京）",
            "segments": [
              {
                "type": "text",
                "text": "讲座控："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/jiangzuokong",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jiangzuokong"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://jiangzuokong.com/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://jiangzuokong.com/"
              },
              {
                "type": "text",
                "text": " | 特色项目： "
              },
              {
                "type": "link",
                "text": "CrazyU控友青年提升计划",
                "url": "http://crazyu.sinaapp.com/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://crazyu.sinaapp.com/"
              },
              {
                "type": "text",
                "text": "（北京）"
              }
            ],
            "children": [],
            "wechat": "jiangzuokong（讲座控）"
          },
          {
            "name": "黄油青年会议",
            "url": "http://www.openyouthology.com/Youth_Conference_In_People.aspx",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.openyouthology.com/Youth_Conference_In_People.aspx",
            "status": "listed",
            "rawText": "黄油青年会议：网站",
            "segments": [
              {
                "type": "text",
                "text": "黄油青年会议："
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://www.openyouthology.com/Youth_Conference_In_People.aspx",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.openyouthology.com/Youth_Conference_In_People.aspx"
              }
            ],
            "children": [],
            "wechat": "青年志Youthology（openyouthology001）（依托）"
          },
          {
            "name": "TopUCollege学院",
            "url": "http://www.weibo.com/2346631713",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2346631713",
            "status": "listed",
            "rawText": "TopU： TopUCollege学院| TheTAProject | TopU聂爱军——通识教育",
            "segments": [
              {
                "type": "text",
                "text": "TopU： "
              },
              {
                "type": "link",
                "text": "TopUCollege学院",
                "url": "http://www.weibo.com/2346631713",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2346631713"
              },
              {
                "type": "text",
                "text": "| "
              },
              {
                "type": "link",
                "text": "TheTAProject",
                "url": "http://www.weibo.com/thetaproject",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/thetaproject"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "TopU聂爱军",
                "url": "http://www.weibo.com/1960478272",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/1960478272"
              },
              {
                "type": "text",
                "text": "——通识教育"
              }
            ],
            "children": []
          },
          {
            "name": "千村计划",
            "url": "http://www.weibo.com/1651908134",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/1651908134",
            "status": "listed",
            "rawText": "千村计划：微博",
            "segments": [
              {
                "type": "text",
                "text": "千村计划："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/1651908134",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/1651908134"
              }
            ],
            "children": []
          },
          {
            "name": "CNature",
            "url": "http://www.weibo.com/cnature",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/cnature",
            "status": "listed",
            "rawText": "CNature：微博",
            "segments": [
              {
                "type": "text",
                "text": "CNature："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/cnature",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/cnature"
              }
            ],
            "children": []
          },
          {
            "name": "国际青年绿色公益行动",
            "url": "http://www.weibo.com/greenpowernow",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/greenpowernow",
            "status": "listed",
            "rawText": "国际青年绿色公益行动：微博",
            "segments": [
              {
                "type": "text",
                "text": "国际青年绿色公益行动："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/greenpowernow",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/greenpowernow"
              }
            ],
            "children": []
          },
          {
            "name": "中国青年在南极",
            "url": "http://antarcticachina.blog.sohu.com/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://antarcticachina.blog.sohu.com/",
            "status": "listed",
            "rawText": "中国青年在南极：博客（疑似一个机构下的几个项目？）",
            "segments": [
              {
                "type": "text",
                "text": "中国青年在南极："
              },
              {
                "type": "link",
                "text": "博客",
                "url": "http://antarcticachina.blog.sohu.com/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://antarcticachina.blog.sohu.com/"
              },
              {
                "type": "text",
                "text": "（疑似一个机构下的几个项目？）"
              }
            ],
            "children": [
              {
                "name": "等候一张路线图",
                "url": "http://cop13cngo.blog.sohu.com/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://cop13cngo.blog.sohu.com/",
                "status": "listed",
                "rawText": "等候一张路线图：博客",
                "segments": [
                  {
                    "type": "text",
                    "text": "等候一张路线图："
                  },
                  {
                    "type": "link",
                    "text": "博客",
                    "url": "http://cop13cngo.blog.sohu.com/",
                    "archiveUrl": "https://web.archive.org/web/20190613153511/http://cop13cngo.blog.sohu.com/"
                  }
                ],
                "children": []
              },
              {
                "name": "通往哥本哈根",
                "url": "http://roadtokobenhavn.blog.sohu.com/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://roadtokobenhavn.blog.sohu.com/",
                "status": "listed",
                "rawText": "通往哥本哈根：博客",
                "segments": [
                  {
                    "type": "text",
                    "text": "通往哥本哈根："
                  },
                  {
                    "type": "link",
                    "text": "博客",
                    "url": "http://roadtokobenhavn.blog.sohu.com/",
                    "archiveUrl": "https://web.archive.org/web/20190613153511/http://roadtokobenhavn.blog.sohu.com/"
                  }
                ],
                "children": []
              }
            ]
          },
          {
            "name": "小毛驴市民农园",
            "url": "http://weibo.com/n/%E5%B0%8F%E6%AF%9B%E9%A9%B4%E5%B8%82%E6%B0%91%E5%86%9C%E5%9B%AD",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/n/%E5%B0%8F%E6%AF%9B%E9%A9%B4%E5%B8%82%E6%B0%91%E5%86%9C%E5%9B%AD",
            "status": "listed",
            "rawText": "小毛驴市民农园：微博 | 网站",
            "segments": [
              {
                "type": "text",
                "text": "小毛驴市民农园："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/n/%E5%B0%8F%E6%AF%9B%E9%A9%B4%E5%B8%82%E6%B0%91%E5%86%9C%E5%9B%AD",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/n/%E5%B0%8F%E6%AF%9B%E9%A9%B4%E5%B8%82%E6%B0%91%E5%86%9C%E5%9B%AD"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://www.littledonkeyfarm.com/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.littledonkeyfarm.com/"
              }
            ],
            "children": [],
            "wechat": "小毛驴市民农园"
          },
          {
            "name": "农民合作组织推广网络",
            "url": "http://www.weibo.com/hzswangluo",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/hzswangluo",
            "status": "listed",
            "rawText": "农民合作组织推广网络：微博",
            "segments": [
              {
                "type": "text",
                "text": "农民合作组织推广网络："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/hzswangluo",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/hzswangluo"
              }
            ],
            "children": []
          },
          {
            "name": "北京有机农夫市集",
            "url": "http://www.weibo.com/farmersmarketbj",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/farmersmarketbj",
            "status": "listed",
            "rawText": "北京有机农夫市集：微博 ｜ 机构介绍",
            "segments": [
              {
                "type": "text",
                "text": "北京有机农夫市集："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/farmersmarketbj",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/farmersmarketbj"
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "机构介绍",
                "url": "https://www.chinadevelopmentbrief.org.cn/news/detail/11075.html",
                "archiveUrl": null
              }
            ],
            "children": [],
            "wechat": "北京有机农夫市集"
          },
          {
            "name": "北京国仁绿色联盟",
            "url": "http://www.weibo.com/grlslm",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/grlslm",
            "status": "listed",
            "rawText": "北京国仁绿色联盟：微博",
            "segments": [
              {
                "type": "text",
                "text": "北京国仁绿色联盟："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/grlslm",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/grlslm"
              }
            ],
            "children": []
          },
          {
            "name": "农家女官方微博",
            "url": "http://www.weibo.com/nongjianv",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/nongjianv",
            "status": "listed",
            "rawText": "农家女官方微博：微博",
            "segments": [
              {
                "type": "text",
                "text": "农家女官方微博："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/nongjianv",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/nongjianv"
              }
            ],
            "children": []
          },
          {
            "name": "创科汇YouthChina",
            "url": "http://www.youthchina.org/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.youthchina.org/",
            "status": "listed",
            "rawText": "创科汇YouthChina",
            "segments": [
              {
                "type": "link",
                "text": "创科汇YouthChina",
                "url": "http://www.youthchina.org/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.youthchina.org/"
              }
            ],
            "children": []
          },
          {
            "name": "农民之子文化发展中心",
            "url": "http://www.weibo.com/1876901775",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/1876901775",
            "status": "listed",
            "rawText": "农民之子文化发展中心：微博 ｜ 北京市园林绿化局机构介绍",
            "segments": [
              {
                "type": "text",
                "text": "农民之子文化发展中心："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/1876901775",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/1876901775"
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "北京市园林绿化局机构介绍",
                "url": "https://yllhj.beijing.gov.cn/ztxx/kpjd/202401/t20240104_3526028.shtml",
                "archiveUrl": null
              }
            ],
            "children": [],
            "wechat": "燕山学堂"
          },
          {
            "name": "CMC打工子弟爱心会",
            "url": "http://www.weibo.com/cmcchina",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/cmcchina",
            "status": "listed",
            "rawText": "CMC打工子弟爱心会：微博",
            "segments": [
              {
                "type": "text",
                "text": "CMC打工子弟爱心会："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/cmcchina",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/cmcchina"
              }
            ],
            "children": []
          },
          {
            "name": "LEAD阳光",
            "url": "http://www.weibo.com/ygclub",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/ygclub",
            "status": "listed",
            "rawText": "LEAD阳光：微博",
            "segments": [
              {
                "type": "text",
                "text": "LEAD阳光："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/ygclub",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/ygclub"
              }
            ],
            "children": [],
            "wechat": "北京（LEAD）阳光志愿者"
          },
          {
            "name": "大未青年",
            "url": "http://www.weibo.com/bigappetite",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/bigappetite",
            "status": "listed",
            "rawText": "大未青年（Big Appetite Network）：微博 | 大未青年公益资讯 （解救大龄青年，及公益资讯）",
            "segments": [
              {
                "type": "text",
                "text": "大未青年（Big Appetite Network）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/bigappetite",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/bigappetite"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "大未青年公益资讯",
                "url": "http://xiaozu.renren.com/xiaozu/194823/thread/335326867",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://xiaozu.renren.com/xiaozu/194823/thread/335326867"
              },
              {
                "type": "text",
                "text": " （解救大龄青年，及公益资讯）"
              }
            ],
            "children": []
          },
          {
            "name": "嘉愿iVolunt",
            "url": "http://www.weibo.com/jiayuanvoluntas",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jiayuanvoluntas",
            "status": "listed",
            "rawText": "嘉愿iVolunt：微博",
            "segments": [
              {
                "type": "text",
                "text": "嘉愿iVolunt："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/jiayuanvoluntas",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jiayuanvoluntas"
              }
            ],
            "children": []
          },
          {
            "name": "掌上友成新公益大学",
            "url": "http://www.weibo.com/ycuonline",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/ycuonline",
            "status": "listed",
            "rawText": "掌上友成新公益大学：微博",
            "segments": [
              {
                "type": "text",
                "text": "掌上友成新公益大学："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/ycuonline",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/ycuonline"
              }
            ],
            "children": []
          },
          {
            "name": "大学生黑苹果",
            "url": "http://www.weibo.com/iamablackapple",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/iamablackapple",
            "status": "listed",
            "rawText": "大学生黑苹果：微博",
            "segments": [
              {
                "type": "text",
                "text": "大学生黑苹果："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/iamablackapple",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/iamablackapple"
              }
            ],
            "children": [],
            "wechat": "黑苹果青年 / 各高校黑苹果社团号（体系）"
          },
          {
            "name": "蒲公英大学生社会实践",
            "url": "http://www.weibo.com/pugongyingyanne",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/pugongyingyanne",
            "status": "listed",
            "rawText": "蒲公英大学生社会实践：微博",
            "segments": [
              {
                "type": "text",
                "text": "蒲公英大学生社会实践："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/pugongyingyanne",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/pugongyingyanne"
              }
            ],
            "children": []
          },
          {
            "name": "IJoin社会创新实践",
            "url": "http://www.weibo.com/ijoin2011",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/ijoin2011",
            "status": "listed",
            "rawText": "IJoin社会创新实践：微博",
            "segments": [
              {
                "type": "text",
                "text": "IJoin社会创新实践："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/ijoin2011",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/ijoin2011"
              }
            ],
            "children": []
          },
          {
            "name": "豆瓣小站",
            "url": "http://site.douban.com/onewaystreet/room/30669/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://site.douban.com/onewaystreet/room/30669/",
            "status": "listed",
            "rawText": "单向街沙龙：豆瓣小站 | 单向街图书馆（书店）",
            "segments": [
              {
                "type": "text",
                "text": "单向街沙龙："
              },
              {
                "type": "link",
                "text": "豆瓣小站",
                "url": "http://site.douban.com/onewaystreet/room/30669/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://site.douban.com/onewaystreet/room/30669/"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "单向街图书馆（书店）",
                "url": "http://www.onewaystreet.cn/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.onewaystreet.cn/"
              }
            ],
            "children": [],
            "wechat": "单向街书店（onewaystreet2013）、单读（dandureading）、单向空间OWSPACE（onewayclub）"
          },
          {
            "name": "奇遇花园咖啡馆",
            "url": "http://www.weibo.com/n/%E5%A5%87%E9%81%87%E8%8A%B1%E5%9B%AD",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/n/%E5%A5%87%E9%81%87%E8%8A%B1%E5%9B%AD",
            "status": "listed",
            "rawText": "奇遇花园咖啡馆：微博 | 网站（北京公益人经常去的一个咖啡馆）",
            "segments": [
              {
                "type": "text",
                "text": "奇遇花园咖啡馆："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/n/%E5%A5%87%E9%81%87%E8%8A%B1%E5%9B%AD",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/n/%E5%A5%87%E9%81%87%E8%8A%B1%E5%9B%AD"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://storygarden.me/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://storygarden.me/"
              },
              {
                "type": "text",
                "text": "（北京公益人经常去的一个咖啡馆）"
              }
            ],
            "children": []
          },
          {
            "name": "文治Lab",
            "url": "http://www.weibo.com/wenzhilab",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/wenzhilab",
            "status": "listed",
            "rawText": "文治Lab：微博",
            "segments": [
              {
                "type": "text",
                "text": "文治Lab："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/wenzhilab",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/wenzhilab"
              }
            ],
            "children": []
          },
          {
            "name": "创想计划",
            "url": "http://www.weibo.com/creatorsproject",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/creatorsproject",
            "status": "listed",
            "rawText": "创想计划（Creatorsproject）：微博 | 网站（一个长期持续性的创意项目，旨在支持先锋艺术家，通过科技和互动媒体帮助他们展示其作品和创意灵感。Intel和Vice合作的项目）",
            "segments": [
              {
                "type": "text",
                "text": "创想计划（Creatorsproject）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/creatorsproject",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/creatorsproject"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://www.creatorsproject.cn/blog",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.creatorsproject.cn/blog"
              },
              {
                "type": "text",
                "text": "（一个长期持续性的创意项目，旨在支持先锋艺术家，通过科技和互动媒体帮助他们展示其作品和创意灵感。Intel和Vice合作的项目）"
              }
            ],
            "children": [],
            "wechat": "创想计划（tcpvice / Tcpvice）"
          },
          {
            "name": "豆瓣小站",
            "url": "http://site.douban.com/ucca/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://site.douban.com/ucca/",
            "status": "listed",
            "rawText": "尤伦斯当代艺术中心：豆瓣小站 | 网站（一座非营利的综合艺术中心，由收藏家尤伦斯夫妇出资建造，2007年11月正式开幕。艺术中心推出包括全球知名和年轻艺术家的展览，致力于打造一个通过教育、研究项目分享当代艺术体验的平台。） ｜ UCCA官网",
            "segments": [
              {
                "type": "text",
                "text": "尤伦斯当代艺术中心："
              },
              {
                "type": "link",
                "text": "豆瓣小站",
                "url": "http://site.douban.com/ucca/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://site.douban.com/ucca/"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://www.ucca.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.ucca.org.cn/"
              },
              {
                "type": "text",
                "text": "（一座非营利的综合艺术中心，由收藏家尤伦斯夫妇出资建造，2007年11月正式开幕。艺术中心推出包括全球知名和年轻艺术家的展览，致力于打造一个通过教育、研究项目分享当代艺术体验的平台。） ｜ "
              },
              {
                "type": "link",
                "text": "UCCA官网",
                "url": "https://ucca.org.cn/about/",
                "archiveUrl": null
              }
            ],
            "children": [],
            "wechat": "UCCA尤伦斯当代艺术中心"
          },
          {
            "name": "NOTCH",
            "url": "http://www.weibo.com/notch",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/notch",
            "status": "listed",
            "rawText": "NOTCH（艺术节）：微博",
            "segments": [
              {
                "type": "text",
                "text": "NOTCH（艺术节）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/notch",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/notch"
              }
            ],
            "children": []
          },
          {
            "name": "leewiART",
            "url": "http://www.weibo.com/leewiart",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/leewiart",
            "status": "listed",
            "rawText": "leewiART（艺 术社区）：微博 | 网站（leewiART 乐艺 数字图形(CG)艺术社区是数字图形艺术家们作品展示、沟通与成长的中文网络平台）",
            "segments": [
              {
                "type": "text",
                "text": "leewiART（艺 术社区）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/leewiart",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/leewiart"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://www.leewiart.com/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.leewiart.com/"
              },
              {
                "type": "text",
                "text": "（leewiART 乐艺 数字图形(CG)艺术社区是数字图形艺术家们作品展示、沟通与成长的中文网络平台）"
              }
            ],
            "children": [],
            "wechat": "乐艺ArtPage（原 leewiART）"
          },
          {
            "name": "IAC艺术志愿者组织",
            "url": "http://www.weibo.com/iacvolunteer",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/iacvolunteer",
            "status": "listed",
            "rawText": "IAC艺术志愿者组织：微博",
            "segments": [
              {
                "type": "text",
                "text": "IAC艺术志愿者组织："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/iacvolunteer",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/iacvolunteer"
              }
            ],
            "children": []
          },
          {
            "name": "E 惠社",
            "url": "http://www.weibo.com/ecauses",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/ecauses",
            "status": "listed",
            "rawText": "E 惠社：微博 | 网站（专注于非营利领域互联网应用 致力于1、帮助非营利机构提升互联网应用 2、帮助IT人员提供志愿服务 3、关注互联网公司的CSR创新）",
            "segments": [
              {
                "type": "text",
                "text": "E 惠社："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/ecauses",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/ecauses"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://www.ecauses.org/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.ecauses.org/"
              },
              {
                "type": "text",
                "text": "（专注于非营利领域互联网应用 致力于1、帮助非营利机构提升互联网应用 2、帮助IT人员提供志愿服务 3、关注互联网公司的CSR创新）"
              }
            ],
            "children": []
          },
          {
            "name": "UCDChina",
            "url": "http://www.weibo.com/ucdchina",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/ucdchina",
            "status": "listed",
            "rawText": "UCDChina：微博（知名设计社区网站） ｜ 官网 ｜ UCD书友会介绍",
            "segments": [
              {
                "type": "text",
                "text": "UCDChina："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/ucdchina",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/ucdchina"
              },
              {
                "type": "text",
                "text": "（知名设计社区网站） ｜ "
              },
              {
                "type": "link",
                "text": "官网",
                "url": "https://ucdchina.com/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "UCD书友会介绍",
                "url": "https://ucdchina.com/club/about/",
                "archiveUrl": null
              }
            ],
            "children": [],
            "wechat": "UCDChina（名称未明确）"
          },
          {
            "name": "InfoQ",
            "url": "http://www.weibo.com/infoqchina",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/infoqchina",
            "status": "listed",
            "rawText": "InfoQ：微博（时刻关注企业软件开发领域的变化与创新，包括Java、.NET、SOA、敏捷、架构、运维、Ruby等领域） ｜ 官网 ｜ 官方账号页（微信公众号 ID：infoqchina）",
            "segments": [
              {
                "type": "text",
                "text": "InfoQ："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/infoqchina",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/infoqchina"
              },
              {
                "type": "text",
                "text": "（时刻关注企业软件开发领域的变化与创新，包括Java、.NET、SOA、敏捷、架构、运维、Ruby等领域） ｜ "
              },
              {
                "type": "link",
                "text": "官网",
                "url": "https://www.infoq.cn/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "官方账号页",
                "url": "https://www.infoq.cn/official/account",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（微信公众号 ID：infoqchina）"
              }
            ],
            "children": [],
            "wechat": "infoqchina"
          },
          {
            "name": "HTML5研究小组",
            "url": "http://www.weibo.com/mhtml5",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/mhtml5",
            "status": "listed",
            "rawText": "HTML5研究小组：微博",
            "segments": [
              {
                "type": "text",
                "text": "HTML5研究小组："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/mhtml5",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/mhtml5"
              }
            ],
            "children": []
          },
          {
            "name": "TechWeb",
            "url": "http://www.weibo.com/techweb",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/techweb",
            "status": "listed",
            "rawText": "TechWeb： 微博 | 网站（提供权威最新鲜的IT业界新闻，IT技术，科技专题，业界社区，技术社区，极客社区，游戏社区 ！新媒体、新技术、新商业互动交流平台！）",
            "segments": [
              {
                "type": "text",
                "text": "TechWeb： "
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/techweb",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/techweb"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://techweb.com.cn/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://techweb.com.cn/"
              },
              {
                "type": "text",
                "text": "（提供权威最新鲜的IT业界新闻，IT技术，科技专题，业界社区，技术社区，极客社区，游戏社区 ！新媒体、新技术、新商业互动交流平台！）"
              }
            ],
            "children": [],
            "wechat": "TechWeb"
          },
          {
            "name": "南都公益基金会",
            "url": "http://www.weibo.com/naradafoundation",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/naradafoundation",
            "status": "listed",
            "rawText": "南都公益基金会：微博 ｜ 官网",
            "segments": [
              {
                "type": "text",
                "text": "南都公益基金会："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/naradafoundation",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/naradafoundation"
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "官网",
                "url": "https://nandufoundation.org/",
                "archiveUrl": null
              }
            ],
            "children": [],
            "wechat": "narada_foundation"
          },
          {
            "name": "社会企业家",
            "url": "http://www.weibo.com/sfse",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/sfse",
            "status": "listed",
            "rawText": "社会企业家：微博",
            "segments": [
              {
                "type": "text",
                "text": "社会企业家："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/sfse",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/sfse"
              }
            ],
            "children": [],
            "wechat": "shehuiqiyejia（社会企业家）"
          },
          {
            "name": "INNOGOOD创益家",
            "url": "http://www.weibo.com/innogood",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/innogood",
            "status": "listed",
            "rawText": "INNOGOOD创益家：微博 | 博客（关乎社会企业及社会创新, Innovation for Good ）",
            "segments": [
              {
                "type": "text",
                "text": "INNOGOOD创益家："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/innogood",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/innogood"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "博客",
                "url": "http://blog.innogood.com/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://blog.innogood.com/"
              },
              {
                "type": "text",
                "text": "（关乎社会企业及社会创新, Innovation for Good ）"
              }
            ],
            "children": []
          },
          {
            "name": "倍能中心",
            "url": "http://www.weibo.com/2105388861",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2105388861",
            "status": "listed",
            "rawText": "倍能中心：微博（组织能力建设和组织评估专家） ｜ 中国发展简报机构介绍",
            "segments": [
              {
                "type": "text",
                "text": "倍能中心："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/2105388861",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2105388861"
              },
              {
                "type": "text",
                "text": "（组织能力建设和组织评估专家） ｜ "
              },
              {
                "type": "link",
                "text": "中国发展简报机构介绍",
                "url": "https://www.chinadevelopmentbrief.org.cn/poster/institution.html?id=2247",
                "archiveUrl": null
              }
            ],
            "children": [],
            "wechat": "倍能中心订阅号；北京倍能支持平台服务号"
          },
          {
            "name": "师大壹基金公益研究院",
            "url": "http://www.weibo.com/1809288927",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/1809288927",
            "status": "listed",
            "rawText": "师大壹基金公益研究院：微博",
            "segments": [
              {
                "type": "text",
                "text": "师大壹基金公益研究院："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/1809288927",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/1809288927"
              }
            ],
            "children": []
          },
          {
            "name": "微软创新杯",
            "url": "http://www.weibo.com/imaginecup",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/imaginecup",
            "status": "listed",
            "rawText": "微软创新杯：微博",
            "segments": [
              {
                "type": "text",
                "text": "微软创新杯："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/imaginecup",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/imaginecup"
              }
            ],
            "children": [],
            "wechat": "微软学生汇（发布微软创新杯内容）（依托）"
          },
          {
            "name": "北京创业周末",
            "url": "http://www.weibo.com/startupweekendbj",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/startupweekendbj",
            "status": "listed",
            "rawText": "北京创业周末：微博 ｜ 创业周末活动页（2019）",
            "segments": [
              {
                "type": "text",
                "text": "北京创业周末："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/startupweekendbj",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/startupweekendbj"
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "创业周末活动页（2019）",
                "url": "https://app.glueup.cn/en/event/startup-weekend-beijing-21527/",
                "archiveUrl": null
              }
            ],
            "children": []
          },
          {
            "name": "车库咖啡",
            "url": "http://www.weibo.com/chekucafe",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/chekucafe",
            "status": "listed",
            "rawText": "车库咖啡：微博（创投俱乐部）",
            "segments": [
              {
                "type": "text",
                "text": "车库咖啡："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/chekucafe",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/chekucafe"
              },
              {
                "type": "text",
                "text": "（创投俱乐部）"
              }
            ],
            "children": [],
            "wechat": "车库咖啡订阅号及各地方号"
          },
          {
            "name": "Tech2IPO",
            "url": "http://www.weibo.com/tech2ipo",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/tech2ipo",
            "status": "listed",
            "rawText": "Tech2IPO： 微博（Tech2IPO欢迎广大创业者、投资机构/个人关注和支持。旗下创业项目和投资人对接活动Startup Engine，投融资对接私密社区AngelCrunch.com）",
            "segments": [
              {
                "type": "text",
                "text": "Tech2IPO： "
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/tech2ipo",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/tech2ipo"
              },
              {
                "type": "text",
                "text": "（Tech2IPO欢迎广大创业者、投资机构/个人关注和支持。旗下创业项目和投资人对接活动Startup Engine，投融资对接私密社区AngelCrunch.com）"
              }
            ],
            "children": []
          },
          {
            "name": "17Startup",
            "url": "http://www.weibo.com/17startup",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/17startup",
            "status": "listed",
            "rawText": "17Startup： 微博 | 网站（17Startup是一个高科技领域初创公司数据库及产品点评社区。QQ群：172126491，欢迎大家加入交流互动。）",
            "segments": [
              {
                "type": "text",
                "text": "17Startup： "
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/17startup",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/17startup"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://17startup.com/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://17startup.com/"
              },
              {
                "type": "text",
                "text": "（17Startup是一个高科技领域初创公司数据库及产品点评社区。QQ群：172126491，欢迎大家加入交流互动。）"
              }
            ],
            "children": []
          },
          {
            "name": "犀牛人青年会",
            "url": "http://www.weibo.com/rhinoer",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/rhinoer",
            "status": "listed",
            "rawText": "犀牛人青年会：微博（？）",
            "segments": [
              {
                "type": "text",
                "text": "犀牛人青年会："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/rhinoer",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/rhinoer"
              },
              {
                "type": "text",
                "text": "（？）"
              }
            ],
            "children": []
          },
          {
            "name": "中外对话",
            "url": "http://www.weibo.com/chinadialogue",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/chinadialogue",
            "status": "listed",
            "rawText": "中外对话：微博",
            "segments": [
              {
                "type": "text",
                "text": "中外对话："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/chinadialogue",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/chinadialogue"
              }
            ],
            "children": [],
            "wechat": "中外对话（具体微信号未公开）"
          },
          {
            "name": "大学生周刊",
            "url": "http://www.weibo.com/studentweekly",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/studentweekly",
            "status": "listed",
            "rawText": "大学生周刊：微博",
            "segments": [
              {
                "type": "text",
                "text": "大学生周刊："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/studentweekly",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/studentweekly"
              }
            ],
            "children": []
          },
          {
            "name": "中国大学生在线",
            "url": "http://www.weibo.com/univs",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/univs",
            "status": "listed",
            "rawText": "中国大学生在线：微博 ｜ 教育部主管主办网站",
            "segments": [
              {
                "type": "text",
                "text": "中国大学生在线："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/univs",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/univs"
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "教育部主管主办网站",
                "url": "https://dxs.moe.gov.cn/zx/dblj/gywm/",
                "archiveUrl": null
              }
            ],
            "children": [],
            "wechat": "中国大学生在线"
          },
          {
            "name": "大学生励志网",
            "url": "http://www.weibo.com/ggdxc",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/ggdxc",
            "status": "listed",
            "rawText": "大学生励志网：微博",
            "segments": [
              {
                "type": "text",
                "text": "大学生励志网："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/ggdxc",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/ggdxc"
              }
            ],
            "children": []
          },
          {
            "name": "大学生活汇",
            "url": "http://www.weibo.com/1236366403",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/1236366403",
            "status": "listed",
            "rawText": "大学生活汇：微博（大学生活形形色色，既有苦涩，又有甜蜜。但不管怎样，她总是我们一段美好的回忆）",
            "segments": [
              {
                "type": "text",
                "text": "大学生活汇："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/1236366403",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/1236366403"
              },
              {
                "type": "text",
                "text": "（大学生活形形色色，既有苦涩，又有甜蜜。但不管怎样，她总是我们一段美好的回忆）"
              }
            ],
            "children": []
          },
          {
            "name": "围观大学",
            "url": "http://www.weibo.com/weiguandaxue",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/weiguandaxue",
            "status": "listed",
            "rawText": "围观大学：微博（围观改变大学生活！欢迎各种合作，私信联系）",
            "segments": [
              {
                "type": "text",
                "text": "围观大学："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/weiguandaxue",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/weiguandaxue"
              },
              {
                "type": "text",
                "text": "（围观改变大学生活！欢迎各种合作，私信联系）"
              }
            ],
            "children": []
          },
          {
            "name": "706青年空间",
            "url": "https://www.706er.com/",
            "archiveUrl": null,
            "status": "listed",
            "rawText": "706青年空间：官网 ｜ 关于706",
            "segments": [
              {
                "type": "text",
                "text": "706青年空间："
              },
              {
                "type": "link",
                "text": "官网",
                "url": "https://www.706er.com/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "关于706",
                "url": "https://www.706er.com/about",
                "archiveUrl": null
              }
            ],
            "children": [],
            "wechat": "706青年空间（微信号待核实）（2012.02 由 12 位清华、北大等高校青年筹资租下北京海淀区五道口华清嘉园 15 号楼 706 室创办，国内第一家青年空间，半营利半公益自组织；2020.03 北京本部清退后转向分布式自组织，至 2025 年发展出约 40 个节点；2025.11.01 北京节点在沉寂 7 年后重启，首个据点为通州 706，2026 年已有 2 个城市据点、每周 1–3 场活动、9 个社群群聊与约 4000 名成员；2026 年 706 上海青年空间亦在延安西路 1358 号迎龙大厦重启，扩至约 1000㎡，含咖啡、图书馆、办公、活动与住宿；成都、广州、大理等在地社群持续活跃）`[2026-12-25 补录，依据微信公众号文章更新]`"
          }
        ],
        "groups": []
      },
      {
        "id": "youth-2-sub-7",
        "title": "上海",
        "intro": [],
        "items": [
          {
            "name": "雷励中国",
            "url": "http://www.weibo.com/raleighcn",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/raleighcn",
            "status": "listed",
            "rawText": "雷励中国：微博 | 博客 | 雷励青年公益发展中心（青年远征）",
            "segments": [
              {
                "type": "text",
                "text": "雷励中国："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/raleighcn",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/raleighcn"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "博客",
                "url": "http://blog.sina.com.cn/raleighchina",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://blog.sina.com.cn/raleighchina"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "雷励青年公益发展中心",
                "url": "http://www.raleigh.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.raleigh.org.cn/"
              },
              {
                "type": "text",
                "text": "（青年远征）"
              }
            ],
            "children": [],
            "wechat": "Raleighcn / 雷励公益"
          },
          {
            "name": "休学辞职去旅行",
            "url": "http://www.weibo.com/youth26",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/youth26",
            "status": "listed",
            "rawText": "休学辞职去旅行：微博",
            "segments": [
              {
                "type": "text",
                "text": "休学辞职去旅行："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/youth26",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/youth26"
              }
            ],
            "children": [],
            "wechat": "wx_youth26"
          },
          {
            "name": "我可比",
            "url": "http://www.weibo.com/wecancompete",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/wecancompete",
            "status": "listed",
            "rawText": "我可比：微博",
            "segments": [
              {
                "type": "text",
                "text": "我可比："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/wecancompete",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/wecancompete"
              }
            ],
            "children": []
          },
          {
            "name": "翼计划",
            "url": "http://www.weibo.com/ouryijihua",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/ouryijihua",
            "status": "listed",
            "rawText": "翼计划：微博——大学生职业发展公益行动",
            "segments": [
              {
                "type": "text",
                "text": "翼计划："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/ouryijihua",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/ouryijihua"
              },
              {
                "type": "text",
                "text": "——大学生职业发展公益行动"
              }
            ],
            "children": []
          },
          {
            "name": "全球创业周中国站",
            "url": "http://www.weibo.com/eweekchina",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/eweekchina",
            "status": "listed",
            "rawText": "全球创业周中国站：微博",
            "segments": [
              {
                "type": "text",
                "text": "全球创业周中国站："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/eweekchina",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/eweekchina"
              }
            ],
            "children": [],
            "wechat": "全球创业周 / 创业基金会"
          },
          {
            "name": "上海交通大学俱乐部",
            "url": "http://www.weibo.com/jiaotongdaxueclub",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jiaotongdaxueclub",
            "status": "listed",
            "rawText": "上海交通大学俱乐部：微博",
            "segments": [
              {
                "type": "text",
                "text": "上海交通大学俱乐部："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/jiaotongdaxueclub",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jiaotongdaxueclub"
              }
            ],
            "children": []
          },
          {
            "name": "上海交通大学BBS",
            "url": "http://www.weibo.com/sjtubbs",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/sjtubbs",
            "status": "listed",
            "rawText": "上海交通大学BBS：微博",
            "segments": [
              {
                "type": "text",
                "text": "上海交通大学BBS："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/sjtubbs",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/sjtubbs"
              }
            ],
            "children": []
          },
          {
            "name": "应届生求职网",
            "url": "http://www.weibo.com/yjsqzw",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/yjsqzw",
            "status": "listed",
            "rawText": "应届生求职网（上海）：微博",
            "segments": [
              {
                "type": "text",
                "text": "应届生求职网（上海）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/yjsqzw",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/yjsqzw"
              }
            ],
            "children": [],
            "wechat": "yingjiesheng / 应届生求职网"
          }
        ],
        "groups": []
      },
      {
        "id": "youth-2-sub-8",
        "title": "杭州",
        "intro": [],
        "items": [
          {
            "name": "杭州亚洲青年电影节",
            "url": "http://www.weibo.com/haff",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/haff",
            "status": "listed",
            "rawText": "杭州亚洲青年电影节：微博",
            "segments": [
              {
                "type": "text",
                "text": "杭州亚洲青年电影节："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/haff",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/haff"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "youth-2-sub-9",
        "title": "广州/广东",
        "intro": [],
        "items": [
          {
            "name": "OpenYUE_ 开悦网",
            "url": "http://www.weibo.com/2239291881",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2239291881",
            "status": "listed",
            "rawText": "OpenYUE_ 开悦网：微博 | 网站（YUE使命：“优质资源，平等机会”，整合资源，广泛传播，以弥补不同大学学生，因资源差异而造成的知识鸿沟和机会鸿沟。）",
            "segments": [
              {
                "type": "text",
                "text": "OpenYUE_ 开悦网："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/2239291881",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2239291881"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://blog.sina.com.cn/u/2239291881",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://blog.sina.com.cn/u/2239291881"
              },
              {
                "type": "text",
                "text": "（YUE使命：“优质资源，平等机会”，整合资源，广泛传播，以弥补不同大学学生，因资源差异而造成的知识鸿沟和机会鸿沟。）"
              }
            ],
            "children": []
          },
          {
            "name": "BottleDream",
            "url": "http://www.weibo.com/bottledreamcom",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/bottledreamcom",
            "status": "listed",
            "rawText": "BottleDream： 微博 | 网站（BottleDream是一个关注梦想者、社会创新、公益创新、社会化设计的网站。我们乐于传播正面能量，与大家一起勇敢地打开梦想的瓶子！）",
            "segments": [
              {
                "type": "text",
                "text": "BottleDream： "
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/bottledreamcom",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/bottledreamcom"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://www.bottledream.com",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（BottleDream是一个关注梦想者、社会创新、公益创新、社会化设计的网站。我们乐于传播正面能量，与大家一起勇敢地打开梦想的瓶子！）"
              }
            ],
            "children": [],
            "wechat": "BottleDream"
          },
          {
            "name": "珠三角技术沙龙",
            "url": "http://www.weibo.com/techparty",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/techparty",
            "status": "listed",
            "rawText": "珠三角技术沙龙：微博",
            "segments": [
              {
                "type": "text",
                "text": "珠三角技术沙龙："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/techparty",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/techparty"
              }
            ],
            "children": [],
            "wechat": "techparty / TechParty"
          },
          {
            "name": "Wiser-U中国",
            "url": "http://www.weibo.com/cnwiseru",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/cnwiseru",
            "status": "listed",
            "rawText": "Wiser-U中国：微博（加速释放你的创造力 Wiser-U交流群67841551）",
            "segments": [
              {
                "type": "text",
                "text": "Wiser-U中国："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/cnwiseru",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/cnwiseru"
              },
              {
                "type": "text",
                "text": "（加速释放你的创造力 Wiser-U交流群67841551）"
              }
            ],
            "children": []
          },
          {
            "name": "木棉剧团",
            "url": "http://www.weibo.com/gzkapok",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/gzkapok",
            "status": "listed",
            "rawText": "木棉剧团：微博 | 博客（中国内地首个一人一故事剧团，致力推广应用戏剧及以艺术方式参与社会服务及社会发展的公益团体。通过“一人一故事”、“论坛剧场”等形式进行服务。）",
            "segments": [
              {
                "type": "text",
                "text": "木棉剧团："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/gzkapok",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/gzkapok"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "博客",
                "url": "http://blog.sina.com.cn/gzkapok",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://blog.sina.com.cn/gzkapok"
              },
              {
                "type": "text",
                "text": "（中国内地首个一人一故事剧团，致力推广应用戏剧及以艺术方式参与社会服务及社会发展的公益团体。通过“一人一故事”、“论坛剧场”等形式进行服务。）"
              }
            ],
            "children": [],
            "wechat": "gzmmjt"
          },
          {
            "name": "拜客广州",
            "url": "http://www.weibo.com/bikegz",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/bikegz",
            "status": "listed",
            "rawText": "拜客广州：微博 | 博客（拜客·广州是一个草根环保组织，关注自行车出行环境,也关注社区变化和城市发展。爱拜客，爱广州，与你一起，为广州加油！）",
            "segments": [
              {
                "type": "text",
                "text": "拜客广州："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/bikegz",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/bikegz"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "博客",
                "url": "http://bike.gz.blog.163.com/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://bike.gz.blog.163.com/"
              },
              {
                "type": "text",
                "text": "（拜客·广州是一个草根环保组织，关注自行车出行环境,也关注社区变化和城市发展。爱拜客，爱广州，与你一起，为广州加油！）"
              }
            ],
            "children": [],
            "wechat": "bikegz / 拜客绿色出行"
          },
          {
            "name": "粤拍粤掂工作室",
            "url": "http://www.weibo.com/gzfilms",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/gzfilms",
            "status": "listed",
            "rawText": "粤拍粤掂工作室：微博 | 网站（在此拓宽视野，只为更好的了解自己。不同的人，同一个目标：Gzfilms）",
            "segments": [
              {
                "type": "text",
                "text": "粤拍粤掂工作室："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/gzfilms",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/gzfilms"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://www.weibo.com/gzfilms",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/gzfilms"
              },
              {
                "type": "text",
                "text": "（在此拓宽视野，只为更好的了解自己。不同的人，同一个目标：Gzfilms）"
              }
            ],
            "children": []
          },
          {
            "name": "快乐实习生",
            "url": "http://www.weibo.com/citypictorialsxs",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/citypictorialsxs",
            "status": "listed",
            "rawText": "快乐实习生（《城市画报》发起）：微博",
            "segments": [
              {
                "type": "text",
                "text": "快乐实习生（《城市画报》发起）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/citypictorialsxs",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/citypictorialsxs"
              }
            ],
            "children": []
          },
          {
            "name": "广州实习生",
            "url": "http://www.weibo.com/gzshixisheng",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/gzshixisheng",
            "status": "listed",
            "rawText": "广州实习生：微博（实习要从大一开始）",
            "segments": [
              {
                "type": "text",
                "text": "广州实习生："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/gzshixisheng",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/gzshixisheng"
              },
              {
                "type": "text",
                "text": "（实习要从大一开始）"
              }
            ],
            "children": []
          },
          {
            "name": "在广州读大学",
            "url": "http://www.weibo.com/2100446984",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2100446984",
            "status": "listed",
            "rawText": "在广州读大学：微博（解救大龄青年）",
            "segments": [
              {
                "type": "text",
                "text": "在广州读大学："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/2100446984",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2100446984"
              },
              {
                "type": "text",
                "text": "（解救大龄青年）"
              }
            ],
            "children": []
          },
          {
            "name": "反转大学城",
            "url": "http://www.weibo.com/2142351613",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2142351613",
            "status": "listed",
            "rawText": "反转大学城：微博",
            "segments": [
              {
                "type": "text",
                "text": "反转大学城："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/2142351613",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2142351613"
              }
            ],
            "children": []
          },
          {
            "name": "华农给力团",
            "url": "http://www.weibo.com/gaoxiaogeilituan",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/gaoxiaogeilituan",
            "status": "listed",
            "rawText": "华农给力团：微博（学生团购）",
            "segments": [
              {
                "type": "text",
                "text": "华农给力团："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/gaoxiaogeilituan",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/gaoxiaogeilituan"
              },
              {
                "type": "text",
                "text": "（学生团购）"
              }
            ],
            "children": []
          },
          {
            "name": "华农红满堂",
            "url": "http://www.weibo.com/scauhometown",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/scauhometown",
            "status": "listed",
            "rawText": "华农红满堂：微博",
            "segments": [
              {
                "type": "text",
                "text": "华农红满堂："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/scauhometown",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/scauhometown"
              }
            ],
            "children": [],
            "wechat": "华农红满堂"
          },
          {
            "name": "华工烟水亭",
            "url": "http://www.weibo.com/yanshuiting",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/yanshuiting",
            "status": "listed",
            "rawText": "华工烟水亭：微博",
            "segments": [
              {
                "type": "text",
                "text": "华工烟水亭："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/yanshuiting",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/yanshuiting"
              }
            ],
            "children": []
          },
          {
            "name": "广工南国飘香BBS",
            "url": "http://www.weibo.com/ngpxbbs",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/ngpxbbs",
            "status": "listed",
            "rawText": "广工南国飘香BBS：微博",
            "segments": [
              {
                "type": "text",
                "text": "广工南国飘香BBS："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/ngpxbbs",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/ngpxbbs"
              }
            ],
            "children": []
          },
          {
            "name": "广外南国商社团联合会",
            "url": "http://www.weibo.com/nanguoshelian",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/nanguoshelian",
            "status": "listed",
            "rawText": "广外南国商社团联合会：微博",
            "segments": [
              {
                "type": "text",
                "text": "广外南国商社团联合会："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/nanguoshelian",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/nanguoshelian"
              }
            ],
            "children": []
          },
          {
            "name": "拾铺Support",
            "url": "http://www.weibo.com/supporthp",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/supporthp",
            "status": "listed",
            "rawText": "拾铺Support（广东中山）：微博 | 网站（只要你有创意、艺术、商业头脑，假日广场就【撑你】）",
            "segments": [
              {
                "type": "text",
                "text": "拾铺Support（广东中山）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/supporthp",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/supporthp"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://www.holidayplaza.cn/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.holidayplaza.cn/"
              },
              {
                "type": "text",
                "text": "（只要你有创意、艺术、商业头脑，假日广场就【撑你】）"
              }
            ],
            "children": []
          },
          {
            "name": "提香猜想咖啡生活馆",
            "url": "http://www.weibo.com/tizianofantasy",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/tizianofantasy",
            "status": "listed",
            "rawText": "提香猜想咖啡生活馆（天河区）：微博",
            "segments": [
              {
                "type": "text",
                "text": "提香猜想咖啡生活馆（天河区）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/tizianofantasy",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/tizianofantasy"
              }
            ],
            "children": []
          },
          {
            "name": "新会本土文化",
            "url": "http://www.weibo.com/xinhuibentuwenhua",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/xinhuibentuwenhua",
            "status": "listed",
            "rawText": "新会本土文化：微博（广东新会——葵树之乡，著名侨乡，梁启超故里，岭南琴派发源地，广东省历史文化名城。以weibo力量宣传新会本土文化）",
            "segments": [
              {
                "type": "text",
                "text": "新会本土文化："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/xinhuibentuwenhua",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/xinhuibentuwenhua"
              },
              {
                "type": "text",
                "text": "（广东新会——葵树之乡，著名侨乡，梁启超故里，岭南琴派发源地，广东省历史文化名城。以weibo力量宣传新会本土文化）"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "youth-2-sub-10",
        "title": "成都",
        "intro": [],
        "items": [
          {
            "name": "大学生就业与创业协会",
            "url": "http://www.weibo.com/dxsjycy",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/dxsjycy",
            "status": "listed",
            "rawText": "大学生就业与创业协会（西南交大）：微博",
            "segments": [
              {
                "type": "text",
                "text": "大学生就业与创业协会（西南交大）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/dxsjycy",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/dxsjycy"
              }
            ],
            "children": []
          },
          {
            "name": "西南财大就业中心",
            "url": "http://www.weibo.com/swufejob",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/swufejob",
            "status": "listed",
            "rawText": "西南财大就业中心：微博",
            "segments": [
              {
                "type": "text",
                "text": "西南财大就业中心："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/swufejob",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/swufejob"
              }
            ],
            "children": [],
            "wechat": "西财就业（swufe_xcjy）/ 西财校招（swufejyzx）"
          },
          {
            "name": "职场起跑线",
            "url": "http://www.weibo.com/swufezcqpx",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/swufezcqpx",
            "status": "listed",
            "rawText": "职场起跑线（西南财大）：微博",
            "segments": [
              {
                "type": "text",
                "text": "职场起跑线（西南财大）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/swufezcqpx",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/swufezcqpx"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "youth-2-sub-11",
        "title": "西安",
        "intro": [],
        "items": [
          {
            "name": "中国西安青年创业大赛",
            "url": "http://www.weibo.com/2254465610",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2254465610",
            "status": "listed",
            "rawText": "中国西安青年创业大赛：微博",
            "segments": [
              {
                "type": "text",
                "text": "中国西安青年创业大赛："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/2254465610",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2254465610"
              }
            ],
            "children": []
          },
          {
            "name": "西安交通大学就业中心",
            "url": "http://www.weibo.com/xjtucareer",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/xjtucareer",
            "status": "listed",
            "rawText": "西安交通大学就业中心：微博",
            "segments": [
              {
                "type": "text",
                "text": "西安交通大学就业中心："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/xjtucareer",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/xjtucareer"
              }
            ],
            "children": [],
            "wechat": "西安交大就业创业"
          }
        ],
        "groups": []
      },
      {
        "id": "youth-2-sub-12",
        "title": "武汉",
        "intro": [],
        "items": [
          {
            "name": "华中科技大学MSTC",
            "url": "http://www.weibo.com/hustmstc",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/hustmstc",
            "status": "listed",
            "rawText": "华中科技大学MSTC（微软科技俱乐部）：微博",
            "segments": [
              {
                "type": "text",
                "text": "华中科技大学MSTC（微软科技俱乐部）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/hustmstc",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/hustmstc"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "youth-2-sub-13",
        "title": "南京",
        "intro": [],
        "items": [
          {
            "name": "大学生赛事资讯",
            "url": "http://weibo.com/studentsaishi",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/studentsaishi",
            "status": "listed",
            "rawText": "大学生赛事资讯：微博人人小站人人主页（大学生赛事资讯是一个为在校大学生提供有价值资讯的平台，平台聚合了大学生比赛、大学生竞赛、青年实践项目、志愿者招募、奖学金等资讯。）",
            "segments": [
              {
                "type": "text",
                "text": "大学生赛事资讯："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/studentsaishi",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/studentsaishi"
              },
              {
                "type": "link",
                "text": "人人小站",
                "url": "http://zhan.renren.com/studentsaishi",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://zhan.renren.com/studentsaishi"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://page.renren.com/60132178",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://page.renren.com/60132178"
              },
              {
                "type": "text",
                "text": "（大学生赛事资讯是一个为在校大学生提供有价值资讯的平台，平台聚合了大学生比赛、大学生竞赛、青年实践项目、志愿者招募、奖学金等资讯。）"
              }
            ],
            "children": []
          },
          {
            "name": "东南大学俱乐部",
            "url": "http://www.weibo.com/dongnandaxueclub",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/dongnandaxueclub",
            "status": "listed",
            "rawText": "东南大学俱乐部：微博",
            "segments": [
              {
                "type": "text",
                "text": "东南大学俱乐部："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/dongnandaxueclub",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/dongnandaxueclub"
              }
            ],
            "children": []
          },
          {
            "name": "东南大学虎踞龙蟠BBS",
            "url": "http://www.weibo.com/seubbs",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/seubbs",
            "status": "listed",
            "rawText": "东南大学虎踞龙蟠BBS：微博",
            "segments": [
              {
                "type": "text",
                "text": "东南大学虎踞龙蟠BBS："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/seubbs",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/seubbs"
              }
            ],
            "children": []
          },
          {
            "name": "金陵晚报大学生周刊",
            "url": "http://www.weibo.com/unews",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/unews",
            "status": "listed",
            "rawText": "金陵晚报大学生周刊（南京）：微博",
            "segments": [
              {
                "type": "text",
                "text": "金陵晚报大学生周刊（南京）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/unews",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/unews"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "youth-2-sub-14",
        "title": "大陆其他",
        "intro": [],
        "items": [
          {
            "name": "间隔年旅行",
            "url": "http://www.weibo.com/freegapper",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/freegapper",
            "status": "listed",
            "rawText": "间隔年旅行（The-Gap-Year）：微博",
            "segments": [
              {
                "type": "text",
                "text": "间隔年旅行（The-Gap-Year）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/freegapper",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/freegapper"
              }
            ],
            "children": []
          },
          {
            "name": "梦想沙伐旅公益社",
            "url": "http://www.weibo.com/2377219231",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2377219231",
            "status": "listed",
            "rawText": "梦想沙伐旅公益社（Dream Safari Charity Society）：微博",
            "segments": [
              {
                "type": "text",
                "text": "梦想沙伐旅公益社（Dream Safari Charity Society）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/2377219231",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2377219231"
              }
            ],
            "children": []
          },
          {
            "name": "seeedstudio",
            "url": "http://www.weibo.com/seeedstudio",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/seeedstudio",
            "status": "listed",
            "rawText": "seeedstudio（深圳）：微博（激活创新思维，传播开源文化）",
            "segments": [
              {
                "type": "text",
                "text": "seeedstudio（深圳）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/seeedstudio",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/seeedstudio"
              },
              {
                "type": "text",
                "text": "（激活创新思维，传播开源文化）"
              }
            ],
            "children": [],
            "wechat": "矽递科技SeeedStudio / seeedstudio"
          },
          {
            "name": "积木分享",
            "url": "http://www.weibo.com/jimudonation",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jimudonation",
            "status": "listed",
            "rawText": "积木分享（长沙）：微博 | 网站（为梦想添砖加瓦）",
            "segments": [
              {
                "type": "text",
                "text": "积木分享（长沙）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/jimudonation",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/jimudonation"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://jimudonation.com/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://jimudonation.com/"
              },
              {
                "type": "text",
                "text": "（为梦想添砖加瓦）"
              }
            ],
            "children": []
          },
          {
            "name": "厦门大学实习联盟",
            "url": "http://www.weibo.com/1839217807",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/1839217807",
            "status": "listed",
            "rawText": "厦门大学实习联盟：微博",
            "segments": [
              {
                "type": "text",
                "text": "厦门大学实习联盟："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/1839217807",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/1839217807"
              }
            ],
            "children": []
          },
          {
            "name": "汕大OHMYSTU",
            "url": "http://www.weibo.com/ohmystu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/ohmystu",
            "status": "listed",
            "rawText": "汕大OHMYSTU：微博",
            "segments": [
              {
                "type": "text",
                "text": "汕大OHMYSTU："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/ohmystu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/ohmystu"
              }
            ],
            "children": []
          },
          {
            "name": "未来绿色青年领袖协会",
            "url": "http://www.weibo.com/fl2020",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/fl2020",
            "status": "listed",
            "rawText": "未来绿色青年领袖协会（哈尔滨）：微博",
            "segments": [
              {
                "type": "text",
                "text": "未来绿色青年领袖协会（哈尔滨）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/fl2020",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/fl2020"
              }
            ],
            "children": []
          },
          {
            "name": "中国科技创业计划大赛",
            "url": "http://www.touchvc.cn/page_User/Default.aspx",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.touchvc.cn/page_User/Default.aspx",
            "status": "listed",
            "rawText": "中国科技创业计划大赛（宁波）：网站",
            "segments": [
              {
                "type": "text",
                "text": "中国科技创业计划大赛（宁波）："
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://www.touchvc.cn/page_User/Default.aspx",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.touchvc.cn/page_User/Default.aspx"
              }
            ],
            "children": []
          },
          {
            "name": "中国加速",
            "url": "http://www.weibo.com/chinaccelerator",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/chinaccelerator",
            "status": "listed",
            "rawText": "中国加速（大连）：微博 | 博客 | 网站（中国加速是一个为期四个月的创业孵化项目，通过支持基于网络和技术的创意，帮助创业者迈向成）",
            "segments": [
              {
                "type": "text",
                "text": "中国加速（大连）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/chinaccelerator",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/chinaccelerator"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "博客",
                "url": "http://chinaccelerator.com/blog/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://chinaccelerator.com/blog/"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://www.cnjiasu.com/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.cnjiasu.com/"
              },
              {
                "type": "text",
                "text": "（中国加速是一个为期四个月的创业孵化项目，通过支持基于网络和技术的创意，帮助创业者迈向成）"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "youth-2-sub-15",
        "title": "香港",
        "intro": [],
        "items": [
          {
            "name": "MaD创不同",
            "url": "http://www.weibo.com/madasia",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/madasia",
            "status": "listed",
            "rawText": "MaD创不同（香港）：微博",
            "segments": [
              {
                "type": "text",
                "text": "MaD创不同（香港）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/madasia",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/madasia"
              }
            ],
            "children": []
          },
          {
            "name": "香港社会企业挑战赛",
            "url": "http://www.weibo.com/hksec",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/hksec",
            "status": "listed",
            "rawText": "香港社会企业挑战赛：微博",
            "segments": [
              {
                "type": "text",
                "text": "香港社会企业挑战赛："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/hksec",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/hksec"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "youth-2-sub-16",
        "title": "新加坡",
        "intro": [],
        "items": [
          {
            "name": "中国青年创业与导师联合会",
            "url": "http://cyema.org/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://cyema.org/",
            "status": "listed",
            "rawText": "中国青年创业与导师联合会：官网人人",
            "segments": [
              {
                "type": "text",
                "text": "中国青年创业与导师联合会："
              },
              {
                "type": "link",
                "text": "官网",
                "url": "http://cyema.org/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://cyema.org/"
              },
              {
                "type": "link",
                "text": "人人",
                "url": "http://xiaozu.renren.com/xiaozu/156336",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://xiaozu.renren.com/xiaozu/156336"
              }
            ],
            "children": []
          },
          {
            "name": "通商中国",
            "url": "http://www.businesschina.org.sg/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.businesschina.org.sg/",
            "status": "listed",
            "rawText": "通商中国：官网",
            "segments": [
              {
                "type": "text",
                "text": "通商中国："
              },
              {
                "type": "link",
                "text": "官网",
                "url": "http://www.businesschina.org.sg/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.businesschina.org.sg/"
              }
            ],
            "children": [],
            "wechat": "通商中国 / BusinessChinaSG"
          },
          {
            "name": "eYeka",
            "url": "http://www.weibo.com/eyeka",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/eyeka",
            "status": "listed",
            "rawText": "eYeka： 微博 | 网站（欢迎设计人、摄影师、动画制作人、视频制作人、音乐人加入eYeka，参加国际品牌举办的创意活动，赢取丰富奖金、获得宣传机会 :D）",
            "segments": [
              {
                "type": "text",
                "text": "eYeka： "
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/eyeka",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/eyeka"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://zh.eyeka.asia/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://zh.eyeka.asia/"
              },
              {
                "type": "text",
                "text": "（欢迎设计人、摄影师、动画制作人、视频制作人、音乐人加入eYeka，参加国际品牌举办的创意活动，赢取丰富奖金、获得宣传机会 :D）"
              }
            ],
            "children": []
          },
          {
            "name": "华新中文网",
            "url": "http://www.huasing.org/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.huasing.org/",
            "status": "listed",
            "rawText": "华新中文网（华新社团）：官网（致力于为新加坡留学生、工作人士及华人同胞提供交流空间和服务平台）",
            "segments": [
              {
                "type": "text",
                "text": "华新中文网（华新社团）："
              },
              {
                "type": "link",
                "text": "官网",
                "url": "http://www.huasing.org/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.huasing.org/"
              },
              {
                "type": "text",
                "text": "（致力于为新加坡留学生、工作人士及华人同胞提供交流空间和服务平台）"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "youth-2-sub-17",
        "title": "国际",
        "intro": [],
        "items": [
          {
            "name": "学生竞赛",
            "url": "http://www.weibo.com/studentcompetitions",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/studentcompetitions",
            "status": "listed",
            "rawText": "学生竞赛（瑞典）：微博 | 博客",
            "segments": [
              {
                "type": "text",
                "text": "学生竞赛（瑞典）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/studentcompetitions",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/studentcompetitions"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "博客",
                "url": "http://www.studentcompetitions.com/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.studentcompetitions.com/"
              }
            ],
            "children": []
          },
          {
            "name": "UO中国青年慈善领袖会",
            "url": "http://www.weibo.com/1956004500",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/1956004500",
            "status": "listed",
            "rawText": "UO中国青年慈善领袖会（美国，俄勒冈大学）：微博",
            "segments": [
              {
                "type": "text",
                "text": "UO中国青年慈善领袖会（美国，俄勒冈大学）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/1956004500",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/1956004500"
              }
            ],
            "children": []
          },
          {
            "name": "Your_Big_Year_英国",
            "url": "http://www.weibo.com/yourbigyear",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/yourbigyear",
            "status": "listed",
            "rawText": "Your_Big_Year_英国：微博",
            "segments": [
              {
                "type": "text",
                "text": "Your_Big_Year_英国："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/yourbigyear",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/yourbigyear"
              }
            ],
            "children": []
          },
          {
            "name": "麻省理工科技创业",
            "url": "http://www.weibo.com/mittechnologyreview",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/mittechnologyreview",
            "status": "listed",
            "rawText": "麻省理工科技创业：微博",
            "segments": [
              {
                "type": "text",
                "text": "麻省理工科技创业："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/mittechnologyreview",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/mittechnologyreview"
              }
            ],
            "children": [],
            "wechat": "麻省理工科技评论 / DeepTech深科技（有（已更名））"
          },
          {
            "name": "MoneyThink",
            "url": "http://moneythink.org/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://moneythink.org/",
            "status": "listed",
            "rawText": "MoneyThink（商业教育）",
            "segments": [
              {
                "type": "link",
                "text": "MoneyThink",
                "url": "http://moneythink.org/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://moneythink.org/"
              },
              {
                "type": "text",
                "text": "（商业教育）"
              }
            ],
            "children": []
          },
          {
            "name": "优秀民生奖",
            "url": "http://www.rightlivelihood.org/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.rightlivelihood.org/",
            "status": "listed",
            "rawText": "另类诺贝尔奖：优秀民生奖",
            "segments": [
              {
                "type": "text",
                "text": "另类诺贝尔奖："
              },
              {
                "type": "link",
                "text": "优秀民生奖",
                "url": "http://www.rightlivelihood.org/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.rightlivelihood.org/"
              }
            ],
            "children": []
          },
          {
            "name": "New Choices for Youth",
            "url": "http://www.ncytrust.org/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.ncytrust.org/",
            "status": "listed",
            "rawText": "New Choices for Youth（英国）：网站",
            "segments": [
              {
                "type": "text",
                "text": "New Choices for Youth（英国）："
              },
              {
                "type": "link",
                "text": "网站",
                "url": "http://www.ncytrust.org/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.ncytrust.org/"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "youth-2-sub-18",
        "title": "新浪校园",
        "intro": [
          {
            "text": "体系入口：[新浪校园认证页](https://edu.sina.com.cn/renzheng/index.htm)（地方校园账号属微博校园体系）",
            "segments": [
              {
                "type": "text",
                "text": "体系入口："
              },
              {
                "type": "link",
                "text": "新浪校园认证页",
                "url": "https://edu.sina.com.cn/renzheng/index.htm",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": "（地方校园账号属微博校园体系）"
              }
            ]
          }
        ],
        "items": [
          {
            "name": "北京校园",
            "url": "http://www.weibo.com/2003217771",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2003217771",
            "status": "listed",
            "rawText": "北京校园：微博",
            "segments": [
              {
                "type": "text",
                "text": "北京校园："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/2003217771",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2003217771"
              }
            ],
            "children": []
          },
          {
            "name": "上海校园",
            "url": "http://www.weibo.com/1996630484",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/1996630484",
            "status": "listed",
            "rawText": "上海校园：微博",
            "segments": [
              {
                "type": "text",
                "text": "上海校园："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/1996630484",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/1996630484"
              }
            ],
            "children": []
          },
          {
            "name": "杭州校园",
            "url": "http://www.weibo.com/2003342421",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2003342421",
            "status": "listed",
            "rawText": "杭州校园：微博",
            "segments": [
              {
                "type": "text",
                "text": "杭州校园："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/2003342421",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/2003342421"
              }
            ],
            "children": []
          },
          {
            "name": "南京校园",
            "url": "http://www.weibo.com/nanjingxiaoyuan",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/nanjingxiaoyuan",
            "status": "listed",
            "rawText": "南京校园：微博",
            "segments": [
              {
                "type": "text",
                "text": "南京校园："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/nanjingxiaoyuan",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/nanjingxiaoyuan"
              }
            ],
            "children": []
          },
          {
            "name": "合肥校园",
            "url": "http://www.weibo.com/anhuicampus",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/anhuicampus",
            "status": "listed",
            "rawText": "合肥校园：微博",
            "segments": [
              {
                "type": "text",
                "text": "合肥校园："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/anhuicampus",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/anhuicampus"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "youth-2-sub-19",
        "title": "其他青年与社会创新组织",
        "intro": [],
        "items": [
          {
            "name": "社会创新中心",
            "url": "http://weibo.com/nsipcenter",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/nsipcenter",
            "status": "listed",
            "rawText": "社会创新中心：微博 [QQ群：45482536] [社会创新中心，为普通市民提供社交、学习、互助的公共空间，推动社区建设及居民互助，支持企事业单位的“社会创新基地”，是普通市民、企事业单位学习的专门场]",
            "segments": [
              {
                "type": "text",
                "text": "社会创新中心："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/nsipcenter",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/nsipcenter"
              },
              {
                "type": "text",
                "text": " [QQ群：45482536] [社会创新中心，为普通市民提供社交、学习、互助的公共空间，推动社区建设及居民互助，支持企事业单位的“社会创新基地”，是普通市民、企事业单位学习的专门场]"
              }
            ],
            "children": []
          },
          {
            "name": "爱在中华义工队",
            "url": "http://weibo.com/loveincn",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/loveincn",
            "status": "listed",
            "rawText": "爱在中华义工队： 微博 [QQ群：54206747] [爱在中华义工队。义工队招募打工者和关心打工者的朋友，促进各民族打工者在互助之中成长，以促进他们在社区中的和睦相处与身心健康。]",
            "segments": [
              {
                "type": "text",
                "text": "爱在中华义工队： "
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/loveincn",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/loveincn"
              },
              {
                "type": "text",
                "text": " [QQ群：54206747] [爱在中华义工队。义工队招募打工者和关心打工者的朋友，促进各民族打工者在互助之中成长，以促进他们在社区中的和睦相处与身心健康。]"
              }
            ],
            "children": []
          },
          {
            "name": "大地之子社区学园",
            "url": "http://weibo.com/u/2722606240",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2722606240",
            "status": "listed",
            "rawText": "大地之子社区学园： 微博 [QQ群：158111147] [大地之子社区学园。让知识学习与生活学习融贯于内在的生命统一体，培育具有独立品格与自由精神、对世界有完整体察与关怀力的真人。]",
            "segments": [
              {
                "type": "text",
                "text": "大地之子社区学园： "
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/u/2722606240",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2722606240"
              },
              {
                "type": "text",
                "text": " [QQ群：158111147] [大地之子社区学园。让知识学习与生活学习融贯于内在的生命统一体，培育具有独立品格与自由精神、对世界有完整体察与关怀力的真人。]"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "youth-2-sub-20",
        "title": "AIESEC中国",
        "intro": [],
        "items": [
          {
            "name": "AIESEC 中国大陆区总会",
            "url": "http://www.aiesec.cn/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.aiesec.cn/",
            "status": "listed",
            "rawText": "AIESEC 中国大陆区总会： 官网|微博|博客|公共主页|人人主页",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC 中国大陆区总会： "
              },
              {
                "type": "link",
                "text": "官网",
                "url": "http://www.aiesec.cn/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.aiesec.cn/"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/aiesecmoc",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecmoc"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "博客",
                "url": "http://blog.sina.com.cn/aiesecmainlandofchina",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://blog.sina.com.cn/aiesecmainlandofchina"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "公共主页",
                "url": "http://page.renren.com/601064190?id=601064190",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://page.renren.com/601064190?id=601064190"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/profile.do?id=405221728",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/profile.do?id=405221728"
              }
            ],
            "children": [],
            "wechat": "AIESECMoC；AIESEC 全球机会平台"
          },
          {
            "name": "AIESEC清华大学",
            "url": "http://weibo.com/aiesecthu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecthu",
            "status": "listed",
            "rawText": "AIESEC清华大学：微博|人人主页",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC清华大学："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/aiesecthu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecthu"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/353872101",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/353872101"
              }
            ],
            "children": [],
            "wechat": "aiesecthu（AIESEC清华）"
          },
          {
            "name": "AIESEC 广东外语外贸大学",
            "url": "http://weibo.com/aiesecgdufs",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecgdufs",
            "status": "listed",
            "rawText": "AIESEC 广东外语外贸大学：微博|博客|公共主页|人人主页|人人主页",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC 广东外语外贸大学："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/aiesecgdufs",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecgdufs"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "博客",
                "url": "http://aiesecgdufs.blogbus.com/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://aiesecgdufs.blogbus.com/"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "公共主页",
                "url": "http://page.renren.com/601064939",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://page.renren.com/601064939"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/aiesec_gdufs",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/aiesec_gdufs"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/310468563",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/310468563"
              }
            ],
            "children": [],
            "wechat": "AIESEC广外"
          },
          {
            "name": "AIESEC北京外 国语大学",
            "url": "http://www.renren.com/271362471",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/271362471",
            "status": "listed",
            "rawText": "AIESEC北京外 国语大学：人人主页|微博|博客",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC北京外 国语大学："
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/271362471",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/271362471"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/u/1956457391",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/u/1956457391"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "博客",
                "url": "http://blog.sina.com.cn/u/1956457391",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://blog.sina.com.cn/u/1956457391"
              }
            ],
            "children": [],
            "wechat": "BFSU_AIESEC"
          },
          {
            "name": "AIESEC大 连",
            "url": "http://weibo.com/aiesecdalian",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecdalian",
            "status": "listed",
            "rawText": "AIESEC大 连:微博|博客|公共主页|人人主页1|人人主页2",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC大 连:"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/aiesecdalian",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecdalian"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "博客",
                "url": "http://blog.sina.com.cn/u/1955701335",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://blog.sina.com.cn/u/1955701335"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "公共主页",
                "url": "http://page.renren.com/600838466",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://page.renren.com/600838466"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页1",
                "url": "http://www.renren.com/aiesecdalian",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/aiesecdalian"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页2",
                "url": "http://www.renren.com/aiesecdut",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/aiesecdut"
              }
            ],
            "children": [],
            "wechat": "aiesecdalian"
          },
          {
            "name": "AIESEC深 圳大学",
            "url": "http://weibo.com/aiesecszu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecszu",
            "status": "listed",
            "rawText": "AIESEC深 圳大学:微博|博客|人人主页|出境组主页",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC深 圳大学:"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/aiesecszu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecszu"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "博客",
                "url": "http://blog.sina.com.cn/u/1944011940",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://blog.sina.com.cn/u/1944011940"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/aiesecszu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/aiesecszu"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "出境组主页",
                "url": "http://www.renren.com/394200052",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/394200052"
              }
            ],
            "children": [],
            "wechat": "AIESEC 深大"
          },
          {
            "name": "AIESEC上海外国语大学",
            "url": "http://weibo.com/aiesecsisu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecsisu",
            "status": "listed",
            "rawText": "AIESEC上海外国语大学:微博|人人主页|出境组主页",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC上海外国语大学:"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/aiesecsisu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecsisu"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/244761301",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/244761301"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "出境组主页",
                "url": "http://www.renren.com/310526749",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/310526749"
              }
            ],
            "children": [],
            "wechat": "AIESEC 上外"
          },
          {
            "name": "AIESEC 西南财经大学",
            "url": "http://weibo.com/u/2591387297",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2591387297",
            "status": "listed",
            "rawText": "AIESEC 西南财经大学:微博|博客|人人公共主页|人人主页",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC 西南财经大学:"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/u/2591387297",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2591387297"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "博客",
                "url": "http://blog.sina.com.cn/u/2591387297",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://blog.sina.com.cn/u/2591387297"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人公共主页",
                "url": "http://page.renren.com/601082342",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://page.renren.com/601082342"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/257610787",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/257610787"
              }
            ],
            "children": [],
            "wechat": "aiesec_swufe"
          },
          {
            "name": "AIESEC复旦大学",
            "url": "http://weibo.com/aiesecfdu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecfdu",
            "status": "listed",
            "rawText": "AIESEC复旦大学:微博|人人公共主页|人人主页",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC复旦大学:"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/aiesecfdu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecfdu"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人公共主页",
                "url": "http://www.renren.com/aiesecfdu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/aiesecfdu"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/fduaiesec",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/fduaiesec"
              }
            ],
            "children": [],
            "wechat": "aiesec_fdu"
          },
          {
            "name": "AIESEC 宁波诺丁汉大学",
            "url": "http://www.aiesecunnc.org/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.aiesecunnc.org/",
            "status": "listed",
            "rawText": "AIESEC 宁波诺丁汉大学:官网|微博|博客|人人主页",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC 宁波诺丁汉大学:"
              },
              {
                "type": "link",
                "text": "官网",
                "url": "http://www.aiesecunnc.org/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.aiesecunnc.org/"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/aiesecunnc",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecunnc"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "博客",
                "url": "http://blog.sina.com.cn/aiesecunnc",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://blog.sina.com.cn/aiesecunnc"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/252566069",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/252566069"
              }
            ],
            "children": [],
            "wechat": "AIESECUNNC（AIESEC 诺丁汉）"
          },
          {
            "name": "AIESEC南京",
            "url": "http://weibo.com/aiesecleadthechange",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecleadthechange",
            "status": "listed",
            "rawText": "AIESEC南京: 微博|人人主页|人人主页2/人人招新小站|出境组公益类|出境组公益类|出境组经管技术类",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC南京: "
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/aiesecleadthechange",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecleadthechange"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/aiesecnanjing",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/aiesecnanjing"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页2",
                "url": "http://www.renren.com/351566747",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/351566747"
              },
              {
                "type": "text",
                "text": "/"
              },
              {
                "type": "link",
                "text": "人人招新小站",
                "url": "http://zhan.renren.com/aiesecnj",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://zhan.renren.com/aiesecnj"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "出境组公益类",
                "url": "http://www.renren.com/436932858",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/436932858"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "出境组公益类",
                "url": "http://page.renren.com/601206485",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://page.renren.com/601206485"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "出境组经管技术类",
                "url": "http://www.renren.com/njumtech",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/njumtech"
              }
            ],
            "children": [],
            "wechat": "aiesecnanjing"
          },
          {
            "name": "AIESEC青岛",
            "url": "http://weibo.com/aiesecqingdao",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecqingdao",
            "status": "listed",
            "rawText": "AIESEC青岛:微博|博客|人人公共主页",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC青岛:"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/aiesecqingdao",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecqingdao"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "博客",
                "url": "http://www.aiesecqd.blog.sohu.com/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.aiesecqd.blog.sohu.com/"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人公共主页",
                "url": "http://page.renren.com/600988534",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://page.renren.com/600988534"
              }
            ],
            "children": [],
            "wechat": "aiesecqingdao"
          },
          {
            "name": "AIESEC 华中科技大学",
            "url": "http://www.aiesec.cn/HUST",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.aiesec.cn/HUST",
            "status": "listed",
            "rawText": "AIESEC 华中科技大学:官网|微博|人人主页|公共主页",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC 华中科技大学:"
              },
              {
                "type": "link",
                "text": "官网",
                "url": "http://www.aiesec.cn/HUST",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.aiesec.cn/HUST"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/aiesechust",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesechust"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/aiesechust",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/aiesechust"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "公共主页",
                "url": "http://page.renren.com/600988734",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://page.renren.com/600988734"
              }
            ],
            "children": [],
            "wechat": "AIESEC-HUST"
          },
          {
            "name": "AIESEC浙江 大学",
            "url": "http://weibo.com/aieseczju",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aieseczju",
            "status": "listed",
            "rawText": "AIESEC浙江 大学：微博|公共主页|人人主页|经济管理类实习人人主页",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC浙江 大学："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/aieseczju",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aieseczju"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "公共主页",
                "url": "http://page.renren.com/601004017",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://page.renren.com/601004017"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/259941249",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/259941249"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "经济管理类实习人人主页",
                "url": "http://www.renren.com/356340872",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/356340872"
              }
            ],
            "children": [],
            "wechat": "AIESEC浙大"
          },
          {
            "name": "AIESEC郑州大学",
            "url": "http://weibo.com/aieseczzu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aieseczzu",
            "status": "listed",
            "rawText": "AIESEC郑州大学:微博|公共主页|人人主页",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC郑州大学:"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/aieseczzu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aieseczzu"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "公共主页",
                "url": "http://page.renren.com/601218724",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://page.renren.com/601218724"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/350751668",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/350751668"
              }
            ],
            "children": [],
            "wechat": "aiesec_zzu"
          },
          {
            "name": "AIESEC吉林大学",
            "url": "http://weibo.com/aiesecjlu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecjlu",
            "status": "listed",
            "rawText": "AIESEC吉林大学:微博|人人主页|人人公共主页",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC吉林大学:"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/aiesecjlu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecjlu"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/333765330",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/333765330"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人公共主页",
                "url": "http://page.renren.com/670000132",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://page.renren.com/670000132"
              }
            ],
            "children": [],
            "wechat": "aiesecjlu"
          },
          {
            "name": "AIESEC 上海交通大学",
            "url": "http://weibo.com/aiesecsjtu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecsjtu",
            "status": "listed",
            "rawText": "AIESEC 上海交通大学：微博|公益类实习微博|经管类实习微博|博客|人人主页|公共主页|经管类实习主页|公益项目部主页",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC 上海交通大学："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/aiesecsjtu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecsjtu"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "公益类实习微博",
                "url": "http://weibo.com/u/1942704062",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/1942704062"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "经管类实习微博",
                "url": "http://weibo.com/aiesecsjtuco",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecsjtuco"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "博客",
                "url": "http://blog.sina.com.cn/u/2094769325",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://blog.sina.com.cn/u/2094769325"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/253190222",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/253190222"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "公共主页",
                "url": "http://page.renren.com/601209224",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://page.renren.com/601209224"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "经管类实习主页",
                "url": "http://page.renren.com/601219022",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://page.renren.com/601219022"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "公益项目部主页",
                "url": "http://page.renren.com/601222939",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://page.renren.com/601222939"
              }
            ],
            "children": []
          },
          {
            "name": "AIESEC 天津大学",
            "url": "http://weibo.com/u/2296305155",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2296305155",
            "status": "listed",
            "rawText": "AIESEC 天津大学:微博|附属分会微博|公共主页|人人主页|人人主页2",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC 天津大学:"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/u/2296305155",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2296305155"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "附属分会微博",
                "url": "http://weibo.com/tjnuaiesec",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/tjnuaiesec"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "公共主页",
                "url": "http://page.renren.com/600912186",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://page.renren.com/600912186"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/240510272",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/240510272"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页2",
                "url": "http://www.renren.com/321208758",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/321208758"
              }
            ],
            "children": [],
            "wechat": "AIESEC TJU"
          },
          {
            "name": "AIESEC澳门大学",
            "url": "http://weibo.cn/aiesecum",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.cn/aiesecum",
            "status": "listed",
            "rawText": "AIESEC澳门大学： 微博|人人主页|Facebook Page",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC澳门大学： "
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.cn/aiesecum",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.cn/aiesecum"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/318717647",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/318717647"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "Facebook Page",
                "url": "http://m.facebook.com/aiesecumac?__user=100001816881656",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://m.facebook.com/aiesecumac?__user=100001816881656"
              }
            ],
            "children": [],
            "wechat": "AIESEC澳門大學研究生學會國際經濟學商學學生聯合會分会"
          },
          {
            "name": "AIESEC重庆",
            "url": "http://weibo.com/aieseccqu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aieseccqu",
            "status": "listed",
            "rawText": "AIESEC重庆:微博|人人主页|公共主页",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC重庆:"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/aieseccqu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aieseccqu"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/aieseccqu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/aieseccqu"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "公共主页",
                "url": "http://page.renren.com/601195965",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://page.renren.com/601195965"
              }
            ],
            "children": [],
            "wechat": "AIESEC_CQ"
          },
          {
            "name": "AIESEC 对外经贸大学",
            "url": "http://weibo.com/aiesecuibe",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecuibe",
            "status": "listed",
            "rawText": "AIESEC 对外经贸大学：[[1]](http://www.aiesecuibe.com/)|微博|人人公共主页|贸大海外实习人人主页",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC 对外经贸大学：[[1]](http://www.aiesecuibe.com/)|"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/aiesecuibe",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecuibe"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人公共主页",
                "url": "http://www.renren.com/240851688",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/240851688"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "贸大海外实习人人主页",
                "url": "http://www.renren.com/266827676",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/266827676"
              }
            ],
            "children": []
          },
          {
            "name": "AIESEC北京大学",
            "url": "http://weibo.com/aiesecpku",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecpku",
            "status": "listed",
            "rawText": "AIESEC北京大学:微博|人人公共主页",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC北京大学:"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/aiesecpku",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecpku"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人公共主页",
                "url": "http://page.renren.com/601171504",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://page.renren.com/601171504"
              }
            ],
            "children": [],
            "wechat": "AIESEC_PKU"
          },
          {
            "name": "AIESEC 北京交通大学",
            "url": "http://weibo.com/u/2701246874",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2701246874",
            "status": "listed",
            "rawText": "AIESEC 北京交通大学：微博|人人主页|人人公共主页|人人主页 AU-CFAU|人人主页AU-CUFE(央财)|人人主页AU-CUFE(沙河)",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC 北京交通大学："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/u/2701246874",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2701246874"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/259296580",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/259296580"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人公共主页",
                "url": "http://page.renren.com/601205580",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://page.renren.com/601205580"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页 AU-CFAU",
                "url": "http://www.renren.com/321880643",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/321880643"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页AU-CUFE(央财)",
                "url": "http://www.renren.com/274108578",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/274108578"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页AU-CUFE(沙河)",
                "url": "http://www.renren.com/365659571",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/365659571"
              }
            ],
            "children": [],
            "wechat": "北交AIESEC"
          },
          {
            "name": "AIESEC 人民大学",
            "url": "http://weibo.com/aiesecruc",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecruc",
            "status": "listed",
            "rawText": "AIESEC 人民大学:微博|人人主页|人人公共主页|人人主页（海外实习",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC 人民大学:"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/aiesecruc",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecruc"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/profile.do?id=257595967",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/profile.do?id=257595967"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人公共主页",
                "url": "http://page.renren.com/601198519",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://page.renren.com/601198519"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页（海外实习",
                "url": "http://www.renren.com/profile.do?id=335589219",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/profile.do?id=335589219"
              }
            ],
            "children": [],
            "wechat": "aiesecruc"
          },
          {
            "name": "AIESEC 长沙",
            "url": "http://www.aiesecchangsha.org/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.aiesecchangsha.org/",
            "status": "listed",
            "rawText": "AIESEC 长沙：官网|微博|人人公共主页|青年商业论坛微博：@咬一口商业",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC 长沙："
              },
              {
                "type": "link",
                "text": "官网",
                "url": "http://www.aiesecchangsha.org/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.aiesecchangsha.org/"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/aieseccs",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aieseccs"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人公共主页",
                "url": "http://page.renren.com/601164554",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://page.renren.com/601164554"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "青年商业论坛微博：@咬一口商业",
                "url": "http://weibo.com/csforum",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/csforum"
              }
            ],
            "children": [],
            "wechat": "AIESECchangsha"
          },
          {
            "name": "AIESEC厦门大学",
            "url": "http://weibo.com/aiesecxmu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecxmu",
            "status": "listed",
            "rawText": "AIESEC厦门大学：微博|人人主页",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC厦门大学："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/aiesecxmu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecxmu"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/247487878",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/247487878"
              }
            ],
            "children": [],
            "wechat": "AIESEC_XMU"
          },
          {
            "name": "AIESEC西安交通大学",
            "url": "http://weibo.com/aiesecxjtu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecxjtu",
            "status": "listed",
            "rawText": "AIESEC西安交通大学:微博|人人主页|腾讯微博",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC西安交通大学:"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/aiesecxjtu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/aiesecxjtu"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://renren.com/347269853",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://renren.com/347269853"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "腾讯微博",
                "url": "http://t.qq.com/AIESECXJTU",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://t.qq.com/AIESECXJTU"
              }
            ],
            "children": [],
            "wechat": "AIESEC西交"
          },
          {
            "name": "AIESEC华南理工大学",
            "url": "http://weibo.com/u/2518568451",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2518568451",
            "status": "listed",
            "rawText": "AIESEC华南理工大学：微博|博客",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC华南理工大学："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/u/2518568451",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2518568451"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "博客",
                "url": "http://blog.sina.com.cn/s/blog_961e4e0301012bat.html",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://blog.sina.com.cn/s/blog_961e4e0301012bat.html"
              }
            ],
            "children": [],
            "wechat": "AIESEC华工"
          },
          {
            "name": "AIESEC中山大学",
            "url": "http://www.aiesecsysu.org/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.aiesecsysu.org/",
            "status": "listed",
            "rawText": "AIESEC中山大学:官网|微博|人人主页",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC中山大学:"
              },
              {
                "type": "link",
                "text": "官网",
                "url": "http://www.aiesecsysu.org/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.aiesecsysu.org/"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/asysu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/asysu"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://www.renren.com/aiesecsysu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.renren.com/aiesecsysu"
              }
            ],
            "children": [],
            "wechat": "AIESEC中山大学分会官微"
          },
          {
            "name": "AIESEC 南开大学",
            "url": "http://t.cn/zO4LmLl",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://t.cn/zO4LmLl",
            "status": "listed",
            "rawText": "AIESEC 南开大学：微博|人人主页|出境组公共主页|AIESEC哈尔滨工业大学附属分会微博",
            "segments": [
              {
                "type": "text",
                "text": "AIESEC 南开大学："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://t.cn/zO4LmLl",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://t.cn/zO4LmLl"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人人主页",
                "url": "http://t.cn/zO4LmLY",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://t.cn/zO4LmLY"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "出境组公共主页",
                "url": "http://t.cn/zO4LmLj",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://t.cn/zO4LmLj"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "AIESEC哈尔滨工业大学附属分会微博",
                "url": "http://t.cn/zO4LmLT",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://t.cn/zO4LmLT"
              }
            ],
            "children": [],
            "wechat": "AIESEC NKU"
          },
          {
            "name": "新阅读实验室的AIESEC资料页面",
            "url": "https://web.archive.org/web/20190613153511/http://simple-education.org/w/AIESEC",
            "archiveUrl": null,
            "status": "listed",
            "rawText": "另参：新阅读实验室的AIESEC资料页面 快照",
            "segments": [
              {
                "type": "text",
                "text": "另参："
              },
              {
                "type": "link",
                "text": "新阅读实验室的AIESEC资料页面",
                "url": "https://web.archive.org/web/20190613153511/http://simple-education.org/w/AIESEC",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": " "
              },
              {
                "type": "link",
                "text": "快照",
                "url": "https://web.archive.org/web/20190613153511/http://simple-education.org/w/AIESEC",
                "archiveUrl": null
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "youth-2-sub-21",
        "title": "SIFE中国（陆续添加）",
        "intro": [
          {
            "text": "体系入口（各高校团队无独立官网证据）：[Enactus全球](https://www.enactus.org/) ｜ [创行中国官网（历史入口）](http://www.enactuschina.cn/)",
            "segments": [
              {
                "type": "text",
                "text": "体系入口（各高校团队无独立官网证据）："
              },
              {
                "type": "link",
                "text": "Enactus全球",
                "url": "https://www.enactus.org/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "创行中国官网（历史入口）",
                "url": "http://www.enactuschina.cn/",
                "archiveUrl": null
              }
            ]
          }
        ],
        "items": [
          {
            "name": "赛扶中国_SIFEChina",
            "url": "http://www.weibo.com/sifechina",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/sifechina",
            "status": "listed",
            "rawText": "赛扶中国_SIFEChina（上海）：微博 ｜ Enactus全球官网 ｜ 创行中国机构介绍",
            "segments": [
              {
                "type": "text",
                "text": "赛扶中国_SIFEChina（上海）："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/sifechina",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/sifechina"
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "Enactus全球官网",
                "url": "https://enactus.org/who-we-are/",
                "archiveUrl": null
              },
              {
                "type": "text",
                "text": " ｜ "
              },
              {
                "type": "link",
                "text": "创行中国机构介绍",
                "url": "https://www.chinadevelopmentbrief.org.cn/company/detail/5777.html",
                "archiveUrl": null
              }
            ],
            "children": []
          },
          {
            "name": "北大SIFE",
            "url": "http://weibo.com/sifepku",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/sifepku",
            "status": "listed",
            "rawText": "北大SIFE：微博|北大SIFE百工坊",
            "segments": [
              {
                "type": "text",
                "text": "北大SIFE："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/sifepku",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/sifepku"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "北大SIFE百工坊",
                "url": "http://weibo.com/u/2483913464",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2483913464"
              }
            ],
            "children": [],
            "groupTag": "华北地区"
          },
          {
            "name": "人大SIFE",
            "url": "http://weibo.com/siferuc",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/siferuc",
            "status": "listed",
            "rawText": "人大SIFE：微博|SIFE人大_未来企业家项目微博|中国人民大学SIFE艺传|人大SIFE玩偶旅行社",
            "segments": [
              {
                "type": "text",
                "text": "人大SIFE："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/siferuc",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/siferuc"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "SIFE人大_未来企业家项目微博",
                "url": "http://www.weibo.com/sife80",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/sife80"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "中国人民大学SIFE艺传",
                "url": "http://weibo.com/yizhuan",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/yizhuan"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "人大SIFE玩偶旅行社",
                "url": "http://weibo.com/toytraveling",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/toytraveling"
              }
            ],
            "children": [],
            "groupTag": "华北地区"
          },
          {
            "name": "中国农业大学SIFE",
            "url": "http://weibo.com/sifecau",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/sifecau",
            "status": "listed",
            "rawText": "中国农业大学SIFE：微博",
            "segments": [
              {
                "type": "text",
                "text": "中国农业大学SIFE："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/sifecau",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/sifecau"
              }
            ],
            "children": [],
            "groupTag": "华北地区"
          },
          {
            "name": "北师SIFE",
            "url": "http://weibo.com/sifebnu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/sifebnu",
            "status": "listed",
            "rawText": "北师SIFE:微博",
            "segments": [
              {
                "type": "text",
                "text": "北师SIFE:"
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/sifebnu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/sifebnu"
              }
            ],
            "children": [],
            "groupTag": "华北地区"
          },
          {
            "name": "首经贸SIFE",
            "url": "http://weibo.com/cuebsife",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/cuebsife",
            "status": "listed",
            "rawText": "首经贸SIFE：微博|首经贸SIFE微金融|贸大SIFE残疾人手工艺品GOH项目",
            "segments": [
              {
                "type": "text",
                "text": "首经贸SIFE："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/cuebsife",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/cuebsife"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "首经贸SIFE微金融",
                "url": "http://weibo.com/u/2684207101",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2684207101"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "贸大SIFE残疾人手工艺品GOH项目",
                "url": "http://weibo.com/u/2628296514",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2628296514"
              }
            ],
            "children": [],
            "groupTag": "华北地区"
          },
          {
            "name": "北语SIFE",
            "url": "http://weibo.com/u/2121380067",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2121380067",
            "status": "listed",
            "rawText": "北语SIFE：微博|北语SIFE_ENROUTE",
            "segments": [
              {
                "type": "text",
                "text": "北语SIFE："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/u/2121380067",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2121380067"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "北语SIFE_ENROUTE",
                "url": "http://weibo.com/u/2463579812",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2463579812"
              }
            ],
            "children": [],
            "groupTag": "华北地区"
          },
          {
            "name": "外交学院SIFE",
            "url": "http://weibo.com/u/2104976105",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2104976105",
            "status": "listed",
            "rawText": "外交学院SIFE：微博",
            "segments": [
              {
                "type": "text",
                "text": "外交学院SIFE："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/u/2104976105",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2104976105"
              }
            ],
            "children": [],
            "groupTag": "华北地区"
          },
          {
            "name": "北航SIFE",
            "url": "http://weibo.com/u/2484078203",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2484078203",
            "status": "listed",
            "rawText": "北航SIFE：微博",
            "segments": [
              {
                "type": "text",
                "text": "北航SIFE："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/u/2484078203",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2484078203"
              }
            ],
            "children": [],
            "groupTag": "华北地区"
          },
          {
            "name": "中农大_SIFE",
            "url": "http://weibo.com/u/2273858573",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2273858573",
            "status": "listed",
            "rawText": "中农大_SIFE：微博",
            "segments": [
              {
                "type": "text",
                "text": "中农大_SIFE："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/u/2273858573",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/u/2273858573"
              }
            ],
            "children": [],
            "groupTag": "华北地区"
          },
          {
            "name": "赛扶华南农大",
            "url": "http://www.weibo.com/sifescau",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/sifescau",
            "status": "listed",
            "rawText": "赛扶华南农大：微博",
            "segments": [
              {
                "type": "text",
                "text": "赛扶华南农大："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/sifescau",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/sifescau"
              }
            ],
            "children": [],
            "groupTag": "华南地区"
          },
          {
            "name": "中大SIFE",
            "url": "http://www.weibo.com/sifesysu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/sifesysu",
            "status": "listed",
            "rawText": "中大SIFE：微博",
            "segments": [
              {
                "type": "text",
                "text": "中大SIFE："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/sifesysu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/sifesysu"
              }
            ],
            "children": [],
            "groupTag": "华南地区"
          },
          {
            "name": "汕大SIFE废瓷重生项目组",
            "url": "http://www.weibo.com/stutaoci",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/stutaoci",
            "status": "listed",
            "rawText": "汕大SIFE废瓷重生项目组：微博",
            "segments": [
              {
                "type": "text",
                "text": "汕大SIFE废瓷重生项目组："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://www.weibo.com/stutaoci",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.weibo.com/stutaoci"
              }
            ],
            "children": [],
            "groupTag": "华南地区"
          },
          {
            "name": "杭电SIFE",
            "url": "http://weibo.com/sifehdu",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/sifehdu",
            "status": "listed",
            "rawText": "杭电SIFE：微博",
            "segments": [
              {
                "type": "text",
                "text": "杭电SIFE："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/sifehdu",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/sifehdu"
              }
            ],
            "children": [],
            "groupTag": "华东地区"
          },
          {
            "name": "山东财经大学SIFE",
            "url": "http://weibo.com/scjsife",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/scjsife",
            "status": "listed",
            "rawText": "山东财经大学SIFE：微博",
            "segments": [
              {
                "type": "text",
                "text": "山东财经大学SIFE："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/scjsife",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/scjsife"
              }
            ],
            "children": [],
            "groupTag": "华东地区"
          },
          {
            "name": "暨大SIFE",
            "url": "http://weibo.com/jnusife",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/jnusife",
            "status": "listed",
            "rawText": "暨大SIFE：微博",
            "segments": [
              {
                "type": "text",
                "text": "暨大SIFE："
              },
              {
                "type": "link",
                "text": "微博",
                "url": "http://weibo.com/jnusife",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://weibo.com/jnusife"
              }
            ],
            "children": [],
            "groupTag": "华东地区"
          },
          {
            "name": "http://www.sife.org（英文）",
            "url": "http://www.sife.org%EF%BC%88%E8%8B%B1%E6%96%87%EF%BC%89/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.sife.org%EF%BC%88%E8%8B%B1%E6%96%87%EF%BC%89/",
            "status": "listed",
            "rawText": "SIFE全球官方网站：http://www.sife.org（英文）",
            "segments": [
              {
                "type": "text",
                "text": "SIFE全球官方网站："
              },
              {
                "type": "link",
                "text": "http://www.sife.org（英文）",
                "url": "http://www.sife.org%EF%BC%88%E8%8B%B1%E6%96%87%EF%BC%89/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.sife.org%EF%BC%88%E8%8B%B1%E6%96%87%EF%BC%89/"
              }
            ],
            "children": [],
            "groupTag": "华东地区"
          },
          {
            "name": "http://www.sifechina.org/（中文）",
            "url": "http://www.sifechina.org/%EF%BC%88%E4%B8%AD%E6%96%87%EF%BC%89",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.sifechina.org/%EF%BC%88%E4%B8%AD%E6%96%87%EF%BC%89",
            "status": "listed",
            "rawText": "SIFE官方网站网址：http://www.sifechina.org/（中文）",
            "segments": [
              {
                "type": "text",
                "text": "SIFE官方网站网址："
              },
              {
                "type": "link",
                "text": "http://www.sifechina.org/（中文）",
                "url": "http://www.sifechina.org/%EF%BC%88%E4%B8%AD%E6%96%87%EF%BC%89",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.sifechina.org/%EF%BC%88%E4%B8%AD%E6%96%87%EF%BC%89"
              }
            ],
            "children": [],
            "groupTag": "华东地区"
          },
          {
            "name": "http://hi.baidu.com/jnusife",
            "url": "http://hi.baidu.com/jnusife",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://hi.baidu.com/jnusife",
            "status": "listed",
            "rawText": "暨南大学SIFE团队http://hi.baidu.com/jnusife",
            "segments": [
              {
                "type": "text",
                "text": "暨南大学SIFE团队"
              },
              {
                "type": "link",
                "text": "http://hi.baidu.com/jnusife",
                "url": "http://hi.baidu.com/jnusife",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://hi.baidu.com/jnusife"
              }
            ],
            "children": [],
            "groupTag": "华东地区"
          },
          {
            "name": "http://sifezjut.jimdo.com/",
            "url": "http://sifezjut.jimdo.com/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://sifezjut.jimdo.com/",
            "status": "listed",
            "rawText": "浙江工业大学SIFE团队 http://sifezjut.jimdo.com/",
            "segments": [
              {
                "type": "text",
                "text": "浙江工业大学SIFE团队 "
              },
              {
                "type": "link",
                "text": "http://sifezjut.jimdo.com/",
                "url": "http://sifezjut.jimdo.com/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://sifezjut.jimdo.com/"
              }
            ],
            "children": [],
            "groupTag": "华东地区"
          },
          {
            "name": "http://blog.sina.com.cn/gubssife",
            "url": "http://blog.sina.com.cn/gubssife",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://blog.sina.com.cn/gubssife",
            "status": "listed",
            "rawText": "广东商学院SIFE团队 http://blog.sina.com.cn/gubssife",
            "segments": [
              {
                "type": "text",
                "text": "广东商学院SIFE团队 "
              },
              {
                "type": "link",
                "text": "http://blog.sina.com.cn/gubssife",
                "url": "http://blog.sina.com.cn/gubssife",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://blog.sina.com.cn/gubssife"
              }
            ],
            "children": [],
            "groupTag": "华东地区"
          },
          {
            "name": "http://blog.163.com/sife_gdpu/",
            "url": "http://blog.163.com/sife_gdpu/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://blog.163.com/sife_gdpu/",
            "status": "listed",
            "rawText": "广东药学院SIFE团队 http://blog.163.com/sife_gdpu/",
            "segments": [
              {
                "type": "text",
                "text": "广东药学院SIFE团队 "
              },
              {
                "type": "link",
                "text": "http://blog.163.com/sife_gdpu/",
                "url": "http://blog.163.com/sife_gdpu/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://blog.163.com/sife_gdpu/"
              }
            ],
            "children": [],
            "groupTag": "华东地区"
          },
          {
            "name": "http://hi.baidu.com/%B6%AB%BB%AA%C8%FC%B7%F6",
            "url": "http://hi.baidu.com/%B6%AB%BB%AA%C8%FC%B7%F6",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://hi.baidu.com/%B6%AB%BB%AA%C8%FC%B7%F6",
            "status": "listed",
            "rawText": "东华大学SIFE团队 http://hi.baidu.com/%B6%AB%BB%AA%C8%FC%B7%F6",
            "segments": [
              {
                "type": "text",
                "text": "东华大学SIFE团队 "
              },
              {
                "type": "link",
                "text": "http://hi.baidu.com/%B6%AB%BB%AA%C8%FC%B7%F6",
                "url": "http://hi.baidu.com/%B6%AB%BB%AA%C8%FC%B7%F6",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://hi.baidu.com/%B6%AB%BB%AA%C8%FC%B7%F6"
              }
            ],
            "children": [],
            "groupTag": "华东地区"
          },
          {
            "name": "中山大学SIFE团队 www.sysu-sife.net/",
            "url": "",
            "archiveUrl": null,
            "status": "listed",
            "rawText": "中山大学SIFE团队 www.sysu-sife.net/",
            "segments": [
              {
                "type": "text",
                "text": "中山大学SIFE团队 www.sysu-sife.net/"
              }
            ],
            "children": [],
            "groupTag": "华东地区"
          },
          {
            "name": "http://hi.baidu.com/sifezzuli",
            "url": "http://hi.baidu.com/sifezzuli",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://hi.baidu.com/sifezzuli",
            "status": "listed",
            "rawText": "郑州轻工业学院SIFE团队 http://hi.baidu.com/sifezzuli",
            "segments": [
              {
                "type": "text",
                "text": "郑州轻工业学院SIFE团队 "
              },
              {
                "type": "link",
                "text": "http://hi.baidu.com/sifezzuli",
                "url": "http://hi.baidu.com/sifezzuli",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://hi.baidu.com/sifezzuli"
              }
            ],
            "children": [],
            "groupTag": "华东地区"
          },
          {
            "name": "http://www.siferuc.org",
            "url": "http://www.siferuc.org/",
            "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.siferuc.org/",
            "status": "listed",
            "rawText": "中国人民大学SIFE团队 http://www.siferuc.org",
            "segments": [
              {
                "type": "text",
                "text": "中国人民大学SIFE团队 "
              },
              {
                "type": "link",
                "text": "http://www.siferuc.org",
                "url": "http://www.siferuc.org/",
                "archiveUrl": "https://web.archive.org/web/20190613153511/http://www.siferuc.org/"
              }
            ],
            "children": [],
            "groupTag": "华东地区"
          }
        ],
        "groups": []
      }
    ]
  }
];

const SCHOOL_SECTIONS = [
  {
    "id": "school-1",
    "library": "schools",
    "title": "公立创新学校",
    "customNum": "1",
    "intro": [
      {
        "text": "在公办体制框架内开展跨学科、无边界学习、项目化改革或委托管理机制创新的学校。",
        "segments": [
          {
            "type": "text",
            "text": "在公办体制框架内开展跨学科、无边界学习、项目化改革或委托管理机制创新的学校。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "深圳明德实验学校（集团）",
        "library": "schools",
        "url": "https://mdsy.szftedu.cn",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "广东省深圳市福田区香蜜湖路3010号（香蜜校区）",
        "grades": "小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2013年9月",
        "founder": "深圳市福田区人民政府与腾讯公益慈善基金会合作办学，校长鲁江",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://mdsy.szftedu.cn"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "「公立非公办」委托管理新型公立学校，以「打开边界，融通未来」为办学方略；管办评分离，实施走班制、学分制、导师制、书院制，构建单学科—多学科—跨学科—超学科四层课程谱系与400余门校本课程，E-PBL项目式学习，与腾讯、大疆、比亚迪等共建18座创新实验室。",
        "outcomes": "国内中高考及科创／国际化升学（与香港中文大学（深圳）共建附属明德高级中学）",
        "address": "",
        "notes": "公立学校按福田区统一招生指南录取，非收费民办创新校。",
        "source": "学校官网 mdsy.szftedu.cn（学校介绍、2026年招生指南）",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "深圳明德实验学校（集团） 公立创新学校 广东省深圳市福田区香蜜湖路3010号（香蜜校区） 小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2013年9月 深圳市福田区人民政府与腾讯公益慈善基金会合作办学，校长鲁江 「公立非公办」委托管理新型公立学校，以「打开边界，融通未来」为办学方略；管办评分离，实施走班制、学分制、导师制、书院制，构建单学科—多学科—跨学科—超学科四层课程谱系与400余门校本课程，E-PBL项目式学习，与腾讯、大疆、比亚迪等共建18座创新实验室。 国内中高考及科创／国际化升学（与香港中文大学（深圳）共建附属明德高级中学） 公立学校按福田区统一招生指南录取，非收费民办创新校。 学校官网 mdsy.szftedu.cn（学校介绍、2026年招生指南）",
        "children": []
      },
      {
        "name": "广元范家小学",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "四川广元",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "广元市范家小学（广元市利州区范家小学）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "广元范家小学 公立创新学校 四川广元 广元市范家小学（广元市利州区范家小学）",
        "children": []
      },
      {
        "name": "西安市浐灞第三小学",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "陕西省西安市浐灞国际港",
        "grades": "小学（6-12岁）",
        "founded": "2018年启动跨学科课程探索",
        "founder": "董海英（校长）",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "西安市浐灞第三小学",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "公办小学的「无边界学习」改革样本：跨学科课程迭代至4.0「AI+融合」，8年积累207个跨学科主题式／项目化教学范本，平均占比16.78%；取消全校统一上下课铃声，推行「一主两翼」扁平化治理与集体教研；联合浐灞六小推出「每周半日校外实践」和「红领巾超学科实践课程」，37处校外实践基地。",
        "outcomes": "",
        "address": "",
        "notes": "不设实验班、不挑师生做成果展示，全部学生参与；属公立体制内创新校。",
        "source": "中国教育报「发现课堂改革样本」（2026-12-02）、西安市教育局官网",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "西安市浐灞第三小学 公立创新学校 陕西省西安市浐灞国际港 小学（6-12岁） 2018年启动跨学科课程探索 董海英（校长） 西安市浐灞第三小学 公办小学的「无边界学习」改革样本：跨学科课程迭代至4.0「AI+融合」，8年积累207个跨学科主题式／项目化教学范本，平均占比16.78%；取消全校统一上下课铃声，推行「一主两翼」扁平化治理与集体教研；联合浐灞六小推出「每周半日校外实践」和「红领巾超学科实践课程」，37处校外实践基地。 不设实验班、不挑师生做成果展示，全部学生参与；属公立体制内创新校。 中国教育报「发现课堂改革样本」（2026-12-02）、西安市教育局官网",
        "children": []
      },
      {
        "name": "田字格小学",
        "library": "schools",
        "url": "https://www.tianzigengo.com",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "贵州遵义",
        "grades": "小学（6-12岁）",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "田字格兴隆实验小学（另有「田字格公益」）",
        "websiteNote": "",
        "links": [
          {
            "label": "公益官网",
            "url": "https://www.tianzigengo.com"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "田字格小学 公立创新学校 贵州遵义 小学（6-12岁） 田字格兴隆实验小学（另有「田字格公益」）",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "school-2",
    "library": "schools",
    "title": "民办学校",
    "customNum": "2",
    "intro": [
      {
        "text": "具备民办办学许可或一贯制民办建制，融合国家课程与创新教学法（小班制、PBL、自然教育、经典／全人等）的学校。",
        "segments": [
          {
            "type": "text",
            "text": "具备民办办学许可或一贯制民办建制，融合国家课程与创新教学法（小班制、PBL、自然教育、经典／全人等）的学校。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "一土（广州）",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "广州",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "一土（广州） 民办学校 广州",
        "children": []
      },
      {
        "name": "仁智实验学校（华德福）",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "深圳",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "暂无独立官网（见政务/第三方页）",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "仁智实验学校（华德福） 民办学校 深圳",
        "children": []
      },
      {
        "name": "明湾学校",
        "library": "schools",
        "url": "https://www.mingwanschool.org.cn",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "深圳",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "深圳明湾学校",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://www.mingwanschool.org.cn"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "明湾学校 民办学校 深圳 深圳明湾学校",
        "children": []
      },
      {
        "name": "福港艺林学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "深圳",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "暂无独立官网（见政务/第三方页）",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "福港艺林学校 民办学校 深圳",
        "children": []
      },
      {
        "name": "珠海春彤教育",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "广东省珠海市",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）",
        "founded": "2010年7月3日",
        "founder": "李艳婷",
        "boarding": "否",
        "boardingText": "否（初中以上）",
        "fee": "5.3－5.8万/学年；试读：6500元/4周；（以上费用均含每日的一餐一点）（全日制学期收费）",
        "wechat": "春彤（春彤教育）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子、面试家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、想要有成绩又有动力的孩子",
        "features": "养育有力量的生命，打造后劲长久的人生“引擎”。；遵循孩子的自然成长规律，扎根自然、生活、艺术和文化，构建孩子高品质的人生底层系统和能力。；着重培养孩子的想象力、创造力和执行力，让孩子爱世界、爱他人和爱自己，一生内心丰盈，自驱向前。",
        "outcomes": "出路：50%转公立初中、30%走国际教育和20%走新教育均适应。；养育有力量的生命，培养孩子的内驱力、创造力、执行力，自我独立、内心丰盈、目标清晰、韧性强、后劲足、爱学习、善学习，爱世界、爱他人、爱自己。",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "珠海春彤教育 民办学校 广东省珠海市 幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁） 2010年7月3日 李艳婷 否（初中以上） 春彤（春彤教育） 5.3－5.8万/学年；试读：6500元/4周；（以上费用均含每日的一餐一点）（全日制学期收费） 面试孩子、面试家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、想要有成绩又有动力的孩子 养育有力量的生命，打造后劲长久的人生“引擎”。；遵循孩子的自然成长规律，扎根自然、生活、艺术和文化，构建孩子高品质的人生底层系统和能力。；着重培养孩子的想象力、创造力和执行力，让孩子爱世界、爱他人和爱自己，一生内心丰盈，自驱向前。 出路：50%转公立初中、30%走国际教育和20%走新教育均适应。；养育有力量的生命，培养孩子的内驱力、创造力、执行力，自我独立、内心丰盈、目标清晰、韧性强、后劲足、爱学习、善学习，爱世界、爱他人、爱自己。",
        "children": []
      },
      {
        "name": "深圳道尔顿新华公学（现更名深圳道新学校）",
        "library": "schools",
        "url": "https://www.szns.gov.cn",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "广东省深圳市南山区学苑大道1000号",
        "grades": "小学（6-12岁）、初中（13-15岁）",
        "founded": "2016年",
        "founder": "陈新华、王木辉、庄跃南",
        "boarding": "是",
        "boardingText": "是（住宿费5000元/学期）",
        "fee": "小学74000元/学期、初中76000元/学期（全日制学期收费）",
        "wechat": "深圳道尔顿新华公学（更名前官方公众号）",
        "websiteNote": "",
        "links": [
          {
            "label": "南山区政府",
            "url": "https://www.szns.gov.cn"
          },
          {
            "label": "择校平台专题",
            "url": "http://ded.gbazexiao.com"
          }
        ],
        "admission": "符合深圳市教育局入学政策，笔试+面试",
        "suitableFor": "",
        "features": "国际道尔顿教育协会在中国评估认证并授权的第一所「国际道尔顿学校」；20—25人小班、走班制、契约式教与学，混龄家庭制自主管理；国家基础课程＋国际理解课程＋领袖素质课程的CIL融合体系，注重4C能力。",
        "outcomes": "双语双轨升学（国内中考／国际方向）",
        "address": "",
        "notes": "",
        "source": "学校官网 ded.gbazexiao.com、育路教育2027入学条件及收费标准",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "深圳道尔顿新华公学（现更名深圳道新学校） 民办学校 广东省深圳市南山区学苑大道1000号 小学（6-12岁）、初中（13-15岁） 2016年 陈新华、王木辉、庄跃南 是（住宿费5000元/学期） 小学74000元/学期、初中76000元/学期（全日制学期收费） 深圳道尔顿新华公学（更名前官方公众号） 符合深圳市教育局入学政策，笔试+面试 国际道尔顿教育协会在中国评估认证并授权的第一所「国际道尔顿学校」；20—25人小班、走班制、契约式教与学，混龄家庭制自主管理；国家基础课程＋国际理解课程＋领袖素质课程的CIL融合体系，注重4C能力。 双语双轨升学（国内中考／国际方向） 学校官网 ded.gbazexiao.com、育路教育2027入学条件及收费标准",
        "children": []
      },
      {
        "name": "中山市五桂山桂南学校",
        "library": "schools",
        "url": "http://www.zsgnxx.com",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "广东省中山市五桂山街道桂南马溪村环村西路3号",
        "grades": "小学（6-12岁）、初中（13-15岁）",
        "founded": "",
        "founder": "石磊（校长）",
        "boarding": "",
        "boardingText": "",
        "fee": "一学期几千元（具体金额未公开，全日制学期收费）",
        "wechat": "",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "http://www.zsgnxx.com"
          }
        ],
        "admission": "具有中山市学籍、户籍，或家长持中山市居住证",
        "suitableFor": "不适应内卷与刷题、需要艺术／运动／劳动与自主探索空间的孩子；校内有面向混龄自主学习的「自然之子班」",
        "features": "九年一贯制民办乡村学校，主要承接随迁子女；校内建美术馆与5间美术工作室，收藏学生作品30多万件，美术课坚持「不示范、不修改、不评价」；每天40分钟晨练、小学每周10节体育课，美好农场真农耕劳动课、全员琵琶、学生自主管理；另设20人以内的「自然之子班」（混龄、一人一课表）。",
        "outcomes": "保留中考通道；不以刷分和名校为唯一目标",
        "address": "",
        "notes": "学校主动把规模从2000多人缩减到1000多人以留出空间与资源；通过「千人种子」公益计划培训乡村美术教师。",
        "source": "学校公众号招生启事、腾讯新闻雨林探校专栏（2026-08-31／2026-10-14）、中山广播电视台、中山市教育局",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "中山市五桂山桂南学校 民办学校 广东省中山市五桂山街道桂南马溪村环村西路3号 小学（6-12岁）、初中（13-15岁） 石磊（校长） 一学期几千元（具体金额未公开，全日制学期收费） 具有中山市学籍、户籍，或家长持中山市居住证 不适应内卷与刷题、需要艺术／运动／劳动与自主探索空间的孩子；校内有面向混龄自主学习的「自然之子班」 九年一贯制民办乡村学校，主要承接随迁子女；校内建美术馆与5间美术工作室，收藏学生作品30多万件，美术课坚持「不示范、不修改、不评价」；每天40分钟晨练、小学每周10节体育课，美好农场真农耕劳动课、全员琵琶、学生自主管理；另设20人以内的「自然之子班」（混龄、一人一课表）。 保留中考通道；不以刷分和名校为唯一目标 学校主动把规模从2000多人缩减到1000多人以留出空间与资源；通过「千人种子」公益计划培训乡村美术教师。 学校公众号招生启事、腾讯新闻雨林探校专栏（2026-08-31／2026-10-14）、中山广播电视台、中山市教育局",
        "children": []
      },
      {
        "name": "宁波悦心经典学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "浙江宁波",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）",
        "founded": "2016年",
        "founder": "方哲萱",
        "boarding": "是",
        "boardingText": "是（一年级至初中寄宿，幼儿园家长陪读）",
        "fee": "幼儿园6万/年，小学5.5万/年，按学期收费（全日制学期收费）",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子、面试家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、有特殊天赋的孩子",
        "features": "国家义务课程+经典特色课程+修身养正课程三位一体，我们谈中国文化复兴，悦心能够给我们希望！",
        "outcomes": "循因材施教个性化教学的经验，为孩子找到适合的出路，非遗拜师，中医、经典老师、参加中考回体制高中等多种出路",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "宁波悦心经典学校 民办学校 浙江宁波 幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁） 2016年 方哲萱 是（一年级至初中寄宿，幼儿园家长陪读） 幼儿园6万/年，小学5.5万/年，按学期收费（全日制学期收费） 面试孩子、面试家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、有特殊天赋的孩子 国家义务课程+经典特色课程+修身养正课程三位一体，我们谈中国文化复兴，悦心能够给我们希望！ 循因材施教个性化教学的经验，为孩子找到适合的出路，非遗拜师，中医、经典老师、参加中考回体制高中等多种出路",
        "children": []
      },
      {
        "name": "云谷学校（杭州云谷）",
        "library": "schools",
        "url": "https://www.yungu.org",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "杭州",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "云谷教育",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://www.yungu.org"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "云谷学校（杭州云谷） 民办学校 杭州 云谷教育",
        "children": []
      },
      {
        "name": "瑞安市紫荆书院跨学科创新班",
        "library": "schools",
        "url": "http://www.ruianva.cn/",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "浙江省瑞安市",
        "grades": "小学（6-12岁）、初中（13-15岁）",
        "founded": "2021",
        "founder": "Dan",
        "boarding": "否",
        "boardingText": "否（无）",
        "fee": "一学期2万多（全日制学期收费）",
        "wechat": "",
        "websiteNote": "",
        "links": [
          {
            "label": "书院官网",
            "url": "http://www.ruianva.cn/"
          }
        ],
        "admission": "面试孩子",
        "suitableFor": "想要有自我探索空间的孩子、热爱动手实践、自然探索的孩子",
        "features": "结合蒙氏教学进行跨学科项目式学习",
        "outcomes": "读完继续回传统学校上学或出国均可",
        "address": "浙江省瑞安市锦湖街道",
        "notes": "无",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "瑞安市紫荆书院跨学科创新班 民办学校 浙江省瑞安市 小学（6-12岁）、初中（13-15岁） 2021 Dan 否（无） 一学期2万多（全日制学期收费） 浙江省瑞安市锦湖街道 面试孩子 想要有自我探索空间的孩子、热爱动手实践、自然探索的孩子 结合蒙氏教学进行跨学科项目式学习 读完继续回传统学校上学或出国均可 无",
        "children": []
      },
      {
        "name": "初阳书院",
        "library": "schools",
        "url": "http://www.cycollege.cn",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "衢州龙游",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "初阳书院（chuyangsy；另见 cycollege）",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "http://www.cycollege.cn"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "初阳书院 民办学校 衢州龙游 初阳书院（chuyangsy；另见 cycollege）",
        "children": []
      },
      {
        "name": "丽江市古城区耀佳学校",
        "library": "schools",
        "url": "http://www.sunriseacademy.cn",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "云南省丽江市古城区束河街道雪山艺术村16-3",
        "grades": "小学（6-12岁）、初中（13-15岁）",
        "founded": "前身2013年，2020年5月更名耀佳学校",
        "founder": "殷涛（校长）",
        "boarding": "",
        "boardingText": "",
        "fee": "小学31750元/学期、初中34250元/学期（全日制学期收费）",
        "wechat": "耀佳学校（& 爱佳蓓幼儿园）",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "http://www.sunriseacademy.cn"
          }
        ],
        "admission": "符合丽江市古城区义务教育阶段入学规定的中外籍适龄儿童，提交申请并面谈",
        "suitableFor": "希望小班化、英语沉浸与多元文化环境的本地、外地及外籍学生",
        "features": "民办非营利九年制义务教育学校；每班不超过18人、「一人一案」，国家必修课程外开设全外教沉浸式英文（每日外教不少于三节），以艺术村与丽江本土资源为课堂；15%本地＋65%外地＋20%外籍组成「世界班级」，双通道升学与留学一站式服务。",
        "outcomes": "国内升学或海外本科（双通道升学）",
        "address": "",
        "notes": "",
        "source": "学校官网 sunriseacademy.cn（学校简介、建校背景、招生启事）",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "丽江市古城区耀佳学校 民办学校 云南省丽江市古城区束河街道雪山艺术村16-3 小学（6-12岁）、初中（13-15岁） 前身2013年，2020年5月更名耀佳学校 殷涛（校长） 小学31750元/学期、初中34250元/学期（全日制学期收费） 耀佳学校（& 爱佳蓓幼儿园） 符合丽江市古城区义务教育阶段入学规定的中外籍适龄儿童，提交申请并面谈 希望小班化、英语沉浸与多元文化环境的本地、外地及外籍学生 民办非营利九年制义务教育学校；每班不超过18人、「一人一案」，国家必修课程外开设全外教沉浸式英文（每日外教不少于三节），以艺术村与丽江本土资源为课堂；15%本地＋65%外地＋20%外籍组成「世界班级」，双通道升学与留学一站式服务。 国内升学或海外本科（双通道升学） 学校官网 sunriseacademy.cn（学校简介、建校背景、招生启事）",
        "children": []
      },
      {
        "name": "东蜀华育学校（华德福）",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "成都",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "成都市锦江区东蜀华德福小学（cdsjjqdshdfxx）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "东蜀华育学校（华德福） 民办学校 成都 成都市锦江区东蜀华德福小学（cdsjjqdshdfxx）",
        "children": []
      },
      {
        "name": "一土（北京）",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "北京",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "一土教育",
        "websiteNote": "",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "联系邮箱：info@etu-enlighten.edu.cn；电话：010-64319970",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "一土（北京） 民办学校 北京 一土教育 联系邮箱：info@etu-enlighten.edu.cn；电话：010-64319970",
        "children": []
      },
      {
        "name": "凯博行知部·同心苑学院",
        "library": "schools",
        "url": "http://www.camfordschool.com/",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "北京",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2015年",
        "founder": "陈彦、王宣",
        "boarding": "是",
        "boardingText": "是（16岁以上）",
        "fee": "",
        "wechat": "北京同心源学苑",
        "websiteNote": "",
        "links": [
          {
            "label": "学校官网",
            "url": "http://www.camfordschool.com/"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "凯博行知部·同心苑学院 民办学校 北京 幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2015年 陈彦、王宣 是（16岁以上） 北京同心源学苑",
        "children": []
      },
      {
        "name": "南山艺术学园",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "北京",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "南山艺术学园（nswaldorf）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "南山艺术学园 民办学校 北京 南山艺术学园（nswaldorf）",
        "children": []
      },
      {
        "name": "博雅明悦",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "北京",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "北京博雅明悦学校",
        "websiteNote": "",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "博雅明悦 民办学校 北京 北京博雅明悦学校",
        "children": []
      },
      {
        "name": "好知乐之",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "北京",
        "grades": "",
        "founded": "2011年",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "好知乐之",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "头心手的同步发展，研究儿童身心发展并设置支持的课程，兼顾公立学校教学目标，从做中学，感受中学到思考中学。",
        "outcomes": "",
        "address": "",
        "notes": "源表注明有同名公众号（好知乐之）",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "好知乐之 民办学校 北京 2011年 好知乐之 头心手的同步发展，研究儿童身心发展并设置支持的课程，兼顾公立学校教学目标，从做中学，感受中学到思考中学。 源表注明有同名公众号（好知乐之）",
        "children": []
      },
      {
        "name": "探月教育",
        "library": "schools",
        "url": "https://www.moonshotacademy.cn",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "北京",
        "grades": "18-22岁",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "探月教育",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://www.moonshotacademy.cn"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "探月教育 民办学校 北京 18-22岁 探月教育",
        "children": []
      },
      {
        "name": "日日新",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "北京",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "日日新（2026年报道称学校现改名「星河映月」，公众号改名情况待核）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "日日新 民办学校 北京 日日新（2026年报道称学校现改名「星河映月」，公众号改名情况待核）",
        "children": []
      },
      {
        "name": "北京未来科技书院",
        "library": "schools",
        "url": "https://www.novusacademy.cn",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "北京市昌平区",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）、高中（16-18岁）、中职",
        "founded": "2021年",
        "founder": "",
        "boarding": "是",
        "boardingText": "是（K-12适龄学生）",
        "fee": "⭐小学1-5年级：98,000元/学年；⭐中考方向6-8年级：98,000元/学年；⭐中考方向9年级：108,000元/学年其他费用；⭐国际升学IGCSE课程（6-10年级）：178,000元/学年；⭐国际升学A-Level/AP课程（11-12年级）：188,000元/学年；⭐餐费：5,790元/学年；⭐杂费：6,500元/学年（全日制学期收费）",
        "wechat": "北京未来科技书院",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://www.novusacademy.cn"
          }
        ],
        "admission": "面试家长",
        "suitableFor": "想要有自我探索空间的孩子、厌学/休学的孩子、反抗或不适应应试教育的孩子、ASD孩子（高功能阿斯伯格）、有特殊天赋的孩子",
        "features": "在遵循国家义务教育课程的基础上，未来科技书院借鉴了中外先进的课程理念和教学模式，将义务教育课程、国际课程与校本课程理念深度融合。；1、全日候学校；每天开放13小时的社区。未来科技书院致力于打造一个以深度学习、有效学习、自驱学习为核心的7*13全日候学习、生活社区。；2、长在图书馆里的学校；学校整体嵌入开放图书馆内，拥有中文、英语、德语、法语、拉丁语等典籍藏书共计40000余册。；3、一人一课表；学校采用一对一课程学习、小组课学习（3-6人）、超小班班课（每班最多16人）三种班型。在课程学习、作业、考试、学校活动等方面，学生可以自主选课和辅助选课，必修课与选修课相结合。；4、双导师陪伴；学校实施“双导师”陪伴与指导制度，为学生第一时间提供各方面的帮助与指导。定期与学生沟通，组织多样的小组活动，鼓励学生建立温暖、有爱、向上的关系，引导学生逐渐认识和设计自己的人生。；博雅阅读；学校人文社科团队开发了大语文博雅阅读体系，在小学到中学的整本书阅读阶梯中，辅助使用配套阅读策略，使学生的阅读量达到平均标准的3-10倍，该体系参考并包含了IB课程标准、美国Common Core课程标准、中国国家教育课程标准。阅读书目涵盖人文、艺术、数学、科学等。；跨学科项目制（PBL）学习；学校人文、理工、艺术三大教师团队联合开发从小学到中学的通选主题研究。根据不同的学业阶段，学生选择自己喜欢的主题进行深入研究，如：自然博物笔记、现代交通科技与文化、中西方思想对话等项目。学校邀请海内外知名院校前沿学者以导师的身份参与项目指导。；国内方向；小学：全面覆盖和深化国家课程，以阅读和写作为核心，突出科学实验操作、特色体育项目（体适能、空手道、篮球/排球/高尔夫）、音乐（奥尔夫、乐器、视听唱）、艺术（绘画、设计、泥塑、版画等不同艺术形式）全面培养。；中学：高效率实现义务教育课程标准，以阅读和写作为核心，在批判性思维、创新力、健康品格、社会能力等领域深化发展。实施走班制与选课个性化课表，学术专长深化。；超小班授课，全面覆盖国家考试核心能力培养。按照一流大学升学标准进行个性化规划。领军与强基计划纵深课程。",
        "outcomes": "国内中考、国内高考、英国大学直升预科、国际申学",
        "address": "",
        "notes": "微信公众号：北京未来科技书院｜微信视频号：北京未来科技书院",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "北京未来科技书院 民办学校 北京市昌平区 幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）、高中（16-18岁）、中职 2021年 是（K-12适龄学生） 北京未来科技书院 曲晋老师：曲晋老师毕业于北京大学哲学系，曾任剑桥大学等英美多所著名大学访问学者。他曾任教多所中学名校，具有丰富的教学和管理经验，他也是大语文整书阅读体系和中国博雅教育的先行者。；曲老师对国内双一流大学和国际名校升学有丰富的经验，擅长对学生过程指导和个性化指导。同时，他也是中文课程和教育专家，一线经验极其丰富。具体指导过数百名学生升入国内国际名校,涵盖中高考、IBDP、 Alevel 、美高等体系。曲老师目前担任北京未来科技学科与学术负责人、阅读与写作中心主任。 ⭐小学1-5年级：98,000元/学年；⭐中考方向6-8年级：98,000元/学年；⭐中考方向9年级：108,000元/学年其他费用；⭐国际升学IGCSE课程（6-10年级）：178,000元/学年；⭐国际升学A-Level/AP课程（11-12年级）：188,000元/学年；⭐餐费：5,790元/学年；⭐杂费：6,500元/学年（全日制学期收费） 面试家长 想要有自我探索空间的孩子、厌学/休学的孩子、反抗或不适应应试教育的孩子、ASD孩子（高功能阿斯伯格）、有特殊天赋的孩子 在遵循国家义务教育课程的基础上，未来科技书院借鉴了中外先进的课程理念和教学模式，将义务教育课程、国际课程与校本课程理念深度融合。；1、全日候学校；每天开放13小时的社区。未来科技书院致力于打造一个以深度学习、有效学习、自驱学习为核心的7*13全日候学习、生活社区。；2、长在图书馆里的学校；学校整体嵌入开放图书馆内，拥有中文、英语、德语、法语、拉丁语等典籍藏书共计40000余册。；3、一人一课表；学校采用一对一课程学习、小组课学习（3-6人）、超小班班课（每班最多16人）三种班型。在课程学习、作业、考试、学校活动等方面，学生可以自主选课和辅助选课，必修课与选修课相结合。；4、双导师陪伴；学校实施“双导师”陪伴与指导制度，为学生第一时间提供各方面的帮助与指导。定期与学生沟通，组织多样的小组活动，鼓励学生建立温暖、有爱、向上的关系，引导学生逐渐认识和设计自己的人生。；博雅阅读；学校人文社科团队开发了大语文博雅阅读体系，在小学到中学的整本书阅读阶梯中，辅助使用配套阅读策略，使学生的阅读量达到平均标准的3-10倍，该体系参考并包含了IB课程标准、美国Common Core课程标准、中国国家教育课程标准。阅读书目涵盖人文、艺术、数学、科学等。；跨学科项目制（PBL）学习；学校人文、理工、艺术三大教师团队联合开发从小学到中学的通选主题研究。根据不同的学业阶段，学生选择自己喜欢的主题进行深入研究，如：自然博物笔记、现代交通科技与文化、中西方思想对话等项目。学校邀请海内外知名院校前沿学者以导师的身份参与项目指导。；国内方向；小学：全面覆盖和深化国家课程，以阅读和写作为核心，突出科学实验操作、特色体育项目（体适能、空手道、篮球/排球/高尔夫）、音乐（奥尔夫、乐器、视听唱）、艺术（绘画、设计、泥塑、版画等不同艺术形式）全面培养。；中学：高效率实现义务教育课程标准，以阅读和写作为核心，在批判性思维、创新力、健康品格、社会能力等领域深化发展。实施走班制与选课个性化课表，学术专长深化。；超小班授课，全面覆盖国家考试核心能力培养。按照一流大学升学标准进行个性化规划。领军与强基计划纵深课程。 国内中考、国内高考、英国大学直升预科、国际申学 微信公众号：北京未来科技书院｜微信视频号：北京未来科技书院",
        "children": []
      },
      {
        "name": "提雅学园（Theia Academy）",
        "library": "schools",
        "url": "http://www.theiaacademy.cn/",
        "status": "archived",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "北京市大兴区亦庄（建华实验亦庄校区）",
        "grades": "高中（16-18岁）",
        "founded": "2020年9月开学（2018年启动）",
        "founder": "建华教育",
        "boarding": "是",
        "boardingText": "是",
        "fee": "约20万元/学年（不含食宿，全日制学期收费）",
        "wechat": "提雅学园（历史号，2022年5月宣布隐退并转型为建华实验亦庄学校高中部）",
        "websiteNote": "",
        "links": [
          {
            "label": "历史官网",
            "url": "http://www.theiaacademy.cn/"
          }
        ],
        "admission": "面向14-16岁学生，笔试（英文、数学）+面试",
        "suitableFor": "具备自主学习和探究意愿、面向全球化升学的高中生",
        "features": "建华教育子品牌，自主研发GEF「目标—经历—反馈」培养体系，以表现性评价为主并用PRISM线上系统记录过程性素养证据；学院共同体、健康发展社区与成长导师制；MTC联盟素养成绩单成员校，师生比不超过1:7。",
        "outcomes": "海外大学升学",
        "address": "",
        "notes": "",
        "source": "招生简章（育路网、51guoji）、新学说《关停、争议、新建，中国创新学校的不同命运曲线》",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "提雅学园（Theia Academy） 民办学校 北京市大兴区亦庄（建华实验亦庄校区） 高中（16-18岁） 2020年9月开学（2018年启动） 建华教育 是 约20万元/学年（不含食宿，全日制学期收费） 提雅学园（历史号，2022年5月宣布隐退并转型为建华实验亦庄学校高中部） 面向14-16岁学生，笔试（英文、数学）+面试 具备自主学习和探究意愿、面向全球化升学的高中生 建华教育子品牌，自主研发GEF「目标—经历—反馈」培养体系，以表现性评价为主并用PRISM线上系统记录过程性素养证据；学院共同体、健康发展社区与成长导师制；MTC联盟素养成绩单成员校，师生比不超过1:7。 海外大学升学 招生简章（育路网、51guoji）、新学说《关停、争议、新建，中国创新学校的不同命运曲线》",
        "children": []
      },
      {
        "name": "新书院悠谷学校",
        "library": "schools",
        "url": "https://www.nfxsy.com",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "南京",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "南京新书院悠谷学校",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://www.nfxsy.com"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "电话：025-69517635 / 025-69517636",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "新书院悠谷学校 民办学校 南京 南京新书院悠谷学校 电话：025-69517635 / 025-69517636",
        "children": []
      },
      {
        "name": "江苏南通海门区海永镇青木学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "江苏南通",
        "grades": "小学（6-12岁）、初中（13-15岁）",
        "founded": "",
        "founder": "",
        "boarding": "是",
        "boardingText": "是",
        "fee": "小学约4.6万/年，初中约5万/年，住宿及其他杂项另收（全日制学期收费）",
        "wechat": "青木育人",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "热爱动手实践、自然探索的孩子、反抗或不适应应试教育的孩子",
        "features": "感官体验，身心发展",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "江苏南通海门区海永镇青木学校 民办学校 江苏南通 小学（6-12岁）、初中（13-15岁） 是 小学约4.6万/年，初中约5万/年，住宿及其他杂项另收（全日制学期收费） 青木育人 热爱动手实践、自然探索的孩子、反抗或不适应应试教育的孩子 感官体验，身心发展",
        "children": []
      },
      {
        "name": "台湾康桥",
        "library": "schools",
        "url": "https://kunshan.kcis.org.cn",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "江苏昆山",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "kcisec（华东康桥国际学校／康桥学校昆山校区）",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://kunshan.kcis.org.cn"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "台湾康桥 民办学校 江苏昆山 kcisec（华东康桥国际学校／康桥学校昆山校区）",
        "children": []
      },
      {
        "name": "行远实验学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "安徽滁州",
        "grades": "小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "",
        "founder": "",
        "boarding": "否",
        "boardingText": "否",
        "fee": "",
        "wechat": "滁州市南谯区行远实验学校",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "华德福",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "行远实验学校 民办学校 安徽滁州 小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 否 滁州市南谯区行远实验学校 华德福",
        "children": []
      },
      {
        "name": "贞元学校",
        "library": "schools",
        "url": "https://zhenyuanschool.com/",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "开封",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "贞元学校（另有「贞元教育」）",
        "websiteNote": "",
        "links": [
          {
            "label": "官网(建设中)",
            "url": "https://zhenyuanschool.com/"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "贞元学校 民办学校 开封 贞元学校（另有「贞元教育」）",
        "children": []
      },
      {
        "name": "河南汝阳圣陶学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "河南汝阳",
        "grades": "小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2008年",
        "founder": "王天民",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "汝阳县圣陶学校",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "河南汝阳圣陶学校 民办学校 河南汝阳 小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2008年 王天民 汝阳县圣陶学校",
        "children": []
      },
      {
        "name": "郑州西斯达城市森林学校",
        "library": "schools",
        "url": "https://forest.cstar.cc",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "河南省郑州市中原区中原西路195号",
        "grades": "小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2016年（小学部公开招生记录见于2023年，初中部2016年前后）",
        "founder": "西斯达教育科技集团（张国星）",
        "boarding": "是",
        "boardingText": "是（住宿费1000元/学年）",
        "fee": "小学21300元/学年、初中21700元/学年（2023年公告，全日制学期收费）",
        "wechat": "",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://forest.cstar.cc"
          },
          {
            "label": "集团官网",
            "url": "https://www.cstar.cc"
          }
        ],
        "admission": "符合郑州市中原区入学报名条件，按郑州市教育局民办招生平台填报",
        "suitableFor": "",
        "features": "12年一贯制全日制寄宿式民办学校，占地约100亩、森林覆盖率近70%；小学部「456」课程育人体系与「1411」复兴课堂，初高中分层教学、导师制与18门社团课程，另设日语班、美术班、体育班。",
        "outcomes": "中高考，以及小语种、美术、体育特长升学",
        "address": "",
        "notes": "",
        "source": "学校官网 cstar.cc / forest.cstar.cc（2023—2025年招生简章）",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "郑州西斯达城市森林学校 民办学校 河南省郑州市中原区中原西路195号 小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2016年（小学部公开招生记录见于2023年，初中部2016年前后） 西斯达教育科技集团（张国星） 是（住宿费1000元/学年） 小学21300元/学年、初中21700元/学年（2023年公告，全日制学期收费） 符合郑州市中原区入学报名条件，按郑州市教育局民办招生平台填报 12年一贯制全日制寄宿式民办学校，占地约100亩、森林覆盖率近70%；小学部「456」课程育人体系与「1411」复兴课堂，初高中分层教学、导师制与18门社团课程，另设日语班、美术班、体育班。 中高考，以及小语种、美术、体育特长升学 学校官网 cstar.cc / forest.cstar.cc（2023—2025年招生简章）",
        "children": []
      },
      {
        "name": "文华学校",
        "library": "schools",
        "url": "http://www.whgjjy.com/",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "山东省潍坊市",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2008年",
        "founder": "郭宪勇",
        "boarding": "是",
        "boardingText": "是（初中以上）",
        "fee": "小学2.6万，初中2.2万，高中3.6万（全日制学期收费）",
        "wechat": "潍坊文华学校",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "http://www.whgjjy.com/"
          }
        ],
        "admission": "面试孩子、面试家长",
        "suitableFor": "想要有自我探索空间的孩子、有特殊天赋的孩子",
        "features": "自然教育理念，以学习中心的方式提供多元化课程，激发孩子天赋",
        "outcomes": "国内高考，或出国",
        "address": "",
        "notes": "电话：0536-2927777 / 0536-3318868",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "文华学校 民办学校 山东省潍坊市 幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2008年 郭宪勇 是（初中以上） 小学2.6万，初中2.2万，高中3.6万（全日制学期收费） 潍坊文华学校 电话：0536-2927777 / 0536-3318868 面试孩子、面试家长 想要有自我探索空间的孩子、有特殊天赋的孩子 自然教育理念，以学习中心的方式提供多元化课程，激发孩子天赋 国内高考，或出国",
        "children": []
      },
      {
        "name": "海中创新部",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "山东青岛黄岛",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）",
        "founded": "2020年7月",
        "founder": "刘兴菊",
        "boarding": "否",
        "boardingText": "否",
        "fee": "小学4.5万/年，初中5万/年（全日制学期收费）",
        "wechat": "海中创新部",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、ASD孩子（高功能阿斯伯格）、ADHD孩子、热爱动手实践、自然探索的孩子、厌学/休学的孩子",
        "features": "华德福教育 自然教育",
        "outcomes": "参加中高考 出国 走学徒制",
        "address": "",
        "notes": "公众号：海中创新部",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "海中创新部 民办学校 山东青岛黄岛 幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁） 2020年7月 刘兴菊 否 小学4.5万/年，初中5万/年（全日制学期收费） 海中创新部 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、ASD孩子（高功能阿斯伯格）、ADHD孩子、热爱动手实践、自然探索的孩子、厌学/休学的孩子 华德福教育 自然教育 参加中高考 出国 走学徒制 公众号：海中创新部",
        "children": []
      },
      {
        "name": "蒙山森林学校",
        "library": "schools",
        "url": "http://msslxx.com",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "山东省临沂市平邑县大洼风景区（蒙山旅游度假区）",
        "grades": "小学（6-12岁）、初中（13-15岁）",
        "founded": "2016年",
        "founder": "",
        "boarding": "是",
        "boardingText": "是（独立卫浴、空调与24小时热水）",
        "fee": "",
        "wechat": "蒙山森林学校（平邑蒙山森林学校）",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "http://msslxx.com"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "经教育主管部门批准的全日制九年制民办学校，位于森林覆盖率86.5%以上的5A景区；班额上限19人、师生比约1:3，国家课程＋森林课程＋社团课程，导师制、选课走班与「一生一课表」，大单元教学。",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "学校官网 msslxx.com、学校环境页、招聘简介",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "蒙山森林学校 民办学校 山东省临沂市平邑县大洼风景区（蒙山旅游度假区） 小学（6-12岁）、初中（13-15岁） 2016年 是（独立卫浴、空调与24小时热水） 蒙山森林学校（平邑蒙山森林学校） 经教育主管部门批准的全日制九年制民办学校，位于森林覆盖率86.5%以上的5A景区；班额上限19人、师生比约1:3，国家课程＋森林课程＋社团课程，导师制、选课走班与「一生一课表」，大单元教学。 学校官网 msslxx.com、学校环境页、招聘简介",
        "children": []
      },
      {
        "name": "ischool",
        "library": "schools",
        "url": "https://www.ischoolchn.com",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "海南",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "海南微城未来教育学校（另有「iSchool微城未来学校」官方署名）",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://www.ischoolchn.com"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "ischool 民办学校 海南 海南微城未来教育学校（另有「iSchool微城未来学校」官方署名）",
        "children": []
      },
      {
        "name": "嘉木学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "海南海口",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "海口嘉木学校",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "嘉木学校 民办学校 海南海口 海口嘉木学校",
        "children": []
      },
      {
        "name": "海口屯蒙自然学园",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "海南海口",
        "grades": "小学（6-12岁）、初中（13-15岁）",
        "founded": "2019年4月",
        "founder": "吴妙洁 梁权",
        "boarding": "否",
        "boardingText": "否",
        "fee": "4.5w-5.5w/年（全日制学期收费）",
        "wechat": "屯蒙服务号（另有「海南屯蒙教育」视频号）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、热爱动手实践、自然探索的孩子、想要有成绩又有动力的孩子",
        "features": "华德福➕融合教育",
        "outcomes": "初中毕业后可以参加海南中考回到传统高中，可以就读国内华德福高中，可以在国内就读国际高中，也可以出国。",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "海口屯蒙自然学园 民办学校 海南海口 小学（6-12岁）、初中（13-15岁） 2019年4月 吴妙洁 梁权 否 4.5w-5.5w/年（全日制学期收费） 屯蒙服务号（另有「海南屯蒙教育」视频号） 面试孩子+家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、热爱动手实践、自然探索的孩子、想要有成绩又有动力的孩子 华德福➕融合教育 初中毕业后可以参加海南中考回到传统高中，可以就读国内华德福高中，可以在国内就读国际高中，也可以出国。",
        "children": []
      },
      {
        "name": "海口市文林实验学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "海南省海口市",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）",
        "founded": "2023年7月",
        "founder": "冯子航（璐璐老师）",
        "boarding": "是",
        "boardingText": "是",
        "fee": "19000/学期（全日制学期收费）",
        "wechat": "海口市文林实验学校（服务号）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子、面试家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、有特殊天赋的孩子",
        "features": "注重孩子身心发展平衡，课程设置遵从儿童发展规律，注意孩子社会情感发展，每个老师善于儿童观察记录及家庭养育建议",
        "outcomes": "优势教育，学业/职业规划",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "海口市文林实验学校 民办学校 海南省海口市 幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁） 2023年7月 冯子航（璐璐老师） 是 19000/学期（全日制学期收费） 海口市文林实验学校（服务号） 面试孩子、面试家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、有特殊天赋的孩子 注重孩子身心发展平衡，课程设置遵从儿童发展规律，注意孩子社会情感发展，每个老师善于儿童观察记录及家庭养育建议 优势教育，学业/职业规划",
        "children": []
      },
      {
        "name": "福州溪源善恩小学",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "福州",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "福州溪源善恩小学（shanenxiaoxueai）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "福州溪源善恩小学 民办学校 福州 福州溪源善恩小学（shanenxiaoxueai）",
        "children": []
      },
      {
        "name": "华夏学校(总校在大连)",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "福建",
        "grades": "",
        "founded": "2016年",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "华夏学校(总校在大连) 民办学校 福建 2016年",
        "children": []
      },
      {
        "name": "龙岩市永定区华夏学校",
        "library": "schools",
        "url": "http://www.fjhuaxia.com",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "福建龙岩",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）",
        "founded": "2020 年9月",
        "founder": "廖校长",
        "boarding": "是",
        "boardingText": "是（3岁以上）",
        "fee": "幼儿园4.8万，小学8万，初中6万（全日制学期收费）",
        "wechat": "福建华夏学校",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "http://www.fjhuaxia.com"
          }
        ],
        "admission": "面试家长、面试孩子",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子",
        "features": "心性教育，立大志，成大才",
        "outcomes": "初中开始社团制学习",
        "address": "",
        "notes": "学习方式采用项目制学习，学校招收能适应正常班级教学的孩子，孩子寄宿，周末回家",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "龙岩市永定区华夏学校 民办学校 福建龙岩 幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁） 2020 年9月 廖校长 是（3岁以上） 幼儿园4.8万，小学8万，初中6万（全日制学期收费） 福建华夏学校 面试家长、面试孩子 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子 心性教育，立大志，成大才 初中开始社团制学习 学习方式采用项目制学习，学校招收能适应正常班级教学的孩子，孩子寄宿，周末回家",
        "children": []
      },
      {
        "name": "桂林市森林谷实验小学",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "广西桂林",
        "grades": "小学（6-12岁）",
        "founded": "2019年",
        "founder": "赵焱",
        "boarding": "是",
        "boardingText": "是",
        "fee": "8500/学期，加其他费用10000+出头每学期（全日制学期收费）",
        "wechat": "森林谷教育（gl-slg；另有「森林谷教育社区」公众号「村里头」）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "想要有自我探索空间的孩子",
        "features": "项目制学习，自然教育，多元智能",
        "outcomes": "升学",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "桂林市森林谷实验小学 民办学校 广西桂林 小学（6-12岁） 2019年 赵焱 是 8500/学期，加其他费用10000+出头每学期（全日制学期收费） 森林谷教育（gl-slg；另有「森林谷教育社区」公众号「村里头」） 面试孩子+家长 想要有自我探索空间的孩子 项目制学习，自然教育，多元智能 升学",
        "children": []
      },
      {
        "name": "南昌天行创世纪学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "江西南昌",
        "grades": "小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2020年9月",
        "founder": "刘贺",
        "boarding": "",
        "boardingText": "",
        "fee": "小学4.6万/年 初中5万/年 高中7.8万/年",
        "wechat": "南昌天行创世纪学校（另有「天行创世纪学校」）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "想要有自我探索空间的孩子、想要有成绩又有动力的孩子、热爱动手实践、自然探索的孩子",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "南昌天行创世纪学校 民办学校 江西南昌 小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2020年9月 刘贺 小学4.6万/年 初中5万/年 高中7.8万/年 南昌天行创世纪学校（另有「天行创世纪学校」） 想要有自我探索空间的孩子、想要有成绩又有动力的孩子、热爱动手实践、自然探索的孩子",
        "children": []
      },
      {
        "name": "武汉格鲁伯实验学校",
        "library": "schools",
        "url": "https://www.globeschool.cn/",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "湖北省武汉市东湖新技术开发区茅店山西路",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2008年（格鲁伯教育创办）、2012年（获东湖高新区办学许可，初中部创办）",
        "founder": "林待秋",
        "boarding": "是",
        "boardingText": "是（寄宿费5000元/年）",
        "fee": "初中6万元/生/年（30000元/学期，2025年），寄宿费5000元/年、餐费5200元/年（全日制学期收费）",
        "wechat": "格鲁伯学校（另见历史号「格鲁伯实验学校」）",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://www.globeschool.cn/"
          }
        ],
        "admission": "按武汉市教育行政部门核定名额统一网上申请；品行端正、身心健康，家庭认同「仁爱与卓越」理念",
        "suitableFor": "追求个性化、小班化与十五年一贯制培养，兼顾国内与国际升学路径的家庭",
        "features": "十五年全日制教育（「格鲁伯」「林待秋」双品牌），开设230—300余种课程与近200个社团，小班制（小学≤25人、中学≤24人）、一对一导学（导师最多带8人）、四季假期、主题式学习与五育全人素质教育。",
        "outcomes": "国内普通高中／国际高中（湖北林待秋梧桐湖学校、加拿大格鲁伯剑桥高中等）",
        "address": "",
        "notes": "招聘邮箱：hr@globeschool.cn",
        "source": "武汉东湖新技术开发区教育局官网、2025年初中部招生简章",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "武汉格鲁伯实验学校 民办学校 湖北省武汉市东湖新技术开发区茅店山西路 幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2008年（格鲁伯教育创办）、2012年（获东湖高新区办学许可，初中部创办） 林待秋 是（寄宿费5000元/年） 格鲁伯学校（另见历史号「格鲁伯实验学校」） 招聘邮箱：hr@globeschool.cn 初中6万元/生/年（30000元/学期，2025年），寄宿费5000元/年、餐费5200元/年（全日制学期收费） 按武汉市教育行政部门核定名额统一网上申请；品行端正、身心健康，家庭认同「仁爱与卓越」理念 追求个性化、小班化与十五年一贯制培养，兼顾国内与国际升学路径的家庭 十五年全日制教育（「格鲁伯」「林待秋」双品牌），开设230—300余种课程与近200个社团，小班制（小学≤25人、中学≤24人）、一对一导学（导师最多带8人）、四季假期、主题式学习与五育全人素质教育。 国内普通高中／国际高中（湖北林待秋梧桐湖学校、加拿大格鲁伯剑桥高中等） 武汉东湖新技术开发区教育局官网、2025年初中部招生简章",
        "children": []
      },
      {
        "name": "沈阳福瑞森林学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "辽宁沈阳",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2010年",
        "founder": "王禹弘",
        "boarding": "否",
        "boardingText": "否",
        "fee": "幼儿部学费: 4500元/月；小学部学费: 46000元/年；初中部学费: 48000元/年（全日制学期收费）",
        "wechat": "沈阳华德福（学校历史官方公众号）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、ADHD孩子、有特殊天赋的孩子、对传统文化有兴趣热爱中医的初中毕业生、想要有成绩又有动力的孩子、热爱动手实践、自然探索的孩子",
        "features": "沈阳福瑞森林学校——森林里的自在教育。学校坐落于棋盘山国家森林公园，碧翠环绕，四时分明。学校成立于2010年，占地面积200余亩，是一所民办非营利学校。设立幼儿部、小学部、中学部和国际高中部。；福瑞教育是尊重生命的教育，我们以儿童发展规律为基础，注重培养德行与智慧，以艺术化教学手段激发孩子兴趣，发展孩子能力，并结合体制教育的成熟经验进行学科知识的融合，致力于培养: 德为其本，内心充盈，外在强健，自强不息，知行合一，心怀天下的栋梁之才。",
        "outcomes": "福瑞森林学校小学部和初中部都拥有办学资质，可以正常参加沈阳市中考，也可以选择学校设立的国际高中部。福瑞共建人与自然和谐发展，用健康平衡的方式，培养学生富有创造力和想象力，懂艺术，发现学生兴趣，激发学生内驱力，树立目标感，帮助学生最终获得幸福感的能力。",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "沈阳福瑞森林学校 民办学校 辽宁沈阳 幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2010年 王禹弘 否 沈阳华德福（学校历史官方公众号） 幼儿部学费: 4500元/月；小学部学费: 46000元/年；初中部学费: 48000元/年（全日制学期收费） 面试孩子+家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、ADHD孩子、有特殊天赋的孩子、对传统文化有兴趣热爱中医的初中毕业生、想要有成绩又有动力的孩子、热爱动手实践、自然探索的孩子 沈阳福瑞森林学校——森林里的自在教育。学校坐落于棋盘山国家森林公园，碧翠环绕，四时分明。学校成立于2010年，占地面积200余亩，是一所民办非营利学校。设立幼儿部、小学部、中学部和国际高中部。；福瑞教育是尊重生命的教育，我们以儿童发展规律为基础，注重培养德行与智慧，以艺术化教学手段激发孩子兴趣，发展孩子能力，并结合体制教育的成熟经验进行学科知识的融合，致力于培养: 德为其本，内心充盈，外在强健，自强不息，知行合一，心怀天下的栋梁之才。 福瑞森林学校小学部和初中部都拥有办学资质，可以正常参加沈阳市中考，也可以选择学校设立的国际高中部。福瑞共建人与自然和谐发展，用健康平衡的方式，培养学生富有创造力和想象力，懂艺术，发现学生兴趣，激发学生内驱力，树立目标感，帮助学生最终获得幸福感的能力。",
        "children": []
      },
      {
        "name": "大连市瓦房店太阳谷华夏学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "辽宁",
        "grades": "小学（6-12岁）、初中（13-15岁）",
        "founded": "2018年",
        "founder": "李显峰",
        "boarding": "是",
        "boardingText": "是（没有要求，一年级到初中，高中）",
        "fee": "6万/年（全日制学期收费）",
        "wechat": "太阳谷华夏学校（亦称「太阳谷学校」）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "",
        "features": "立志红色文化，培养经世大才",
        "outcomes": "大才，输送国家",
        "address": "",
        "notes": "这是总校，体系特别强大，从幼儿园到中职，企业家培训，师资培训，有3所分校，2所幼儿园，2所职校，全国一百多所书院",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "大连市瓦房店太阳谷华夏学校 民办学校 辽宁 小学（6-12岁）、初中（13-15岁） 2018年 李显峰 是（没有要求，一年级到初中，高中） 6万/年（全日制学期收费） 太阳谷华夏学校（亦称「太阳谷学校」） 面试孩子+家长 立志红色文化，培养经世大才 大才，输送国家 这是总校，体系特别强大，从幼儿园到中职，企业家培训，师资培训，有3所分校，2所幼儿园，2所职校，全国一百多所书院",
        "children": []
      },
      {
        "name": "重庆南明新学道学校",
        "library": "schools",
        "url": "http://www.beijingnewessence.com",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "重庆",
        "grades": "小学（6-12岁）、初中（13-15岁）",
        "founded": "2019年",
        "founder": "",
        "boarding": "是",
        "boardingText": "是",
        "fee": "",
        "wechat": "重庆江北新学道学校（另见「南明新学道学校」表述）",
        "websiteNote": "",
        "links": [
          {
            "label": "集团官网",
            "url": "http://www.beijingnewessence.com"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "重庆南明新学道学校 民办学校 重庆 小学（6-12岁）、初中（13-15岁） 2019年 是 重庆江北新学道学校（另见「南明新学道学校」表述）",
        "children": []
      },
      {
        "name": "田字格小学",
        "library": "schools",
        "url": "https://www.tianzigengo.com",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "贵州遵义",
        "grades": "小学（6-12岁）",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "田字格兴隆实验小学（另有「田字格公益」）",
        "websiteNote": "",
        "links": [
          {
            "label": "公益官网",
            "url": "https://www.tianzigengo.com"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "田字格小学 民办学校 贵州遵义 小学（6-12岁） 田字格兴隆实验小学（另有「田字格公益」）",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "school-3",
    "library": "schools",
    "title": "国际学校",
    "customNum": "3",
    "intro": [
      {
        "text": "以国际化课程体系（IB／AP／A-Level／CCSS 等）或中外双轨升学为主要导向的学校。",
        "segments": [
          {
            "type": "text",
            "text": "以国际化课程体系（IB／AP／A-Level／CCSS 等）或中外双轨升学为主要导向的学校。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "明湾学校",
        "library": "schools",
        "url": "https://www.mingwanschool.org.cn",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "深圳",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "深圳明湾学校",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://www.mingwanschool.org.cn"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "明湾学校 国际学校 深圳 深圳明湾学校",
        "children": []
      },
      {
        "name": "海培融合教育",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "深圳",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "海培融合教育 国际学校 深圳",
        "children": []
      },
      {
        "name": "深圳道尔顿新华公学（现更名深圳道新学校）",
        "library": "schools",
        "url": "https://www.szns.gov.cn",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "广东省深圳市南山区学苑大道1000号",
        "grades": "小学（6-12岁）、初中（13-15岁）",
        "founded": "2016年",
        "founder": "陈新华、王木辉、庄跃南",
        "boarding": "是",
        "boardingText": "是（住宿费5000元/学期）",
        "fee": "小学74000元/学期、初中76000元/学期（全日制学期收费）",
        "wechat": "深圳道尔顿新华公学（更名前官方公众号）",
        "websiteNote": "",
        "links": [
          {
            "label": "南山区政府",
            "url": "https://www.szns.gov.cn"
          },
          {
            "label": "择校平台专题",
            "url": "http://ded.gbazexiao.com"
          }
        ],
        "admission": "符合深圳市教育局入学政策，笔试+面试",
        "suitableFor": "",
        "features": "国际道尔顿教育协会在中国评估认证并授权的第一所「国际道尔顿学校」；20—25人小班、走班制、契约式教与学，混龄家庭制自主管理；国家基础课程＋国际理解课程＋领袖素质课程的CIL融合体系，注重4C能力。",
        "outcomes": "双语双轨升学（国内中考／国际方向）",
        "address": "",
        "notes": "",
        "source": "学校官网 ded.gbazexiao.com、育路教育2027入学条件及收费标准",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "深圳道尔顿新华公学（现更名深圳道新学校） 国际学校 广东省深圳市南山区学苑大道1000号 小学（6-12岁）、初中（13-15岁） 2016年 陈新华、王木辉、庄跃南 是（住宿费5000元/学期） 小学74000元/学期、初中76000元/学期（全日制学期收费） 深圳道尔顿新华公学（更名前官方公众号） 符合深圳市教育局入学政策，笔试+面试 国际道尔顿教育协会在中国评估认证并授权的第一所「国际道尔顿学校」；20—25人小班、走班制、契约式教与学，混龄家庭制自主管理；国家基础课程＋国际理解课程＋领袖素质课程的CIL融合体系，注重4C能力。 双语双轨升学（国内中考／国际方向） 学校官网 ded.gbazexiao.com、育路教育2027入学条件及收费标准",
        "children": []
      },
      {
        "name": "丽江市古城区耀佳学校",
        "library": "schools",
        "url": "http://www.sunriseacademy.cn",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "云南省丽江市古城区束河街道雪山艺术村16-3",
        "grades": "小学（6-12岁）、初中（13-15岁）",
        "founded": "前身2013年，2020年5月更名耀佳学校",
        "founder": "殷涛（校长）",
        "boarding": "",
        "boardingText": "",
        "fee": "小学31750元/学期、初中34250元/学期（全日制学期收费）",
        "wechat": "耀佳学校（& 爱佳蓓幼儿园）",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "http://www.sunriseacademy.cn"
          }
        ],
        "admission": "符合丽江市古城区义务教育阶段入学规定的中外籍适龄儿童，提交申请并面谈",
        "suitableFor": "希望小班化、英语沉浸与多元文化环境的本地、外地及外籍学生",
        "features": "民办非营利九年制义务教育学校；每班不超过18人、「一人一案」，国家必修课程外开设全外教沉浸式英文（每日外教不少于三节），以艺术村与丽江本土资源为课堂；15%本地＋65%外地＋20%外籍组成「世界班级」，双通道升学与留学一站式服务。",
        "outcomes": "国内升学或海外本科（双通道升学）",
        "address": "",
        "notes": "",
        "source": "学校官网 sunriseacademy.cn（学校简介、建校背景、招生启事）",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "丽江市古城区耀佳学校 国际学校 云南省丽江市古城区束河街道雪山艺术村16-3 小学（6-12岁）、初中（13-15岁） 前身2013年，2020年5月更名耀佳学校 殷涛（校长） 小学31750元/学期、初中34250元/学期（全日制学期收费） 耀佳学校（& 爱佳蓓幼儿园） 符合丽江市古城区义务教育阶段入学规定的中外籍适龄儿童，提交申请并面谈 希望小班化、英语沉浸与多元文化环境的本地、外地及外籍学生 民办非营利九年制义务教育学校；每班不超过18人、「一人一案」，国家必修课程外开设全外教沉浸式英文（每日外教不少于三节），以艺术村与丽江本土资源为课堂；15%本地＋65%外地＋20%外籍组成「世界班级」，双通道升学与留学一站式服务。 国内升学或海外本科（双通道升学） 学校官网 sunriseacademy.cn（学校简介、建校背景、招生启事）",
        "children": []
      },
      {
        "name": "SGAA学习中心",
        "library": "schools",
        "url": "https://www.sgaa.cn",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "成都",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "SGAA学习中心",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://www.sgaa.cn"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "SGAA学习中心 国际学校 成都 SGAA学习中心",
        "children": []
      },
      {
        "name": "北京未来科技书院",
        "library": "schools",
        "url": "https://www.novusacademy.cn",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "北京市昌平区",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）、高中（16-18岁）、中职",
        "founded": "2021年",
        "founder": "",
        "boarding": "是",
        "boardingText": "是（K-12适龄学生）",
        "fee": "⭐小学1-5年级：98,000元/学年；⭐中考方向6-8年级：98,000元/学年；⭐中考方向9年级：108,000元/学年其他费用；⭐国际升学IGCSE课程（6-10年级）：178,000元/学年；⭐国际升学A-Level/AP课程（11-12年级）：188,000元/学年；⭐餐费：5,790元/学年；⭐杂费：6,500元/学年（全日制学期收费）",
        "wechat": "北京未来科技书院",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://www.novusacademy.cn"
          }
        ],
        "admission": "面试家长",
        "suitableFor": "想要有自我探索空间的孩子、厌学/休学的孩子、反抗或不适应应试教育的孩子、ASD孩子（高功能阿斯伯格）、有特殊天赋的孩子",
        "features": "在遵循国家义务教育课程的基础上，未来科技书院借鉴了中外先进的课程理念和教学模式，将义务教育课程、国际课程与校本课程理念深度融合。；1、全日候学校；每天开放13小时的社区。未来科技书院致力于打造一个以深度学习、有效学习、自驱学习为核心的7*13全日候学习、生活社区。；2、长在图书馆里的学校；学校整体嵌入开放图书馆内，拥有中文、英语、德语、法语、拉丁语等典籍藏书共计40000余册。；3、一人一课表；学校采用一对一课程学习、小组课学习（3-6人）、超小班班课（每班最多16人）三种班型。在课程学习、作业、考试、学校活动等方面，学生可以自主选课和辅助选课，必修课与选修课相结合。；4、双导师陪伴；学校实施“双导师”陪伴与指导制度，为学生第一时间提供各方面的帮助与指导。定期与学生沟通，组织多样的小组活动，鼓励学生建立温暖、有爱、向上的关系，引导学生逐渐认识和设计自己的人生。；博雅阅读；学校人文社科团队开发了大语文博雅阅读体系，在小学到中学的整本书阅读阶梯中，辅助使用配套阅读策略，使学生的阅读量达到平均标准的3-10倍，该体系参考并包含了IB课程标准、美国Common Core课程标准、中国国家教育课程标准。阅读书目涵盖人文、艺术、数学、科学等。；跨学科项目制（PBL）学习；学校人文、理工、艺术三大教师团队联合开发从小学到中学的通选主题研究。根据不同的学业阶段，学生选择自己喜欢的主题进行深入研究，如：自然博物笔记、现代交通科技与文化、中西方思想对话等项目。学校邀请海内外知名院校前沿学者以导师的身份参与项目指导。；国内方向；小学：全面覆盖和深化国家课程，以阅读和写作为核心，突出科学实验操作、特色体育项目（体适能、空手道、篮球/排球/高尔夫）、音乐（奥尔夫、乐器、视听唱）、艺术（绘画、设计、泥塑、版画等不同艺术形式）全面培养。；中学：高效率实现义务教育课程标准，以阅读和写作为核心，在批判性思维、创新力、健康品格、社会能力等领域深化发展。实施走班制与选课个性化课表，学术专长深化。；超小班授课，全面覆盖国家考试核心能力培养。按照一流大学升学标准进行个性化规划。领军与强基计划纵深课程。",
        "outcomes": "国内中考、国内高考、英国大学直升预科、国际申学",
        "address": "",
        "notes": "微信公众号：北京未来科技书院｜微信视频号：北京未来科技书院",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "北京未来科技书院 国际学校 北京市昌平区 幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）、高中（16-18岁）、中职 2021年 是（K-12适龄学生） 北京未来科技书院 曲晋老师：曲晋老师毕业于北京大学哲学系，曾任剑桥大学等英美多所著名大学访问学者。他曾任教多所中学名校，具有丰富的教学和管理经验，他也是大语文整书阅读体系和中国博雅教育的先行者。；曲老师对国内双一流大学和国际名校升学有丰富的经验，擅长对学生过程指导和个性化指导。同时，他也是中文课程和教育专家，一线经验极其丰富。具体指导过数百名学生升入国内国际名校,涵盖中高考、IBDP、 Alevel 、美高等体系。曲老师目前担任北京未来科技学科与学术负责人、阅读与写作中心主任。 ⭐小学1-5年级：98,000元/学年；⭐中考方向6-8年级：98,000元/学年；⭐中考方向9年级：108,000元/学年其他费用；⭐国际升学IGCSE课程（6-10年级）：178,000元/学年；⭐国际升学A-Level/AP课程（11-12年级）：188,000元/学年；⭐餐费：5,790元/学年；⭐杂费：6,500元/学年（全日制学期收费） 面试家长 想要有自我探索空间的孩子、厌学/休学的孩子、反抗或不适应应试教育的孩子、ASD孩子（高功能阿斯伯格）、有特殊天赋的孩子 在遵循国家义务教育课程的基础上，未来科技书院借鉴了中外先进的课程理念和教学模式，将义务教育课程、国际课程与校本课程理念深度融合。；1、全日候学校；每天开放13小时的社区。未来科技书院致力于打造一个以深度学习、有效学习、自驱学习为核心的7*13全日候学习、生活社区。；2、长在图书馆里的学校；学校整体嵌入开放图书馆内，拥有中文、英语、德语、法语、拉丁语等典籍藏书共计40000余册。；3、一人一课表；学校采用一对一课程学习、小组课学习（3-6人）、超小班班课（每班最多16人）三种班型。在课程学习、作业、考试、学校活动等方面，学生可以自主选课和辅助选课，必修课与选修课相结合。；4、双导师陪伴；学校实施“双导师”陪伴与指导制度，为学生第一时间提供各方面的帮助与指导。定期与学生沟通，组织多样的小组活动，鼓励学生建立温暖、有爱、向上的关系，引导学生逐渐认识和设计自己的人生。；博雅阅读；学校人文社科团队开发了大语文博雅阅读体系，在小学到中学的整本书阅读阶梯中，辅助使用配套阅读策略，使学生的阅读量达到平均标准的3-10倍，该体系参考并包含了IB课程标准、美国Common Core课程标准、中国国家教育课程标准。阅读书目涵盖人文、艺术、数学、科学等。；跨学科项目制（PBL）学习；学校人文、理工、艺术三大教师团队联合开发从小学到中学的通选主题研究。根据不同的学业阶段，学生选择自己喜欢的主题进行深入研究，如：自然博物笔记、现代交通科技与文化、中西方思想对话等项目。学校邀请海内外知名院校前沿学者以导师的身份参与项目指导。；国内方向；小学：全面覆盖和深化国家课程，以阅读和写作为核心，突出科学实验操作、特色体育项目（体适能、空手道、篮球/排球/高尔夫）、音乐（奥尔夫、乐器、视听唱）、艺术（绘画、设计、泥塑、版画等不同艺术形式）全面培养。；中学：高效率实现义务教育课程标准，以阅读和写作为核心，在批判性思维、创新力、健康品格、社会能力等领域深化发展。实施走班制与选课个性化课表，学术专长深化。；超小班授课，全面覆盖国家考试核心能力培养。按照一流大学升学标准进行个性化规划。领军与强基计划纵深课程。 国内中考、国内高考、英国大学直升预科、国际申学 微信公众号：北京未来科技书院｜微信视频号：北京未来科技书院",
        "children": []
      },
      {
        "name": "北京达罗捷派学校（JPED）",
        "library": "schools",
        "url": "https://www.daluojiepai.com",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "北京市朝阳区安贞西里四区17号（北三环校区）",
        "grades": "小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2017年",
        "founder": "敬沛",
        "boarding": "是",
        "boardingText": "是（寄宿/走读均可）",
        "fee": "",
        "wechat": "达罗捷派（JPED）",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://www.daluojiepai.com"
          }
        ],
        "admission": "",
        "suitableFor": "敢于挑战、勇于创新、富有同理心，具备成长型思维与主动性的孩子",
        "features": "以「全人教育」为核心，采用CCSS美国共同核心标准课程结合100% PBL项目式学习，翻转课堂、跨学科融合；1:5师生比，Cognia国际认证及College Board CEEB Code；学生发起Co-op实习实践中心，每周三固定社区义工服务。",
        "outcomes": "海外大学申请（美国、英国、加拿大、澳大利亚、新西兰、瑞典等）",
        "address": "",
        "notes": "2025年招生5-18岁；四届毕业生54人获8个国家315枚录取。",
        "source": "学校官网 daluojiepai.com（2025/2026年招募公告）、openapply 招生页",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "北京达罗捷派学校（JPED） 国际学校 北京市朝阳区安贞西里四区17号（北三环校区） 小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2017年 敬沛 是（寄宿/走读均可） 达罗捷派（JPED） 敢于挑战、勇于创新、富有同理心，具备成长型思维与主动性的孩子 以「全人教育」为核心，采用CCSS美国共同核心标准课程结合100% PBL项目式学习，翻转课堂、跨学科融合；1:5师生比，Cognia国际认证及College Board CEEB Code；学生发起Co-op实习实践中心，每周三固定社区义工服务。 海外大学申请（美国、英国、加拿大、澳大利亚、新西兰、瑞典等） 2025年招生5-18岁；四届毕业生54人获8个国家315枚录取。 学校官网 daluojiepai.com（2025/2026年招募公告）、openapply 招生页",
        "children": []
      },
      {
        "name": "UWC",
        "library": "schools",
        "url": "https://www.uwcchina.org",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "常熟",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "UWC常熟世界联合学院",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://www.uwcchina.org"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "UWC 国际学校 常熟 UWC常熟世界联合学院",
        "children": []
      },
      {
        "name": "台湾康桥",
        "library": "schools",
        "url": "https://kunshan.kcis.org.cn",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "江苏昆山",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "kcisec（华东康桥国际学校／康桥学校昆山校区）",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://kunshan.kcis.org.cn"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "台湾康桥 国际学校 江苏昆山 kcisec（华东康桥国际学校／康桥学校昆山校区）",
        "children": []
      },
      {
        "name": "ischool",
        "library": "schools",
        "url": "https://www.ischoolchn.com",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "海南",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "海南微城未来教育学校（另有「iSchool微城未来学校」官方署名）",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://www.ischoolchn.com"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "ischool 国际学校 海南 海南微城未来教育学校（另有「iSchool微城未来学校」官方署名）",
        "children": []
      },
      {
        "name": "武汉格鲁伯实验学校",
        "library": "schools",
        "url": "https://www.globeschool.cn/",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "湖北省武汉市东湖新技术开发区茅店山西路",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2008年（格鲁伯教育创办）、2012年（获东湖高新区办学许可，初中部创办）",
        "founder": "林待秋",
        "boarding": "是",
        "boardingText": "是（寄宿费5000元/年）",
        "fee": "初中6万元/生/年（30000元/学期，2025年），寄宿费5000元/年、餐费5200元/年（全日制学期收费）",
        "wechat": "格鲁伯学校（另见历史号「格鲁伯实验学校」）",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://www.globeschool.cn/"
          }
        ],
        "admission": "按武汉市教育行政部门核定名额统一网上申请；品行端正、身心健康，家庭认同「仁爱与卓越」理念",
        "suitableFor": "追求个性化、小班化与十五年一贯制培养，兼顾国内与国际升学路径的家庭",
        "features": "十五年全日制教育（「格鲁伯」「林待秋」双品牌），开设230—300余种课程与近200个社团，小班制（小学≤25人、中学≤24人）、一对一导学（导师最多带8人）、四季假期、主题式学习与五育全人素质教育。",
        "outcomes": "国内普通高中／国际高中（湖北林待秋梧桐湖学校、加拿大格鲁伯剑桥高中等）",
        "address": "",
        "notes": "招聘邮箱：hr@globeschool.cn",
        "source": "武汉东湖新技术开发区教育局官网、2025年初中部招生简章",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "武汉格鲁伯实验学校 国际学校 湖北省武汉市东湖新技术开发区茅店山西路 幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2008年（格鲁伯教育创办）、2012年（获东湖高新区办学许可，初中部创办） 林待秋 是（寄宿费5000元/年） 格鲁伯学校（另见历史号「格鲁伯实验学校」） 招聘邮箱：hr@globeschool.cn 初中6万元/生/年（30000元/学期，2025年），寄宿费5000元/年、餐费5200元/年（全日制学期收费） 按武汉市教育行政部门核定名额统一网上申请；品行端正、身心健康，家庭认同「仁爱与卓越」理念 追求个性化、小班化与十五年一贯制培养，兼顾国内与国际升学路径的家庭 十五年全日制教育（「格鲁伯」「林待秋」双品牌），开设230—300余种课程与近200个社团，小班制（小学≤25人、中学≤24人）、一对一导学（导师最多带8人）、四季假期、主题式学习与五育全人素质教育。 国内普通高中／国际高中（湖北林待秋梧桐湖学校、加拿大格鲁伯剑桥高中等） 武汉东湖新技术开发区教育局官网、2025年初中部招生简章",
        "children": []
      },
      {
        "name": "守一国际教育",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "河北廊坊霸州",
        "grades": "高中（16-18岁）",
        "founded": "2016",
        "founder": "范秀丽",
        "boarding": "是",
        "boardingText": "是（14-18）",
        "fee": "6万/学期（全日制学期收费）",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "反抗或不适应应试教育的孩子、想要有成绩又有动力的孩子、热爱动手实践、自然探索的孩子、想要有自我探索空间的孩子",
        "features": "AI自学，心性教育，国际路线",
        "outcomes": "出国留学，香港升学，国内高中升学",
        "address": "河北廊坊霸州市",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "守一国际教育 国际学校 河北廊坊霸州 高中（16-18岁） 2016 范秀丽 是（14-18） 6万/学期（全日制学期收费） 河北廊坊霸州市 面试孩子+家长 反抗或不适应应试教育的孩子、想要有成绩又有动力的孩子、热爱动手实践、自然探索的孩子、想要有自我探索空间的孩子 AI自学，心性教育，国际路线 出国留学，香港升学，国内高中升学",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "school-4",
    "library": "schools",
    "title": "全日制学习社区",
    "customNum": "4",
    "intro": [
      {
        "text": "非传统大班校舍形态，面向学生提供全日制共学、自主学习、项目制探索或社会化实践的小微学习社区。",
        "segments": [
          {
            "type": "text",
            "text": "非传统大班校舍形态，面向学生提供全日制共学、自主学习、项目制探索或社会化实践的小微学习社区。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "佛山悦谷社区",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "佛山",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "悦谷学习社区",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "佛山悦谷社区 全日制学习社区 佛山 悦谷学习社区",
        "children": []
      },
      {
        "name": "广州实务学堂",
        "library": "schools",
        "url": "https://cyw20031123.github.io/XueTangGuanWang/",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "广州",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "实务学堂（ShiWuXueTang）；邮箱：shiwuxuetang@163.com",
        "websiteNote": "",
        "links": [
          {
            "label": "项目主页",
            "url": "https://cyw20031123.github.io/XueTangGuanWang/"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "广州实务学堂 全日制学习社区 广州 实务学堂（ShiWuXueTang）；邮箱：shiwuxuetang@163.com",
        "children": []
      },
      {
        "name": "星火成长营",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "广州南沙",
        "grades": "小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2023年",
        "founder": "梁紫斐",
        "boarding": "是",
        "boardingText": "是（11岁以上）",
        "fee": "未填写（按月收费）",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "对传统文化有兴趣热爱中医的初中毕业生、有特殊天赋的孩子、ASD孩子（高功能阿斯伯格）、ADHD孩子、中重度抑郁的孩子、确诊抑郁的孩子、厌学/休学的孩子、反抗或不适应应试教育的孩子",
        "features": "恢复孩子身心健康，重拾安身立命自驱力",
        "outcomes": "恢复自驱力：蓄力传统教育、国际学校，提供心理咨询师和中医师项目作为职业路径",
        "address": "",
        "notes": "星星小火 微信： Xingxiaohuo2024",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "星火成长营 全日制学习社区 广州南沙 小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2023年 梁紫斐 是（11岁以上） 未填写（按月收费） 面试孩子+家长 对传统文化有兴趣热爱中医的初中毕业生、有特殊天赋的孩子、ASD孩子（高功能阿斯伯格）、ADHD孩子、中重度抑郁的孩子、确诊抑郁的孩子、厌学/休学的孩子、反抗或不适应应试教育的孩子 恢复孩子身心健康，重拾安身立命自驱力 恢复自驱力：蓄力传统教育、国际学校，提供心理咨询师和中医师项目作为职业路径 星星小火 微信： Xingxiaohuo2024",
        "children": []
      },
      {
        "name": "深圳乐蛙共学社",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "广东省深圳市龙岗区",
        "grades": "小学（6-12岁）",
        "founded": "2022年9月",
        "founder": "赵老师、柳老师",
        "boarding": "否",
        "boardingText": "否（无）",
        "fee": "4.2万一学期（全日制学期收费）",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子、面试家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、ADHD孩子、有特殊天赋的孩子、厌学/休学的孩子",
        "features": "小而美的小微学习社区、有爱的老师、自由探索的环境、个性化关注和指导、每两周一次社会化学习",
        "outcomes": "公立初中或国际中学",
        "address": "",
        "notes": "未来也计划自办初中",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "深圳乐蛙共学社 全日制学习社区 广东省深圳市龙岗区 小学（6-12岁） 2022年9月 赵老师、柳老师 否（无） 4.2万一学期（全日制学期收费） 面试孩子、面试家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、ADHD孩子、有特殊天赋的孩子、厌学/休学的孩子 小而美的小微学习社区、有爱的老师、自由探索的环境、个性化关注和指导、每两周一次社会化学习 公立初中或国际中学 未来也计划自办初中",
        "children": []
      },
      {
        "name": "先锋安格学习社区（深圳）",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "深圳",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "先锋安格学习社区（深圳） 全日制学习社区 深圳",
        "children": []
      },
      {
        "name": "中山市五桂山桂南学校",
        "library": "schools",
        "url": "http://www.zsgnxx.com",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "广东省中山市五桂山街道桂南马溪村环村西路3号",
        "grades": "小学（6-12岁）、初中（13-15岁）",
        "founded": "",
        "founder": "石磊（校长）",
        "boarding": "",
        "boardingText": "",
        "fee": "一学期几千元（具体金额未公开，全日制学期收费）",
        "wechat": "",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "http://www.zsgnxx.com"
          }
        ],
        "admission": "具有中山市学籍、户籍，或家长持中山市居住证",
        "suitableFor": "不适应内卷与刷题、需要艺术／运动／劳动与自主探索空间的孩子；校内有面向混龄自主学习的「自然之子班」",
        "features": "九年一贯制民办乡村学校，主要承接随迁子女；校内建美术馆与5间美术工作室，收藏学生作品30多万件，美术课坚持「不示范、不修改、不评价」；每天40分钟晨练、小学每周10节体育课，美好农场真农耕劳动课、全员琵琶、学生自主管理；另设20人以内的「自然之子班」（混龄、一人一课表）。",
        "outcomes": "保留中考通道；不以刷分和名校为唯一目标",
        "address": "",
        "notes": "学校主动把规模从2000多人缩减到1000多人以留出空间与资源；通过「千人种子」公益计划培训乡村美术教师。",
        "source": "学校公众号招生启事、腾讯新闻雨林探校专栏（2026-08-31／2026-10-14）、中山广播电视台、中山市教育局",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "中山市五桂山桂南学校 全日制学习社区 广东省中山市五桂山街道桂南马溪村环村西路3号 小学（6-12岁）、初中（13-15岁） 石磊（校长） 一学期几千元（具体金额未公开，全日制学期收费） 具有中山市学籍、户籍，或家长持中山市居住证 不适应内卷与刷题、需要艺术／运动／劳动与自主探索空间的孩子；校内有面向混龄自主学习的「自然之子班」 九年一贯制民办乡村学校，主要承接随迁子女；校内建美术馆与5间美术工作室，收藏学生作品30多万件，美术课坚持「不示范、不修改、不评价」；每天40分钟晨练、小学每周10节体育课，美好农场真农耕劳动课、全员琵琶、学生自主管理；另设20人以内的「自然之子班」（混龄、一人一课表）。 保留中考通道；不以刷分和名校为唯一目标 学校主动把规模从2000多人缩减到1000多人以留出空间与资源；通过「千人种子」公益计划培训乡村美术教师。 学校公众号招生启事、腾讯新闻雨林探校专栏（2026-08-31／2026-10-14）、中山广播电视台、中山市教育局",
        "children": []
      },
      {
        "name": "深圳小松树学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "广东省深圳市",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）",
        "founded": "2007年12月（幼儿部）、2010年9月（小学部）",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "小松树儿童家园（微信号 xss_school）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "深圳第一家华德福幼儿及小学实践团体，并筹建东莞半坡新校。",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "HiWaldorf 华德福教育网",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "深圳小松树学校 全日制学习社区 广东省深圳市 幼儿园（3-5岁）、小学（6-12岁） 2007年12月（幼儿部）、2010年9月（小学部） 小松树儿童家园（微信号 xss_school） 深圳第一家华德福幼儿及小学实践团体，并筹建东莞半坡新校。 HiWaldorf 华德福教育网",
        "children": []
      },
      {
        "name": "先锋亦奇社区",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "杭州",
        "grades": "高中（16-18岁）、18-22岁",
        "founded": "2025年",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "亦奇EachCommunity",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、热爱动手实践、自然探索的孩子、有特殊天赋的孩子",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "先锋亦奇社区 全日制学习社区 杭州 高中（16-18岁）、18-22岁 2025年 亦奇EachCommunity 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、热爱动手实践、自然探索的孩子、有特殊天赋的孩子",
        "children": []
      },
      {
        "name": "大理野区 yeah!space",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "大理",
        "grades": "高中（16-18岁）、18-22岁",
        "founded": "2023年9月",
        "founder": "",
        "boarding": "是",
        "boardingText": "是",
        "fee": "4.8w/年（学费+午餐）（全日制学期收费）",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、有特殊天赋的孩子、热爱动手实践、自然探索的孩子",
        "features": "1.基于概念和思维方式的深度学习 2.实践和项目制 3.支持学生探索自我意义",
        "outcomes": "用社会资源完成社会化（多元尝试，找到自己的热爱，进行社会实践，进入社会找到自己的价值）",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "大理野区 yeah!space 全日制学习社区 大理 高中（16-18岁）、18-22岁 2023年9月 是 4.8w/年（学费+午餐）（全日制学期收费） 面试孩子 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、有特殊天赋的孩子、热爱动手实践、自然探索的孩子 1.基于概念和思维方式的深度学习 2.实践和项目制 3.支持学生探索自我意义 用社会资源完成社会化（多元尝试，找到自己的热爱，进行社会实践，进入社会找到自己的价值）",
        "children": []
      },
      {
        "name": "问渠共学社区（问渠）",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "大理",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "问渠社（INQUA；WeChat 15475087）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "问渠共学社区（问渠） 全日制学习社区 大理 问渠社（INQUA；WeChat 15475087）",
        "children": []
      },
      {
        "name": "SGAA学习中心",
        "library": "schools",
        "url": "https://www.sgaa.cn",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "成都",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "SGAA学习中心",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://www.sgaa.cn"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "SGAA学习中心 全日制学习社区 成都 SGAA学习中心",
        "children": []
      },
      {
        "name": "三川学社",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "成都",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "三川学社 全日制学习社区 成都",
        "children": []
      },
      {
        "name": "先锋安格学习社区（成都）",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "成都",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "先锋安格学习社区（成都） 全日制学习社区 成都",
        "children": []
      },
      {
        "name": "好奇学习社区",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "成都",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "CURIONESTY好奇学习社区（curionesty）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "好奇学习社区 全日制学习社区 成都 CURIONESTY好奇学习社区（curionesty）",
        "children": []
      },
      {
        "name": "播撒学习社区",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "成都",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "BOSA播撒社区（另有「BOSA播撒教育」）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "播撒学习社区 全日制学习社区 成都 BOSA播撒社区（另有「BOSA播撒教育」）",
        "children": []
      },
      {
        "name": "贰贰少年创新中心",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "成都",
        "grades": "小学（6-12岁）",
        "founded": "",
        "founder": "",
        "boarding": "是",
        "boardingText": "是",
        "fee": "未填写（全日制学期收费）",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、对传统文化有兴趣热爱中医的初中毕业生、想要有成绩又有动力的孩子",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "贰贰少年创新中心 全日制学习社区 成都 小学（6-12岁） 是 未填写（全日制学期收费） 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、对传统文化有兴趣热爱中医的初中毕业生、想要有成绩又有动力的孩子",
        "children": []
      },
      {
        "name": "智善好学堂",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "成都市武侯区",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "1994年",
        "founder": "尚加富",
        "boarding": "否",
        "boardingText": "否",
        "fee": "200元/小时",
        "wechat": "智善好学堂（HXT-edu；另有 Etar-edu）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试家长、面试孩子+家长",
        "suitableFor": "反抗或不适应应试教育的孩子、想要有自我探索空间的孩子、有特殊天赋的孩子",
        "features": "以培养生活能力为主线的多语多科融合的学习",
        "outcomes": "少年班/国际名校",
        "address": "",
        "notes": "只对父母大学文化程度以上的家庭",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "智善好学堂 全日制学习社区 成都市武侯区 幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 1994年 尚加富 否 200元/小时 智善好学堂（HXT-edu；另有 Etar-edu） 面试家长、面试孩子+家长 反抗或不适应应试教育的孩子、想要有自我探索空间的孩子、有特殊天赋的孩子 以培养生活能力为主线的多语多科融合的学习 少年班/国际名校 只对父母大学文化程度以上的家庭",
        "children": []
      },
      {
        "name": "探月教育",
        "library": "schools",
        "url": "https://www.moonshotacademy.cn",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "北京",
        "grades": "18-22岁",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "探月教育",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://www.moonshotacademy.cn"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "探月教育 全日制学习社区 北京 18-22岁 探月教育",
        "children": []
      },
      {
        "name": "洞回学社",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "北京",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "洞回学社",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "洞回学社 全日制学习社区 北京 洞回学社",
        "children": []
      },
      {
        "name": "啊呜创想学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "北京市昌平区",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）",
        "founded": "2014年",
        "founder": "木耳娘等",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "啊呜创想",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "没有固定课表，学生自主决定各科学习任务与完成时间，教师站在侧面像教练一样把问题抛给学生，培养自主解决问题与独立思考能力。",
        "outcomes": "",
        "address": "",
        "notes": "最初为暑期托管班后转全日制，学生规模极小（2016年报道为8个孩子）；公开报道停留在2016年，当前办学状态待核实。",
        "source": "新学说（转载于芥末堆）《关停、争议、新建，中国创新学校的不同命运曲线》",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "啊呜创想学校 全日制学习社区 北京市昌平区 幼儿园（3-5岁）、小学（6-12岁） 2014年 木耳娘等 啊呜创想 没有固定课表，学生自主决定各科学习任务与完成时间，教师站在侧面像教练一样把问题抛给学生，培养自主解决问题与独立思考能力。 最初为暑期托管班后转全日制，学生规模极小（2016年报道为8个孩子）；公开报道停留在2016年，当前办学状态待核实。 新学说（转载于芥末堆）《关停、争议、新建，中国创新学校的不同命运曲线》",
        "children": []
      },
      {
        "name": "北京明水华德福学校（明水学苑）",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "北京市通州区",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）",
        "founded": "2011年（幼儿园）、2015年（小学）",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "奇妙家—北京通州华德福实践园（qimiaojia-huadefu，明水学苑早期公众号）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "华德福教育实践，由幼儿园、小学与农场三部分组成。",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "HiWaldorf 华德福教育网",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "北京明水华德福学校（明水学苑） 全日制学习社区 北京市通州区 幼儿园（3-5岁）、小学（6-12岁） 2011年（幼儿园）、2015年（小学） 奇妙家—北京通州华德福实践园（qimiaojia-huadefu，明水学苑早期公众号） 华德福教育实践，由幼儿园、小学与农场三部分组成。 HiWaldorf 华德福教育网",
        "children": []
      },
      {
        "name": "西安半校学习社区（西安半校复元社区）",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "陕西省西安市",
        "grades": "初中（13-15岁）、高中（16-18岁）",
        "founded": "2014年9月",
        "founder": "邢莉",
        "boarding": "否",
        "boardingText": "否",
        "fee": "未填写（全日制学期/特定时间段收费）",
        "wechat": "半校社区（HALF COMMUNITY）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试家长、面试孩子",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子",
        "features": "给孩子一个安全自由支持包容的“第三空间”，让他们在这里安顿身心、重构自我、找到方向；以青少年自我认知为主导自主研发的课程体系，一对一的导师陪伴模式，持续的家庭教练支持。",
        "outcomes": "国内中考高考、出国留学、职高或国外大专",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "西安半校学习社区（西安半校复元社区） 全日制学习社区 陕西省西安市 初中（13-15岁）、高中（16-18岁） 2014年9月 邢莉 否 未填写（全日制学期/特定时间段收费） 半校社区（HALF COMMUNITY） 面试家长、面试孩子 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子 给孩子一个安全自由支持包容的“第三空间”，让他们在这里安顿身心、重构自我、找到方向；以青少年自我认知为主导自主研发的课程体系，一对一的导师陪伴模式，持续的家庭教练支持。 国内中考高考、出国留学、职高或国外大专",
        "children": []
      },
      {
        "name": "实务学堂",
        "library": "schools",
        "url": "https://cyw20031123.github.io/XueTangGuanWang/",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "上海",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "实务学堂（ShiWuXueTang）",
        "websiteNote": "",
        "links": [
          {
            "label": "项目主页",
            "url": "https://cyw20031123.github.io/XueTangGuanWang/"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "实务学堂 全日制学习社区 上海 实务学堂（ShiWuXueTang）",
        "children": []
      },
      {
        "name": "致极学院（致极书院）",
        "library": "schools",
        "url": "https://www.aretecollege.cn",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "上海",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "致极学院（erxiang6D）",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://www.aretecollege.cn"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "致极学院（致极书院） 全日制学习社区 上海 致极学院（erxiang6D）",
        "children": []
      },
      {
        "name": "苏州番茄森林学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "苏州",
        "grades": "小学（6-12岁）、初中（13-15岁）",
        "founded": "2025年9月",
        "founder": "panda",
        "boarding": "是",
        "boardingText": "是",
        "fee": "",
        "wechat": "番茄森林学校",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、ADHD孩子、有特殊天赋的孩子",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "苏州番茄森林学校 全日制学习社区 苏州 小学（6-12岁）、初中（13-15岁） 2025年9月 panda 是 番茄森林学校 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、ADHD孩子、有特殊天赋的孩子",
        "children": []
      },
      {
        "name": "玄德山海",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "安徽省六安市",
        "grades": "小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2021年6月",
        "founder": "刘凤鸿",
        "boarding": "是",
        "boardingText": "是（二年级以上）",
        "fee": "未填写（按月收费）",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子、面试家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、中重度抑郁的孩子、ADHD孩子、有特殊天赋的孩子",
        "features": "“东方底蕴，世界公民”；以传统文化，中华武术给孩子筑基，恢复生命活力",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "玄德山海 全日制学习社区 安徽省六安市 小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2021年6月 刘凤鸿 是（二年级以上） 未填写（按月收费） 面试孩子、面试家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、中重度抑郁的孩子、ADHD孩子、有特殊天赋的孩子 “东方底蕴，世界公民”；以传统文化，中华武术给孩子筑基，恢复生命活力",
        "children": []
      },
      {
        "name": "自在村",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "郑州",
        "grades": "初中（13-15岁）、高中（16-18岁）、18-22岁",
        "founded": "2025年",
        "founder": "杨志远",
        "boarding": "否",
        "boardingText": "否",
        "fee": "4500元/月（按月收费）",
        "wechat": "自在村",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子",
        "features": "自主学习。孩子安排课表，自主选择是否上课。",
        "outcomes": "孩子发展出自主力、自驱力、内在力量后自主选择、自己决定自己的未来",
        "address": "郑州市惠济区东赵村",
        "notes": "志远老师微信：zhiyuan00800",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "自在村 全日制学习社区 郑州 初中（13-15岁）、高中（16-18岁）、18-22岁 2025年 杨志远 否 4500元/月（按月收费） 自在村 郑州市惠济区东赵村 面试家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子 自主学习。孩子安排课表，自主选择是否上课。 孩子发展出自主力、自驱力、内在力量后自主选择、自己决定自己的未来 志远老师微信：zhiyuan00800",
        "children": []
      },
      {
        "name": "觅渡书院",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "青岛",
        "grades": "小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2024年8月",
        "founder": "三位践行新教育的一线教师",
        "boarding": "是",
        "boardingText": "是（12–18岁）",
        "fee": "崂山校区：48600/年+20000/年食宿费；市北校区：53000/年+5400/年餐费（全日制学期收费）",
        "wechat": "觅渡书院",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "反抗或不适应应试教育的孩子、厌学/休学的孩子、想要有成绩又有动力的孩子、热爱动手实践、自然探索的孩子、ADHD孩子、想要有自我探索空间的孩子、有特殊天赋的孩子",
        "features": "开设阅读，艺术，生活，体育，社会融入五大特色课程，基于华德福教育为基础，为不适应学校的孩子提供一个间隔年。；将国际先进的对于学困孩子的干预方法辅助教育，用原始反射及颅骶节律，帮助孩子恢复生命里及学习力。（小学阶段可招收Adhd，可以达到良好的干预效果）",
        "outcomes": "根据孩子的特质，带领他们积极探索各类职业方向及学业规划，帮助孩子找到自己适合的方向。",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "觅渡书院 全日制学习社区 青岛 小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2024年8月 三位践行新教育的一线教师 是（12–18岁） 觅渡书院 崂山校区：48600/年+20000/年食宿费；市北校区：53000/年+5400/年餐费（全日制学期收费） 面试孩子+家长 反抗或不适应应试教育的孩子、厌学/休学的孩子、想要有成绩又有动力的孩子、热爱动手实践、自然探索的孩子、ADHD孩子、想要有自我探索空间的孩子、有特殊天赋的孩子 开设阅读，艺术，生活，体育，社会融入五大特色课程，基于华德福教育为基础，为不适应学校的孩子提供一个间隔年。；将国际先进的对于学困孩子的干预方法辅助教育，用原始反射及颅骶节律，帮助孩子恢复生命里及学习力。（小学阶段可招收Adhd，可以达到良好的干预效果） 根据孩子的特质，带领他们积极探索各类职业方向及学业规划，帮助孩子找到自己适合的方向。",
        "children": []
      },
      {
        "name": "青岛桃李蹊华德福学校（爱的花园幼儿园）",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "山东省青岛市黄岛区",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）",
        "founded": "2017年11月（小学部）",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "爱的花园（aidehuayuanhd）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "HiWaldorf 华德福教育网",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "青岛桃李蹊华德福学校（爱的花园幼儿园） 全日制学习社区 山东省青岛市黄岛区 幼儿园（3-5岁）、小学（6-12岁） 2017年11月（小学部） 爱的花园（aidehuayuanhd） HiWaldorf 华德福教育网",
        "children": []
      },
      {
        "name": "律法之子，青少年涉外法律职业规划",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "上海，攀枝花，线上，西南政法大学校园，国外交换",
        "grades": "小学（6-12岁）、初中（13-15岁）、高中（16-18岁）、18-22岁",
        "founded": "2024年",
        "founder": "牛犇",
        "boarding": "否",
        "boardingText": "否",
        "fee": "5万/年（按特定时间段收费）",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、有特殊天赋的孩子、想要有成绩又有动力的孩子",
        "features": "12岁起就可以拿到川大毕业证，学位证，法考，雅思，注册会计师备考",
        "outcomes": "涉外律师，公检法，法务等",
        "address": "",
        "notes": "全闭环，学历，法律证书，法律实务，同时进行",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "律法之子，青少年涉外法律职业规划 全日制学习社区 上海，攀枝花，线上，西南政法大学校园，国外交换 小学（6-12岁）、初中（13-15岁）、高中（16-18岁）、18-22岁 2024年 牛犇 否 5万/年（按特定时间段收费） 面试孩子+家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、有特殊天赋的孩子、想要有成绩又有动力的孩子 12岁起就可以拿到川大毕业证，学位证，法考，雅思，注册会计师备考 涉外律师，公检法，法务等 全闭环，学历，法律证书，法律实务，同时进行",
        "children": []
      },
      {
        "name": "溪源共学村",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "地区待补充",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "溪源共学村 全日制学习社区 地区待补充",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "school-5",
    "library": "schools",
    "title": "全人教育",
    "customNum": "5",
    "intro": [
      {
        "text": "明确以全人教育、华德福、蒙氏、耕读或自然教育为核心理念的学校与学园。",
        "segments": [
          {
            "type": "text",
            "text": "明确以全人教育、华德福、蒙氏、耕读或自然教育为核心理念的学校与学园。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "仁智实验学校（华德福）",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "深圳",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "暂无独立官网（见政务/第三方页）",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "仁智实验学校（华德福） 全人教育 深圳",
        "children": []
      },
      {
        "name": "海培融合教育",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "深圳",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "海培融合教育 全人教育 深圳",
        "children": []
      },
      {
        "name": "深圳小松树学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "广东省深圳市",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）",
        "founded": "2007年12月（幼儿部）、2010年9月（小学部）",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "小松树儿童家园（微信号 xss_school）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "深圳第一家华德福幼儿及小学实践团体，并筹建东莞半坡新校。",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "HiWaldorf 华德福教育网",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "深圳小松树学校 全人教育 广东省深圳市 幼儿园（3-5岁）、小学（6-12岁） 2007年12月（幼儿部）、2010年9月（小学部） 小松树儿童家园（微信号 xss_school） 深圳第一家华德福幼儿及小学实践团体，并筹建东莞半坡新校。 HiWaldorf 华德福教育网",
        "children": []
      },
      {
        "name": "宁波旌永教育",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "浙江宁波",
        "grades": "初中（13-15岁）、高中（16-18岁）、小学（6-12岁）、18-22岁、中职",
        "founded": "2019年",
        "founder": "王姚萍",
        "boarding": "是",
        "boardingText": "是（12岁-20岁）",
        "fee": "16800/月（按月收费）",
        "wechat": "旌永教育智慧家长（jyjy20200808）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子、面试家长",
        "suitableFor": "反抗或不适应应试教育的孩子、厌学/休学的孩子、想要有自我探索空间的孩子、确诊抑郁的孩子、热爱动手实践、自然探索的孩子",
        "features": "自然教育，用一个村托举一个孩子",
        "outcomes": "复学 PBL创业多元化路径",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "宁波旌永教育 全人教育 浙江宁波 初中（13-15岁）、高中（16-18岁）、小学（6-12岁）、18-22岁、中职 2019年 王姚萍 是（12岁-20岁） 16800/月（按月收费） 旌永教育智慧家长（jyjy20200808） 面试孩子、面试家长 反抗或不适应应试教育的孩子、厌学/休学的孩子、想要有自我探索空间的孩子、确诊抑郁的孩子、热爱动手实践、自然探索的孩子 自然教育，用一个村托举一个孩子 复学 PBL创业多元化路径",
        "children": []
      },
      {
        "name": "南田北土",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "杭州",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "南田北土 全人教育 杭州",
        "children": []
      },
      {
        "name": "杭州满园",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "杭州",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）",
        "founded": "2009年",
        "founder": "",
        "boarding": "否",
        "boardingText": "否",
        "fee": "",
        "wechat": "杭州满园（hzmyhdf）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、想要有成绩又有动力的孩子、热爱动手实践、自然探索的孩子",
        "features": "华德福 自然 全人",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "杭州满园 全人教育 杭州 幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁） 2009年 否 杭州满园（hzmyhdf） 面试孩子+家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、想要有成绩又有动力的孩子、热爱动手实践、自然探索的孩子 华德福 自然 全人",
        "children": []
      },
      {
        "name": "绍兴少年之光部落",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "浙江绍兴",
        "grades": "小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2023年",
        "founder": "胡子",
        "boarding": "是",
        "boardingText": "是",
        "fee": "未填写（按月收费）",
        "wechat": "孩子们的秘密基地",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子、面试家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、ADHD孩子、ASD孩子（高功能阿斯伯格）、热爱动手实践、自然探索的孩子",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "公众号：孩子们的秘密基地",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "绍兴少年之光部落 全人教育 浙江绍兴 小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2023年 胡子 是 未填写（按月收费） 孩子们的秘密基地 面试孩子、面试家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、ADHD孩子、ASD孩子（高功能阿斯伯格）、热爱动手实践、自然探索的孩子 公众号：孩子们的秘密基地",
        "children": []
      },
      {
        "name": "昆明明心书院",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "云南省",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）",
        "founded": "2014年9月",
        "founder": "孔竖飞 阿弘沁",
        "boarding": "否",
        "boardingText": "否",
        "fee": "3.8~4.8万/年（全日制学期收费）",
        "wechat": "昆明明心书院",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "想要有自我探索空间的孩子、有特殊天赋的孩子、反抗或不适应应试教育的孩子",
        "features": "传统文化与素质教育华德福教育相接合",
        "outcomes": "回体制/出国/其它非主流高中/自主学习",
        "address": "",
        "notes": "父母双方理念相同，孩子愿意上进",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "昆明明心书院 全人教育 云南省 幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁） 2014年9月 孔竖飞 阿弘沁 否 3.8~4.8万/年（全日制学期收费） 昆明明心书院 面试孩子+家长 想要有自我探索空间的孩子、有特殊天赋的孩子、反抗或不适应应试教育的孩子 传统文化与素质教育华德福教育相接合 回体制/出国/其它非主流高中/自主学习 父母双方理念相同，孩子愿意上进",
        "children": []
      },
      {
        "name": "华德福毓英新文化社区",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "大理",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "大理毓英新文化社区（同视频号）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "华德福毓英新文化社区 全人教育 大理 大理毓英新文化社区（同视频号）",
        "children": []
      },
      {
        "name": "猫猫果儿低级+高级",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "大理",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "猫猫果儿的平行世界",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "猫猫果儿低级+高级 全人教育 大理 猫猫果儿的平行世界",
        "children": []
      },
      {
        "name": "南十字星工坊",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "四川成都市",
        "grades": "初中（13-15岁）、高中（16-18岁）、18-22岁",
        "founded": "2025年",
        "founder": "",
        "boarding": "否",
        "boardingText": "否",
        "fee": "4.8万/年（按特定时间段收费）",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、有特殊天赋的孩子、热爱动手实践、自然探索的孩子",
        "features": "通过PBL项目式学习 ，让青少年以“真实的问题”为起点，以“生命的建造”为核心，以“团队的合作与表达”为过程，引领他们心灵的方向，唤醒并陪伴他们探索生命、恩赐和使命，找到自己的方向，重新成为一颗发光的星星。",
        "outcomes": "引领青年人心灵的方向，唤醒并陪伴他们探索生命、恩赐和使命，找到自己的方向。升学/就业/创业",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "南十字星工坊 全人教育 四川成都市 初中（13-15岁）、高中（16-18岁）、18-22岁 2025年 否 4.8万/年（按特定时间段收费） 面试孩子+家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、有特殊天赋的孩子、热爱动手实践、自然探索的孩子 通过PBL项目式学习 ，让青少年以“真实的问题”为起点，以“生命的建造”为核心，以“团队的合作与表达”为过程，引领他们心灵的方向，唤醒并陪伴他们探索生命、恩赐和使命，找到自己的方向，重新成为一颗发光的星星。 引领青年人心灵的方向，唤醒并陪伴他们探索生命、恩赐和使命，找到自己的方向。升学/就业/创业",
        "children": []
      },
      {
        "name": "东蜀华育学校（华德福）",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "成都",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "成都市锦江区东蜀华德福小学（cdsjjqdshdfxx）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "东蜀华育学校（华德福） 全人教育 成都 成都市锦江区东蜀华德福小学（cdsjjqdshdfxx）",
        "children": []
      },
      {
        "name": "好知乐之",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "北京",
        "grades": "",
        "founded": "2011年",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "好知乐之",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "头心手的同步发展，研究儿童身心发展并设置支持的课程，兼顾公立学校教学目标，从做中学，感受中学到思考中学。",
        "outcomes": "",
        "address": "",
        "notes": "源表注明有同名公众号（好知乐之）",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "好知乐之 全人教育 北京 2011年 好知乐之 头心手的同步发展，研究儿童身心发展并设置支持的课程，兼顾公立学校教学目标，从做中学，感受中学到思考中学。 源表注明有同名公众号（好知乐之）",
        "children": []
      },
      {
        "name": "北京明水华德福学校（明水学苑）",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "北京市通州区",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）",
        "founded": "2011年（幼儿园）、2015年（小学）",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "奇妙家—北京通州华德福实践园（qimiaojia-huadefu，明水学苑早期公众号）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "华德福教育实践，由幼儿园、小学与农场三部分组成。",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "HiWaldorf 华德福教育网",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "北京明水华德福学校（明水学苑） 全人教育 北京市通州区 幼儿园（3-5岁）、小学（6-12岁） 2011年（幼儿园）、2015年（小学） 奇妙家—北京通州华德福实践园（qimiaojia-huadefu，明水学苑早期公众号） 华德福教育实践，由幼儿园、小学与农场三部分组成。 HiWaldorf 华德福教育网",
        "children": []
      },
      {
        "name": "自然之地（青瓦学堂）",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "上海",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "青瓦学堂（motherground）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "自然之地（青瓦学堂） 全人教育 上海 青瓦学堂（motherground）",
        "children": []
      },
      {
        "name": "秦邦新篁自然成长中心",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "南京六合",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "秦邦新篁自然成长中心",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "秦邦新篁自然成长中心 全人教育 南京六合 秦邦新篁自然成长中心",
        "children": []
      },
      {
        "name": "苏州至善森林园",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "江苏省",
        "grades": "幼儿园（3-5岁）",
        "founded": "2021年",
        "founder": "周湘桃",
        "boarding": "否",
        "boardingText": "否",
        "fee": "",
        "wechat": "苏州稚善园（另有「苏州至善森林园-小助手」）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "想要有自我探索空间的孩子、想要有成绩又有动力的孩子、热爱动手实践、自然探索的孩子、高敏感孩子",
        "features": "森林园 大户外 远足徒步 华德福理念 传统文化融合",
        "outcomes": "",
        "address": "江苏省花山风景区（山上）",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "苏州至善森林园 全人教育 江苏省 幼儿园（3-5岁） 2021年 周湘桃 否 苏州稚善园（另有「苏州至善森林园-小助手」） 江苏省花山风景区（山上） 想要有自我探索空间的孩子、想要有成绩又有动力的孩子、热爱动手实践、自然探索的孩子、高敏感孩子 森林园 大户外 远足徒步 华德福理念 传统文化融合",
        "children": []
      },
      {
        "name": "栖萌森林学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "安徽合肥",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "栖萌森林学校",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "栖萌森林学校 全人教育 安徽合肥 栖萌森林学校",
        "children": []
      },
      {
        "name": "青檀学堂",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "安徽宣城泾县",
        "grades": "",
        "founded": "",
        "founder": "吴蓓",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "青檀学堂银色梦",
        "websiteNote": "",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "青檀学堂 全人教育 安徽宣城泾县 吴蓓 青檀学堂银色梦",
        "children": []
      },
      {
        "name": "行远实验学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "安徽滁州",
        "grades": "小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "",
        "founder": "",
        "boarding": "否",
        "boardingText": "否",
        "fee": "",
        "wechat": "滁州市南谯区行远实验学校",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "华德福",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "行远实验学校 全人教育 安徽滁州 小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 否 滁州市南谯区行远实验学校 华德福",
        "children": []
      },
      {
        "name": "郑州西斯达城市森林学校",
        "library": "schools",
        "url": "https://forest.cstar.cc",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "河南省郑州市中原区中原西路195号",
        "grades": "小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2016年（小学部公开招生记录见于2023年，初中部2016年前后）",
        "founder": "西斯达教育科技集团（张国星）",
        "boarding": "是",
        "boardingText": "是（住宿费1000元/学年）",
        "fee": "小学21300元/学年、初中21700元/学年（2023年公告，全日制学期收费）",
        "wechat": "",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://forest.cstar.cc"
          },
          {
            "label": "集团官网",
            "url": "https://www.cstar.cc"
          }
        ],
        "admission": "符合郑州市中原区入学报名条件，按郑州市教育局民办招生平台填报",
        "suitableFor": "",
        "features": "12年一贯制全日制寄宿式民办学校，占地约100亩、森林覆盖率近70%；小学部「456」课程育人体系与「1411」复兴课堂，初高中分层教学、导师制与18门社团课程，另设日语班、美术班、体育班。",
        "outcomes": "中高考，以及小语种、美术、体育特长升学",
        "address": "",
        "notes": "",
        "source": "学校官网 cstar.cc / forest.cstar.cc（2023—2025年招生简章）",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "郑州西斯达城市森林学校 全人教育 河南省郑州市中原区中原西路195号 小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2016年（小学部公开招生记录见于2023年，初中部2016年前后） 西斯达教育科技集团（张国星） 是（住宿费1000元/学年） 小学21300元/学年、初中21700元/学年（2023年公告，全日制学期收费） 符合郑州市中原区入学报名条件，按郑州市教育局民办招生平台填报 12年一贯制全日制寄宿式民办学校，占地约100亩、森林覆盖率近70%；小学部「456」课程育人体系与「1411」复兴课堂，初高中分层教学、导师制与18门社团课程，另设日语班、美术班、体育班。 中高考，以及小语种、美术、体育特长升学 学校官网 cstar.cc / forest.cstar.cc（2023—2025年招生简章）",
        "children": []
      },
      {
        "name": "海中创新部",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "山东青岛黄岛",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）",
        "founded": "2020年7月",
        "founder": "刘兴菊",
        "boarding": "否",
        "boardingText": "否",
        "fee": "小学4.5万/年，初中5万/年（全日制学期收费）",
        "wechat": "海中创新部",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、ASD孩子（高功能阿斯伯格）、ADHD孩子、热爱动手实践、自然探索的孩子、厌学/休学的孩子",
        "features": "华德福教育 自然教育",
        "outcomes": "参加中高考 出国 走学徒制",
        "address": "",
        "notes": "公众号：海中创新部",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "海中创新部 全人教育 山东青岛黄岛 幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁） 2020年7月 刘兴菊 否 小学4.5万/年，初中5万/年（全日制学期收费） 海中创新部 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、ASD孩子（高功能阿斯伯格）、ADHD孩子、热爱动手实践、自然探索的孩子、厌学/休学的孩子 华德福教育 自然教育 参加中高考 出国 走学徒制 公众号：海中创新部",
        "children": []
      },
      {
        "name": "觅渡书院",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "青岛",
        "grades": "小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2024年8月",
        "founder": "三位践行新教育的一线教师",
        "boarding": "是",
        "boardingText": "是（12–18岁）",
        "fee": "崂山校区：48600/年+20000/年食宿费；市北校区：53000/年+5400/年餐费（全日制学期收费）",
        "wechat": "觅渡书院",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "反抗或不适应应试教育的孩子、厌学/休学的孩子、想要有成绩又有动力的孩子、热爱动手实践、自然探索的孩子、ADHD孩子、想要有自我探索空间的孩子、有特殊天赋的孩子",
        "features": "开设阅读，艺术，生活，体育，社会融入五大特色课程，基于华德福教育为基础，为不适应学校的孩子提供一个间隔年。；将国际先进的对于学困孩子的干预方法辅助教育，用原始反射及颅骶节律，帮助孩子恢复生命里及学习力。（小学阶段可招收Adhd，可以达到良好的干预效果）",
        "outcomes": "根据孩子的特质，带领他们积极探索各类职业方向及学业规划，帮助孩子找到自己适合的方向。",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "觅渡书院 全人教育 青岛 小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2024年8月 三位践行新教育的一线教师 是（12–18岁） 觅渡书院 崂山校区：48600/年+20000/年食宿费；市北校区：53000/年+5400/年餐费（全日制学期收费） 面试孩子+家长 反抗或不适应应试教育的孩子、厌学/休学的孩子、想要有成绩又有动力的孩子、热爱动手实践、自然探索的孩子、ADHD孩子、想要有自我探索空间的孩子、有特殊天赋的孩子 开设阅读，艺术，生活，体育，社会融入五大特色课程，基于华德福教育为基础，为不适应学校的孩子提供一个间隔年。；将国际先进的对于学困孩子的干预方法辅助教育，用原始反射及颅骶节律，帮助孩子恢复生命里及学习力。（小学阶段可招收Adhd，可以达到良好的干预效果） 根据孩子的特质，带领他们积极探索各类职业方向及学业规划，帮助孩子找到自己适合的方向。",
        "children": []
      },
      {
        "name": "蒙山森林学校",
        "library": "schools",
        "url": "http://msslxx.com",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "山东省临沂市平邑县大洼风景区（蒙山旅游度假区）",
        "grades": "小学（6-12岁）、初中（13-15岁）",
        "founded": "2016年",
        "founder": "",
        "boarding": "是",
        "boardingText": "是（独立卫浴、空调与24小时热水）",
        "fee": "",
        "wechat": "蒙山森林学校（平邑蒙山森林学校）",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "http://msslxx.com"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "经教育主管部门批准的全日制九年制民办学校，位于森林覆盖率86.5%以上的5A景区；班额上限19人、师生比约1:3，国家课程＋森林课程＋社团课程，导师制、选课走班与「一生一课表」，大单元教学。",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "学校官网 msslxx.com、学校环境页、招聘简介",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "蒙山森林学校 全人教育 山东省临沂市平邑县大洼风景区（蒙山旅游度假区） 小学（6-12岁）、初中（13-15岁） 2016年 是（独立卫浴、空调与24小时热水） 蒙山森林学校（平邑蒙山森林学校） 经教育主管部门批准的全日制九年制民办学校，位于森林覆盖率86.5%以上的5A景区；班额上限19人、师生比约1:3，国家课程＋森林课程＋社团课程，导师制、选课走班与「一生一课表」，大单元教学。 学校官网 msslxx.com、学校环境页、招聘简介",
        "children": []
      },
      {
        "name": "青岛桃李蹊华德福学校（爱的花园幼儿园）",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "山东省青岛市黄岛区",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）",
        "founded": "2017年11月（小学部）",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "爱的花园（aidehuayuanhd）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "HiWaldorf 华德福教育网",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "青岛桃李蹊华德福学校（爱的花园幼儿园） 全人教育 山东省青岛市黄岛区 幼儿园（3-5岁）、小学（6-12岁） 2017年11月（小学部） 爱的花园（aidehuayuanhd） HiWaldorf 华德福教育网",
        "children": []
      },
      {
        "name": "海口屯蒙自然学园",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "海南海口",
        "grades": "小学（6-12岁）、初中（13-15岁）",
        "founded": "2019年4月",
        "founder": "吴妙洁 梁权",
        "boarding": "否",
        "boardingText": "否",
        "fee": "4.5w-5.5w/年（全日制学期收费）",
        "wechat": "屯蒙服务号（另有「海南屯蒙教育」视频号）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、热爱动手实践、自然探索的孩子、想要有成绩又有动力的孩子",
        "features": "华德福➕融合教育",
        "outcomes": "初中毕业后可以参加海南中考回到传统高中，可以就读国内华德福高中，可以在国内就读国际高中，也可以出国。",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "海口屯蒙自然学园 全人教育 海南海口 小学（6-12岁）、初中（13-15岁） 2019年4月 吴妙洁 梁权 否 4.5w-5.5w/年（全日制学期收费） 屯蒙服务号（另有「海南屯蒙教育」视频号） 面试孩子+家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、热爱动手实践、自然探索的孩子、想要有成绩又有动力的孩子 华德福➕融合教育 初中毕业后可以参加海南中考回到传统高中，可以就读国内华德福高中，可以在国内就读国际高中，也可以出国。",
        "children": []
      },
      {
        "name": "明心伴学中心",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "天津",
        "grades": "高中（16-18岁）、初中（13-15岁）",
        "founded": "2020年",
        "founder": "李娜",
        "boarding": "是",
        "boardingText": "是（12岁以上）",
        "fee": "15000/月（按月收费）",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子、面试家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子",
        "features": "瑞吉欧生成教育和自然教育耦合的机构",
        "outcomes": "复学 中国核工业大学 出国 扶持自主创业",
        "address": "",
        "notes": "明心伴学解决当代青少年二十大核心问题：；1.身体素质明显较差室外活动不足的问题；2.生活自理能力不足生活态度臃散缺活力；3.沉溺虚拟世界缺乏对现实生活感知能力；4.基于任务性学习缺乏远大高尚人生目标；5.缺乏社会交往的能力难以适应团队合作；6.缺乏足够的人文情怀对生命的体验匮乏；7.审美情趣庸俗化难以品鉴享受高雅艺术；8.惰性于死记硬背学习理性批判思维不足；9.浮躁喜走捷径缺乏工匠精神及探究意识；10.缺乏媒体素养信息爆炸下不会正确选11.找不到学习乐趣没有科学的学习方法；12.问题解决能力知识应用于实践能力不足；13.反躬自省能力不足自律自强的意识缺乏；14.人格构建不健全心理危机隐患被忽视；15.缺乏社会责任感民族自豪感及承诺担当；16.时间概念不足人生规划模糊喜及时行乐；17.劳动意识淡漠缺乏创造性乐趣及分享精神；18.喜从众懦弱清晰的个性化人格塑造不足；19.易悲观脆弱狂妄极端情绪化意志力薄弱；20.知识迁移不足难以适应人工智能的挑战",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "明心伴学中心 全人教育 天津 高中（16-18岁）、初中（13-15岁） 2020年 李娜 是（12岁以上） 15000/月（按月收费） 面试孩子、面试家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子 瑞吉欧生成教育和自然教育耦合的机构 复学 中国核工业大学 出国 扶持自主创业 明心伴学解决当代青少年二十大核心问题：；1.身体素质明显较差室外活动不足的问题；2.生活自理能力不足生活态度臃散缺活力；3.沉溺虚拟世界缺乏对现实生活感知能力；4.基于任务性学习缺乏远大高尚人生目标；5.缺乏社会交往的能力难以适应团队合作；6.缺乏足够的人文情怀对生命的体验匮乏；7.审美情趣庸俗化难以品鉴享受高雅艺术；8.惰性于死记硬背学习理性批判思维不足；9.浮躁喜走捷径缺乏工匠精神及探究意识；10.缺乏媒体素养信息爆炸下不会正确选11.找不到学习乐趣没有科学的学习方法；12.问题解决能力知识应用于实践能力不足；13.反躬自省能力不足自律自强的意识缺乏；14.人格构建不健全心理危机隐患被忽视；15.缺乏社会责任感民族自豪感及承诺担当；16.时间概念不足人生规划模糊喜及时行乐；17.劳动意识淡漠缺乏创造性乐趣及分享精神；18.喜从众懦弱清晰的个性化人格塑造不足；19.易悲观脆弱狂妄极端情绪化意志力薄弱；20.知识迁移不足难以适应人工智能的挑战",
        "children": []
      },
      {
        "name": "桂林市森林谷实验小学",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "广西桂林",
        "grades": "小学（6-12岁）",
        "founded": "2019年",
        "founder": "赵焱",
        "boarding": "是",
        "boardingText": "是",
        "fee": "8500/学期，加其他费用10000+出头每学期（全日制学期收费）",
        "wechat": "森林谷教育（gl-slg；另有「森林谷教育社区」公众号「村里头」）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "想要有自我探索空间的孩子",
        "features": "项目制学习，自然教育，多元智能",
        "outcomes": "升学",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "桂林市森林谷实验小学 全人教育 广西桂林 小学（6-12岁） 2019年 赵焱 是 8500/学期，加其他费用10000+出头每学期（全日制学期收费） 森林谷教育（gl-slg；另有「森林谷教育社区」公众号「村里头」） 面试孩子+家长 想要有自我探索空间的孩子 项目制学习，自然教育，多元智能 升学",
        "children": []
      },
      {
        "name": "元初耕读书院",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "广西省桂林市",
        "grades": "小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2025年8月",
        "founder": "静音",
        "boarding": "是",
        "boardingText": "是（5岁以上）",
        "fee": "3万\\学期（全日制学期收费）",
        "wechat": "文武医耕读公社（元初耕读书院出品／官方号）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "对传统文化有兴趣热爱中医的初中毕业生、想要有成绩又有动力的孩子、热爱动手实践、自然探索的孩子、想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、需要身心同修的孩子、有特殊天赋的孩子、高敏感孩子、ADHD孩子、厌学/休学的孩子",
        "features": "通过耕读教育，劳逸结合，文武医同修，培养自动自发，持续成长，终身受益的跨领域创造性型和领导型人才，成为中华文明全面复兴的国家栋梁。",
        "outcomes": "继承家业\\自主创业\\高考\\中医、武术、书法国画、非遗等传承",
        "address": "阳朔市阳朔县如意峰",
        "notes": "咨询方式：微信：yjyjy1259",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "元初耕读书院 全人教育 广西省桂林市 小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2025年8月 静音 是（5岁以上） 3万\\学期（全日制学期收费） 文武医耕读公社（元初耕读书院出品／官方号） 阳朔市阳朔县如意峰 面试孩子+家长 对传统文化有兴趣热爱中医的初中毕业生、想要有成绩又有动力的孩子、热爱动手实践、自然探索的孩子、想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、需要身心同修的孩子、有特殊天赋的孩子、高敏感孩子、ADHD孩子、厌学/休学的孩子 通过耕读教育，劳逸结合，文武医同修，培养自动自发，持续成长，终身受益的跨领域创造性型和领导型人才，成为中华文明全面复兴的国家栋梁。 继承家业\\自主创业\\高考\\中医、武术、书法国画、非遗等传承 咨询方式：微信：yjyjy1259",
        "children": []
      },
      {
        "name": "原陆共享教育社区（华德福）",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "长沙",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "是",
        "boardingText": "是（14岁）",
        "fee": "",
        "wechat": "长沙原陆共享教育社区（另有「原陆新教育实践学校」）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "原陆共享教育社区（华德福） 全人教育 长沙 是（14岁） 长沙原陆共享教育社区（另有「原陆新教育实践学校」）",
        "children": []
      },
      {
        "name": "沈阳福瑞森林学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "辽宁沈阳",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2010年",
        "founder": "王禹弘",
        "boarding": "否",
        "boardingText": "否",
        "fee": "幼儿部学费: 4500元/月；小学部学费: 46000元/年；初中部学费: 48000元/年（全日制学期收费）",
        "wechat": "沈阳华德福（学校历史官方公众号）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、ADHD孩子、有特殊天赋的孩子、对传统文化有兴趣热爱中医的初中毕业生、想要有成绩又有动力的孩子、热爱动手实践、自然探索的孩子",
        "features": "沈阳福瑞森林学校——森林里的自在教育。学校坐落于棋盘山国家森林公园，碧翠环绕，四时分明。学校成立于2010年，占地面积200余亩，是一所民办非营利学校。设立幼儿部、小学部、中学部和国际高中部。；福瑞教育是尊重生命的教育，我们以儿童发展规律为基础，注重培养德行与智慧，以艺术化教学手段激发孩子兴趣，发展孩子能力，并结合体制教育的成熟经验进行学科知识的融合，致力于培养: 德为其本，内心充盈，外在强健，自强不息，知行合一，心怀天下的栋梁之才。",
        "outcomes": "福瑞森林学校小学部和初中部都拥有办学资质，可以正常参加沈阳市中考，也可以选择学校设立的国际高中部。福瑞共建人与自然和谐发展，用健康平衡的方式，培养学生富有创造力和想象力，懂艺术，发现学生兴趣，激发学生内驱力，树立目标感，帮助学生最终获得幸福感的能力。",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "沈阳福瑞森林学校 全人教育 辽宁沈阳 幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2010年 王禹弘 否 沈阳华德福（学校历史官方公众号） 幼儿部学费: 4500元/月；小学部学费: 46000元/年；初中部学费: 48000元/年（全日制学期收费） 面试孩子+家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、ADHD孩子、有特殊天赋的孩子、对传统文化有兴趣热爱中医的初中毕业生、想要有成绩又有动力的孩子、热爱动手实践、自然探索的孩子 沈阳福瑞森林学校——森林里的自在教育。学校坐落于棋盘山国家森林公园，碧翠环绕，四时分明。学校成立于2010年，占地面积200余亩，是一所民办非营利学校。设立幼儿部、小学部、中学部和国际高中部。；福瑞教育是尊重生命的教育，我们以儿童发展规律为基础，注重培养德行与智慧，以艺术化教学手段激发孩子兴趣，发展孩子能力，并结合体制教育的成熟经验进行学科知识的融合，致力于培养: 德为其本，内心充盈，外在强健，自强不息，知行合一，心怀天下的栋梁之才。 福瑞森林学校小学部和初中部都拥有办学资质，可以正常参加沈阳市中考，也可以选择学校设立的国际高中部。福瑞共建人与自然和谐发展，用健康平衡的方式，培养学生富有创造力和想象力，懂艺术，发现学生兴趣，激发学生内驱力，树立目标感，帮助学生最终获得幸福感的能力。",
        "children": []
      },
      {
        "name": "华育南山（华德福）",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "重庆",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "华育南山（华德福） 全人教育 重庆",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "school-6",
    "library": "schools",
    "title": "阶段性复学机构",
    "customNum": "6",
    "intro": [
      {
        "text": "主要服务于厌学、休学、情绪困扰青少年，提供过渡陪伴、行为习惯支持、心理干预或医教结合复学衔接的机构。",
        "segments": [
          {
            "type": "text",
            "text": "主要服务于厌学、休学、情绪困扰青少年，提供过渡陪伴、行为习惯支持、心理干预或医教结合复学衔接的机构。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "苔花青少年成长中心",
        "library": "schools",
        "url": "https://www.tai025.com",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "广东省东莞市东城区",
        "grades": "初中（13-15岁）、高中（16-18岁）、小学（6-12岁）、18-22岁、中职",
        "founded": "2023年",
        "founder": "张本昌等",
        "boarding": "是",
        "boardingText": "是（10岁以上）",
        "fee": "5000元/月起（按特定时间段收费）",
        "wechat": "苔花教育（另有「苔花青少年成长中心」）",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://www.tai025.com"
          }
        ],
        "admission": "面试家长",
        "suitableFor": "厌学/休学的孩子、想要有成绩又有动力的孩子、反抗或不适应应试教育的孩子、确诊抑郁的孩子、有特殊天赋的孩子、对传统文化有兴趣热爱中医的初中毕业生、热爱动手实践、自然探索的孩子、中重度抑郁的孩子",
        "features": "专注为青少年提供从“教育修复”到“社会融入”全周期解决方案的创新教育机构。下属“青少年成长中心”、“学习动力与潜能开发中心”、“女子学院”。我们依托 286 亩生态花园教学基地，以“教育的冰山理论”为核心，构建“心性·习惯·能力·技能”四维一体的教学体系，专注于青少年行为习惯矫正、学习动力与潜能开发，为青少年定制个性化成长规划或陪跑方案，帮助孩子回到学校正常学习或顺利融入社会就业/创业。",
        "outcomes": "参加中/高考或社会就业/创业",
        "address": "",
        "notes": "面试家长合格后，孩子入校观察三天后方可确定是否接收！",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "苔花青少年成长中心 阶段性复学机构 广东省东莞市东城区 初中（13-15岁）、高中（16-18岁）、小学（6-12岁）、18-22岁、中职 2023年 张本昌等 是（10岁以上） 5000元/月起（按特定时间段收费） 苔花教育（另有「苔花青少年成长中心」） 面试家长 厌学/休学的孩子、想要有成绩又有动力的孩子、反抗或不适应应试教育的孩子、确诊抑郁的孩子、有特殊天赋的孩子、对传统文化有兴趣热爱中医的初中毕业生、热爱动手实践、自然探索的孩子、中重度抑郁的孩子 专注为青少年提供从“教育修复”到“社会融入”全周期解决方案的创新教育机构。下属“青少年成长中心”、“学习动力与潜能开发中心”、“女子学院”。我们依托 286 亩生态花园教学基地，以“教育的冰山理论”为核心，构建“心性·习惯·能力·技能”四维一体的教学体系，专注于青少年行为习惯矫正、学习动力与潜能开发，为青少年定制个性化成长规划或陪跑方案，帮助孩子回到学校正常学习或顺利融入社会就业/创业。 参加中/高考或社会就业/创业 面试家长合格后，孩子入校观察三天后方可确定是否接收！",
        "children": []
      },
      {
        "name": "星火成长营",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "广州南沙",
        "grades": "小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2023年",
        "founder": "梁紫斐",
        "boarding": "是",
        "boardingText": "是（11岁以上）",
        "fee": "未填写（按月收费）",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "对传统文化有兴趣热爱中医的初中毕业生、有特殊天赋的孩子、ASD孩子（高功能阿斯伯格）、ADHD孩子、中重度抑郁的孩子、确诊抑郁的孩子、厌学/休学的孩子、反抗或不适应应试教育的孩子",
        "features": "恢复孩子身心健康，重拾安身立命自驱力",
        "outcomes": "恢复自驱力：蓄力传统教育、国际学校，提供心理咨询师和中医师项目作为职业路径",
        "address": "",
        "notes": "星星小火 微信： Xingxiaohuo2024",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "星火成长营 阶段性复学机构 广州南沙 小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2023年 梁紫斐 是（11岁以上） 未填写（按月收费） 面试孩子+家长 对传统文化有兴趣热爱中医的初中毕业生、有特殊天赋的孩子、ASD孩子（高功能阿斯伯格）、ADHD孩子、中重度抑郁的孩子、确诊抑郁的孩子、厌学/休学的孩子、反抗或不适应应试教育的孩子 恢复孩子身心健康，重拾安身立命自驱力 恢复自驱力：蓄力传统教育、国际学校，提供心理咨询师和中医师项目作为职业路径 星星小火 微信： Xingxiaohuo2024",
        "children": []
      },
      {
        "name": "宁波旌永教育",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "浙江宁波",
        "grades": "初中（13-15岁）、高中（16-18岁）、小学（6-12岁）、18-22岁、中职",
        "founded": "2019年",
        "founder": "王姚萍",
        "boarding": "是",
        "boardingText": "是（12岁-20岁）",
        "fee": "16800/月（按月收费）",
        "wechat": "旌永教育智慧家长（jyjy20200808）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子、面试家长",
        "suitableFor": "反抗或不适应应试教育的孩子、厌学/休学的孩子、想要有自我探索空间的孩子、确诊抑郁的孩子、热爱动手实践、自然探索的孩子",
        "features": "自然教育，用一个村托举一个孩子",
        "outcomes": "复学 PBL创业多元化路径",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "宁波旌永教育 阶段性复学机构 浙江宁波 初中（13-15岁）、高中（16-18岁）、小学（6-12岁）、18-22岁、中职 2019年 王姚萍 是（12岁-20岁） 16800/月（按月收费） 旌永教育智慧家长（jyjy20200808） 面试孩子、面试家长 反抗或不适应应试教育的孩子、厌学/休学的孩子、想要有自我探索空间的孩子、确诊抑郁的孩子、热爱动手实践、自然探索的孩子 自然教育，用一个村托举一个孩子 复学 PBL创业多元化路径",
        "children": []
      },
      {
        "name": "杭州自主学习中心",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "杭州",
        "grades": "小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2025年",
        "founder": "雷世民",
        "boarding": "否",
        "boardingText": "否",
        "fee": "未填写（按特定时间段收费）",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、有特殊天赋的孩子",
        "features": "项目制学习",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "杭州自主学习中心 阶段性复学机构 杭州 小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2025年 雷世民 否 未填写（按特定时间段收费） 面试孩子+家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、有特殊天赋的孩子 项目制学习",
        "children": []
      },
      {
        "name": "郝哥",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "大理",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "郝哥 阶段性复学机构 大理",
        "children": []
      },
      {
        "name": "丑小鸭中学",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "昆明",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "昆明丑小鸭中学（kmcxyzx）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "丑小鸭中学 阶段性复学机构 昆明 昆明丑小鸭中学（kmcxyzx）",
        "children": []
      },
      {
        "name": "南十字星工坊",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "四川成都市",
        "grades": "初中（13-15岁）、高中（16-18岁）、18-22岁",
        "founded": "2025年",
        "founder": "",
        "boarding": "否",
        "boardingText": "否",
        "fee": "4.8万/年（按特定时间段收费）",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、有特殊天赋的孩子、热爱动手实践、自然探索的孩子",
        "features": "通过PBL项目式学习 ，让青少年以“真实的问题”为起点，以“生命的建造”为核心，以“团队的合作与表达”为过程，引领他们心灵的方向，唤醒并陪伴他们探索生命、恩赐和使命，找到自己的方向，重新成为一颗发光的星星。",
        "outcomes": "引领青年人心灵的方向，唤醒并陪伴他们探索生命、恩赐和使命，找到自己的方向。升学/就业/创业",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "南十字星工坊 阶段性复学机构 四川成都市 初中（13-15岁）、高中（16-18岁）、18-22岁 2025年 否 4.8万/年（按特定时间段收费） 面试孩子+家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、有特殊天赋的孩子、热爱动手实践、自然探索的孩子 通过PBL项目式学习 ，让青少年以“真实的问题”为起点，以“生命的建造”为核心，以“团队的合作与表达”为过程，引领他们心灵的方向，唤醒并陪伴他们探索生命、恩赐和使命，找到自己的方向，重新成为一颗发光的星星。 引领青年人心灵的方向，唤醒并陪伴他们探索生命、恩赐和使命，找到自己的方向。升学/就业/创业",
        "children": []
      },
      {
        "name": "成都复元生命学院",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "成都",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "稳定后另有关联职业引导学校：明亮那方（见下条）",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "成都复元生命学院 阶段性复学机构 成都 稳定后另有关联职业引导学校：明亮那方（见下条）",
        "children": []
      },
      {
        "name": "成都市第四人民医院「破茧·启航」复学加油站",
        "library": "schools",
        "url": "https://www.cd-psychologist.com",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "四川省成都市",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "",
        "links": [
          {
            "label": "医院官网",
            "url": "https://www.cd-psychologist.com"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "公开报道",
        "remark": "医院推出的复学支持项目，服务范围与报名方式待核实",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "成都市第四人民医院「破茧·启航」复学加油站 阶段性复学机构 四川省成都市 公开报道 医院推出的复学支持项目，服务范围与报名方式待核实",
        "children": []
      },
      {
        "name": "中国青少年心理成长基地",
        "library": "schools",
        "url": "http://www.zgqsnxl.net",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "北京市昌平区",
        "grades": "初中（13-15岁）、高中（16-18岁）、18-22岁",
        "founded": "2002年",
        "founder": "陶然院士",
        "boarding": "是",
        "boardingText": "是（12岁）",
        "fee": "9900/月（按月收费）",
        "wechat": "循悟悠然健康（官方认证公众号；视频号「循悟悠然」）",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "http://www.zgqsnxl.net"
          }
        ],
        "admission": "面试孩子+家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、中重度抑郁的孩子、ADHD孩子、ASD孩子（高功能阿斯伯格）、有特殊天赋的孩子",
        "features": "中国青少年心理成长基地，2005 年由团中央和北京军区总医院联合成立。20 年来主要致力于青少年网络成瘾、电子产品沉迷、抑郁和焦虑情 绪、厌学、辍学、拒学、亲子关系紧张、学校适应不良、社交恐惧、多动症、强迫症、拖延 症、肥胖等各种心理和行为问题的认知教育以及康复研究。 ；· 愿景： 温暖一个孩子，幸福一个家庭 ；· 使命： 让爱在陪伴中流动，重塑家庭关系 ；· 价值观： 真诚陪伴，知行合一；内外兼修，共同成长 ；基地秉持“家、医、心、教”协同模式，采用生活、文娱、心理、健管老师四师协同育 ；人的服务模式，落实心理疏导、生理调节、双边教育、行为矫正、社会适应、家委协同、伙 ；伴互助七维一体的成长赋能体系，从全方位、多层次助力青少年的身心健康与成长。",
        "outcomes": "国内中高考、国际留学",
        "address": "",
        "notes": "地址：北京市昌平区绿洲水乡温泉度假村南侧端头",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "中国青少年心理成长基地 阶段性复学机构 北京市昌平区 初中（13-15岁）、高中（16-18岁）、18-22岁 2002年 陶然院士 是（12岁） 9900/月（按月收费） 循悟悠然健康（官方认证公众号；视频号「循悟悠然」） 邮箱：chinayoung4134@163.COM 面试孩子+家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、中重度抑郁的孩子、ADHD孩子、ASD孩子（高功能阿斯伯格）、有特殊天赋的孩子 中国青少年心理成长基地，2005 年由团中央和北京军区总医院联合成立。20 年来主要致力于青少年网络成瘾、电子产品沉迷、抑郁和焦虑情 绪、厌学、辍学、拒学、亲子关系紧张、学校适应不良、社交恐惧、多动症、强迫症、拖延 症、肥胖等各种心理和行为问题的认知教育以及康复研究。 ；· 愿景： 温暖一个孩子，幸福一个家庭 ；· 使命： 让爱在陪伴中流动，重塑家庭关系 ；· 价值观： 真诚陪伴，知行合一；内外兼修，共同成长 ；基地秉持“家、医、心、教”协同模式，采用生活、文娱、心理、健管老师四师协同育 ；人的服务模式，落实心理疏导、生理调节、双边教育、行为矫正、社会适应、家委协同、伙 ；伴互助七维一体的成长赋能体系，从全方位、多层次助力青少年的身心健康与成长。 国内中高考、国际留学 地址：北京市昌平区绿洲水乡温泉度假村南侧端头",
        "children": []
      },
      {
        "name": "太和安华跨学科复学中心（北京太和安华精神专科门诊部）",
        "library": "schools",
        "url": "https://thanhua.com",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "北京市大兴区盛坊路5号院6号楼3层",
        "grades": "初中（13-15岁）、高中（16-18岁）、18-22岁",
        "founded": "",
        "founder": "西瓴医疗科技旗下",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "太和安华（另有「太和安华精神专科门诊官方客服」）",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://thanhua.com"
          }
        ],
        "admission": "",
        "suitableFor": "10—22岁厌学休学、情绪困扰、神经多样性（ADHD/ASD/高敏感）及多方干预效果有限的青少年",
        "features": "精神科、心理科、康复科三科物理融合与联合出诊，生物—心理—家庭—社会功能四维评估，个案管理师全程跟进并动态调整方案；首都医科大学附属北京安定医院市级医联体单位，约2000㎡实体中心。",
        "outcomes": "",
        "address": "",
        "notes": "属精神专科医疗资质机构，非学校；按「医教结合复学机构」口径收录，服务内容与收费以官方公告为准。",
        "source": "官网 thanhua.com（含就诊指南）",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "太和安华跨学科复学中心（北京太和安华精神专科门诊部） 阶段性复学机构 北京市大兴区盛坊路5号院6号楼3层 初中（13-15岁）、高中（16-18岁）、18-22岁 西瓴医疗科技旗下 太和安华（另有「太和安华精神专科门诊官方客服」） 咨询热线：400-656-6886 / 010-60204599 10—22岁厌学休学、情绪困扰、神经多样性（ADHD/ASD/高敏感）及多方干预效果有限的青少年 精神科、心理科、康复科三科物理融合与联合出诊，生物—心理—家庭—社会功能四维评估，个案管理师全程跟进并动态调整方案；首都医科大学附属北京安定医院市级医联体单位，约2000㎡实体中心。 属精神专科医疗资质机构，非学校；按「医教结合复学机构」口径收录，服务内容与收费以官方公告为准。 官网 thanhua.com（含就诊指南）",
        "children": []
      },
      {
        "name": "西安半校学习社区（西安半校复元社区）",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "陕西省西安市",
        "grades": "初中（13-15岁）、高中（16-18岁）",
        "founded": "2014年9月",
        "founder": "邢莉",
        "boarding": "否",
        "boardingText": "否",
        "fee": "未填写（全日制学期/特定时间段收费）",
        "wechat": "半校社区（HALF COMMUNITY）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试家长、面试孩子",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子",
        "features": "给孩子一个安全自由支持包容的“第三空间”，让他们在这里安顿身心、重构自我、找到方向；以青少年自我认知为主导自主研发的课程体系，一对一的导师陪伴模式，持续的家庭教练支持。",
        "outcomes": "国内中考高考、出国留学、职高或国外大专",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "西安半校学习社区（西安半校复元社区） 阶段性复学机构 陕西省西安市 初中（13-15岁）、高中（16-18岁） 2014年9月 邢莉 否 未填写（全日制学期/特定时间段收费） 半校社区（HALF COMMUNITY） 面试家长、面试孩子 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子 给孩子一个安全自由支持包容的“第三空间”，让他们在这里安顿身心、重构自我、找到方向；以青少年自我认知为主导自主研发的课程体系，一对一的导师陪伴模式，持续的家庭教练支持。 国内中考高考、出国留学、职高或国外大专",
        "children": []
      },
      {
        "name": "星屿青少年成长中心",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "山东省潍坊市",
        "grades": "初中（13-15岁）、高中（16-18岁）",
        "founded": "2024年",
        "founder": "",
        "boarding": "是",
        "boardingText": "是（13岁以上）",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "厌学/休学的孩子",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "星屿青少年成长中心 阶段性复学机构 山东省潍坊市 初中（13-15岁）、高中（16-18岁） 2024年 是（13岁以上） 厌学/休学的孩子",
        "children": []
      },
      {
        "name": "明心伴学中心",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "天津",
        "grades": "高中（16-18岁）、初中（13-15岁）",
        "founded": "2020年",
        "founder": "李娜",
        "boarding": "是",
        "boardingText": "是（12岁以上）",
        "fee": "15000/月（按月收费）",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子、面试家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子",
        "features": "瑞吉欧生成教育和自然教育耦合的机构",
        "outcomes": "复学 中国核工业大学 出国 扶持自主创业",
        "address": "",
        "notes": "明心伴学解决当代青少年二十大核心问题：；1.身体素质明显较差室外活动不足的问题；2.生活自理能力不足生活态度臃散缺活力；3.沉溺虚拟世界缺乏对现实生活感知能力；4.基于任务性学习缺乏远大高尚人生目标；5.缺乏社会交往的能力难以适应团队合作；6.缺乏足够的人文情怀对生命的体验匮乏；7.审美情趣庸俗化难以品鉴享受高雅艺术；8.惰性于死记硬背学习理性批判思维不足；9.浮躁喜走捷径缺乏工匠精神及探究意识；10.缺乏媒体素养信息爆炸下不会正确选11.找不到学习乐趣没有科学的学习方法；12.问题解决能力知识应用于实践能力不足；13.反躬自省能力不足自律自强的意识缺乏；14.人格构建不健全心理危机隐患被忽视；15.缺乏社会责任感民族自豪感及承诺担当；16.时间概念不足人生规划模糊喜及时行乐；17.劳动意识淡漠缺乏创造性乐趣及分享精神；18.喜从众懦弱清晰的个性化人格塑造不足；19.易悲观脆弱狂妄极端情绪化意志力薄弱；20.知识迁移不足难以适应人工智能的挑战",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "明心伴学中心 阶段性复学机构 天津 高中（16-18岁）、初中（13-15岁） 2020年 李娜 是（12岁以上） 15000/月（按月收费） 面试孩子、面试家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子 瑞吉欧生成教育和自然教育耦合的机构 复学 中国核工业大学 出国 扶持自主创业 明心伴学解决当代青少年二十大核心问题：；1.身体素质明显较差室外活动不足的问题；2.生活自理能力不足生活态度臃散缺活力；3.沉溺虚拟世界缺乏对现实生活感知能力；4.基于任务性学习缺乏远大高尚人生目标；5.缺乏社会交往的能力难以适应团队合作；6.缺乏足够的人文情怀对生命的体验匮乏；7.审美情趣庸俗化难以品鉴享受高雅艺术；8.惰性于死记硬背学习理性批判思维不足；9.浮躁喜走捷径缺乏工匠精神及探究意识；10.缺乏媒体素养信息爆炸下不会正确选11.找不到学习乐趣没有科学的学习方法；12.问题解决能力知识应用于实践能力不足；13.反躬自省能力不足自律自强的意识缺乏；14.人格构建不健全心理危机隐患被忽视；15.缺乏社会责任感民族自豪感及承诺担当；16.时间概念不足人生规划模糊喜及时行乐；17.劳动意识淡漠缺乏创造性乐趣及分享精神；18.喜从众懦弱清晰的个性化人格塑造不足；19.易悲观脆弱狂妄极端情绪化意志力薄弱；20.知识迁移不足难以适应人工智能的挑战",
        "children": []
      },
      {
        "name": "阳明心理成长中心",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "天津",
        "grades": "小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2018年",
        "founder": "葛奇峰",
        "boarding": "是",
        "boardingText": "是（无）",
        "fee": "14800/月（按月收费）",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、ADHD孩子、ASD孩子（高功能阿斯伯格）、想要有成绩又有动力的孩子",
        "features": "本中心的核心理念为“家校心”三位一体发展模式；家庭亲子关系的调整改善 校园文化课的同步进行 心理咨询的即时介入三位一体同步进行 在保证休学厌学孩子们文化课进程的条件下 同时处理孩子在生活学习中存在的心理问题 注重于培养孩子的个人成长能力。；专注于厌学休学 抑郁焦虑 沉迷网络等不适应传统教育模式的孩子 帮助改善个人心理状态 调整家庭亲子关系 助力重返校园；团队拥有数名具有20年+青少年心理行业经验的老师 采用一对一的模式 精准介入整个家庭 定制专属的家庭治疗成长模式",
        "outcomes": "复学 自主创业 回归社会",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "阳明心理成长中心 阶段性复学机构 天津 小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2018年 葛奇峰 是（无） 14800/月（按月收费） 面试孩子+家长 反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、ADHD孩子、ASD孩子（高功能阿斯伯格）、想要有成绩又有动力的孩子 本中心的核心理念为“家校心”三位一体发展模式；家庭亲子关系的调整改善 校园文化课的同步进行 心理咨询的即时介入三位一体同步进行 在保证休学厌学孩子们文化课进程的条件下 同时处理孩子在生活学习中存在的心理问题 注重于培养孩子的个人成长能力。；专注于厌学休学 抑郁焦虑 沉迷网络等不适应传统教育模式的孩子 帮助改善个人心理状态 调整家庭亲子关系 助力重返校园；团队拥有数名具有20年+青少年心理行业经验的老师 采用一对一的模式 精准介入整个家庭 定制专属的家庭治疗成长模式 复学 自主创业 回归社会",
        "children": []
      },
      {
        "name": "南昌良习教育（江西良习营）",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "江西南昌",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "江森先生（江西良习教育旗下公众号）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "南昌市凤凰北大道88号天赐良园44 栋",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "南昌良习教育（江西良习营） 阶段性复学机构 江西南昌 江森先生（江西良习教育旗下公众号） 南昌市凤凰北大道88号天赐良园44 栋",
        "children": []
      },
      {
        "name": "沐沐星心理",
        "library": "schools",
        "url": "https://www.mumuxing.cn",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "湖南长沙",
        "grades": "初中（13-15岁）、高中（16-18岁）、18-22岁",
        "founded": "2021年10月",
        "founder": "孟益秋、向华",
        "boarding": "是",
        "boardingText": "是",
        "fee": "9800/月，21岁以上12800元/月（按月收费）",
        "wechat": "",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://www.mumuxing.cn"
          }
        ],
        "admission": "",
        "suitableFor": "厌学/休学的孩子、确诊抑郁的孩子、中重度抑郁的孩子",
        "features": "中重度心理问题全方位康复，康复率高，且不会复发。",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "沐沐星心理 阶段性复学机构 湖南长沙 初中（13-15岁）、高中（16-18岁）、18-22岁 2021年10月 孟益秋、向华 是 9800/月，21岁以上12800元/月（按月收费） 厌学/休学的孩子、确诊抑郁的孩子、中重度抑郁的孩子 中重度心理问题全方位康复，康复率高，且不会复发。",
        "children": []
      },
      {
        "name": "慧明问道武汉文化传播有限公司",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "湖北武汉市",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）、高中（16-18岁）、18-22岁",
        "founded": "2023年1月",
        "founder": "廖晓萍",
        "boarding": "否",
        "boardingText": "否",
        "fee": "4.9万/年（按特定时间段收费）",
        "wechat": "慧明问道（慧明问道开悟平台）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、中重度抑郁的孩子、ADHD孩子、ASD孩子（高功能阿斯伯格）、有特殊天赋的孩子",
        "features": "以家长教育为根基，托举孩子一生幸福",
        "outcomes": "启动孩子内驱力，唤醒热爱和天赋，做自己生命的主人，拥有幸福的能力",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "慧明问道武汉文化传播有限公司 阶段性复学机构 湖北武汉市 幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）、高中（16-18岁）、18-22岁 2023年1月 廖晓萍 否 4.9万/年（按特定时间段收费） 慧明问道（慧明问道开悟平台） 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、中重度抑郁的孩子、ADHD孩子、ASD孩子（高功能阿斯伯格）、有特殊天赋的孩子 以家长教育为根基，托举孩子一生幸福 启动孩子内驱力，唤醒热爱和天赋，做自己生命的主人，拥有幸福的能力",
        "children": []
      },
      {
        "name": "重庆市远恒佳学校丑小鸭成长中心",
        "library": "schools",
        "url": "https://yhjcollege.com",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "重庆市长寿区长寿湖镇龙湖大道25号",
        "grades": "",
        "founded": "2026年",
        "founder": "詹大年（总校长、昆明丑小鸭中学创校校长）",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "",
        "links": [
          {
            "label": "宿主学校网",
            "url": "https://yhjcollege.com"
          },
          {
            "label": "集团官网",
            "url": "https://www.yhj.com.cn"
          }
        ],
        "admission": "",
        "suitableFor": "厌学、休学、手机成瘾、情绪对立与「空心病」等需要校内疗愈支持的青少年",
        "features": "把昆明丑小鸭中学15年实践经验植入12年一贯制的重庆市远恒佳学校，开设「丑小鸭成长中心」，探索「校中校」校内疗愈体系，打通早期筛查、危机干预、复学支持各环节，强调「好的关系」与低压力小步融入。",
        "outcomes": "",
        "address": "",
        "notes": "宿主学校重庆市远恒佳学校2017年登记成立，为民办十二年一贯制；成长中心2026年开设，收费与招生细则待核实。",
        "source": "中国网《聚焦青少年心理健康，第五届青少年心理安全论坛举行》（2026-10-26）、央广网重庆频道",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "重庆市远恒佳学校丑小鸭成长中心 阶段性复学机构 重庆市长寿区长寿湖镇龙湖大道25号 2026年 詹大年（总校长、昆明丑小鸭中学创校校长） 厌学、休学、手机成瘾、情绪对立与「空心病」等需要校内疗愈支持的青少年 把昆明丑小鸭中学15年实践经验植入12年一贯制的重庆市远恒佳学校，开设「丑小鸭成长中心」，探索「校中校」校内疗愈体系，打通早期筛查、危机干预、复学支持各环节，强调「好的关系」与低压力小步融入。 宿主学校重庆市远恒佳学校2017年登记成立，为民办十二年一贯制；成长中心2026年开设，收费与招生细则待核实。 中国网《聚焦青少年心理健康，第五届青少年心理安全论坛举行》（2026-10-26）、央广网重庆频道",
        "children": []
      },
      {
        "name": "重庆市沙坪坝区青少年心灵成长中心",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "重庆市沙坪坝区",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "公开报道",
        "remark": "公益心理成长阵地，服务范围与入学机制待核实",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "重庆市沙坪坝区青少年心灵成长中心 阶段性复学机构 重庆市沙坪坝区 公开报道 公益心理成长阵地，服务范围与入学机制待核实",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "school-7",
    "library": "schools",
    "title": "疗愈型社区",
    "customNum": "7",
    "intro": [
      {
        "text": "以恢复心力、自然关系与低压社群生活为先导，支持能量不足青少年缓慢重启的社区。",
        "segments": [
          {
            "type": "text",
            "text": "以恢复心力、自然关系与低压社群生活为先导，支持能量不足青少年缓慢重启的社区。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "苔花青少年成长中心",
        "library": "schools",
        "url": "https://www.tai025.com",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "广东省东莞市东城区",
        "grades": "初中（13-15岁）、高中（16-18岁）、小学（6-12岁）、18-22岁、中职",
        "founded": "2023年",
        "founder": "张本昌等",
        "boarding": "是",
        "boardingText": "是（10岁以上）",
        "fee": "5000元/月起（按特定时间段收费）",
        "wechat": "苔花教育（另有「苔花青少年成长中心」）",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://www.tai025.com"
          }
        ],
        "admission": "面试家长",
        "suitableFor": "厌学/休学的孩子、想要有成绩又有动力的孩子、反抗或不适应应试教育的孩子、确诊抑郁的孩子、有特殊天赋的孩子、对传统文化有兴趣热爱中医的初中毕业生、热爱动手实践、自然探索的孩子、中重度抑郁的孩子",
        "features": "专注为青少年提供从“教育修复”到“社会融入”全周期解决方案的创新教育机构。下属“青少年成长中心”、“学习动力与潜能开发中心”、“女子学院”。我们依托 286 亩生态花园教学基地，以“教育的冰山理论”为核心，构建“心性·习惯·能力·技能”四维一体的教学体系，专注于青少年行为习惯矫正、学习动力与潜能开发，为青少年定制个性化成长规划或陪跑方案，帮助孩子回到学校正常学习或顺利融入社会就业/创业。",
        "outcomes": "参加中/高考或社会就业/创业",
        "address": "",
        "notes": "面试家长合格后，孩子入校观察三天后方可确定是否接收！",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "苔花青少年成长中心 疗愈型社区 广东省东莞市东城区 初中（13-15岁）、高中（16-18岁）、小学（6-12岁）、18-22岁、中职 2023年 张本昌等 是（10岁以上） 5000元/月起（按特定时间段收费） 苔花教育（另有「苔花青少年成长中心」） 面试家长 厌学/休学的孩子、想要有成绩又有动力的孩子、反抗或不适应应试教育的孩子、确诊抑郁的孩子、有特殊天赋的孩子、对传统文化有兴趣热爱中医的初中毕业生、热爱动手实践、自然探索的孩子、中重度抑郁的孩子 专注为青少年提供从“教育修复”到“社会融入”全周期解决方案的创新教育机构。下属“青少年成长中心”、“学习动力与潜能开发中心”、“女子学院”。我们依托 286 亩生态花园教学基地，以“教育的冰山理论”为核心，构建“心性·习惯·能力·技能”四维一体的教学体系，专注于青少年行为习惯矫正、学习动力与潜能开发，为青少年定制个性化成长规划或陪跑方案，帮助孩子回到学校正常学习或顺利融入社会就业/创业。 参加中/高考或社会就业/创业 面试家长合格后，孩子入校观察三天后方可确定是否接收！",
        "children": []
      },
      {
        "name": "自然之子部落",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "广东省中山市五桂山",
        "grades": "",
        "founded": "",
        "founder": "张耀仁",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "厌学、休学、能量不足、暂时无法承受常规学校生活的孩子",
        "features": "与桂南学校长期合作，以自然、运动、同伴和宽松关系支持孩子恢复心力，允许半日制起步；与桂南「自然之子班」形成疗愈—自主学习的衔接路径。",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "腾讯新闻雨林探访专栏《在中山，家长找的不是创新学校，是「举全村之力」养育孩子的可能》",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "自然之子部落 疗愈型社区 广东省中山市五桂山 张耀仁 厌学、休学、能量不足、暂时无法承受常规学校生活的孩子 与桂南学校长期合作，以自然、运动、同伴和宽松关系支持孩子恢复心力，允许半日制起步；与桂南「自然之子班」形成疗愈—自主学习的衔接路径。 腾讯新闻雨林探访专栏《在中山，家长找的不是创新学校，是「举全村之力」养育孩子的可能》",
        "children": []
      },
      {
        "name": "浙江杭州原位府",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "浙江省杭州市",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "雨林探访名单公开报道",
        "remark": "仅见「雨林探访100所创新学校」名单，具体字段待核实",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "浙江杭州原位府 疗愈型社区 浙江省杭州市 雨林探访名单公开报道 仅见「雨林探访100所创新学校」名单，具体字段待核实",
        "children": []
      },
      {
        "name": "大理心天赋社区",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "云南省大理",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "雨林探访名单公开报道",
        "remark": "仅见「雨林探访100所创新学校」名单，具体字段待核实",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "大理心天赋社区 疗愈型社区 云南省大理 雨林探访名单公开报道 仅见「雨林探访100所创新学校」名单，具体字段待核实",
        "children": []
      },
      {
        "name": "成都复元生命学院",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "成都",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "稳定后另有关联职业引导学校：明亮那方（见下条）",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "成都复元生命学院 疗愈型社区 成都 稳定后另有关联职业引导学校：明亮那方（见下条）",
        "children": []
      },
      {
        "name": "成都青少年生命力复元社区",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "四川省成都市",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "雨林探访名单公开报道",
        "remark": "仅见「雨林探访100所创新学校」名单；与已收录「成都复元生命学院」是否关联待核实",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "成都青少年生命力复元社区 疗愈型社区 四川省成都市 雨林探访名单公开报道 仅见「雨林探访100所创新学校」名单；与已收录「成都复元生命学院」是否关联待核实",
        "children": []
      },
      {
        "name": "洞回学社",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "北京",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "洞回学社",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "洞回学社 疗愈型社区 北京 洞回学社",
        "children": []
      },
      {
        "name": "北京雨知学社",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "北京",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "雨林探访名单公开报道",
        "remark": "仅见「雨林探访100所创新学校」名单，具体字段待核实",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "北京雨知学社 疗愈型社区 北京 雨林探访名单公开报道 仅见「雨林探访100所创新学校」名单，具体字段待核实",
        "children": []
      },
      {
        "name": "北京观心青少年成长基地",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "北京",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "雨林探访名单公开报道",
        "remark": "仅见「雨林探访100所创新学校」名单，具体字段待核实",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "北京观心青少年成长基地 疗愈型社区 北京 雨林探访名单公开报道 仅见「雨林探访100所创新学校」名单，具体字段待核实",
        "children": []
      },
      {
        "name": "苏州昆山启栎社区",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "江苏省苏州市昆山市",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "启栎成长（与第109条栎树教育同一公众号）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "雨林探访名单公开报道",
        "remark": "仅见「雨林探访100所创新学校」名单，具体字段待核实",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "苏州昆山启栎社区 疗愈型社区 江苏省苏州市昆山市 启栎成长（与第109条栎树教育同一公众号） 雨林探访名单公开报道 仅见「雨林探访100所创新学校」名单，具体字段待核实",
        "children": []
      },
      {
        "name": "江苏徐州潜岛计划",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "江苏省徐州市",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "雨林探访名单公开报道",
        "remark": "仅见「雨林探访100所创新学校」名单，具体字段待核实",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "江苏徐州潜岛计划 疗愈型社区 江苏省徐州市 雨林探访名单公开报道 仅见「雨林探访100所创新学校」名单，具体字段待核实",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "school-8",
    "library": "schools",
    "title": "心性教育与传统文化",
    "customNum": "8",
    "intro": [
      {
        "text": "融合传统文化经典、中医调养、武医同修或心性修习的创新教育机构与书院。",
        "segments": [
          {
            "type": "text",
            "text": "融合传统文化经典、中医调养、武医同修或心性修习的创新教育机构与书院。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "宁波悦心经典学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "浙江宁波",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）",
        "founded": "2016年",
        "founder": "方哲萱",
        "boarding": "是",
        "boardingText": "是（一年级至初中寄宿，幼儿园家长陪读）",
        "fee": "幼儿园6万/年，小学5.5万/年，按学期收费（全日制学期收费）",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子、面试家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、有特殊天赋的孩子",
        "features": "国家义务课程+经典特色课程+修身养正课程三位一体，我们谈中国文化复兴，悦心能够给我们希望！",
        "outcomes": "循因材施教个性化教学的经验，为孩子找到适合的出路，非遗拜师，中医、经典老师、参加中考回体制高中等多种出路",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "宁波悦心经典学校 心性教育与传统文化 浙江宁波 幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁） 2016年 方哲萱 是（一年级至初中寄宿，幼儿园家长陪读） 幼儿园6万/年，小学5.5万/年，按学期收费（全日制学期收费） 面试孩子、面试家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、有特殊天赋的孩子 国家义务课程+经典特色课程+修身养正课程三位一体，我们谈中国文化复兴，悦心能够给我们希望！ 循因材施教个性化教学的经验，为孩子找到适合的出路，非遗拜师，中医、经典老师、参加中考回体制高中等多种出路",
        "children": []
      },
      {
        "name": "鸟鸣山居",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "浙江",
        "grades": "初中（13-15岁）、高中（16-18岁）、18-22岁、中职",
        "founded": "2020年",
        "founder": "王姚萍",
        "boarding": "是",
        "boardingText": "是（12岁以上）",
        "fee": "12800/月（按月收费）",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、热爱动手实践、自然探索的孩子",
        "features": "自然教育，兴趣培养，心理疗愈",
        "outcomes": "复学，助教老师",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "鸟鸣山居 心性教育与传统文化 浙江 初中（13-15岁）、高中（16-18岁）、18-22岁、中职 2020年 王姚萍 是（12岁以上） 12800/月（按月收费） 面试孩子+家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、热爱动手实践、自然探索的孩子 自然教育，兴趣培养，心理疗愈 复学，助教老师",
        "children": []
      },
      {
        "name": "春山书院",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "云南昆明盘龙区双龙前卫屯217号",
        "grades": "小学（6-12岁）、初中（13-15岁）",
        "founded": "2017年3月",
        "founder": "马校长",
        "boarding": "是",
        "boardingText": "是（7岁以上）",
        "fee": "6万/年，3万/学期，包括吃住（全日制学期收费）",
        "wechat": "春山私塾",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "想要有自我探索空间的孩子、对传统文化有兴趣热爱中医的初中毕业生、有特殊天赋的孩子、反抗或不适应应试教育的孩子",
        "features": "个性化素质教育 ，兼顾正常升学，中医，国学，艺术",
        "outcomes": "体制内升学或出国",
        "address": "",
        "notes": "可关注视频号春山书院或公众号春山私塾",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "春山书院 心性教育与传统文化 云南昆明盘龙区双龙前卫屯217号 小学（6-12岁）、初中（13-15岁） 2017年3月 马校长 是（7岁以上） 6万/年，3万/学期，包括吃住（全日制学期收费） 春山私塾 面试孩子+家长 想要有自我探索空间的孩子、对传统文化有兴趣热爱中医的初中毕业生、有特殊天赋的孩子、反抗或不适应应试教育的孩子 个性化素质教育 ，兼顾正常升学，中医，国学，艺术 体制内升学或出国 可关注视频号春山书院或公众号春山私塾",
        "children": []
      },
      {
        "name": "中国青少年心理成长基地",
        "library": "schools",
        "url": "http://www.zgqsnxl.net",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "北京市昌平区",
        "grades": "初中（13-15岁）、高中（16-18岁）、18-22岁",
        "founded": "2002年",
        "founder": "陶然院士",
        "boarding": "是",
        "boardingText": "是（12岁）",
        "fee": "9900/月（按月收费）",
        "wechat": "循悟悠然健康（官方认证公众号；视频号「循悟悠然」）",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "http://www.zgqsnxl.net"
          }
        ],
        "admission": "面试孩子+家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、中重度抑郁的孩子、ADHD孩子、ASD孩子（高功能阿斯伯格）、有特殊天赋的孩子",
        "features": "中国青少年心理成长基地，2005 年由团中央和北京军区总医院联合成立。20 年来主要致力于青少年网络成瘾、电子产品沉迷、抑郁和焦虑情 绪、厌学、辍学、拒学、亲子关系紧张、学校适应不良、社交恐惧、多动症、强迫症、拖延 症、肥胖等各种心理和行为问题的认知教育以及康复研究。 ；· 愿景： 温暖一个孩子，幸福一个家庭 ；· 使命： 让爱在陪伴中流动，重塑家庭关系 ；· 价值观： 真诚陪伴，知行合一；内外兼修，共同成长 ；基地秉持“家、医、心、教”协同模式，采用生活、文娱、心理、健管老师四师协同育 ；人的服务模式，落实心理疏导、生理调节、双边教育、行为矫正、社会适应、家委协同、伙 ；伴互助七维一体的成长赋能体系，从全方位、多层次助力青少年的身心健康与成长。",
        "outcomes": "国内中高考、国际留学",
        "address": "",
        "notes": "地址：北京市昌平区绿洲水乡温泉度假村南侧端头",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "中国青少年心理成长基地 心性教育与传统文化 北京市昌平区 初中（13-15岁）、高中（16-18岁）、18-22岁 2002年 陶然院士 是（12岁） 9900/月（按月收费） 循悟悠然健康（官方认证公众号；视频号「循悟悠然」） 邮箱：chinayoung4134@163.COM 面试孩子+家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、中重度抑郁的孩子、ADHD孩子、ASD孩子（高功能阿斯伯格）、有特殊天赋的孩子 中国青少年心理成长基地，2005 年由团中央和北京军区总医院联合成立。20 年来主要致力于青少年网络成瘾、电子产品沉迷、抑郁和焦虑情 绪、厌学、辍学、拒学、亲子关系紧张、学校适应不良、社交恐惧、多动症、强迫症、拖延 症、肥胖等各种心理和行为问题的认知教育以及康复研究。 ；· 愿景： 温暖一个孩子，幸福一个家庭 ；· 使命： 让爱在陪伴中流动，重塑家庭关系 ；· 价值观： 真诚陪伴，知行合一；内外兼修，共同成长 ；基地秉持“家、医、心、教”协同模式，采用生活、文娱、心理、健管老师四师协同育 ；人的服务模式，落实心理疏导、生理调节、双边教育、行为矫正、社会适应、家委协同、伙 ；伴互助七维一体的成长赋能体系，从全方位、多层次助力青少年的身心健康与成长。 国内中高考、国际留学 地址：北京市昌平区绿洲水乡温泉度假村南侧端头",
        "children": []
      },
      {
        "name": "南京开慧康学青少年成长中心",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "江苏省南京市",
        "grades": "小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2024年7月",
        "founder": "胡长荣",
        "boarding": "是",
        "boardingText": "是（无）",
        "fee": "面议（按月收费）",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "反抗或不适应应试教育的孩子、厌学/休学的孩子、想要有自我探索空间的孩子、确诊抑郁的孩子、中重度抑郁的孩子、ADHD孩子、ASD孩子（高功能阿斯伯格）、有特殊天赋的孩子、对传统文化有兴趣热爱中医的初中毕业生",
        "features": "中国传统文化经典和中医",
        "outcomes": "传播中国传统文化及中医",
        "address": "",
        "notes": "适合愿意打破传统应试教育及接受创造性思维的家长和孩子",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "南京开慧康学青少年成长中心 心性教育与传统文化 江苏省南京市 小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2024年7月 胡长荣 是（无） 面议（按月收费） 面试孩子+家长 反抗或不适应应试教育的孩子、厌学/休学的孩子、想要有自我探索空间的孩子、确诊抑郁的孩子、中重度抑郁的孩子、ADHD孩子、ASD孩子（高功能阿斯伯格）、有特殊天赋的孩子、对传统文化有兴趣热爱中医的初中毕业生 中国传统文化经典和中医 传播中国传统文化及中医 适合愿意打破传统应试教育及接受创造性思维的家长和孩子",
        "children": []
      },
      {
        "name": "南阳青年职校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "河南",
        "grades": "初中（13-15岁）、高中（16-18岁）、18-22岁、中职",
        "founded": "2021年",
        "founder": "刘艳",
        "boarding": "是",
        "boardingText": "是（14–20岁）",
        "fee": "19800（全日制学期收费）",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子、面试家长、面试孩子+家长",
        "suitableFor": "厌学/休学的孩子、对传统文化有兴趣热爱中医的初中毕业生、反抗或不适应应试教育的孩子、想要有自我探索空间的孩子、热爱动手实践、自然探索的孩子",
        "features": "游学 有基金赞助免费上大学",
        "outcomes": "通过勤工俭学的模式上大学。毕业即就业",
        "address": "",
        "notes": "以素质教育为核心",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "南阳青年职校 心性教育与传统文化 河南 初中（13-15岁）、高中（16-18岁）、18-22岁、中职 2021年 刘艳 是（14–20岁） 19800（全日制学期收费） 面试孩子、面试家长、面试孩子+家长 厌学/休学的孩子、对传统文化有兴趣热爱中医的初中毕业生、反抗或不适应应试教育的孩子、想要有自我探索空间的孩子、热爱动手实践、自然探索的孩子 游学 有基金赞助免费上大学 通过勤工俭学的模式上大学。毕业即就业 以素质教育为核心",
        "children": []
      },
      {
        "name": "墨丘利书院（山西郭璞书院）",
        "library": "schools",
        "url": "https://mercurius.hk",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "山西运城",
        "grades": "高中（16-18岁）",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "墨丘利计划",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://mercurius.hk"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "墨丘利书院（山西郭璞书院） 心性教育与传统文化 山西运城 高中（16-18岁） 墨丘利计划",
        "children": []
      },
      {
        "name": "华夏学校(总校在大连)",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "福建",
        "grades": "",
        "founded": "2016年",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "华夏学校(总校在大连) 心性教育与传统文化 福建 2016年",
        "children": []
      },
      {
        "name": "明德职业中专学校",
        "library": "schools",
        "url": "https://www.fjmdzx.com",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "福建",
        "grades": "中职",
        "founded": "2022年",
        "founder": "",
        "boarding": "是",
        "boardingText": "是（15岁-19岁）",
        "fee": "21860元\\|年（全日制学期收费）",
        "wechat": "龙岩市明德职业中专学校",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://www.fjmdzx.com"
          }
        ],
        "admission": "面试孩子+家长",
        "suitableFor": "对传统文化有兴趣热爱中医的初中毕业生",
        "features": "国学+心性教育+专业技能+学历+就业",
        "outcomes": "升学+就业",
        "address": "",
        "notes": "招生办：0597-3358633 / 0597-3358637",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "明德职业中专学校 心性教育与传统文化 福建 中职 2022年 是（15岁-19岁） 21860元\\|年（全日制学期收费） 龙岩市明德职业中专学校 招生办：0597-3358633 / 0597-3358637 面试孩子+家长 对传统文化有兴趣热爱中医的初中毕业生 国学+心性教育+专业技能+学历+就业 升学+就业",
        "children": []
      },
      {
        "name": "龙岩市永定区华夏学校",
        "library": "schools",
        "url": "http://www.fjhuaxia.com",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "福建龙岩",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）",
        "founded": "2020 年9月",
        "founder": "廖校长",
        "boarding": "是",
        "boardingText": "是（3岁以上）",
        "fee": "幼儿园4.8万，小学8万，初中6万（全日制学期收费）",
        "wechat": "福建华夏学校",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "http://www.fjhuaxia.com"
          }
        ],
        "admission": "面试家长、面试孩子",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子",
        "features": "心性教育，立大志，成大才",
        "outcomes": "初中开始社团制学习",
        "address": "",
        "notes": "学习方式采用项目制学习，学校招收能适应正常班级教学的孩子，孩子寄宿，周末回家",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "龙岩市永定区华夏学校 心性教育与传统文化 福建龙岩 幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁） 2020 年9月 廖校长 是（3岁以上） 幼儿园4.8万，小学8万，初中6万（全日制学期收费） 福建华夏学校 面试家长、面试孩子 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子 心性教育，立大志，成大才 初中开始社团制学习 学习方式采用项目制学习，学校招收能适应正常班级教学的孩子，孩子寄宿，周末回家",
        "children": []
      },
      {
        "name": "元初耕读书院",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "广西省桂林市",
        "grades": "小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2025年8月",
        "founder": "静音",
        "boarding": "是",
        "boardingText": "是（5岁以上）",
        "fee": "3万\\学期（全日制学期收费）",
        "wechat": "文武医耕读公社（元初耕读书院出品／官方号）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "对传统文化有兴趣热爱中医的初中毕业生、想要有成绩又有动力的孩子、热爱动手实践、自然探索的孩子、想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、需要身心同修的孩子、有特殊天赋的孩子、高敏感孩子、ADHD孩子、厌学/休学的孩子",
        "features": "通过耕读教育，劳逸结合，文武医同修，培养自动自发，持续成长，终身受益的跨领域创造性型和领导型人才，成为中华文明全面复兴的国家栋梁。",
        "outcomes": "继承家业\\自主创业\\高考\\中医、武术、书法国画、非遗等传承",
        "address": "阳朔市阳朔县如意峰",
        "notes": "咨询方式：微信：yjyjy1259",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "元初耕读书院 心性教育与传统文化 广西省桂林市 小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2025年8月 静音 是（5岁以上） 3万\\学期（全日制学期收费） 文武医耕读公社（元初耕读书院出品／官方号） 阳朔市阳朔县如意峰 面试孩子+家长 对传统文化有兴趣热爱中医的初中毕业生、想要有成绩又有动力的孩子、热爱动手实践、自然探索的孩子、想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、需要身心同修的孩子、有特殊天赋的孩子、高敏感孩子、ADHD孩子、厌学/休学的孩子 通过耕读教育，劳逸结合，文武医同修，培养自动自发，持续成长，终身受益的跨领域创造性型和领导型人才，成为中华文明全面复兴的国家栋梁。 继承家业\\自主创业\\高考\\中医、武术、书法国画、非遗等传承 咨询方式：微信：yjyjy1259",
        "children": []
      },
      {
        "name": "🌟武当归朴草堂",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "湖北省武汉市",
        "grades": "初中（13-15岁）、高中（16-18岁）、18-22岁、小学（6-12岁）",
        "founded": "2019年1月",
        "founder": "蔡理文道长",
        "boarding": "是",
        "boardingText": "是（10岁以上）",
        "fee": "6800/月（按月收费）",
        "wechat": "",
        "websiteNote": "",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "厌学/休学的孩子、ADHD孩子、中重度抑郁的孩子、体质弱、需要身心同修的孩子、高敏感孩子",
        "features": "创始人武道医同修四十余年，师徒式言传身教。课程以“武立身、道养心、医调身、事练人”为纲：武术升发阳气、开筋骨定心神；道医调养精气神，扶正祛邪，做到“正气存内，邪不可干”；再配道家经典诵读、规律作息、农事与其他劳作，在事上用功，身心同调。",
        "outcomes": "培养分三路：一是传承，深耕武医文化；二是升学，回归学校或出国深造；三是就业，凭强健体魄与稳定心性直接步入社会工作，稳健立身。",
        "address": "武汉市江夏区武当村",
        "notes": "公众号／头条／简书：武当归朴草堂",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "🌟武当归朴草堂 心性教育与传统文化 湖北省武汉市 初中（13-15岁）、高中（16-18岁）、18-22岁、小学（6-12岁） 2019年1月 蔡理文道长 是（10岁以上） 6800/月（按月收费） 公众号／头条／简书：武当归朴草堂 武汉市江夏区武当村 面试孩子+家长 厌学/休学的孩子、ADHD孩子、中重度抑郁的孩子、体质弱、需要身心同修的孩子、高敏感孩子 创始人武道医同修四十余年，师徒式言传身教。课程以“武立身、道养心、医调身、事练人”为纲：武术升发阳气、开筋骨定心神；道医调养精气神，扶正祛邪，做到“正气存内，邪不可干”；再配道家经典诵读、规律作息、农事与其他劳作，在事上用功，身心同调。 培养分三路：一是传承，深耕武医文化；二是升学，回归学校或出国深造；三是就业，凭强健体魄与稳定心性直接步入社会工作，稳健立身。",
        "children": []
      },
      {
        "name": "大连市瓦房店太阳谷华夏学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "辽宁",
        "grades": "小学（6-12岁）、初中（13-15岁）",
        "founded": "2018年",
        "founder": "李显峰",
        "boarding": "是",
        "boardingText": "是（没有要求，一年级到初中，高中）",
        "fee": "6万/年（全日制学期收费）",
        "wechat": "太阳谷华夏学校（亦称「太阳谷学校」）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "",
        "features": "立志红色文化，培养经世大才",
        "outcomes": "大才，输送国家",
        "address": "",
        "notes": "这是总校，体系特别强大，从幼儿园到中职，企业家培训，师资培训，有3所分校，2所幼儿园，2所职校，全国一百多所书院",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "大连市瓦房店太阳谷华夏学校 心性教育与传统文化 辽宁 小学（6-12岁）、初中（13-15岁） 2018年 李显峰 是（没有要求，一年级到初中，高中） 6万/年（全日制学期收费） 太阳谷华夏学校（亦称「太阳谷学校」） 面试孩子+家长 立志红色文化，培养经世大才 大才，输送国家 这是总校，体系特别强大，从幼儿园到中职，企业家培训，师资培训，有3所分校，2所幼儿园，2所职校，全国一百多所书院",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "school-9",
    "library": "schools",
    "title": "其他与待分类",
    "customNum": "9",
    "intro": [
      {
        "text": "包含森林幼儿园、自然营地、职业／法律规划项目，以及源表未填写学校性质的条目（待补充核实）。",
        "segments": [
          {
            "type": "text",
            "text": "包含森林幼儿园、自然营地、职业／法律规划项目，以及源表未填写学校性质的条目（待补充核实）。"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "江南理工",
        "library": "schools",
        "url": "http://www.gdjnlg.com",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "广州",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "jnlgjg（广东江南理工高级技工学校）",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "http://www.gdjnlg.com"
          }
        ],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "咨询电话：020-36099908、020-31213351",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "江南理工 其他与待分类 其他形态（森林幼儿园／自然营地／技工中职／专项工坊等） 广州 jnlgjg（广东江南理工高级技工学校） 咨询电话：020-36099908、020-31213351",
        "children": [],
        "groupTag": "其他形态（森林幼儿园／自然营地／技工中职／专项工坊等）"
      },
      {
        "name": "肇庆中柏森林幼儿园",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "广东省肇庆市端州区北岭七星街2号",
        "grades": "幼儿园（3-5岁）",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "中柏森林幼儿园（工作微信：中柏森林园工作号）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "公开森林幼儿园名录、腾讯地图",
        "remark": "地图显示正常营业，教育理念与课程细节待核实",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "肇庆中柏森林幼儿园 其他与待分类 其他形态（森林幼儿园／自然营地／技工中职／专项工坊等） 广东省肇庆市端州区北岭七星街2号 幼儿园（3-5岁） 中柏森林幼儿园（工作微信：中柏森林园工作号） 公开森林幼儿园名录、腾讯地图 地图显示正常营业，教育理念与课程细节待核实",
        "children": [],
        "groupTag": "其他形态（森林幼儿园／自然营地／技工中职／专项工坊等）"
      },
      {
        "name": "杭州良渚若谷家园",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "杭州",
        "grades": "幼儿园（3-5岁）",
        "founded": "2025年9月",
        "founder": "贺秋",
        "boarding": "否",
        "boardingText": "否",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "自然教育，华德福理念",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "杭州良渚若谷家园 其他与待分类 其他形态（森林幼儿园／自然营地／技工中职／专项工坊等） 杭州 幼儿园（3-5岁） 2025年9月 贺秋 否 自然教育，华德福理念",
        "children": [],
        "groupTag": "其他形态（森林幼儿园／自然营地／技工中职／专项工坊等）"
      },
      {
        "name": "浪花学院",
        "library": "schools",
        "url": "https://doc.weixin.qq.com/forms/AAYAkAeWAGIAagAhwbzAHwCN4mx4CcCcf",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "浙江舟山柴山岛",
        "grades": "小学（6-12岁）、初中（13-15岁）、高中（16-18岁）",
        "founded": "2023年9月",
        "founder": "张云明",
        "boarding": "是",
        "boardingText": "是（二年级以上）",
        "fee": "按项目收费（按特定时间段收费）",
        "wechat": "",
        "websiteNote": "",
        "links": [
          {
            "label": "预报名表",
            "url": "https://doc.weixin.qq.com/forms/AAYAkAeWAGIAagAhwbzAHwCN4mx4CcCcf"
          }
        ],
        "admission": "面试孩子、面试家长",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、ASD孩子（高功能阿斯伯格）",
        "features": "是由孩子来打造的学校，采取项目制学习（PBL）的方式",
        "outcomes": "",
        "address": "",
        "notes": "预报名链接（微信填写）[https://doc.weixin.qq.com/forms/AAYAkAeWAGIAagAhwbzAHwCN4mx4CcCcf](https://doc.weixin.qq.com/forms/AAYAkAeWAGIAagAhwbzAHwCN4mx4CcCcf)微信公众号：熊猫妈妈",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "浪花学院 其他与待分类 其他形态（森林幼儿园／自然营地／技工中职／专项工坊等） 浙江舟山柴山岛 小学（6-12岁）、初中（13-15岁）、高中（16-18岁） 2023年9月 张云明 是（二年级以上） 按项目收费（按特定时间段收费） 面试孩子、面试家长 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、ASD孩子（高功能阿斯伯格） 是由孩子来打造的学校，采取项目制学习（PBL）的方式 预报名链接（微信填写）[https://doc.weixin.qq.com/forms/AAYAkAeWAGIAagAhwbzAHwCN4mx4CcCcf](https://doc.weixin.qq.com/forms/AAYAkAeWAGIAagAhwbzAHwCN4mx4CcCcf)微信公众号：熊猫妈妈",
        "children": [],
        "groupTag": "其他形态（森林幼儿园／自然营地／技工中职／专项工坊等）"
      },
      {
        "name": "杭州长乐森林学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "浙江省杭州市余杭区长乐林场",
        "grades": "小学（6-12岁）、初中（13-15岁）",
        "founded": "2024年（研学产品上线）",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "市场价3980元/人（2024年6天营期，按特定时间段收费）",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "7-12岁开展自然探索营，小学生「森林小医生」、初中生「森林资源调查」课程",
        "features": "依托长乐林场林地资源与周边生态空间开展自然科普与探索课程，由专业老师带队认识植物、鸟类与湿地生态，被列入杭州市文化广电旅游局推荐的研学旅游线路。",
        "outcomes": "",
        "address": "",
        "notes": "为自然教育营地／研学基地，非全日制学历学校。",
        "source": "人民网浙江频道（2024-08-21）、杭州市政协网（2024-07-11）",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "杭州长乐森林学校 其他与待分类 其他形态（森林幼儿园／自然营地／技工中职／专项工坊等） 浙江省杭州市余杭区长乐林场 小学（6-12岁）、初中（13-15岁） 2024年（研学产品上线） 市场价3980元/人（2024年6天营期，按特定时间段收费） 7-12岁开展自然探索营，小学生「森林小医生」、初中生「森林资源调查」课程 依托长乐林场林地资源与周边生态空间开展自然科普与探索课程，由专业老师带队认识植物、鸟类与湿地生态，被列入杭州市文化广电旅游局推荐的研学旅游线路。 为自然教育营地／研学基地，非全日制学历学校。 人民网浙江频道（2024-08-21）、杭州市政协网（2024-07-11）",
        "children": [],
        "groupTag": "其他形态（森林幼儿园／自然营地／技工中职／专项工坊等）"
      },
      {
        "name": "杭州英伦森林幼儿园",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "浙江杭州",
        "grades": "幼儿园（3-5岁）",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "杭州英伦森林幼儿园",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "公开森林幼儿园名录",
        "remark": "仅见森林幼儿园名录，课程与办学状态待核实",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "杭州英伦森林幼儿园 其他与待分类 其他形态（森林幼儿园／自然营地／技工中职／专项工坊等） 浙江杭州 幼儿园（3-5岁） 杭州英伦森林幼儿园 公开森林幼儿园名录 仅见森林幼儿园名录，课程与办学状态待核实",
        "children": [],
        "groupTag": "其他形态（森林幼儿园／自然营地／技工中职／专项工坊等）"
      },
      {
        "name": "苍山学堂",
        "library": "schools",
        "url": "",
        "status": "archived",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "云南省大理",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "cangshanxuetang2011（历史号，学校已关停）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "公开创新教育／华德福名录",
        "remark": "早期民间创新教育实践点，当前办学状态与字段待核实",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "苍山学堂 其他与待分类 其他形态（森林幼儿园／自然营地／技工中职／专项工坊等） 云南省大理 cangshanxuetang2011（历史号，学校已关停） 公开创新教育／华德福名录 早期民间创新教育实践点，当前办学状态与字段待核实",
        "children": [],
        "groupTag": "其他形态（森林幼儿园／自然营地／技工中职／专项工坊等）"
      },
      {
        "name": "那美学校",
        "library": "schools",
        "url": "",
        "status": "archived",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "云南省大理",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "公开创新教育名录",
        "remark": "仅见民间创新教育实践名录，具体字段待核实",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "那美学校 其他与待分类 其他形态（森林幼儿园／自然营地／技工中职／专项工坊等） 云南省大理 公开创新教育名录 仅见民间创新教育实践名录，具体字段待核实",
        "children": [],
        "groupTag": "其他形态（森林幼儿园／自然营地／技工中职／专项工坊等）"
      },
      {
        "name": "幼幼花园",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "云南省大理",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "远行户外运动（原「大理的莫奈花园」）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "公开创新教育名录",
        "remark": "仅见民间创新教育／幼儿实践名录，具体字段待核实",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "幼幼花园 其他与待分类 其他形态（森林幼儿园／自然营地／技工中职／专项工坊等） 云南省大理 远行户外运动（原「大理的莫奈花园」） 公开创新教育名录 仅见民间创新教育／幼儿实践名录，具体字段待核实",
        "children": [],
        "groupTag": "其他形态（森林幼儿园／自然营地／技工中职／专项工坊等）"
      },
      {
        "name": "美森特森林学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "云南省大理",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "公开森林学校名录",
        "remark": "仅见森林学校名录，具体字段待核实",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "美森特森林学校 其他与待分类 其他形态（森林幼儿园／自然营地／技工中职／专项工坊等） 云南省大理 公开森林学校名录 仅见森林学校名录，具体字段待核实",
        "children": [],
        "groupTag": "其他形态（森林幼儿园／自然营地／技工中职／专项工坊等）"
      },
      {
        "name": "大理林地学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "云南省大理",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "公开创新教育名录",
        "remark": "仅见民间创新教育名录，具体字段待核实",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "大理林地学校 其他与待分类 其他形态（森林幼儿园／自然营地／技工中职／专项工坊等） 云南省大理 公开创新教育名录 仅见民间创新教育名录，具体字段待核实",
        "children": [],
        "groupTag": "其他形态（森林幼儿园／自然营地／技工中职／专项工坊等）"
      },
      {
        "name": "河南择桐森林谷",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "河南",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "择桐森林谷",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "公开森林教育名录",
        "remark": "仅见森林教育名录，具体性质与办学状态待核实",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "河南择桐森林谷 其他与待分类 其他形态（森林幼儿园／自然营地／技工中职／专项工坊等） 河南 择桐森林谷 公开森林教育名录 仅见森林教育名录，具体性质与办学状态待核实",
        "children": [],
        "groupTag": "其他形态（森林幼儿园／自然营地／技工中职／专项工坊等）"
      },
      {
        "name": "海口小雨点幼儿园",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "海南省海口市",
        "grades": "幼儿园（3-5岁）",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "小雨点儿童之家（另有「海口小雨点幼儿园」推文署名）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "公开创新教育／幼儿园名录",
        "remark": "仅见公开名录，课程与办学细节待核实",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "海口小雨点幼儿园 其他与待分类 其他形态（森林幼儿园／自然营地／技工中职／专项工坊等） 海南省海口市 幼儿园（3-5岁） 小雨点儿童之家（另有「海口小雨点幼儿园」推文署名） 公开创新教育／幼儿园名录 仅见公开名录，课程与办学细节待核实",
        "children": [],
        "groupTag": "其他形态（森林幼儿园／自然营地／技工中职／专项工坊等）"
      },
      {
        "name": "藏弓生命力工坊",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "广西省桂林市",
        "grades": "初中（13-15岁）、高中（16-18岁）",
        "founded": "2022年4月",
        "founder": "张胜（长弓）",
        "boarding": "是",
        "boardingText": "是",
        "fee": "4万/三个月（按特定时间段收费）",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "面试孩子、面试家长",
        "suitableFor": "厌学/休学的孩子、想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、确诊抑郁的孩子、ADHD孩子、有特殊天赋的孩子",
        "features": "以【营建工坊+探险运动+艺术社区式】三大支柱，在桂北【非遗传承活态博物馆】东漓古村的疗愈式环境中，通过户外运动、手工、营建、艺术、哲学等常设内容来帮助青少年进行生命力提升，获得绽放的生命力状态。",
        "outcomes": "以项目制学习来提高发现问题、解决问题的能力，尤其自我学习和归纳总结的能力将有极大的提升。；出路：回归学校；户外教练；自主创业；出国学习",
        "address": "",
        "notes": "工坊式学徒制个性化订制。",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "藏弓生命力工坊 其他与待分类 其他形态（森林幼儿园／自然营地／技工中职／专项工坊等） 广西省桂林市 初中（13-15岁）、高中（16-18岁） 2022年4月 张胜（长弓） 是 4万/三个月（按特定时间段收费） 面试孩子、面试家长 厌学/休学的孩子、想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、确诊抑郁的孩子、ADHD孩子、有特殊天赋的孩子 以【营建工坊+探险运动+艺术社区式】三大支柱，在桂北【非遗传承活态博物馆】东漓古村的疗愈式环境中，通过户外运动、手工、营建、艺术、哲学等常设内容来帮助青少年进行生命力提升，获得绽放的生命力状态。 以项目制学习来提高发现问题、解决问题的能力，尤其自我学习和归纳总结的能力将有极大的提升。；出路：回归学校；户外教练；自主创业；出国学习 工坊式学徒制个性化订制。",
        "children": [],
        "groupTag": "其他形态（森林幼儿园／自然营地／技工中职／专项工坊等）"
      },
      {
        "name": "沐沐星心理",
        "library": "schools",
        "url": "https://www.mumuxing.cn",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": true,
        "region": "湖南长沙",
        "grades": "初中（13-15岁）、高中（16-18岁）、18-22岁",
        "founded": "2021年10月",
        "founder": "孟益秋、向华",
        "boarding": "是",
        "boardingText": "是",
        "fee": "9800/月，21岁以上12800元/月（按月收费）",
        "wechat": "",
        "websiteNote": "",
        "links": [
          {
            "label": "官网",
            "url": "https://www.mumuxing.cn"
          }
        ],
        "admission": "",
        "suitableFor": "厌学/休学的孩子、确诊抑郁的孩子、中重度抑郁的孩子",
        "features": "中重度心理问题全方位康复，康复率高，且不会复发。",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "沐沐星心理 其他与待分类 其他形态（森林幼儿园／自然营地／技工中职／专项工坊等） 湖南长沙 初中（13-15岁）、高中（16-18岁）、18-22岁 2021年10月 孟益秋、向华 是 9800/月，21岁以上12800元/月（按月收费） 厌学/休学的孩子、确诊抑郁的孩子、中重度抑郁的孩子 中重度心理问题全方位康复，康复率高，且不会复发。",
        "children": [],
        "groupTag": "其他形态（森林幼儿园／自然营地／技工中职／专项工坊等）"
      },
      {
        "name": "慧明问道武汉文化传播有限公司",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "湖北武汉市",
        "grades": "幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）、高中（16-18岁）、18-22岁",
        "founded": "2023年1月",
        "founder": "廖晓萍",
        "boarding": "否",
        "boardingText": "否",
        "fee": "4.9万/年（按特定时间段收费）",
        "wechat": "慧明问道（慧明问道开悟平台）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、中重度抑郁的孩子、ADHD孩子、ASD孩子（高功能阿斯伯格）、有特殊天赋的孩子",
        "features": "以家长教育为根基，托举孩子一生幸福",
        "outcomes": "启动孩子内驱力，唤醒热爱和天赋，做自己生命的主人，拥有幸福的能力",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "慧明问道武汉文化传播有限公司 其他与待分类 其他形态（森林幼儿园／自然营地／技工中职／专项工坊等） 湖北武汉市 幼儿园（3-5岁）、小学（6-12岁）、初中（13-15岁）、高中（16-18岁）、18-22岁 2023年1月 廖晓萍 否 4.9万/年（按特定时间段收费） 慧明问道（慧明问道开悟平台） 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、厌学/休学的孩子、确诊抑郁的孩子、中重度抑郁的孩子、ADHD孩子、ASD孩子（高功能阿斯伯格）、有特殊天赋的孩子 以家长教育为根基，托举孩子一生幸福 启动孩子内驱力，唤醒热爱和天赋，做自己生命的主人，拥有幸福的能力",
        "children": [],
        "groupTag": "其他形态（森林幼儿园／自然营地／技工中职／专项工坊等）"
      },
      {
        "name": "🌟武当归朴草堂",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "湖北省武汉市",
        "grades": "初中（13-15岁）、高中（16-18岁）、18-22岁、小学（6-12岁）",
        "founded": "2019年1月",
        "founder": "蔡理文道长",
        "boarding": "是",
        "boardingText": "是（10岁以上）",
        "fee": "6800/月（按月收费）",
        "wechat": "",
        "websiteNote": "",
        "links": [],
        "admission": "面试孩子+家长",
        "suitableFor": "厌学/休学的孩子、ADHD孩子、中重度抑郁的孩子、体质弱、需要身心同修的孩子、高敏感孩子",
        "features": "创始人武道医同修四十余年，师徒式言传身教。课程以“武立身、道养心、医调身、事练人”为纲：武术升发阳气、开筋骨定心神；道医调养精气神，扶正祛邪，做到“正气存内，邪不可干”；再配道家经典诵读、规律作息、农事与其他劳作，在事上用功，身心同调。",
        "outcomes": "培养分三路：一是传承，深耕武医文化；二是升学，回归学校或出国深造；三是就业，凭强健体魄与稳定心性直接步入社会工作，稳健立身。",
        "address": "武汉市江夏区武当村",
        "notes": "公众号／头条／简书：武当归朴草堂",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "🌟武当归朴草堂 其他与待分类 其他形态（森林幼儿园／自然营地／技工中职／专项工坊等） 湖北省武汉市 初中（13-15岁）、高中（16-18岁）、18-22岁、小学（6-12岁） 2019年1月 蔡理文道长 是（10岁以上） 6800/月（按月收费） 公众号／头条／简书：武当归朴草堂 武汉市江夏区武当村 面试孩子+家长 厌学/休学的孩子、ADHD孩子、中重度抑郁的孩子、体质弱、需要身心同修的孩子、高敏感孩子 创始人武道医同修四十余年，师徒式言传身教。课程以“武立身、道养心、医调身、事练人”为纲：武术升发阳气、开筋骨定心神；道医调养精气神，扶正祛邪，做到“正气存内，邪不可干”；再配道家经典诵读、规律作息、农事与其他劳作，在事上用功，身心同调。 培养分三路：一是传承，深耕武医文化；二是升学，回归学校或出国深造；三是就业，凭强健体魄与稳定心性直接步入社会工作，稳健立身。",
        "children": [],
        "groupTag": "其他形态（森林幼儿园／自然营地／技工中职／专项工坊等）"
      },
      {
        "name": "丹江口市花和木幼儿园",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "湖北省十堰市丹江口经济开发区武当大道",
        "grades": "幼儿园（3-5岁）",
        "founded": "2022年",
        "founder": "李红（李红教育集团）",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "花和木幼儿园（官方推文亦署「魔法森林花和木幼儿园」）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "占地60多亩、依山而建的「没有围墙的森林幼儿园」，融合瑞吉欧教育体系及皮克勒、蒙特梭利理念；森林是教室，设有森林公园、生态观察、种植养殖、森林工坊等自然体验区，坚持普惠制。",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "水都网《花和木幼儿园：打造「森林中的课堂」》、十堰日报社教育周刊",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "丹江口市花和木幼儿园 其他与待分类 其他形态（森林幼儿园／自然营地／技工中职／专项工坊等） 湖北省十堰市丹江口经济开发区武当大道 幼儿园（3-5岁） 2022年 李红（李红教育集团） 花和木幼儿园（官方推文亦署「魔法森林花和木幼儿园」） 占地60多亩、依山而建的「没有围墙的森林幼儿园」，融合瑞吉欧教育体系及皮克勒、蒙特梭利理念；森林是教室，设有森林公园、生态观察、种植养殖、森林工坊等自然体验区，坚持普惠制。 水都网《花和木幼儿园：打造「森林中的课堂」》、十堰日报社教育周刊",
        "children": [],
        "groupTag": "其他形态（森林幼儿园／自然营地／技工中职／专项工坊等）"
      },
      {
        "name": "咸宁童话森林幼儿园",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "湖北省咸宁市咸安区书台街鄂高西门50米",
        "grades": "幼儿园（3-5岁）",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "咸宁童话森林幼儿园",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "公开森林幼儿园名录、腾讯地图",
        "remark": "地图显示正常营业，课程与办学细节待核实",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "咸宁童话森林幼儿园 其他与待分类 其他形态（森林幼儿园／自然营地／技工中职／专项工坊等） 湖北省咸宁市咸安区书台街鄂高西门50米 幼儿园（3-5岁） 咸宁童话森林幼儿园 公开森林幼儿园名录、腾讯地图 地图显示正常营业，课程与办学细节待核实",
        "children": [],
        "groupTag": "其他形态（森林幼儿园／自然营地／技工中职／专项工坊等）"
      },
      {
        "name": "遵义小树·教子有方幼儿园",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "贵州省遵义市",
        "grades": "幼儿园（3-5岁）",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "公开创新教育／幼儿园名录",
        "remark": "仅见公开名录，课程与办学细节待核实",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "遵义小树·教子有方幼儿园 其他与待分类 其他形态（森林幼儿园／自然营地／技工中职／专项工坊等） 贵州省遵义市 幼儿园（3-5岁） 公开创新教育／幼儿园名录 仅见公开名录，课程与办学细节待核实",
        "children": [],
        "groupTag": "其他形态（森林幼儿园／自然营地／技工中职／专项工坊等）"
      },
      {
        "name": "天蕴教育",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "广东省广州市",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "天蕴紫泥园（早期「天蕴国际教育」，另有「天蕴桂城园」）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、热爱动手实践、自然探索的孩子",
        "features": "符合孩子的身心发展，平衡孩子的学习和生活，有理论知识也有动手操作能力。让孩子热爱学习，探索学习，主动学习，生发孩子学习的兴趣，培训孩子的创造力，想象力，以及和他人合作共处的能力，综合解决问题的能力",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": true,
        "isMinimal": false,
        "rawText": "天蕴教育 其他与待分类 源表未填学校性质（类型待补，按地区排列） 广东省广州市 天蕴紫泥园（早期「天蕴国际教育」，另有「天蕴桂城园」） 想要有自我探索空间的孩子、反抗或不适应应试教育的孩子、热爱动手实践、自然探索的孩子 符合孩子的身心发展，平衡孩子的学习和生活，有理论知识也有动手操作能力。让孩子热爱学习，探索学习，主动学习，生发孩子学习的兴趣，培训孩子的创造力，想象力，以及和他人合作共处的能力，综合解决问题的能力",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "山外",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "广州",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "山外 其他与待分类 源表未填学校性质（类型待补，按地区排列） 广州",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "广州崇原书屋",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "广州",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "广州崇原书屋 其他与待分类 源表未填学校性质（类型待补，按地区排列） 广州",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "心源教育",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "广州",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "广州心源教育（xinyuanjiaoyu）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "心源教育 其他与待分类 源表未填学校性质（类型待补，按地区排列） 广州 广州心源教育（xinyuanjiaoyu）",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "药品食品高新技术学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "广州",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "药品食品高新技术学校 其他与待分类 源表未填学校性质（类型待补，按地区排列） 广州",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "佑一",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "广州番禺",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "佑一 其他与待分类 源表未填学校性质（类型待补，按地区排列） 广州番禺",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "海容教育（海容）",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "广州黄埔长洲岛",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "广州海容学校",
        "websiteNote": "",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "海容教育（海容） 其他与待分类 源表未填学校性质（类型待补，按地区排列） 广州黄埔长洲岛 广州海容学校",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "华行现代私塾",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "汕头",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "华行现代私塾 其他与待分类 源表未填学校性质（类型待补，按地区排列） 汕头",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "小微创新学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "深圳龙岗",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "小微创新学校 其他与待分类 源表未填学校性质（类型待补，按地区排列） 深圳龙岗",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "浙江宁波蜗牛行者",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "宁波",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "宁波蜗牛行者（另有「宁波蜗行教育」）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "浙江宁波蜗牛行者 其他与待分类 源表未填学校性质（类型待补，按地区排列） 宁波 宁波蜗牛行者（另有「宁波蜗行教育」）",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "浙江杭州绿汀小屋",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "杭州",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "浙江杭州绿汀小屋 其他与待分类 源表未填学校性质（类型待补，按地区排列） 杭州",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "传麒教育",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "浙江金华东阳",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "传麒教育（传麒学校）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "传麒教育 其他与待分类 源表未填学校性质（类型待补，按地区排列） 浙江金华东阳 传麒教育（传麒学校）",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "云朵",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "大理",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "大理云朵",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "云朵 其他与待分类 源表未填学校性质（类型待补，按地区排列） 大理 大理云朵",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "加贝村",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "大理",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "加贝村 其他与待分类 源表未填学校性质（类型待补，按地区排列） 大理",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "大理蔬菜社区",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "大理",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "大理蔬菜教育（damuwu521，历史号）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "大理蔬菜社区 其他与待分类 源表未填学校性质（类型待补，按地区排列） 大理 大理蔬菜教育（damuwu521，历史号）",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "溪谷",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "大理",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "溪谷社区（溪谷学堂）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "溪谷 其他与待分类 源表未填学校性质（类型待补，按地区排列） 大理 溪谷社区（溪谷学堂）",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "炎黄学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "昆明",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "炎黄学校 其他与待分类 源表未填学校性质（类型待补，按地区排列） 昆明",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "明亮那方",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "成都",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "明亮那方青少年职业发展",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "明亮那方 其他与待分类 源表未填学校性质（类型待补，按地区排列） 成都 明亮那方青少年职业发展",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "玄鸟书屋",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "成都",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "玄鸟书屋",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "玄鸟书屋 其他与待分类 源表未填学校性质（类型待补，按地区排列） 成都 玄鸟书屋",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "周末学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "北京",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "周末学校 其他与待分类 源表未填学校性质（类型待补，按地区排列） 北京",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "乐学嗨玩",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "西安",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "乐学嗨玩 其他与待分类 源表未填学校性质（类型待补，按地区排列） 西安",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "子峪学校（子裕）",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "西安",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "西安子峪学校",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "子峪学校（子裕） 其他与待分类 源表未填学校性质（类型待补，按地区排列） 西安 西安子峪学校",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "岭德",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "西安",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "岭德华德福（xafcd2011）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "岭德 其他与待分类 源表未填学校性质（类型待补，按地区排列） 西安 岭德华德福（xafcd2011）",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "红杉树",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "西安",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "红杉树 其他与待分类 源表未填学校性质（类型待补，按地区排列） 西安",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "西安不知学院（不知青少年学习社区）",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "西安",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "西安不知学院（不知青少年学习社区） 其他与待分类 源表未填学校性质（类型待补，按地区排列） 西安",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "栎树教育",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "上海",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "启栎成长（启栎社区／栎树学院同一体系）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "栎树教育 其他与待分类 源表未填学校性质（类型待补，按地区排列） 上海 启栎成长（启栎社区／栎树学院同一体系）",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "福园小院",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "上海",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "福园小院 其他与待分类 源表未填学校性质（类型待补，按地区排列） 上海",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "绿种子",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "上海",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "绿种子 其他与待分类 源表未填学校性质（类型待补，按地区排列） 上海",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "福田小院",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "上海崇明岛",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "福田小院 其他与待分类 源表未填学校性质（类型待补，按地区排列） 上海崇明岛",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "大树丁",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "安徽合肥",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "大树丁自然成长基地",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "大树丁 其他与待分类 源表未填学校性质（类型待补，按地区排列） 安徽合肥 大树丁自然成长基地",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "芥子学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "郑州",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "郑州芥子学园（芥子学园）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "芥子学校 其他与待分类 源表未填学校性质（类型待补，按地区排列） 郑州 郑州芥子学园（芥子学园）",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "斯特勤农耕基地",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "太原",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "斯特勤农耕实践基地",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "斯特勤农耕基地 其他与待分类 源表未填学校性质（类型待补，按地区排列） 太原 斯特勤农耕实践基地",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "三亲教育",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "山西长治",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "三亲教育（南山书院）",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "三亲教育 其他与待分类 源表未填学校性质（类型待补，按地区排列） 山西长治 三亲教育（南山书院）",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "闻喜教育",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "山西长治",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "闻喜教育 其他与待分类 源表未填学校性质（类型待补，按地区排列） 山西长治",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "正心华育学校",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "天津",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "正心华育学校",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "正心华育学校 其他与待分类 源表未填学校性质（类型待补，按地区排列） 天津 正心华育学校",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "资江书院",
        "library": "schools",
        "url": "",
        "status": "listed",
        "isPending": true,
        "hasOfficialSite": false,
        "region": "湖南",
        "grades": "初中（13-15岁）",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "官网未查到",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": true,
        "rawText": "资江书院 其他与待分类 源表未填学校性质（类型待补，按地区排列） 湖南 初中（13-15岁）",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      },
      {
        "name": "谢琴宁学校",
        "library": "schools",
        "url": "",
        "status": "archived",
        "isPending": false,
        "hasOfficialSite": false,
        "region": "俄罗斯",
        "grades": "",
        "founded": "",
        "founder": "",
        "boarding": "",
        "boardingText": "",
        "fee": "",
        "wechat": "",
        "websiteNote": "",
        "links": [],
        "admission": "",
        "suitableFor": "",
        "features": "",
        "outcomes": "",
        "address": "",
        "notes": "原官网已失效",
        "source": "",
        "remark": "",
        "hasRichProfile": false,
        "isMinimal": false,
        "rawText": "谢琴宁学校 其他与待分类 源表未填学校性质（类型待补，按地区排列） 俄罗斯 原官网已失效",
        "children": [],
        "groupTag": "源表未填学校性质（类型待补，按地区排列）"
      }
    ],
    "subsections": []
  }
];

const SCHOOL_INDEX = [
  {
    "num": "1",
    "name": "苔花青少年成长中心",
    "region": "广东省东莞市东城区",
    "categories": "6、7",
    "nature": "阶段性复学机构",
    "source": "收集表"
  },
  {
    "num": "2",
    "name": "佛山悦谷社区",
    "region": "佛山",
    "categories": "4",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "3",
    "name": "天蕴教育",
    "region": "广东省广州市",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "4",
    "name": "一土（广州）",
    "region": "广州",
    "categories": "2",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "5",
    "name": "山外",
    "region": "广州",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "6",
    "name": "广州实务学堂",
    "region": "广州",
    "categories": "4",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "7",
    "name": "广州崇原书屋",
    "region": "广州",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "8",
    "name": "心源教育",
    "region": "广州",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "9",
    "name": "江南理工",
    "region": "广州",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "10",
    "name": "药品食品高新技术学校",
    "region": "广州",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "11",
    "name": "星火成长营",
    "region": "广州南沙",
    "categories": "4、6",
    "nature": "全日制学习社区",
    "source": "收集表"
  },
  {
    "num": "12",
    "name": "佑一",
    "region": "广州番禺",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "13",
    "name": "海容教育（海容）",
    "region": "广州黄埔长洲岛",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "14",
    "name": "华行现代私塾",
    "region": "汕头",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "15",
    "name": "深圳乐蛙共学社",
    "region": "广东省深圳市龙岗区",
    "categories": "4",
    "nature": "全日制学习社区",
    "source": "收集表"
  },
  {
    "num": "16",
    "name": "仁智实验学校（华德福）",
    "region": "深圳",
    "categories": "2、5",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "17",
    "name": "先锋安格学习社区（深圳）",
    "region": "深圳",
    "categories": "4",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "18",
    "name": "明湾学校",
    "region": "深圳",
    "categories": "2、3",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "19",
    "name": "海培融合教育",
    "region": "深圳",
    "categories": "3、5",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "20",
    "name": "福港艺林学校",
    "region": "深圳",
    "categories": "2",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "21",
    "name": "小微创新学校",
    "region": "深圳龙岗",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "22",
    "name": "珠海春彤教育",
    "region": "广东省珠海市",
    "categories": "2",
    "nature": "民办学校",
    "source": "收集表"
  },
  {
    "num": "23",
    "name": "深圳道尔顿新华公学（现更名深圳道新学校）",
    "region": "广东省深圳市南山区学苑大道1000号",
    "categories": "2、3",
    "nature": "民办学校",
    "source": "公开补充"
  },
  {
    "num": "24",
    "name": "深圳明德实验学校（集团）",
    "region": "广东省深圳市福田区香蜜湖路3010号（香蜜校区）",
    "categories": "1",
    "nature": "公立创新学校",
    "source": "公开补充"
  },
  {
    "num": "25",
    "name": "中山市五桂山桂南学校",
    "region": "广东省中山市五桂山街道桂南马溪村环村西路3号",
    "categories": "2、4",
    "nature": "民办学校",
    "source": "公开补充"
  },
  {
    "num": "26",
    "name": "自然之子部落",
    "region": "广东省中山市五桂山",
    "categories": "7",
    "nature": "疗愈型社区",
    "source": "公开补充"
  },
  {
    "num": "27",
    "name": "深圳小松树学校",
    "region": "广东省深圳市",
    "categories": "4、5",
    "nature": "全日制学习社区",
    "source": "公开补充"
  },
  {
    "num": "28",
    "name": "肇庆中柏森林幼儿园",
    "region": "广东省肇庆市端州区北岭七星街2号",
    "categories": "9",
    "nature": "其他",
    "source": "公开补充"
  },
  {
    "num": "29",
    "name": "浙江宁波蜗牛行者",
    "region": "宁波",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "30",
    "name": "宁波悦心经典学校",
    "region": "浙江宁波",
    "categories": "2、8",
    "nature": "民办学校",
    "source": "收集表"
  },
  {
    "num": "31",
    "name": "宁波旌永教育",
    "region": "浙江宁波",
    "categories": "6、5",
    "nature": "阶段性复学机构",
    "source": "收集表"
  },
  {
    "num": "32",
    "name": "云谷学校（杭州云谷）",
    "region": "杭州",
    "categories": "2",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "33",
    "name": "先锋亦奇社区",
    "region": "杭州",
    "categories": "4",
    "nature": "全日制学习社区",
    "source": "收集表"
  },
  {
    "num": "34",
    "name": "南田北土",
    "region": "杭州",
    "categories": "5",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "35",
    "name": "杭州满园",
    "region": "杭州",
    "categories": "5",
    "nature": "全人教育",
    "source": "收集表"
  },
  {
    "num": "36",
    "name": "杭州自主学习中心",
    "region": "杭州",
    "categories": "6",
    "nature": "阶段性复学机构",
    "source": "收集表"
  },
  {
    "num": "37",
    "name": "杭州良渚若谷家园",
    "region": "杭州",
    "categories": "9",
    "nature": "其他",
    "source": "收集表"
  },
  {
    "num": "38",
    "name": "浙江杭州绿汀小屋",
    "region": "杭州",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "39",
    "name": "浪花学院",
    "region": "浙江舟山柴山岛",
    "categories": "9",
    "nature": "其他",
    "source": "收集表"
  },
  {
    "num": "40",
    "name": "鸟鸣山居",
    "region": "浙江",
    "categories": "8",
    "nature": "心性教育+中医",
    "source": "收集表"
  },
  {
    "num": "41",
    "name": "瑞安市紫荆书院跨学科创新班",
    "region": "浙江省瑞安市",
    "categories": "2",
    "nature": "民办学校",
    "source": "收集表"
  },
  {
    "num": "42",
    "name": "绍兴少年之光部落",
    "region": "浙江绍兴",
    "categories": "5",
    "nature": "全人教育",
    "source": "收集表"
  },
  {
    "num": "43",
    "name": "初阳书院",
    "region": "衢州龙游",
    "categories": "2",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "44",
    "name": "传麒教育",
    "region": "浙江金华东阳",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "45",
    "name": "杭州长乐森林学校",
    "region": "浙江省杭州市余杭区长乐林场",
    "categories": "9",
    "nature": "其他",
    "source": "公开补充"
  },
  {
    "num": "46",
    "name": "杭州英伦森林幼儿园",
    "region": "浙江杭州",
    "categories": "9",
    "nature": "其他",
    "source": "公开补充"
  },
  {
    "num": "47",
    "name": "浙江杭州原位府",
    "region": "浙江省杭州市",
    "categories": "7",
    "nature": "疗愈型社区",
    "source": "公开补充"
  },
  {
    "num": "48",
    "name": "昆明明心书院",
    "region": "云南省",
    "categories": "5",
    "nature": "全人教育",
    "source": "收集表"
  },
  {
    "num": "49",
    "name": "大理野区 yeah!space",
    "region": "大理",
    "categories": "4",
    "nature": "全日制学习社区",
    "source": "收集表"
  },
  {
    "num": "50",
    "name": "云朵",
    "region": "大理",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "51",
    "name": "加贝村",
    "region": "大理",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "52",
    "name": "华德福毓英新文化社区",
    "region": "大理",
    "categories": "5",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "53",
    "name": "大理蔬菜社区",
    "region": "大理",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "54",
    "name": "溪谷",
    "region": "大理",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "55",
    "name": "猫猫果儿低级+高级",
    "region": "大理",
    "categories": "5",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "56",
    "name": "郝哥",
    "region": "大理",
    "categories": "6",
    "nature": "阶段性复学机构",
    "source": "收集表"
  },
  {
    "num": "57",
    "name": "问渠共学社区（问渠）",
    "region": "大理",
    "categories": "4",
    "nature": "全日制学习社区",
    "source": "收集表"
  },
  {
    "num": "58",
    "name": "春山书院",
    "region": "云南昆明盘龙区双龙前卫屯217号",
    "categories": "8",
    "nature": "心性教育+中医",
    "source": "收集表"
  },
  {
    "num": "59",
    "name": "丑小鸭中学",
    "region": "昆明",
    "categories": "6",
    "nature": "阶段性复学机构",
    "source": "收集表"
  },
  {
    "num": "60",
    "name": "炎黄学校",
    "region": "昆明",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "61",
    "name": "丽江市古城区耀佳学校",
    "region": "云南省丽江市古城区束河街道雪山艺术村16-3",
    "categories": "2、3",
    "nature": "民办学校",
    "source": "公开补充"
  },
  {
    "num": "62",
    "name": "苍山学堂",
    "region": "云南省大理",
    "categories": "9",
    "nature": "其他",
    "source": "公开补充"
  },
  {
    "num": "63",
    "name": "那美学校",
    "region": "云南省大理",
    "categories": "9",
    "nature": "其他",
    "source": "公开补充"
  },
  {
    "num": "64",
    "name": "幼幼花园",
    "region": "云南省大理",
    "categories": "9",
    "nature": "其他",
    "source": "公开补充"
  },
  {
    "num": "65",
    "name": "美森特森林学校",
    "region": "云南省大理",
    "categories": "9",
    "nature": "其他",
    "source": "公开补充"
  },
  {
    "num": "66",
    "name": "大理林地学校",
    "region": "云南省大理",
    "categories": "9",
    "nature": "其他",
    "source": "公开补充"
  },
  {
    "num": "67",
    "name": "大理心天赋社区",
    "region": "云南省大理",
    "categories": "7",
    "nature": "疗愈型社区",
    "source": "公开补充"
  },
  {
    "num": "68",
    "name": "广元范家小学",
    "region": "四川广元",
    "categories": "1",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "69",
    "name": "南十字星工坊",
    "region": "四川成都市",
    "categories": "5、6",
    "nature": "全人教育",
    "source": "收集表"
  },
  {
    "num": "70",
    "name": "SGAA学习中心",
    "region": "成都",
    "categories": "3、4",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "71",
    "name": "三川学社",
    "region": "成都",
    "categories": "4",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "72",
    "name": "东蜀华育学校（华德福）",
    "region": "成都",
    "categories": "2、5",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "73",
    "name": "先锋安格学习社区（成都）",
    "region": "成都",
    "categories": "4",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "74",
    "name": "好奇学习社区",
    "region": "成都",
    "categories": "4",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "75",
    "name": "成都复元生命学院",
    "region": "成都",
    "categories": "6、7",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "76",
    "name": "播撒学习社区",
    "region": "成都",
    "categories": "4",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "77",
    "name": "明亮那方",
    "region": "成都",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "78",
    "name": "玄鸟书屋",
    "region": "成都",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "79",
    "name": "贰贰少年创新中心",
    "region": "成都",
    "categories": "4",
    "nature": "全日制学习社区",
    "source": "收集表"
  },
  {
    "num": "80",
    "name": "智善好学堂",
    "region": "成都市武侯区",
    "categories": "4",
    "nature": "全日制学习社区",
    "source": "收集表"
  },
  {
    "num": "81",
    "name": "成都青少年生命力复元社区",
    "region": "四川省成都市",
    "categories": "7",
    "nature": "疗愈型社区",
    "source": "公开补充"
  },
  {
    "num": "82",
    "name": "成都市第四人民医院「破茧·启航」复学加油站",
    "region": "四川省成都市",
    "categories": "6",
    "nature": "阶段性复学机构",
    "source": "公开补充"
  },
  {
    "num": "83",
    "name": "一土（北京）",
    "region": "北京",
    "categories": "2",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "84",
    "name": "凯博行知部·同心苑学院",
    "region": "北京",
    "categories": "2",
    "nature": "民办学校",
    "source": "收集表"
  },
  {
    "num": "85",
    "name": "南山艺术学园",
    "region": "北京",
    "categories": "2",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "86",
    "name": "博雅明悦",
    "region": "北京",
    "categories": "2",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "87",
    "name": "周末学校",
    "region": "北京",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "88",
    "name": "好知乐之",
    "region": "北京",
    "categories": "2、5",
    "nature": "民办学校",
    "source": "收集表"
  },
  {
    "num": "89",
    "name": "探月教育",
    "region": "北京",
    "categories": "2、4",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "90",
    "name": "日日新",
    "region": "北京",
    "categories": "2",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "91",
    "name": "洞回学社",
    "region": "北京",
    "categories": "4、7",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "92",
    "name": "中国青少年心理成长基地",
    "region": "北京市昌平区",
    "categories": "8、6",
    "nature": "心性教育+中医",
    "source": "收集表"
  },
  {
    "num": "93",
    "name": "北京未来科技书院",
    "region": "北京市昌平区",
    "categories": "2、3",
    "nature": "民办学校",
    "source": "收集表"
  },
  {
    "num": "94",
    "name": "北京达罗捷派学校（JPED）",
    "region": "北京市朝阳区安贞西里四区17号（北三环校区）",
    "categories": "3",
    "nature": "国际学校",
    "source": "公开补充"
  },
  {
    "num": "95",
    "name": "提雅学园（Theia Academy）",
    "region": "北京市大兴区亦庄（建华实验亦庄校区）",
    "categories": "2",
    "nature": "民办学校",
    "source": "公开补充"
  },
  {
    "num": "96",
    "name": "啊呜创想学校",
    "region": "北京市昌平区",
    "categories": "4",
    "nature": "全日制学习社区",
    "source": "公开补充"
  },
  {
    "num": "97",
    "name": "北京明水华德福学校（明水学苑）",
    "region": "北京市通州区",
    "categories": "4、5",
    "nature": "全日制学习社区",
    "source": "公开补充"
  },
  {
    "num": "98",
    "name": "北京雨知学社",
    "region": "北京",
    "categories": "7",
    "nature": "疗愈型社区",
    "source": "公开补充"
  },
  {
    "num": "99",
    "name": "北京观心青少年成长基地",
    "region": "北京",
    "categories": "7",
    "nature": "疗愈型社区",
    "source": "公开补充"
  },
  {
    "num": "100",
    "name": "太和安华跨学科复学中心（北京太和安华精神专科门诊部）",
    "region": "北京市大兴区盛坊路5号院6号楼3层",
    "categories": "6",
    "nature": "阶段性复学机构",
    "source": "公开补充"
  },
  {
    "num": "101",
    "name": "乐学嗨玩",
    "region": "西安",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "102",
    "name": "子峪学校（子裕）",
    "region": "西安",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "103",
    "name": "岭德",
    "region": "西安",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "104",
    "name": "红杉树",
    "region": "西安",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "105",
    "name": "西安不知学院（不知青少年学习社区）",
    "region": "西安",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "106",
    "name": "西安半校学习社区（西安半校复元社区）",
    "region": "陕西省西安市",
    "categories": "4、6",
    "nature": "全日制学习社区",
    "source": "收集表"
  },
  {
    "num": "107",
    "name": "西安市浐灞第三小学",
    "region": "陕西省西安市浐灞国际港",
    "categories": "1",
    "nature": "公立创新学校",
    "source": "公开补充"
  },
  {
    "num": "108",
    "name": "实务学堂",
    "region": "上海",
    "categories": "4",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "109",
    "name": "栎树教育",
    "region": "上海",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "110",
    "name": "福园小院",
    "region": "上海",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "111",
    "name": "绿种子",
    "region": "上海",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "112",
    "name": "自然之地（青瓦学堂）",
    "region": "上海",
    "categories": "5",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "113",
    "name": "致极学院（致极书院）",
    "region": "上海",
    "categories": "4",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "114",
    "name": "福田小院",
    "region": "上海崇明岛",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "115",
    "name": "新书院悠谷学校",
    "region": "南京",
    "categories": "2",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "116",
    "name": "秦邦新篁自然成长中心",
    "region": "南京六合",
    "categories": "5",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "117",
    "name": "南京开慧康学青少年成长中心",
    "region": "江苏省南京市",
    "categories": "8",
    "nature": "心性教育+中医",
    "source": "收集表"
  },
  {
    "num": "118",
    "name": "江苏南通海门区海永镇青木学校",
    "region": "江苏南通",
    "categories": "2",
    "nature": "民办学校",
    "source": "收集表"
  },
  {
    "num": "119",
    "name": "UWC",
    "region": "常熟",
    "categories": "3",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "120",
    "name": "台湾康桥",
    "region": "江苏昆山",
    "categories": "2、3",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "121",
    "name": "苏州至善森林园",
    "region": "江苏省",
    "categories": "5",
    "nature": "全人教育",
    "source": "收集表"
  },
  {
    "num": "122",
    "name": "苏州番茄森林学校",
    "region": "苏州",
    "categories": "4",
    "nature": "全日制学习社区",
    "source": "收集表"
  },
  {
    "num": "123",
    "name": "苏州昆山启栎社区",
    "region": "江苏省苏州市昆山市",
    "categories": "7",
    "nature": "疗愈型社区",
    "source": "公开补充"
  },
  {
    "num": "124",
    "name": "江苏徐州潜岛计划",
    "region": "江苏省徐州市",
    "categories": "7",
    "nature": "疗愈型社区",
    "source": "公开补充"
  },
  {
    "num": "125",
    "name": "玄德山海",
    "region": "安徽省六安市",
    "categories": "4",
    "nature": "全日制学习社区",
    "source": "收集表"
  },
  {
    "num": "126",
    "name": "大树丁",
    "region": "安徽合肥",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "127",
    "name": "栖萌森林学校",
    "region": "安徽合肥",
    "categories": "5",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "128",
    "name": "青檀学堂",
    "region": "安徽宣城泾县",
    "categories": "5",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "129",
    "name": "行远实验学校",
    "region": "安徽滁州",
    "categories": "2、5",
    "nature": "民办学校",
    "source": "收集表"
  },
  {
    "num": "130",
    "name": "贞元学校",
    "region": "开封",
    "categories": "2",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "131",
    "name": "河南汝阳圣陶学校",
    "region": "河南汝阳",
    "categories": "2",
    "nature": "民办学校",
    "source": "收集表"
  },
  {
    "num": "132",
    "name": "南阳青年职校",
    "region": "河南",
    "categories": "8",
    "nature": "心性教育+中医",
    "source": "收集表"
  },
  {
    "num": "133",
    "name": "自在村",
    "region": "郑州",
    "categories": "4",
    "nature": "全日制学习社区",
    "source": "收集表"
  },
  {
    "num": "134",
    "name": "芥子学校",
    "region": "郑州",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "135",
    "name": "郑州西斯达城市森林学校",
    "region": "河南省郑州市中原区中原西路195号",
    "categories": "2、5",
    "nature": "民办学校",
    "source": "公开补充"
  },
  {
    "num": "136",
    "name": "河南择桐森林谷",
    "region": "河南",
    "categories": "9",
    "nature": "其他",
    "source": "公开补充"
  },
  {
    "num": "137",
    "name": "文华学校",
    "region": "山东省潍坊市",
    "categories": "2",
    "nature": "民办学校",
    "source": "收集表"
  },
  {
    "num": "138",
    "name": "星屿青少年成长中心",
    "region": "山东省潍坊市",
    "categories": "6",
    "nature": "阶段性复学机构",
    "source": "收集表"
  },
  {
    "num": "139",
    "name": "海中创新部",
    "region": "山东青岛黄岛",
    "categories": "2、5",
    "nature": "民办学校",
    "source": "收集表"
  },
  {
    "num": "140",
    "name": "觅渡书院",
    "region": "青岛",
    "categories": "4、5",
    "nature": "全日制学习社区",
    "source": "收集表"
  },
  {
    "num": "141",
    "name": "蒙山森林学校",
    "region": "山东省临沂市平邑县大洼风景区（蒙山旅游度假区）",
    "categories": "2、5",
    "nature": "民办学校",
    "source": "公开补充"
  },
  {
    "num": "142",
    "name": "青岛桃李蹊华德福学校（爱的花园幼儿园）",
    "region": "山东省青岛市黄岛区",
    "categories": "4、5",
    "nature": "全日制学习社区",
    "source": "公开补充"
  },
  {
    "num": "143",
    "name": "斯特勤农耕基地",
    "region": "太原",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "144",
    "name": "墨丘利书院（山西郭璞书院）",
    "region": "山西运城",
    "categories": "8",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "145",
    "name": "三亲教育",
    "region": "山西长治",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "146",
    "name": "闻喜教育",
    "region": "山西长治",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "147",
    "name": "ischool",
    "region": "海南",
    "categories": "2、3",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "148",
    "name": "嘉木学校",
    "region": "海南海口",
    "categories": "2",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "149",
    "name": "海口屯蒙自然学园",
    "region": "海南海口",
    "categories": "2、5",
    "nature": "民办学校",
    "source": "收集表"
  },
  {
    "num": "150",
    "name": "海口市文林实验学校",
    "region": "海南省海口市",
    "categories": "2",
    "nature": "民办学校",
    "source": "收集表"
  },
  {
    "num": "151",
    "name": "海口小雨点幼儿园",
    "region": "海南省海口市",
    "categories": "9",
    "nature": "其他",
    "source": "公开补充"
  },
  {
    "num": "152",
    "name": "福州溪源善恩小学",
    "region": "福州",
    "categories": "2",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "153",
    "name": "华夏学校(总校在大连)",
    "region": "福建",
    "categories": "2、8",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "154",
    "name": "明德职业中专学校",
    "region": "福建",
    "categories": "8",
    "nature": "心性教育+中医",
    "source": "收集表"
  },
  {
    "num": "155",
    "name": "龙岩市永定区华夏学校",
    "region": "福建龙岩",
    "categories": "2、8",
    "nature": "民办学校",
    "source": "收集表"
  },
  {
    "num": "156",
    "name": "明心伴学中心",
    "region": "天津",
    "categories": "6、5",
    "nature": "阶段性复学机构",
    "source": "收集表"
  },
  {
    "num": "157",
    "name": "正心华育学校",
    "region": "天津",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "158",
    "name": "阳明心理成长中心",
    "region": "天津",
    "categories": "6",
    "nature": "阶段性复学机构",
    "source": "收集表"
  },
  {
    "num": "159",
    "name": "桂林市森林谷实验小学",
    "region": "广西桂林",
    "categories": "2、5",
    "nature": "民办学校",
    "source": "收集表"
  },
  {
    "num": "160",
    "name": "元初耕读书院",
    "region": "广西省桂林市",
    "categories": "5、8",
    "nature": "全人教育",
    "source": "收集表"
  },
  {
    "num": "161",
    "name": "藏弓生命力工坊",
    "region": "广西省桂林市",
    "categories": "9",
    "nature": "其他",
    "source": "收集表"
  },
  {
    "num": "162",
    "name": "南昌天行创世纪学校",
    "region": "江西南昌",
    "categories": "2",
    "nature": "民办学校",
    "source": "收集表"
  },
  {
    "num": "163",
    "name": "南昌良习教育（江西良习营）",
    "region": "江西南昌",
    "categories": "6",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "164",
    "name": "资江书院",
    "region": "湖南",
    "categories": "9",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "165",
    "name": "沐沐星心理",
    "region": "湖南长沙",
    "categories": "9、6",
    "nature": "其他",
    "source": "收集表"
  },
  {
    "num": "166",
    "name": "原陆共享教育社区（华德福）",
    "region": "长沙",
    "categories": "5",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "167",
    "name": "慧明问道武汉文化传播有限公司",
    "region": "湖北武汉市",
    "categories": "9、6",
    "nature": "其他",
    "source": "收集表"
  },
  {
    "num": "168",
    "name": "🌟武当归朴草堂",
    "region": "湖北省武汉市",
    "categories": "9、8",
    "nature": "其他",
    "source": "收集表"
  },
  {
    "num": "169",
    "name": "武汉格鲁伯实验学校",
    "region": "湖北省武汉市东湖新技术开发区茅店山西路",
    "categories": "2、3",
    "nature": "民办学校",
    "source": "公开补充"
  },
  {
    "num": "170",
    "name": "丹江口市花和木幼儿园",
    "region": "湖北省十堰市丹江口经济开发区武当大道",
    "categories": "9",
    "nature": "其他",
    "source": "公开补充"
  },
  {
    "num": "171",
    "name": "咸宁童话森林幼儿园",
    "region": "湖北省咸宁市咸安区书台街鄂高西门50米",
    "categories": "9",
    "nature": "其他",
    "source": "公开补充"
  },
  {
    "num": "172",
    "name": "沈阳福瑞森林学校",
    "region": "辽宁沈阳",
    "categories": "2、5",
    "nature": "民办学校",
    "source": "收集表"
  },
  {
    "num": "173",
    "name": "大连市瓦房店太阳谷华夏学校",
    "region": "辽宁",
    "categories": "2、8",
    "nature": "民办学校",
    "source": "收集表"
  },
  {
    "num": "174",
    "name": "华育南山（华德福）",
    "region": "重庆",
    "categories": "5",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "175",
    "name": "重庆南明新学道学校",
    "region": "重庆",
    "categories": "2",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "176",
    "name": "重庆市远恒佳学校丑小鸭成长中心",
    "region": "重庆市长寿区长寿湖镇龙湖大道25号",
    "categories": "6",
    "nature": "阶段性复学机构",
    "source": "公开补充"
  },
  {
    "num": "177",
    "name": "重庆市沙坪坝区青少年心灵成长中心",
    "region": "重庆市沙坪坝区",
    "categories": "6",
    "nature": "阶段性复学机构",
    "source": "公开补充"
  },
  {
    "num": "178",
    "name": "守一国际教育",
    "region": "河北廊坊霸州",
    "categories": "3",
    "nature": "国际学校",
    "source": "收集表"
  },
  {
    "num": "179",
    "name": "田字格小学",
    "region": "贵州遵义",
    "categories": "1、2",
    "nature": "未填",
    "source": "收集表"
  },
  {
    "num": "180",
    "name": "遵义小树·教子有方幼儿园",
    "region": "贵州省遵义市",
    "categories": "9",
    "nature": "其他",
    "source": "公开补充"
  },
  {
    "num": "181",
    "name": "谢琴宁学校",
    "region": "俄罗斯",
    "categories": "9",
    "nature": "未填",
    "source": "源表（停办/失效）"
  },
  {
    "num": "182",
    "name": "律法之子，青少年涉外法律职业规划",
    "region": "上海，攀枝花，线上，西南政法大学校园，国外交换",
    "categories": "4",
    "nature": "全日制学习社区",
    "source": "收集表"
  },
  {
    "num": "183",
    "name": "溪源共学村",
    "region": "地区待补充",
    "categories": "4",
    "nature": "未填",
    "source": "收集表"
  }
];

const SPACE_SECTIONS = [
  {
    "id": "space-sec-1",
    "library": "spaces",
    "title": "成都",
    "intro": [],
    "items": [
      {
        "name": "有杏书店 · Youxing",
        "library": "spaces",
        "status": "listed",
        "city": "成都",
        "address": "成华区建设北路三段132号 萌想星球107文创园6号楼1楼103室",
        "intro": "独立书店，由阅读区、活动室、咖啡馆组成，毗邻园区阶梯公共区",
        "activities": "学者讲座、新书分享会、电影对谈与文化沙龙（曾邀王笛、劳东燕等举办对谈）",
        "frequency": "不定期",
        "audience": "公众开放",
        "openMethod": "自由进入（部分活动需报名）",
        "freeEntry": true,
        "fee": "免费进入；饮品/购书/部分活动收费待核实",
        "operator": "独立主理团队",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "复合空间",
          "沙龙",
          "文创园",
          "独立书店"
        ],
        "sources": "国家全民阅读官网（nationalreading.gov.cn）、豆瓣活动（douban.com）、搜狐报道（sohu.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "有杏书店 · Youxing 成都 成华区建设北路三段132号 萌想星球107文创园6号楼1楼103室 独立书店，由阅读区、活动室、咖啡馆组成，毗邻园区阶梯公共区 学者讲座、新书分享会、电影对谈与文化沙龙（曾邀王笛、劳东燕等举办对谈） 不定期 公众开放 自由进入（部分活动需报名） 免费进入；饮品/购书/部分活动收费待核实 独立主理团队 营业中 书店 复合空间 沙龙 文创园 独立书店 国家全民阅读官网（nationalreading.gov.cn）、豆瓣活动（douban.com）、搜狐报道（sohu.com）",
        "children": []
      },
      {
        "name": "长野书局 · Changye",
        "library": "spaces",
        "status": "listed",
        "city": "成都",
        "address": "武侯区玉林西街6号附1号",
        "intro": "居民楼下套三空间改造，定位浓缩版社区公共图书馆，墨绿色门头",
        "activities": "店内免费阅读与交流空间、大部分藏书支持外借、书架图书交换",
        "frequency": "日常持续开放",
        "audience": "社区居民及公众开放",
        "openMethod": "自由进入（周二至周日 12:00–22:00，周一通常休息）",
        "freeEntry": true,
        "fee": "店内阅读免费（不强制消费）；外借支持会员年卡等规则（具体费用以现场为准）",
        "operator": "独立主理",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "社区图书馆",
          "借阅",
          "换书",
          "自由进入"
        ],
        "sources": "澎湃新闻（thepaper.cn）、人民网（people.com.cn）、第一财经（yicai.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "长野书局 · Changye 成都 武侯区玉林西街6号附1号 居民楼下套三空间改造，定位浓缩版社区公共图书馆，墨绿色门头 店内免费阅读与交流空间、大部分藏书支持外借、书架图书交换 日常持续开放 社区居民及公众开放 自由进入（周二至周日 12:00–22:00，周一通常休息） 店内阅读免费（不强制消费）；外借支持会员年卡等规则（具体费用以现场为准） 独立主理 营业中 书店 社区图书馆 借阅 换书 自由进入 澎湃新闻（thepaper.cn）、人民网（people.com.cn）、第一财经（yicai.com）",
        "children": []
      },
      {
        "name": "在惊奇 AI探索空间",
        "library": "spaces",
        "status": "listed",
        "city": "成都",
        "address": "成华区万年场地铁站B口附近（具体门牌待补）",
        "intro": "聚焦 AI 时代学习方式与创造力的线下复合空间，设图书区与 AI 硬件体验区",
        "activities": "提出「OLL」按需任务式即时学习法与10个虚拟学园，配备20多款 AI 硬件体验；围绕 AI 主题举办分享会与跨界对谈",
        "frequency": "不定期（持续举办）",
        "audience": "公众开放",
        "openMethod": "待核实（具体开放时间及活动报名规则待核实）",
        "freeEntry": false,
        "fee": "待核实",
        "operator": "薛野（西西弗前联合创始人）团队",
        "opStatus": "营业中",
        "tags": [
          "复合空间",
          "AI",
          "共学",
          "沙龙",
          "硬件体验"
        ],
        "sources": "搜狐新闻（sohu.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "在惊奇 AI探索空间 成都 成华区万年场地铁站B口附近（具体门牌待补） 聚焦 AI 时代学习方式与创造力的线下复合空间，设图书区与 AI 硬件体验区 提出「OLL」按需任务式即时学习法与10个虚拟学园，配备20多款 AI 硬件体验；围绕 AI 主题举办分享会与跨界对谈 不定期（持续举办） 公众开放 待核实（具体开放时间及活动报名规则待核实） 待核实 薛野（西西弗前联合创始人）团队 营业中 复合空间 AI 共学 沙龙 硬件体验 搜狐新闻（sohu.com）",
        "children": []
      },
      {
        "name": "在野（天星村）",
        "library": "spaces",
        "status": "listed",
        "city": "成都",
        "address": "温江区寿安镇天星村",
        "intro": "乡村数字游民社区核心空间载体之一（同村联动「创舍」「匠坊」等），盘活闲置农房与川西林盘",
        "activities": "「在野」咖啡图书馆与阶梯共享空间，举办主题分享会、AI 讨论、乡村音乐会、文化沙龙、「天星夜话」「板凳课堂」等新老村民融合活动",
        "frequency": "不定期（日常办公与居住持续开放）",
        "audience": "数字游民、本地村民及公众访客",
        "openMethod": "公共阅读与活动区开放（住宿/工位需预约，具体规则待核实）",
        "freeEntry": false,
        "fee": "待核实（住宿/工位按社区标准收费，部分公共活动免费或待核实）",
        "operator": "村域运营团队（岚星公司及相关运营方）",
        "opStatus": "营业中",
        "tags": [
          "数字游民",
          "共居",
          "共享办公",
          "乡野",
          "沙龙",
          "社区融合"
        ],
        "sources": "新华网（xinhuanet.com）、四川在线（scol.com.cn）、中青在线（cyol.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "在野（天星村） 成都 温江区寿安镇天星村 乡村数字游民社区核心空间载体之一（同村联动「创舍」「匠坊」等），盘活闲置农房与川西林盘 「在野」咖啡图书馆与阶梯共享空间，举办主题分享会、AI 讨论、乡村音乐会、文化沙龙、「天星夜话」「板凳课堂」等新老村民融合活动 不定期（日常办公与居住持续开放） 数字游民、本地村民及公众访客 公共阅读与活动区开放（住宿/工位需预约，具体规则待核实） 待核实（住宿/工位按社区标准收费，部分公共活动免费或待核实） 村域运营团队（岚星公司及相关运营方） 营业中 数字游民 共居 共享办公 乡野 沙龙 社区融合 新华网（xinhuanet.com）、四川在线（scol.com.cn）、中青在线（cyol.com）",
        "children": []
      },
      {
        "name": "家吧 JahBar · JahBar",
        "library": "spaces",
        "status": "listed",
        "city": "成都",
        "address": "武侯区老南门大桥黉门街36号附18号",
        "intro": "2007年至今的老牌独立音乐空间与酒吧，红调灯光，室内外贴近式演出格局",
        "activities": "常态即兴 Jam Session 与本土独立乐队演出（雷鬼/爵士/布鲁斯/朋克/民谣等），乐手与爱好者自由切磋交流",
        "frequency": "高频持续（日常夜晚及专场）",
        "audience": "公众及音乐爱好者",
        "openMethod": "自由进入（特定专场按公告）",
        "freeEntry": true,
        "fee": "平时一般免费进入（饮品按需消费，特定专场可能购票）",
        "operator": "独立主理团队",
        "opStatus": "营业中",
        "tags": [
          "音乐空间",
          "Livehouse",
          "Jam",
          "地下音乐",
          "独立据点"
        ],
        "sources": "城市汇（cityhui.com）、eChinaCities（echinacities.com）、官方公众号「JahbarMessage」",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "家吧 JahBar · JahBar 成都 武侯区老南门大桥黉门街36号附18号 2007年至今的老牌独立音乐空间与酒吧，红调灯光，室内外贴近式演出格局 常态即兴 Jam Session 与本土独立乐队演出（雷鬼/爵士/布鲁斯/朋克/民谣等），乐手与爱好者自由切磋交流 高频持续（日常夜晚及专场） 公众及音乐爱好者 自由进入（特定专场按公告） 平时一般免费进入（饮品按需消费，特定专场可能购票） 独立主理团队 营业中 音乐空间 Livehouse Jam 地下音乐 独立据点 城市汇（cityhui.com）、eChinaCities（echinacities.com）、官方公众号「JahbarMessage」",
        "children": []
      },
      {
        "name": "树舍",
        "library": "spaces",
        "status": "listed",
        "city": "成都",
        "address": "武侯区高升桥路9号 罗浮世家一期4栋1单元0101号",
        "intro": "社区内的「无主题」共享交流与生活文化空间，含室内空间与带树户外花园",
        "activities": "独立电影放映及映后交流、「真人图书馆」、读书分享、独立音乐、手作工坊、自由市集、哲学与身心体验活动",
        "frequency": "不定期（长期持续，2010年前后创办）",
        "audience": "社区居民及公众开放",
        "openMethod": "活动报名或自由进入（具体当期规则待核实）",
        "freeEntry": true,
        "fee": "待核实",
        "operator": "独立主理团队",
        "opStatus": "营业中（近期营业频次建议二次核实）",
        "tags": [
          "复合空间",
          "社区",
          "观影",
          "真人图书馆",
          "沙龙",
          "共学"
        ],
        "sources": "豆瓣（douban.com）、人民网（people.com.cn）、理想生活实验室（toodaylab.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "树舍 成都 武侯区高升桥路9号 罗浮世家一期4栋1单元0101号 社区内的「无主题」共享交流与生活文化空间，含室内空间与带树户外花园 独立电影放映及映后交流、「真人图书馆」、读书分享、独立音乐、手作工坊、自由市集、哲学与身心体验活动 不定期（长期持续，2010年前后创办） 社区居民及公众开放 活动报名或自由进入（具体当期规则待核实） 待核实 独立主理团队 营业中（近期营业频次建议二次核实） 复合空间 社区 观影 真人图书馆 沙龙 共学 豆瓣（douban.com）、人民网（people.com.cn）、理想生活实验室（toodaylab.com）",
        "children": []
      },
      {
        "name": "序桕·共创空间",
        "library": "spaces",
        "status": "listed",
        "city": "成都",
        "address": "锦江区楠丰路172号（近棬子树地铁站）",
        "intro": "2026年7月揭牌的复合型社区公共与青年共创空间，集成公共服务与主理人孵化",
        "activities": "在地文化活动、青年思辨沙龙、亲子工作坊、艺术共创展、社区治理共创项目；采用公益服务置换空间使用权模式",
        "frequency": "常态持续",
        "audience": "社区居民、青年及公众",
        "openMethod": "预约使用或报名参加活动（具体开放时段待核实）",
        "freeEntry": false,
        "fee": "公益服务置换/免费及部分活动收费待核实",
        "operator": "柳江街道与成都社区行动公益发展中心等联合运营",
        "opStatus": "营业中",
        "tags": [
          "共创空间",
          "社区营造",
          "公共空间",
          "公益",
          "沙龙"
        ],
        "sources": "封面新闻（thecover.cn）、四川在线（scol.com.cn）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "序桕·共创空间 成都 锦江区楠丰路172号（近棬子树地铁站） 2026年7月揭牌的复合型社区公共与青年共创空间，集成公共服务与主理人孵化 在地文化活动、青年思辨沙龙、亲子工作坊、艺术共创展、社区治理共创项目；采用公益服务置换空间使用权模式 常态持续 社区居民、青年及公众 预约使用或报名参加活动（具体开放时段待核实） 公益服务置换/免费及部分活动收费待核实 柳江街道与成都社区行动公益发展中心等联合运营 营业中 共创空间 社区营造 公共空间 公益 沙龙 封面新闻（thecover.cn）、四川在线（scol.com.cn）",
        "children": []
      },
      {
        "name": "寻麓书馆",
        "library": "spaces",
        "status": "listed",
        "city": "成都",
        "address": "天府新区天府大道南一段918号 麓湖生态城艺展中心6楼（另有麓山馆点位）",
        "intro": "公益性社区图书馆，流沙河题写馆名，专业选书委员会精选馆藏",
        "activities": "日常免费阅读、文化沙龙、讲座与城市生物多样性/自然共学等社群公益活动",
        "frequency": "日常开放；活动不定期",
        "audience": "社区居民及公众开放",
        "openMethod": "自由进入（周二至周日 10:00–18:00，周一闭馆）；部分活动需提前报名",
        "freeEntry": true,
        "fee": "免费进入阅读（部分活动要求以官方公告为准）",
        "operator": "麓湖社区公益文化运营方",
        "opStatus": "营业中",
        "tags": [
          "公益图书馆",
          "阅读",
          "自然",
          "社区",
          "沙龙",
          "免费"
        ],
        "sources": "携程攻略社区（trip.com）、搜狐（sohu.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "寻麓书馆 成都 天府新区天府大道南一段918号 麓湖生态城艺展中心6楼（另有麓山馆点位） 公益性社区图书馆，流沙河题写馆名，专业选书委员会精选馆藏 日常免费阅读、文化沙龙、讲座与城市生物多样性/自然共学等社群公益活动 日常开放；活动不定期 社区居民及公众开放 自由进入（周二至周日 10:00–18:00，周一闭馆）；部分活动需提前报名 免费进入阅读（部分活动要求以官方公告为准） 麓湖社区公益文化运营方 营业中 公益图书馆 阅读 自然 社区 沙龙 免费 携程攻略社区（trip.com）、搜狐（sohu.com）",
        "children": []
      },
      {
        "name": "榜样青年CSA社区",
        "library": "spaces",
        "status": "listed",
        "city": "成都",
        "address": "温江区万春镇高山村（闲置老村委会及农舍改造）",
        "intro": "返乡青年打造的乡村共创与 CSA 社区，盘活闲置农舍与村集体资产",
        "activities": "CSA 社区支持农业、乡村创客孵化、研学与休闲活动，孵化在地农产品跨界 IP「大蒜咖啡」",
        "frequency": "日常开放（活动不定期）",
        "audience": "青年创客、本地村民及公众访客",
        "openMethod": "自由进入（研学及共创需预约）",
        "freeEntry": true,
        "fee": "免费到访；咖啡/研学/住宿按需付费（具体待核实）",
        "operator": "戴超团队与村集体合资公司",
        "opStatus": "营业中",
        "tags": [
          "CSA",
          "共创空间",
          "乡野",
          "研学",
          "村咖"
        ],
        "sources": "新华网（news.cn）、四川在线（scol.com.cn）、解放日报（jfdaily.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "榜样青年CSA社区 成都 温江区万春镇高山村（闲置老村委会及农舍改造） 返乡青年打造的乡村共创与 CSA 社区，盘活闲置农舍与村集体资产 CSA 社区支持农业、乡村创客孵化、研学与休闲活动，孵化在地农产品跨界 IP「大蒜咖啡」 日常开放（活动不定期） 青年创客、本地村民及公众访客 自由进入（研学及共创需预约） 免费到访；咖啡/研学/住宿按需付费（具体待核实） 戴超团队与村集体合资公司 营业中 CSA 共创空间 乡野 研学 村咖 新华网（news.cn）、四川在线（scol.com.cn）、解放日报（jfdaily.com）",
        "children": []
      },
      {
        "name": "南新共创合作社",
        "library": "spaces",
        "status": "listed",
        "city": "成都",
        "address": "天府新区南新村（闲置旧厂房改造）",
        "intro": "2025年6月入驻启用的乡村共创空间，含咖啡区、手作工坊与展厅",
        "activities": "以积分社群模式联动城市主理人、村民主理人与当地产业，开展手作、共创与村落公共客厅活动",
        "frequency": "日常持续",
        "audience": "城市主理人、本地村民及公众访客",
        "openMethod": "自由进入（部分工坊与共创活动需预约）",
        "freeEntry": true,
        "fee": "免费进入；消费与工坊费用待核实",
        "operator": "傅成团队、村集体与共创平台三方共建",
        "opStatus": "营业中",
        "tags": [
          "共创空间",
          "社区营造",
          "乡野",
          "城市客厅",
          "手作",
          "积分共创"
        ],
        "sources": "腾讯新闻（qq.com）、新浪（sina.cn）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "南新共创合作社 成都 天府新区南新村（闲置旧厂房改造） 2025年6月入驻启用的乡村共创空间，含咖啡区、手作工坊与展厅 以积分社群模式联动城市主理人、村民主理人与当地产业，开展手作、共创与村落公共客厅活动 日常持续 城市主理人、本地村民及公众访客 自由进入（部分工坊与共创活动需预约） 免费进入；消费与工坊费用待核实 傅成团队、村集体与共创平台三方共建 营业中 共创空间 社区营造 乡野 城市客厅 手作 积分共创 腾讯新闻（qq.com）、新浪（sina.cn）",
        "children": []
      },
      {
        "name": "塔院 · Ta Academy",
        "library": "spaces",
        "status": "listed",
        "city": "成都",
        "address": "武侯区七道堰3号 通祥苑1栋4单元2楼2号",
        "intro": "隐匿于居民楼内的民间非营利独立艺术空间，由「塔组」（阿莫/程一人/朱宏宇）发起，目标「搞个学院」",
        "activities": "以个展为主线做展览、行为现场、短片放映（如「七天七分钟」即时拍片）、工作坊及跨馆社会性行为艺术项目（如《行为艺术基础班》）",
        "frequency": "不定期",
        "audience": "公众与艺术实践者（半开放，非社群运营导向）",
        "openMethod": "预约进入（来访需微信预约）",
        "freeEntry": false,
        "fee": "待核实",
        "operator": "塔组（独立艺术小组）",
        "opStatus": "营业中",
        "tags": [
          "艺术空间",
          "展览",
          "行为艺术",
          "放映",
          "半开放预约",
          "居民楼空间"
        ],
        "sources": "空间档案（notion.site）、搜狐报道（sohu.com）、Issuu 出版记录（issuu.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "塔院 · Ta Academy 成都 武侯区七道堰3号 通祥苑1栋4单元2楼2号 隐匿于居民楼内的民间非营利独立艺术空间，由「塔组」（阿莫/程一人/朱宏宇）发起，目标「搞个学院」 以个展为主线做展览、行为现场、短片放映（如「七天七分钟」即时拍片）、工作坊及跨馆社会性行为艺术项目（如《行为艺术基础班》） 不定期 公众与艺术实践者（半开放，非社群运营导向） 预约进入（来访需微信预约） 待核实 塔组（独立艺术小组） 营业中 艺术空间 展览 行为艺术 放映 半开放预约 居民楼空间 空间档案（notion.site）、搜狐报道（sohu.com）、Issuu 出版记录（issuu.com）",
        "children": []
      },
      {
        "name": "浮于野书店",
        "library": "spaces",
        "status": "listed",
        "city": "成都",
        "address": "青羊区玉沙路111号（另有城西店：青羊区清江中路1号2-1-23）",
        "intro": "主理人刘大风创立的独立书店（纠错：原误标小通巷），以诗歌、小说与人文书籍为主",
        "activities": "举办诗会、文学与文化交流活动，提供复合阅读社交空间",
        "frequency": "不定期",
        "audience": "公众开放",
        "openMethod": "自由进入（城西店参考 09:00–23:00，具体以现场为准）",
        "freeEntry": true,
        "fee": "免费进入；饮品/购书按需付费",
        "operator": "刘大风团队",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "诗歌",
          "人文",
          "诗会",
          "独立书店"
        ],
        "sources": "澎湃新闻（thepaper.cn）、腾讯新闻（qq.com）、即刻（okjike.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "浮于野书店 成都 青羊区玉沙路111号（另有城西店：青羊区清江中路1号2-1-23） 主理人刘大风创立的独立书店（纠错：原误标小通巷），以诗歌、小说与人文书籍为主 举办诗会、文学与文化交流活动，提供复合阅读社交空间 不定期 公众开放 自由进入（城西店参考 09:00–23:00，具体以现场为准） 免费进入；饮品/购书按需付费 刘大风团队 营业中 书店 诗歌 人文 诗会 独立书店 澎湃新闻（thepaper.cn）、腾讯新闻（qq.com）、即刻（okjike.com）",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-2",
    "library": "spaces",
    "title": "重庆",
    "intro": [],
    "items": [
      {
        "name": "匿名书店 · LIFE BOOKS",
        "library": "spaces",
        "status": "listed",
        "city": "重庆",
        "address": "江北区鲤鱼池四村7号楼101室（注：部分资料标为两江新区）",
        "intro": "媒体人谢丁等发起的老小区一楼独立书店，主打「重返公共生活」",
        "activities": "「明亮的对话」室内外辩论、周六晚「匿名影谈」电影放映与讨论、读书分享会、跨年活动等",
        "frequency": "每周（如周六晚放映，其余不定期）",
        "audience": "公众开放（有女性专属房间）",
        "openMethod": "自由进入（参考 13:30/14:00–20:30/21:00，活动可能需报名或调整）",
        "freeEntry": true,
        "fee": "待核实（购书/部分活动收费以官方动态为准）",
        "operator": "谢丁及独立主理团队",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "复合空间",
          "公共生活",
          "女性空间",
          "观影",
          "辩论"
        ],
        "sources": "华龙网（cqnews.net）、解放日报（jfdaily.com）、虎嗅（huxiu.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "匿名书店 · LIFE BOOKS 重庆 江北区鲤鱼池四村7号楼101室（注：部分资料标为两江新区） 媒体人谢丁等发起的老小区一楼独立书店，主打「重返公共生活」 「明亮的对话」室内外辩论、周六晚「匿名影谈」电影放映与讨论、读书分享会、跨年活动等 每周（如周六晚放映，其余不定期） 公众开放（有女性专属房间） 自由进入（参考 13:30/14:00–20:30/21:00，活动可能需报名或调整） 待核实（购书/部分活动收费以官方动态为准） 谢丁及独立主理团队 营业中 书店 复合空间 公共生活 女性空间 观影 辩论 华龙网（cqnews.net）、解放日报（jfdaily.com）、虎嗅（huxiu.com）",
        "children": []
      },
      {
        "name": "重棉院院",
        "library": "spaces",
        "status": "listed",
        "city": "重庆",
        "address": "沙坪坝区土湾（原重棉一厂职工医院旧址）",
        "intro": "2023年修缮改造老厂医院而成的活态社区文创空间，保留红砖青瓦与工业记忆",
        "activities": "汇聚非遗文化工坊（掐丝珐琅、香包、制香、大漆等）与青春小店，面向公众开放非遗体验与文化交流",
        "frequency": "日常开放",
        "audience": "社区居民与公众访客",
        "openMethod": "自由进入（部分手作工坊需预约）",
        "freeEntry": true,
        "fee": "公共区域免费进入；体验与消费按店计费",
        "operator": "金澈团队",
        "opStatus": "营业中",
        "tags": [
          "共创空间",
          "艺术空间",
          "手作",
          "非遗",
          "城市更新"
        ],
        "sources": "人民网（people.com.cn）、中国文化产业创新平台（cciip.org.cn）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "重棉院院 重庆 沙坪坝区土湾（原重棉一厂职工医院旧址） 2023年修缮改造老厂医院而成的活态社区文创空间，保留红砖青瓦与工业记忆 汇聚非遗文化工坊（掐丝珐琅、香包、制香、大漆等）与青春小店，面向公众开放非遗体验与文化交流 日常开放 社区居民与公众访客 自由进入（部分手作工坊需预约） 公共区域免费进入；体验与消费按店计费 金澈团队 营业中 共创空间 艺术空间 手作 非遗 城市更新 人民网（people.com.cn）、中国文化产业创新平台（cciip.org.cn）",
        "children": []
      },
      {
        "name": "未命名书店",
        "library": "spaces",
        "status": "listed",
        "city": "重庆",
        "address": "沙坪坝区石碾盘34号（近沙坪公园）",
        "intro": "隐于居民区老巷内的独立旧书/社区小书店",
        "activities": "旧书阅览与交流、书籍盲盒、手写留言墙与安静阅读空间（注：原记「每晚8点夜聊」现行频次待二次确认）",
        "frequency": "日常开放",
        "audience": "公众开放",
        "openMethod": "自由进入（营业时间建议出发前核实）",
        "freeEntry": true,
        "fee": "待核实",
        "operator": "独立主理",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "旧书",
          "社区",
          "留言墙",
          "独立书店"
        ],
        "sources": "大众点评（dianping.com）、携程攻略社区（trip.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "未命名书店 重庆 沙坪坝区石碾盘34号（近沙坪公园） 隐于居民区老巷内的独立旧书/社区小书店 旧书阅览与交流、书籍盲盒、手写留言墙与安静阅读空间（注：原记「每晚8点夜聊」现行频次待二次确认） 日常开放 公众开放 自由进入（营业时间建议出发前核实） 待核实 独立主理 营业中 书店 旧书 社区 留言墙 独立书店 大众点评（dianping.com）、携程攻略社区（trip.com）",
        "children": []
      },
      {
        "name": "刀锋书酒馆",
        "library": "spaces",
        "status": "listed",
        "city": "重庆",
        "address": "九龙坡区华润万象城中区6楼",
        "intro": "经历三次迁址的复合文化书店（3.0版），与餐饮/室外花园跨界融合，保留小众文学、历史、艺术选书",
        "activities": "定期/不定期举办读书分享会、作者见面会、主题文化沙龙、观影会及小型展览",
        "frequency": "不定期",
        "audience": "公众开放",
        "openMethod": "自由进入（部分活动需报名）",
        "freeEntry": true,
        "fee": "免费进入；餐饮/酒水/购书按需付费",
        "operator": "刀锋书酒馆团队",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "书酒馆",
          "沙龙",
          "观影",
          "展览",
          "读书会"
        ],
        "sources": "第一财经（yicai.com）、华龙网（cqnews.net）、国际在线（cri.cn）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "刀锋书酒馆 重庆 九龙坡区华润万象城中区6楼 经历三次迁址的复合文化书店（3.0版），与餐饮/室外花园跨界融合，保留小众文学、历史、艺术选书 定期/不定期举办读书分享会、作者见面会、主题文化沙龙、观影会及小型展览 不定期 公众开放 自由进入（部分活动需报名） 免费进入；餐饮/酒水/购书按需付费 刀锋书酒馆团队 营业中 书店 书酒馆 沙龙 观影 展览 读书会 第一财经（yicai.com）、华龙网（cqnews.net）、国际在线（cri.cn）",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-3",
    "library": "spaces",
    "title": "长沙",
    "intro": [],
    "items": [
      {
        "name": "止间书店 · Zhijian",
        "library": "spaces",
        "status": "listed",
        "city": "长沙",
        "address": "开福区建湘北路270号 芙蓉城2层",
        "intro": "人文独立书店，主打社科、艺术画册与旧书，2025年4月完成 2.0 升级重启",
        "activities": "共读计划、文化沙龙、新书分享会、作家签售与艺术展览",
        "frequency": "持续不定期举办",
        "audience": "公众开放",
        "openMethod": "自由进入（部分活动需报名）",
        "freeEntry": true,
        "fee": "免费进入；购书/饮品/部分活动收费待核实",
        "operator": "止间书店团队",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "复合空间",
          "沙龙",
          "展览",
          "人文"
        ],
        "sources": "华声在线（voc.com.cn）、红网（rednet.cn）、长沙晚报（icswb.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "止间书店 · Zhijian 长沙 开福区建湘北路270号 芙蓉城2层 人文独立书店，主打社科、艺术画册与旧书，2025年4月完成 2.0 升级重启 共读计划、文化沙龙、新书分享会、作家签售与艺术展览 持续不定期举办 公众开放 自由进入（部分活动需报名） 免费进入；购书/饮品/部分活动收费待核实 止间书店团队 营业中 书店 复合空间 沙龙 展览 人文 华声在线（voc.com.cn）、红网（rednet.cn）、长沙晚报（icswb.com）",
        "children": []
      },
      {
        "name": "阿克梅书店",
        "library": "spaces",
        "status": "listed",
        "city": "长沙",
        "address": "岳麓区麓山南路492号2楼",
        "intro": "大学城独立书店，主营文学、诗歌、哲学及小众作家作品",
        "activities": "线下推书会、读书会、诗歌分享、主题展览（如县中学生阅读展）及公益图书共创分享",
        "frequency": "不定期",
        "audience": "大学生、青年读者及公众",
        "openMethod": "自由进入；活动通常需通过公众号提前预约报名",
        "freeEntry": true,
        "fee": "待核实",
        "operator": "独立主理团队",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "诗歌",
          "哲学",
          "沙龙",
          "展览",
          "公益联动"
        ],
        "sources": "PEER毅恒挚友（peerchina.org）、腾讯新闻（qq.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "阿克梅书店 长沙 岳麓区麓山南路492号2楼 大学城独立书店，主营文学、诗歌、哲学及小众作家作品 线下推书会、读书会、诗歌分享、主题展览（如县中学生阅读展）及公益图书共创分享 不定期 大学生、青年读者及公众 自由进入；活动通常需通过公众号提前预约报名 待核实 独立主理团队 营业中 书店 诗歌 哲学 沙龙 展览 公益联动 PEER毅恒挚友（peerchina.org）、腾讯新闻（qq.com）",
        "children": []
      },
      {
        "name": "栋樑集物木工坊",
        "library": "spaces",
        "status": "listed",
        "city": "长沙",
        "address": "岳麓区后湖小区（两间改造商铺）",
        "intro": "社区木工手作工坊，2019年创办，2022年后转向儿童与亲子为主",
        "activities": "开发70余项木工制作产品，节假日开展线下木工体验，上学时间派老师进校上木工课",
        "frequency": "节假日及常规课程",
        "audience": "儿童、亲子及家庭",
        "openMethod": "待核实（多需预约课程/体验）",
        "freeEntry": false,
        "fee": "活动/课程收费（具体金额待核实）",
        "operator": "邓家弟（90后主理人）",
        "opStatus": "营业中",
        "tags": [
          "手作",
          "木工",
          "亲子",
          "社区",
          "教育"
        ],
        "sources": "国际在线/长沙晚报 https://big5.cri.cn/gate/big5/news.cri.cn/n/20261216/dd800bbd-85b9-40a9-ad1c-bfb136b474d8.html",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "栋樑集物木工坊 长沙 岳麓区后湖小区（两间改造商铺） 社区木工手作工坊，2019年创办，2022年后转向儿童与亲子为主 开发70余项木工制作产品，节假日开展线下木工体验，上学时间派老师进校上木工课 节假日及常规课程 儿童、亲子及家庭 待核实（多需预约课程/体验） 活动/课程收费（具体金额待核实） 邓家弟（90后主理人） 营业中 手作 木工 亲子 社区 教育 国际在线/长沙晚报 https://big5.cri.cn/gate/big5/news.cri.cn/n/20261216/dd800bbd-85b9-40a9-ad1c-bfb136b474d8.html",
        "children": []
      },
      {
        "name": "后湖·戏码头",
        "library": "spaces",
        "status": "listed",
        "city": "长沙",
        "address": "岳麓区后湖设计创意园（闲置空间改造）",
        "intro": "还原1990年代长沙老街巷的沉浸式演艺新空间",
        "activities": "以长沙方言与在地故事为核心的沉浸式戏剧演出",
        "frequency": "不定期/演出档期",
        "audience": "公众开放",
        "openMethod": "购票进入（具体场次以公告为准）",
        "freeEntry": false,
        "fee": "需购买门票（具体金额待核实）",
        "operator": "湖南省话剧院与后湖产投联合运营",
        "opStatus": "营业中",
        "tags": [
          "剧场",
          "演艺新空间",
          "在地文化",
          "方言"
        ],
        "sources": "湖南省文化和旅游厅 https://whhlyt.hunan.gov.cn/whhlyt/news/sxxw/202612/t20261204_34118454.html",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "后湖·戏码头 长沙 岳麓区后湖设计创意园（闲置空间改造） 还原1990年代长沙老街巷的沉浸式演艺新空间 以长沙方言与在地故事为核心的沉浸式戏剧演出 不定期/演出档期 公众开放 购票进入（具体场次以公告为准） 需购买门票（具体金额待核实） 湖南省话剧院与后湖产投联合运营 营业中 剧场 演艺新空间 在地文化 方言 湖南省文化和旅游厅 https://whhlyt.hunan.gov.cn/whhlyt/news/sxxw/202612/t20261204_34118454.html",
        "children": []
      },
      {
        "name": "不吝 BOOLINK 书店",
        "library": "spaces",
        "status": "listed",
        "city": "长沙",
        "address": "芙蓉区五一大道湖南新华大厦5楼",
        "intro": "位于五一广场写字楼内的复合艺文与阅读自习空间，按100多个主题书单陈列",
        "activities": "店内展演厅与活动区不定期举办艺文讲座、读书分享会、新书签售会、小型艺术展、文化沙龙及脱口秀",
        "frequency": "不定期",
        "audience": "公众开放",
        "openMethod": "自由进入（10:00–22:00；部分活动需报名）",
        "freeEntry": true,
        "fee": "免费进入；饮品/自习/活动费用以公告为准",
        "operator": "湖南新华旗下 BOOLINK 团队",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "复合空间",
          "沙龙",
          "展览",
          "签售",
          "写字楼"
        ],
        "sources": "华声在线（voc.com.cn）、去哪儿（qunar.com）、花瓣（huaban.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "不吝 BOOLINK 书店 长沙 芙蓉区五一大道湖南新华大厦5楼 位于五一广场写字楼内的复合艺文与阅读自习空间，按100多个主题书单陈列 店内展演厅与活动区不定期举办艺文讲座、读书分享会、新书签售会、小型艺术展、文化沙龙及脱口秀 不定期 公众开放 自由进入（10:00–22:00；部分活动需报名） 免费进入；饮品/自习/活动费用以公告为准 湖南新华旗下 BOOLINK 团队 营业中 书店 复合空间 沙龙 展览 签售 写字楼 华声在线（voc.com.cn）、去哪儿（qunar.com）、花瓣（huaban.com）",
        "children": []
      },
      {
        "name": "芙地书屋 Full land",
        "library": "spaces",
        "status": "listed",
        "city": "长沙",
        "address": "开福区潮宗街历史文化街区内",
        "intro": "2026年9月12日开启试营业的独立女性主题书屋，含饮品、文创与阅读交流角",
        "activities": "聚焦女性文学与「女书」文化，举办小型对谈、读书分享会与主题沙龙",
        "frequency": "不定期",
        "audience": "公众开放（女性主题）",
        "openMethod": "自由进入（参考 10:30–20:00；活动按公告报名）",
        "freeEntry": true,
        "fee": "免费进入；饮品/购书/活动费用待核实",
        "operator": "独立主理",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "女性空间",
          "女书",
          "沙龙",
          "读书会",
          "老街"
        ],
        "sources": "新浪报道（sina.cn）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "芙地书屋 Full land 长沙 开福区潮宗街历史文化街区内 2026年9月12日开启试营业的独立女性主题书屋，含饮品、文创与阅读交流角 聚焦女性文学与「女书」文化，举办小型对谈、读书分享会与主题沙龙 不定期 公众开放（女性主题） 自由进入（参考 10:30–20:00；活动按公告报名） 免费进入；饮品/购书/活动费用待核实 独立主理 营业中 书店 女性空间 女书 沙龙 读书会 老街 新浪报道（sina.cn）",
        "children": []
      },
      {
        "name": "长沙十二时辰书店",
        "library": "spaces",
        "status": "listed",
        "city": "长沙",
        "address": "开福区潮宗街历史文化街区福庆街（88号/138号）",
        "intro": "1949年老旧公房改造的三层24小时复合文化阅读空间，设圆形下沉式「对谈剧场」",
        "activities": "联合本地文化团队与学者举办主题沙龙、新书分享会、先锋对谈与「时辰夜读会」等百余场线下活动",
        "frequency": "持续举办",
        "audience": "公众开放（部分区域偏会员）",
        "openMethod": "自由进入（24小时；部分活动需报名）",
        "freeEntry": true,
        "fee": "免费进入；部分空间/饮品/活动按需付费",
        "operator": "长房集团",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "复合空间",
          "24小时",
          "对谈剧场",
          "沙龙",
          "夜读会"
        ],
        "sources": "国家全民阅读官网（nationalreading.gov.cn）、华声在线（voc.com.cn）、红网（rednet.cn）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "长沙十二时辰书店 长沙 开福区潮宗街历史文化街区福庆街（88号/138号） 1949年老旧公房改造的三层24小时复合文化阅读空间，设圆形下沉式「对谈剧场」 联合本地文化团队与学者举办主题沙龙、新书分享会、先锋对谈与「时辰夜读会」等百余场线下活动 持续举办 公众开放（部分区域偏会员） 自由进入（24小时；部分活动需报名） 免费进入；部分空间/饮品/活动按需付费 长房集团 营业中 书店 复合空间 24小时 对谈剧场 沙龙 夜读会 国家全民阅读官网（nationalreading.gov.cn）、华声在线（voc.com.cn）、红网（rednet.cn）",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-4",
    "library": "spaces",
    "title": "景德镇",
    "intro": [],
    "items": [
      {
        "name": "大板车书店",
        "library": "spaces",
        "status": "listed",
        "city": "景德镇",
        "address": "珠山区下窑路84号",
        "intro": "聚焦在地文化、独立研究与青年社群的独立书店，相邻创意空间与酒吧",
        "activities": "读书会、艺谈、小型展览与文化交流活动，服务本地青年与「景漂」",
        "frequency": "不定期",
        "audience": "本地青年、「景漂」及公众",
        "openMethod": "自由进入（活动需关注账号或现场咨询）",
        "freeEntry": true,
        "fee": "待核实",
        "operator": "独立主理团队",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "景漂",
          "在地文化",
          "读书会",
          "展览"
        ],
        "sources": "携程攻略社区（trip.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "大板车书店 景德镇 珠山区下窑路84号 聚焦在地文化、独立研究与青年社群的独立书店，相邻创意空间与酒吧 读书会、艺谈、小型展览与文化交流活动，服务本地青年与「景漂」 不定期 本地青年、「景漂」及公众 自由进入（活动需关注账号或现场咨询） 待核实 独立主理团队 营业中 书店 景漂 在地文化 读书会 展览 携程攻略社区（trip.com）",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-5",
    "library": "spaces",
    "title": "武汉",
    "intro": [],
    "items": [
      {
        "name": "诚与真书店",
        "library": "spaces",
        "status": "listed",
        "city": "武汉",
        "address": "武昌区昙华林117号附10号",
        "intro": "2022年夏重新开业的独立书店，前百草园书店主理人「老王」创立，主打人文新旧书",
        "activities": "长期提供独立人文选书、日常面对面交流及轻量读者互动（较少举办流程化商业讲座）",
        "frequency": "日常开放；活动不定期",
        "audience": "公众开放",
        "openMethod": "自由进入",
        "freeEntry": true,
        "fee": "免费进入；购书按需付费",
        "operator": "老王（独立主理）",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "人文",
          "新旧书",
          "独立书店"
        ],
        "sources": "武汉市人民政府网站（wuhan.gov.cn）、光明网（gmw.cn）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "诚与真书店 武汉 武昌区昙华林117号附10号 2022年夏重新开业的独立书店，前百草园书店主理人「老王」创立，主打人文新旧书 长期提供独立人文选书、日常面对面交流及轻量读者互动（较少举办流程化商业讲座） 日常开放；活动不定期 公众开放 自由进入 免费进入；购书按需付费 老王（独立主理） 营业中 书店 人文 新旧书 独立书店 武汉市人民政府网站（wuhan.gov.cn）、光明网（gmw.cn）",
        "children": []
      },
      {
        "name": "706武汉节点 · Maison191",
        "library": "spaces",
        "status": "listed",
        "city": "武汉",
        "address": "洪山区东湖风景区沙湾村191号（Maison191画廊咖啡）",
        "intro": "画廊与咖啡复合空间，同时为706武汉「客厅对话」合作场地",
        "activities": "艺术展示、咖啡生活及706武汉「客厅对话」等在地社区共创交流活动",
        "frequency": "不定期（依排期）",
        "audience": "公众及城市青年",
        "openMethod": "自由进入/活动报名（具体规则待核实）",
        "freeEntry": true,
        "fee": "待核实（日常可能需消费，活动以排期为准）",
        "operator": "小萨及Maison191主理方",
        "opStatus": "活跃节点",
        "tags": [
          "706系",
          "城市客厅",
          "艺术空间",
          "咖啡",
          "沙龙"
        ],
        "sources": "706「客厅对话」排期推文；706官网 https://706er.com/city-nodes",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "706武汉节点 · Maison191 武汉 洪山区东湖风景区沙湾村191号（Maison191画廊咖啡） 画廊与咖啡复合空间，同时为706武汉「客厅对话」合作场地 艺术展示、咖啡生活及706武汉「客厅对话」等在地社区共创交流活动 不定期（依排期） 公众及城市青年 自由进入/活动报名（具体规则待核实） 待核实（日常可能需消费，活动以排期为准） 小萨及Maison191主理方 活跃节点 706系 城市客厅 艺术空间 咖啡 沙龙 706「客厅对话」排期推文；706官网 https://706er.com/city-nodes",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-6",
    "library": "spaces",
    "title": "南京",
    "intro": [],
    "items": [
      {
        "name": "先锋书店（五台山总店）",
        "library": "spaces",
        "status": "listed",
        "city": "南京",
        "address": "鼓楼区广州路173号（五台山体育馆地下车库，古南都饭店对面）",
        "intro": "1996年钱小华创办的人文独立书店总店",
        "activities": "长期提供公共阅读空间与人文表达场域（具体讲座排期见官方公告）",
        "frequency": "日常开放",
        "audience": "公众开放",
        "openMethod": "自由进入（无需预约；周一至周五 10:00–21:00，周末 09:30–22:00）",
        "freeEntry": true,
        "fee": "免费进入",
        "operator": "先锋书店团队",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "人文",
          "公共阅读",
          "自由进入",
          "免费"
        ],
        "sources": "南京本地宝（bendibao.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "先锋书店（五台山总店） 南京 鼓楼区广州路173号（五台山体育馆地下车库，古南都饭店对面） 1996年钱小华创办的人文独立书店总店 长期提供公共阅读空间与人文表达场域（具体讲座排期见官方公告） 日常开放 公众开放 自由进入（无需预约；周一至周五 10:00–21:00，周末 09:30–22:00） 免费进入 先锋书店团队 营业中 书店 人文 公共阅读 自由进入 免费 南京本地宝（bendibao.com）",
        "children": []
      },
      {
        "name": "37°life+生活共创空间",
        "library": "spaces",
        "status": "listed",
        "city": "南京",
        "address": "建邺区江东中路217-14号",
        "intro": "「文都创享」首批空间之一，面向全龄居民的社区文化空间",
        "activities": "设「庐山恋」小剧场与手工坊，常态化开展手工文创、书画、青年夜校等文艺活动",
        "frequency": "常态持续",
        "audience": "全龄社区居民与公众",
        "openMethod": "自由进入（夜校/部分活动需报名）",
        "freeEntry": true,
        "fee": "待核实",
        "operator": "社区合作运营团队",
        "opStatus": "营业中",
        "tags": [
          "剧场",
          "手作",
          "社区营造",
          "青年夜校",
          "城市客厅"
        ],
        "sources": "南京日报/紫金山新闻「文都创享」首批12家空间清单",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "37°life+生活共创空间 南京 建邺区江东中路217-14号 「文都创享」首批空间之一，面向全龄居民的社区文化空间 设「庐山恋」小剧场与手工坊，常态化开展手工文创、书画、青年夜校等文艺活动 常态持续 全龄社区居民与公众 自由进入（夜校/部分活动需报名） 待核实 社区合作运营团队 营业中 剧场 手作 社区营造 青年夜校 城市客厅 南京日报/紫金山新闻「文都创享」首批12家空间清单",
        "children": []
      },
      {
        "name": "南京华贸中心·凹凸空间",
        "library": "spaces",
        "status": "listed",
        "city": "南京",
        "address": "鼓楼区中央路339号（南京华贸中心3—5层南侧）",
        "intro": "「文都创享」首批空间之一，位于商场内的公共艺文空间",
        "activities": "主打社群共创，覆盖市集、文化论坛、手作、音乐疗愈、知识沙龙等青年活动",
        "frequency": "持续不定期",
        "audience": "青年及公众开放",
        "openMethod": "自由进入（部分活动需报名）",
        "freeEntry": true,
        "fee": "待核实",
        "operator": "华贸中心合作运营团队",
        "opStatus": "营业中",
        "tags": [
          "共创空间",
          "艺术空间",
          "沙龙",
          "手作",
          "市集"
        ],
        "sources": "南京日报/紫金山新闻「文都创享」首批12家空间清单",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "南京华贸中心·凹凸空间 南京 鼓楼区中央路339号（南京华贸中心3—5层南侧） 「文都创享」首批空间之一，位于商场内的公共艺文空间 主打社群共创，覆盖市集、文化论坛、手作、音乐疗愈、知识沙龙等青年活动 持续不定期 青年及公众开放 自由进入（部分活动需报名） 待核实 华贸中心合作运营团队 营业中 共创空间 艺术空间 沙龙 手作 市集 南京日报/紫金山新闻「文都创享」首批12家空间清单",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-7",
    "library": "spaces",
    "title": "上海",
    "intro": [],
    "items": [
      {
        "name": "706上海青年空间（2.0生活实验室）",
        "library": "spaces",
        "status": "listed",
        "city": "上海",
        "address": "普陀区长寿路998弄（近武宁路地铁站1号口200米）",
        "intro": "1+N 共居生活实验室模式，含周边4个生活实验室与独立城市客厅 Dweller",
        "activities": "读书会、观影、Potluck聚餐、天台夜聊及公共生活基金支持的社群活动",
        "frequency": "高频持续",
        "audience": "共居成员及报名参与公众",
        "openMethod": "活动报名/预约进入（共居需申请）",
        "freeEntry": false,
        "fee": "活动与共居费用待核实（部分活动可能需AA/收费）",
        "operator": "706上海社群组织",
        "opStatus": "营业中",
        "tags": [
          "706系",
          "城市客厅",
          "共居",
          "读书会",
          "观影",
          "社群"
        ],
        "sources": "706上海青年空间招募推文（微信公众号）",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "706上海青年空间（2.0生活实验室） 上海 普陀区长寿路998弄（近武宁路地铁站1号口200米） 1+N 共居生活实验室模式，含周边4个生活实验室与独立城市客厅 Dweller 读书会、观影、Potluck聚餐、天台夜聊及公共生活基金支持的社群活动 高频持续 共居成员及报名参与公众 活动报名/预约进入（共居需申请） 活动与共居费用待核实（部分活动可能需AA/收费） 706上海社群组织 营业中 706系 城市客厅 共居 读书会 观影 社群 706上海青年空间招募推文（微信公众号）",
        "children": []
      },
      {
        "name": "笃合书局（宝山日月光店）",
        "library": "spaces",
        "status": "listed",
        "city": "上海",
        "address": "宝山区沪太路1933号 宝山日月光中心2FG幢G206-207室",
        "intro": "2025年5月开业的复合书店，定位「主理人和创业者的青年会客厅」",
        "activities": "图书、咖啡、文创与活动区，规划/开展主题沙龙、共创实验室与创业工作坊",
        "frequency": "不定期（近期具体活动排期待复核）",
        "audience": "公众、主理人及创业者",
        "openMethod": "自由进入（活动按预告报名）",
        "freeEntry": true,
        "fee": "免费进入；饮品/部分活动收费待核实",
        "operator": "笃合书局运营方",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "复合空间",
          "城市客厅",
          "沙龙",
          "工作坊"
        ],
        "sources": "解放日报/上观新闻（jfdaily.com）、携程（trip.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "笃合书局（宝山日月光店） 上海 宝山区沪太路1933号 宝山日月光中心2FG幢G206-207室 2025年5月开业的复合书店，定位「主理人和创业者的青年会客厅」 图书、咖啡、文创与活动区，规划/开展主题沙龙、共创实验室与创业工作坊 不定期（近期具体活动排期待复核） 公众、主理人及创业者 自由进入（活动按预告报名） 免费进入；饮品/部分活动收费待核实 笃合书局运营方 营业中 书店 复合空间 城市客厅 沙龙 工作坊 解放日报/上观新闻（jfdaily.com）、携程（trip.com）",
        "children": []
      },
      {
        "name": "群岛BOOKS（西岸梦中心店）",
        "library": "spaces",
        "status": "listed",
        "city": "上海",
        "address": "GATE M西岸梦中心二层开阔平台内侧",
        "intro": "2024年开业的建筑、城市与设计专业书店兼出版品牌线下会客厅，设独立展览空间",
        "activities": "高密度学术沙龙、独立展览与线下共读（「群岛读书会×无巧不城书」已办至第18期）",
        "frequency": "高频持续",
        "audience": "公众及建筑/设计/城市议题读者",
        "openMethod": "自由进入（部分沙龙/读书会需报名）",
        "freeEntry": true,
        "fee": "待核实",
        "operator": "群岛出版团队",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "独立出版",
          "建筑设计",
          "沙龙",
          "展览",
          "读书会"
        ],
        "sources": "第一财经CBNDATA https://www.cbndata.com/information/296115",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "群岛BOOKS（西岸梦中心店） 上海 GATE M西岸梦中心二层开阔平台内侧 2024年开业的建筑、城市与设计专业书店兼出版品牌线下会客厅，设独立展览空间 高密度学术沙龙、独立展览与线下共读（「群岛读书会×无巧不城书」已办至第18期） 高频持续 公众及建筑/设计/城市议题读者 自由进入（部分沙龙/读书会需报名） 待核实 群岛出版团队 营业中 书店 独立出版 建筑设计 沙龙 展览 读书会 第一财经CBNDATA https://www.cbndata.com/information/296115",
        "children": []
      },
      {
        "name": "神兽之间（889GLO店）",
        "library": "spaces",
        "status": "listed",
        "city": "上海",
        "address": "曹家渡889GLO四楼（「paddy lab小田实验室」内）",
        "intro": "2026年11月入驻的会员制独立书店「店中店」，主空间「掉线岛」",
        "activities": "提供不限次借阅、靠窗自习席位，配套文化沙龙及摄影等主题活动",
        "frequency": "不定期",
        "audience": "会员为主（非会员参与途径待核实）",
        "openMethod": "会员开放（现场参观及活动报名规则待核实）",
        "freeEntry": false,
        "fee": "会员制（三级会员含电商同价等权益，具体金额待核实）",
        "operator": "神兽之间品牌方",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "借阅",
          "会员制",
          "沙龙",
          "店中店"
        ],
        "sources": "第一财经CBNDATA https://www.cbndata.com/information/296115",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "神兽之间（889GLO店） 上海 曹家渡889GLO四楼（「paddy lab小田实验室」内） 2026年11月入驻的会员制独立书店「店中店」，主空间「掉线岛」 提供不限次借阅、靠窗自习席位，配套文化沙龙及摄影等主题活动 不定期 会员为主（非会员参与途径待核实） 会员开放（现场参观及活动报名规则待核实） 会员制（三级会员含电商同价等权益，具体金额待核实） 神兽之间品牌方 营业中 书店 借阅 会员制 沙龙 店中店 第一财经CBNDATA https://www.cbndata.com/information/296115",
        "children": []
      },
      {
        "name": "BOOCUP现代书店",
        "library": "spaces",
        "status": "listed",
        "city": "上海",
        "address": "虹口区北外滩滨江驿站 海平路31号",
        "intro": "2025年4月开业，由滨江市民驿站升级的复合阅读与文化空间",
        "activities": "图书、黑胶唱片、老上海主题文创、临时办公与免费杂志区，定期举办读书会、艺术橱窗展与主题沙龙",
        "frequency": "定期/持续",
        "audience": "市民及公众访客",
        "openMethod": "自由进入（部分活动需报名）",
        "freeEntry": true,
        "fee": "免费进入及免费杂志阅读；餐饮/购书按需付费",
        "operator": "北外滩集团与中图集团共建",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "复合空间",
          "黑胶",
          "沙龙",
          "展览",
          "城市客厅"
        ],
        "sources": "澎湃新闻 https://thepaper.cn/newsDetail_forward_33039146",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "BOOCUP现代书店 上海 虹口区北外滩滨江驿站 海平路31号 2025年4月开业，由滨江市民驿站升级的复合阅读与文化空间 图书、黑胶唱片、老上海主题文创、临时办公与免费杂志区，定期举办读书会、艺术橱窗展与主题沙龙 定期/持续 市民及公众访客 自由进入（部分活动需报名） 免费进入及免费杂志阅读；餐饮/购书按需付费 北外滩集团与中图集团共建 营业中 书店 复合空间 黑胶 沙龙 展览 城市客厅 澎湃新闻 https://thepaper.cn/newsDetail_forward_33039146",
        "children": []
      },
      {
        "name": "漕泾数字游民国际村",
        "library": "spaces",
        "status": "listed",
        "city": "上海",
        "address": "金山区漕泾镇水库村",
        "intro": "2024年8月开村，改造乡村别墅、「在水一方」综合体与永强客栈形成的居住与公共办公空间",
        "activities": "沿水系布置林下、滨水、船上、荷塘等户外工位与公共活动空间（具体常态文化活动排期待补）",
        "frequency": "日常开放",
        "audience": "数字游民及访客",
        "openMethod": "待核实（长短住申请制，临时访客参观/参与方式待补）",
        "freeEntry": false,
        "fee": "待核实",
        "operator": "漕泾镇与青年社会组织原乡映客（DNC）共建",
        "opStatus": "营业中",
        "tags": [
          "数字游民",
          "共居",
          "共享办公",
          "乡野",
          "共创空间"
        ],
        "sources": "数字游民社区目录 https://youmin.co/communities",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "漕泾数字游民国际村 上海 金山区漕泾镇水库村 2024年8月开村，改造乡村别墅、「在水一方」综合体与永强客栈形成的居住与公共办公空间 沿水系布置林下、滨水、船上、荷塘等户外工位与公共活动空间（具体常态文化活动排期待补） 日常开放 数字游民及访客 待核实（长短住申请制，临时访客参观/参与方式待补） 待核实 漕泾镇与青年社会组织原乡映客（DNC）共建 营业中 数字游民 共居 共享办公 乡野 共创空间 数字游民社区目录 https://youmin.co/communities",
        "children": []
      },
      {
        "name": "香蕉鱼书店",
        "library": "spaces",
        "status": "listed",
        "city": "上海",
        "address": "长宁区红宝石路7号",
        "intro": "2010年创办的独立出版物艺术书店，融合书店、画廊、Risograph 印刷工作室与独立出版社",
        "activities": "主办 UNFOLD 上海艺术书展，定期开展 Risograph 印刷、豆本与手工书工作坊及展览",
        "frequency": "定期/持续",
        "audience": "公众、艺术与出版爱好者",
        "openMethod": "自由进入（工作坊需报名）",
        "freeEntry": true,
        "fee": "进店免费；工作坊收费待核实",
        "operator": "苏菲与关暐（独立主理）",
        "opStatus": "营业中",
        "tags": [
          "独立杂志",
          "独立出版",
          "艺术空间",
          "工作坊",
          "印刷",
          "书店"
        ],
        "sources": "百度百科「香蕉鱼书店」 https://baike.baidu.com/item/%E9%A6%99%E8%95%89%E9%B1%BC%E4%B9%A6%E5%BA%97/67629611",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "香蕉鱼书店 上海 长宁区红宝石路7号 2010年创办的独立出版物艺术书店，融合书店、画廊、Risograph 印刷工作室与独立出版社 主办 UNFOLD 上海艺术书展，定期开展 Risograph 印刷、豆本与手工书工作坊及展览 定期/持续 公众、艺术与出版爱好者 自由进入（工作坊需报名） 进店免费；工作坊收费待核实 苏菲与关暐（独立主理） 营业中 独立杂志 独立出版 艺术空间 工作坊 印刷 书店 百度百科「香蕉鱼书店」 https://baike.baidu.com/item/%E9%A6%99%E8%95%89%E9%B1%BC%E4%B9%A6%E5%BA%97/67629611",
        "children": []
      },
      {
        "name": "对对对书店 dododo book",
        "library": "spaces",
        "status": "listed",
        "city": "上海",
        "address": "黄浦区上海当代艺术博物馆（PSA）一楼沿街空间",
        "intro": "PSA 馆内艺术书店，由法国设计师玛塔莉·克赛特设计，融合独立出版物展销、咖啡与活动功能",
        "activities": "长期提供 PSA 双语展览图录、艺术家书与国际当代艺术/建筑/设计独立出版物服务，并举办讲座沙龙与创意工作坊（注：按新标准「独立出版与公共文化服务」重审升格）",
        "frequency": "日常开放；活动不定期",
        "audience": "公众、观展访客及设计艺术读者",
        "openMethod": "自由进入（沿街空间开放时段待核实）",
        "freeEntry": true,
        "fee": "免费进入；图书/饮品按需付费",
        "operator": "上海当代艺术博物馆（PSA）合作运营",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "独立出版",
          "艺术空间",
          "设计",
          "沙龙",
          "工作坊"
        ],
        "sources": "上海当代艺术博物馆官网（powerstationofart.com）、澎湃新闻（thepaper.cn）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "对对对书店 dododo book 上海 黄浦区上海当代艺术博物馆（PSA）一楼沿街空间 PSA 馆内艺术书店，由法国设计师玛塔莉·克赛特设计，融合独立出版物展销、咖啡与活动功能 长期提供 PSA 双语展览图录、艺术家书与国际当代艺术/建筑/设计独立出版物服务，并举办讲座沙龙与创意工作坊（注：按新标准「独立出版与公共文化服务」重审升格） 日常开放；活动不定期 公众、观展访客及设计艺术读者 自由进入（沿街空间开放时段待核实） 免费进入；图书/饮品按需付费 上海当代艺术博物馆（PSA）合作运营 营业中 书店 独立出版 艺术空间 设计 沙龙 工作坊 上海当代艺术博物馆官网（powerstationofart.com）、澎湃新闻（thepaper.cn）",
        "children": []
      },
      {
        "name": "粟上海社区美术馆 · 愚园",
        "library": "spaces",
        "status": "listed",
        "city": "上海",
        "address": "长宁区愚园路1088弄（愚园路公共市集二层）",
        "intro": "嵌入弄堂公共市集内的老建筑活化社区美术馆",
        "activities": "面向社区居民与公众举办艺术展览与公共美育活动",
        "frequency": "日常展览持续",
        "audience": "社区居民及公众",
        "openMethod": "自由进入（参考周二至周日 9:00–17:00，周一闭馆，布展期间可能调整）",
        "freeEntry": true,
        "fee": "免费（具体特展以公告为准）",
        "operator": "街道与美术馆合作运作",
        "opStatus": "营业中",
        "tags": [
          "社区美术馆",
          "艺术空间",
          "社区营造",
          "展览",
          "免费"
        ],
        "sources": "中国文明网（wenming.cn）、乐游上海（meet-in-shanghai.net）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "粟上海社区美术馆 · 愚园 上海 长宁区愚园路1088弄（愚园路公共市集二层） 嵌入弄堂公共市集内的老建筑活化社区美术馆 面向社区居民与公众举办艺术展览与公共美育活动 日常展览持续 社区居民及公众 自由进入（参考周二至周日 9:00–17:00，周一闭馆，布展期间可能调整） 免费（具体特展以公告为准） 街道与美术馆合作运作 营业中 社区美术馆 艺术空间 社区营造 展览 免费 中国文明网（wenming.cn）、乐游上海（meet-in-shanghai.net）",
        "children": []
      },
      {
        "name": "社区枢纽站·金谊河畔架空层美术馆",
        "library": "spaces",
        "status": "listed",
        "city": "上海",
        "address": "浦东新区上南路金谊河畔社区27—28号「乐聚楼」一楼架空层",
        "intro": "经居民听证改造楼栋闲置架空层而成的微型专业社区美术馆",
        "activities": "灯光艺术装置展、「未来非遗」系列展、居民摄影展、共创折纸艺术项目与艺术工作坊，强调居民共创维护",
        "frequency": "持续办展与工作坊",
        "audience": "社区居民及公众",
        "openMethod": "自由进入（小区内开放时间待核实）",
        "freeEntry": true,
        "fee": "免费",
        "operator": "王南溟「社区枢纽站」团队与街道/居民区共建",
        "opStatus": "营业中",
        "tags": [
          "社区美术馆",
          "艺术空间",
          "社区营造",
          "共创",
          "免费"
        ],
        "sources": "解放日报/上观新闻（jfdaily.com）、人民网（people.com.cn）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "社区枢纽站·金谊河畔架空层美术馆 上海 浦东新区上南路金谊河畔社区27—28号「乐聚楼」一楼架空层 经居民听证改造楼栋闲置架空层而成的微型专业社区美术馆 灯光艺术装置展、「未来非遗」系列展、居民摄影展、共创折纸艺术项目与艺术工作坊，强调居民共创维护 持续办展与工作坊 社区居民及公众 自由进入（小区内开放时间待核实） 免费 王南溟「社区枢纽站」团队与街道/居民区共建 营业中 社区美术馆 艺术空间 社区营造 共创 免费 解放日报/上观新闻（jfdaily.com）、人民网（people.com.cn）",
        "children": []
      },
      {
        "name": "红柿美术馆",
        "library": "spaces",
        "status": "listed",
        "city": "上海",
        "address": "浦东新区东明路街道红柿苑小区闲置架空层",
        "intro": "街道与社区枢纽站改造的微型「白盒子」社区美术馆",
        "activities": "落地《长三角原生植物图谱》岩彩装置与全年龄居民共创工作坊，平时兼作街舞课与社区便民活动场地",
        "frequency": "持续开展",
        "audience": "社区居民及公众",
        "openMethod": "自由进入（部分工作坊需报名）",
        "freeEntry": true,
        "fee": "免费（课程与活动以社区公告为准）",
        "operator": "东明路街道与社区枢纽站团队共建",
        "opStatus": "营业中",
        "tags": [
          "社区美术馆",
          "艺术空间",
          "社区营造",
          "工作坊"
        ],
        "sources": "浦东新区人民政府 https://www.pudong.gov.cn/dmljd_gzdt/20260305/822727.html",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "红柿美术馆 上海 浦东新区东明路街道红柿苑小区闲置架空层 街道与社区枢纽站改造的微型「白盒子」社区美术馆 落地《长三角原生植物图谱》岩彩装置与全年龄居民共创工作坊，平时兼作街舞课与社区便民活动场地 持续开展 社区居民及公众 自由进入（部分工作坊需报名） 免费（课程与活动以社区公告为准） 东明路街道与社区枢纽站团队共建 营业中 社区美术馆 艺术空间 社区营造 工作坊 浦东新区人民政府 https://www.pudong.gov.cn/dmljd_gzdt/20260305/822727.html",
        "children": []
      },
      {
        "name": "沈庄村科创小院",
        "library": "spaces",
        "status": "listed",
        "city": "上海",
        "address": "浦东新区航头镇沈庄村（闲置乡村资产与农田改造）",
        "intro": "返乡创业者改造的农文旅融合科创与休闲空间，含树屋、林下空间与智慧共享菜园",
        "activities": "3D打印科技展、裸眼3D球幕、主题市集与农事体验",
        "frequency": "不定期",
        "audience": "公众、亲子及入驻企业",
        "openMethod": "待核实（市集/体验多需关注预告或预约）",
        "freeEntry": false,
        "fee": "待核实",
        "operator": "邵申婕团队",
        "opStatus": "营业中",
        "tags": [
          "共创空间",
          "乡野",
          "市集",
          "科普展览",
          "农事体验"
        ],
        "sources": "青年报 http://www.why.com.cn/epublish/qnb/html/2026-12/26/content_118_51574.htm",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "沈庄村科创小院 上海 浦东新区航头镇沈庄村（闲置乡村资产与农田改造） 返乡创业者改造的农文旅融合科创与休闲空间，含树屋、林下空间与智慧共享菜园 3D打印科技展、裸眼3D球幕、主题市集与农事体验 不定期 公众、亲子及入驻企业 待核实（市集/体验多需关注预告或预约） 待核实 邵申婕团队 营业中 共创空间 乡野 市集 科普展览 农事体验 青年报 http://www.why.com.cn/epublish/qnb/html/2026-12/26/content_118_51574.htm",
        "children": []
      },
      {
        "name": "她说故事商店",
        "library": "spaces",
        "status": "listed",
        "city": "上海",
        "address": "黄浦区南昌路137号（瑞金二路街道）",
        "intro": "黄浦区妇联指导、瑞金二路街道共建的社区女性友好专属空间，不以贩售商品为主",
        "activities": "聚焦女性心声、书写疗愈、手帐共创、故事分享、女性沙龙与主题策展",
        "frequency": "常态持续",
        "audience": "女性及社区居民、公众",
        "openMethod": "自由进入/活动报名（具体时段待核实）",
        "freeEntry": true,
        "fee": "不售商品；部分活动费用待核实",
        "operator": "黄浦区妇联指导、瑞金二路街道与钟律团队共建",
        "opStatus": "营业中",
        "tags": [
          "女性空间",
          "社区营造",
          "故事分享",
          "手帐共创",
          "沙龙"
        ],
        "sources": "中国新闻网 https://m.chinanews.com/wap/detail/chs/zw/423793.shtml ；腾讯新闻（qq.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "她说故事商店 上海 黄浦区南昌路137号（瑞金二路街道） 黄浦区妇联指导、瑞金二路街道共建的社区女性友好专属空间，不以贩售商品为主 聚焦女性心声、书写疗愈、手帐共创、故事分享、女性沙龙与主题策展 常态持续 女性及社区居民、公众 自由进入/活动报名（具体时段待核实） 不售商品；部分活动费用待核实 黄浦区妇联指导、瑞金二路街道与钟律团队共建 营业中 女性空间 社区营造 故事分享 手帐共创 沙龙 中国新闻网 https://m.chinanews.com/wap/detail/chs/zw/423793.shtml ；腾讯新闻（qq.com）",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-8",
    "library": "spaces",
    "title": "广州",
    "intro": [],
    "items": [
      {
        "name": "1200bookshop 总店",
        "library": "spaces",
        "status": "listed",
        "city": "广州",
        "address": "天河区体育东路27号 1–2 层",
        "intro": "24小时全年不打烊的独立书店总店",
        "activities": "每周六深夜（约24:00）「深夜故事会」及新书沙龙分享活动",
        "frequency": "每周（常规周六深夜故事会）",
        "audience": "公众开放",
        "openMethod": "自由进入（24小时营业；参与活动前建议确认当周安排，电话 020-85260827）",
        "freeEntry": true,
        "fee": "免费进入（购书/饮品按需消费）",
        "operator": "1200bookshop 团队",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "24小时",
          "深夜故事会",
          "沙龙",
          "自由进入"
        ],
        "sources": "携程（trip.com）、凤凰网（ifeng.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "1200bookshop 总店 广州 天河区体育东路27号 1–2 层 24小时全年不打烊的独立书店总店 每周六深夜（约24:00）「深夜故事会」及新书沙龙分享活动 每周（常规周六深夜故事会） 公众开放 自由进入（24小时营业；参与活动前建议确认当周安排，电话 020-85260827） 免费进入（购书/饮品按需消费） 1200bookshop 团队 营业中 书店 24小时 深夜故事会 沙龙 自由进入 携程（trip.com）、凤凰网（ifeng.com）",
        "children": []
      },
      {
        "name": "时光里社创中心",
        "library": "spaces",
        "status": "listed",
        "city": "广州",
        "address": "越秀区建设街道 保利时光里商场内（闲置通道改造）",
        "intro": "探索「商业+共益」的社区营造空间，设便民服务区、共益商店、社区客厅共享长桌与多功能活力区",
        "activities": "招募社区吧台、议题活动、便民服务等四类主理人，开展社区议题与邻里活动",
        "frequency": "常态持续",
        "audience": "社区居民及公众",
        "openMethod": "自由进入（活动按公告报名）",
        "freeEntry": true,
        "fee": "待核实",
        "operator": "建设街道与「我哋营造」团队",
        "opStatus": "营业中",
        "tags": [
          "社区营造",
          "城市客厅",
          "共创空间",
          "公共空间"
        ],
        "sources": "广州日报·花城 https://huacheng.gz-cmc.com/pages/2026/02/07/f02f97f3226849eda808fb91de9cbceb.html",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "时光里社创中心 广州 越秀区建设街道 保利时光里商场内（闲置通道改造） 探索「商业+共益」的社区营造空间，设便民服务区、共益商店、社区客厅共享长桌与多功能活力区 招募社区吧台、议题活动、便民服务等四类主理人，开展社区议题与邻里活动 常态持续 社区居民及公众 自由进入（活动按公告报名） 待核实 建设街道与「我哋营造」团队 营业中 社区营造 城市客厅 共创空间 公共空间 广州日报·花城 https://huacheng.gz-cmc.com/pages/2026/02/07/f02f97f3226849eda808fb91de9cbceb.html",
        "children": []
      },
      {
        "name": "广钢新城社创中心",
        "library": "spaces",
        "status": "listed",
        "city": "广州",
        "address": "荔湾区白鹤洞街道广钢新城（社区公建配套改造）",
        "intro": "街道引入专业团队改造的社区公共空间，设邻里生活剧场、共享咖啡书吧、亲子工坊、共创实验室与策展区",
        "activities": "广钢工业遗址导赏、口述史采集与居民共创社群孵化",
        "frequency": "常态持续",
        "audience": "社区居民及公众",
        "openMethod": "自由进入（部分活动需报名）",
        "freeEntry": true,
        "fee": "待核实",
        "operator": "白鹤洞街道及专业运营团队",
        "opStatus": "营业中",
        "tags": [
          "社区营造",
          "城市客厅",
          "口述史",
          "剧场",
          "亲子工坊",
          "公共空间"
        ],
        "sources": "白鹤洞街道/腾讯新闻 https://view.inews.qq.com/k/20261210A0E78G00",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "广钢新城社创中心 广州 荔湾区白鹤洞街道广钢新城（社区公建配套改造） 街道引入专业团队改造的社区公共空间，设邻里生活剧场、共享咖啡书吧、亲子工坊、共创实验室与策展区 广钢工业遗址导赏、口述史采集与居民共创社群孵化 常态持续 社区居民及公众 自由进入（部分活动需报名） 待核实 白鹤洞街道及专业运营团队 营业中 社区营造 城市客厅 口述史 剧场 亲子工坊 公共空间 白鹤洞街道/腾讯新闻 https://view.inews.qq.com/k/20261210A0E78G00",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-9",
    "library": "spaces",
    "title": "泉州",
    "intro": [],
    "items": [
      {
        "name": "赤子空间 CHIZI SPACE",
        "library": "spaces",
        "status": "listed",
        "city": "泉州",
        "address": "鲤城区承天巷（近承天寺、和平社区内）",
        "intro": "一楼「赤子空间」（独立书店/在地美学空间）与二楼「巴浪鱼咖啡馆」组成的复合文化地标",
        "activities": "策划「阮这个角头」影像展、「器物—家—世界」海丝主题书展、独立创作沙龙与环保手工再造工作坊（另有石狮祥芝渔港码头分店）",
        "frequency": "不定期",
        "audience": "社区邻里及公众访客",
        "openMethod": "自由进入",
        "freeEntry": true,
        "fee": "展览/进店免费；咖啡/购书/工作坊按需付费",
        "operator": "阿梅（赤子空间）与亚三（巴浪鱼）",
        "opStatus": "营业中",
        "tags": [
          "复合空间",
          "书店",
          "咖啡",
          "展览",
          "沙龙",
          "老城"
        ],
        "sources": "36氪（36kr.com）、泉州晚报（qzwb.com）、SocialBeta（socialbeta.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "赤子空间 CHIZI SPACE 泉州 鲤城区承天巷（近承天寺、和平社区内） 一楼「赤子空间」（独立书店/在地美学空间）与二楼「巴浪鱼咖啡馆」组成的复合文化地标 策划「阮这个角头」影像展、「器物—家—世界」海丝主题书展、独立创作沙龙与环保手工再造工作坊（另有石狮祥芝渔港码头分店） 不定期 社区邻里及公众访客 自由进入 展览/进店免费；咖啡/购书/工作坊按需付费 阿梅（赤子空间）与亚三（巴浪鱼） 营业中 复合空间 书店 咖啡 展览 沙龙 老城 36氪（36kr.com）、泉州晚报（qzwb.com）、SocialBeta（socialbeta.com）",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-10",
    "library": "spaces",
    "title": "佛山",
    "intro": [],
    "items": [
      {
        "name": "会饮书局",
        "library": "spaces",
        "status": "listed",
        "city": "佛山",
        "address": "禅城区祖庙街道福宁路26号26楼3层",
        "intro": "2026年1月开业的复合人文书店，日间阅读自习、夜间手冲咖啡与精酿社交，开放投影、3D打印机及摄影设备",
        "activities": "学者沙龙、作者对谈、读书会与观影会，每月部分收入捐赠公益基金",
        "frequency": "持续举办",
        "audience": "公众开放",
        "openMethod": "自由进入（活动需报名）",
        "freeEntry": true,
        "fee": "待核实",
        "operator": "独立主理团队",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "沙龙",
          "观影",
          "读书会",
          "公益联动",
          "咖啡"
        ],
        "sources": "佛山+ https://online-beta.foshanplus.com/FS_PLUS/300421582.html",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "会饮书局 佛山 禅城区祖庙街道福宁路26号26楼3层 2026年1月开业的复合人文书店，日间阅读自习、夜间手冲咖啡与精酿社交，开放投影、3D打印机及摄影设备 学者沙龙、作者对谈、读书会与观影会，每月部分收入捐赠公益基金 持续举办 公众开放 自由进入（活动需报名） 待核实 独立主理团队 营业中 书店 沙龙 观影 读书会 公益联动 咖啡 佛山+ https://online-beta.foshanplus.com/FS_PLUS/300421582.html",
        "children": []
      },
      {
        "name": "先行书店",
        "library": "spaces",
        "status": "listed",
        "city": "佛山",
        "address": "禅城区垂虹路27号101房之一（垂虹公园对面）",
        "intro": "创立于1995年的老牌独立书店，迁至垂虹路后成为老街区文化节点，含咖啡座、文创区与花房",
        "activities": "新书发布会、作家诗人分享会、读书沙龙、电影放映会、年度银杏季，并联动周边小店发起「到垂虹去」社区市集与生活节",
        "frequency": "定期/持续举办",
        "audience": "社区居民及公众开放",
        "openMethod": "自由进入（参考 09:30–22:00）",
        "freeEntry": true,
        "fee": "免费进入；饮品/购书/部分活动收费待核实",
        "operator": "先行书店团队",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "社区营造",
          "沙龙",
          "放映",
          "市集",
          "老牌独立"
        ],
        "sources": "携程（trip.com）、搜狐（sohu.com）、腾讯新闻（qq.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "先行书店 佛山 禅城区垂虹路27号101房之一（垂虹公园对面） 创立于1995年的老牌独立书店，迁至垂虹路后成为老街区文化节点，含咖啡座、文创区与花房 新书发布会、作家诗人分享会、读书沙龙、电影放映会、年度银杏季，并联动周边小店发起「到垂虹去」社区市集与生活节 定期/持续举办 社区居民及公众开放 自由进入（参考 09:30–22:00） 免费进入；饮品/购书/部分活动收费待核实 先行书店团队 营业中 书店 社区营造 沙龙 放映 市集 老牌独立 携程（trip.com）、搜狐（sohu.com）、腾讯新闻（qq.com）",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-11",
    "library": "spaces",
    "title": "大理",
    "intro": [],
    "items": [
      {
        "name": "NCC 社区",
        "library": "spaces",
        "status": "listed",
        "city": "大理",
        "address": "大理镇葱园村114号（另有黄山/黟县黑多岛等分支，已单列于黄山/黟县）",
        "intro": "白族民居院落改造的数字游民共居共创社区，设共享办公、公共书屋与多功能活动空间",
        "activities": "主题分享、技能交换、观影、瑜伽、集体聚餐、户外徒步与周末市集摆摊，聚焦远程协作与轻创业共创",
        "frequency": "高频持续",
        "audience": "数字游民、共居成员（开放日/沙龙面向外部访客）",
        "openMethod": "共居为申请筛选制（最短约1个月）；外部访客可通过开放日或活动报名进入",
        "freeEntry": false,
        "fee": "共居/工位收费（具体标准待核实）；开放活动以公告为准",
        "operator": "NCC 社区运营团队",
        "opStatus": "营业中",
        "tags": [
          "数字游民",
          "共居",
          "共创空间",
          "乡野",
          "技能交换",
          "市集"
        ],
        "sources": "大理政务网（dali.gov.cn）、数字游民社区目录（youmin.co）、新京报（bjnews.com.cn）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "NCC 社区 大理 大理镇葱园村114号（另有黄山/黟县黑多岛等分支，已单列于黄山/黟县） 白族民居院落改造的数字游民共居共创社区，设共享办公、公共书屋与多功能活动空间 主题分享、技能交换、观影、瑜伽、集体聚餐、户外徒步与周末市集摆摊，聚焦远程协作与轻创业共创 高频持续 数字游民、共居成员（开放日/沙龙面向外部访客） 共居为申请筛选制（最短约1个月）；外部访客可通过开放日或活动报名进入 共居/工位收费（具体标准待核实）；开放活动以公告为准 NCC 社区运营团队 营业中 数字游民 共居 共创空间 乡野 技能交换 市集 大理政务网（dali.gov.cn）、数字游民社区目录（youmin.co）、新京报（bjnews.com.cn）",
        "children": []
      },
      {
        "name": "旷野青年实验室",
        "library": "spaces",
        "status": "listed",
        "city": "大理",
        "address": "大理市湾桥镇云峰村（独栋三层白族院子）",
        "intro": "2023年底创办的数字游民共居空间，含共享办公位、共享厨房、冥想空间与藏书",
        "activities": "每周一次「旷野talk」，另有自我探索工作坊、冥想、赶集与苍山徒步",
        "frequency": "每周",
        "audience": "共居成员及报名访客",
        "openMethod": "申请入住/活动预约（外部访客规则待核实）",
        "freeEntry": false,
        "fee": "待核实",
        "operator": "林杰（Allen）",
        "opStatus": "营业中",
        "tags": [
          "数字游民",
          "共居",
          "共享办公",
          "沙龙",
          "乡野"
        ],
        "sources": "数字游民社区目录 https://youmin.co/locations/dali",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "旷野青年实验室 大理 大理市湾桥镇云峰村（独栋三层白族院子） 2023年底创办的数字游民共居空间，含共享办公位、共享厨房、冥想空间与藏书 每周一次「旷野talk」，另有自我探索工作坊、冥想、赶集与苍山徒步 每周 共居成员及报名访客 申请入住/活动预约（外部访客规则待核实） 待核实 林杰（Allen） 营业中 数字游民 共居 共享办公 沙龙 乡野 数字游民社区目录 https://youmin.co/locations/dali",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-12",
    "library": "spaces",
    "title": "漳州",
    "intro": [],
    "items": [
      {
        "name": "门口 muinn-khau",
        "library": "spaces",
        "status": "listed",
        "city": "漳州",
        "address": "芗城区新华东路793号（两层小楼，近老牌坊）",
        "intro": "由独立在地 Zine《城关阿志》主理人将田野实践搬至线下创立的闽南在地文化空间",
        "activities": "陈列地方文史与独立刊物，举办分享会、沙龙，聚集在地青年与外地创作者交流",
        "frequency": "不定期",
        "audience": "在地青年、访客及公众",
        "openMethod": "自由进入",
        "freeEntry": true,
        "fee": "进店免费；饮品/刊物按需付费",
        "operator": "方爱琼（大爱）与方正",
        "opStatus": "营业中",
        "tags": [
          "复合空间",
          "独立杂志",
          "Zine",
          "地方文献",
          "闽南",
          "沙龙"
        ],
        "sources": "36氪（36kr.com）、腾讯新闻（qq.com）、新浪（sina.cn）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "门口 muinn-khau 漳州 芗城区新华东路793号（两层小楼，近老牌坊） 由独立在地 Zine《城关阿志》主理人将田野实践搬至线下创立的闽南在地文化空间 陈列地方文史与独立刊物，举办分享会、沙龙，聚集在地青年与外地创作者交流 不定期 在地青年、访客及公众 自由进入 进店免费；饮品/刊物按需付费 方爱琼（大爱）与方正 营业中 复合空间 独立杂志 Zine 地方文献 闽南 沙龙 36氪（36kr.com）、腾讯新闻（qq.com）、新浪（sina.cn）",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-13",
    "library": "spaces",
    "title": "杭州",
    "intro": [],
    "items": [
      {
        "name": "LAN'D（来的）社创中心",
        "library": "spaces",
        "status": "listed",
        "city": "杭州",
        "address": "上城区丁兰街道（具体门牌待补）",
        "intro": "2026年9月启用的策展式青年社创中心，分层设社区客厅、孵化社交区与夜校创新实验室",
        "activities": "青年夜校、五大体验工坊、「参与式策展·1平方米迷你展位」素人策展，汇聚20余位青年主理人",
        "frequency": "常态持续",
        "audience": "青年及公众开放",
        "openMethod": "自由进入（夜校/工坊需报名）",
        "freeEntry": true,
        "fee": "待核实",
        "operator": "上城区委宣传部/街道合作运营",
        "opStatus": "营业中",
        "tags": [
          "共创空间",
          "城市客厅",
          "青年夜校",
          "参与式策展",
          "手作"
        ],
        "sources": "上城区委宣传部 https://www.hzxcw.gov.cn/content_49060.html",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "LAN'D（来的）社创中心 杭州 上城区丁兰街道（具体门牌待补） 2026年9月启用的策展式青年社创中心，分层设社区客厅、孵化社交区与夜校创新实验室 青年夜校、五大体验工坊、「参与式策展·1平方米迷你展位」素人策展，汇聚20余位青年主理人 常态持续 青年及公众开放 自由进入（夜校/工坊需报名） 待核实 上城区委宣传部/街道合作运营 营业中 共创空间 城市客厅 青年夜校 参与式策展 手作 上城区委宣传部 https://www.hzxcw.gov.cn/content_49060.html",
        "children": []
      },
      {
        "name": "泰阳里青年聚集地",
        "library": "spaces",
        "status": "listed",
        "city": "杭州",
        "address": "余杭区中泰街道幸福河社区湖颂丹青府小区（社区配套用房改造）",
        "intro": "定位「青创会客厅」，两层四大分区含共享工位、剧场音乐区、手作轮展区与健身空间",
        "activities": "青年夜校、开放麦、轻享剧场、音乐会、非遗竹笛、手作工坊与艺术轮展",
        "frequency": "常态持续",
        "audience": "青年及社区居民",
        "openMethod": "自由进入（部分课程/活动需报名）",
        "freeEntry": true,
        "fee": "待核实",
        "operator": "街道/社区合作运营",
        "opStatus": "营业中",
        "tags": [
          "城市客厅",
          "共创空间",
          "开放麦",
          "音乐空间",
          "青年夜校",
          "手作"
        ],
        "sources": "余杭区人民政府 https://www.yuhang.gov.cn/col/col1532133/art/2026/art_db65e84ab6764c5e935523c93b662c2e.html",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "泰阳里青年聚集地 杭州 余杭区中泰街道幸福河社区湖颂丹青府小区（社区配套用房改造） 定位「青创会客厅」，两层四大分区含共享工位、剧场音乐区、手作轮展区与健身空间 青年夜校、开放麦、轻享剧场、音乐会、非遗竹笛、手作工坊与艺术轮展 常态持续 青年及社区居民 自由进入（部分课程/活动需报名） 待核实 街道/社区合作运营 营业中 城市客厅 共创空间 开放麦 音乐空间 青年夜校 手作 余杭区人民政府 https://www.yuhang.gov.cn/col/col1532133/art/2026/art_db65e84ab6764c5e935523c93b662c2e.html",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-14",
    "library": "spaces",
    "title": "宁波/慈溪",
    "intro": [],
    "items": [
      {
        "name": "噢卜书多 o'book store",
        "library": "spaces",
        "status": "listed",
        "city": "宁波/慈溪",
        "address": "慈溪市浒山街道大塘路314号（近慈溪图书馆）",
        "intro": "取名英文「odd」的独立书店与在地文化空间",
        "activities": "不定期举办「秋天的观察游戏」City Walk、野餐、小志（Zine）制作交流、读书分享及女性经期公益互助项目",
        "frequency": "不定期",
        "audience": "公众开放",
        "openMethod": "自由进入（活动需关注账号报名）",
        "freeEntry": true,
        "fee": "免费进入；活动与购书费用待核实",
        "operator": "独立主理",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "独立书店",
          "Zine",
          "CityWalk",
          "公益互助"
        ],
        "sources": "新浪报道（sina.cn）、搜狐报道（sohu.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "噢卜书多 o'book store 宁波/慈溪 慈溪市浒山街道大塘路314号（近慈溪图书馆） 取名英文「odd」的独立书店与在地文化空间 不定期举办「秋天的观察游戏」City Walk、野餐、小志（Zine）制作交流、读书分享及女性经期公益互助项目 不定期 公众开放 自由进入（活动需关注账号报名） 免费进入；活动与购书费用待核实 独立主理 营业中 书店 独立书店 Zine CityWalk 公益互助 新浪报道（sina.cn）、搜狐报道（sohu.com）",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-15",
    "library": "spaces",
    "title": "北京",
    "intro": [],
    "items": [
      {
        "name": "象外空间",
        "library": "spaces",
        "status": "listed",
        "city": "北京",
        "address": "朝阳区福熙大道周边社区（具体门牌待补）",
        "intro": "2024年创办的社区复合文化空间，集书店、咖啡、酒吧、餐饮与朝阳图书馆分馆于一体",
        "activities": "社区公共借阅（儿童区90%图书可借）、女性独处阅读室，开放居民借用场地举办邻里小聚",
        "frequency": "日常开放；活动不定期",
        "audience": "社区居民、创业者、数字游民及公众",
        "openMethod": "自由进入（借用场地需预约）",
        "freeEntry": true,
        "fee": "借阅/进入免费（餐饮消费按需付费）",
        "operator": "郭宗伟团队",
        "opStatus": "营业中",
        "tags": [
          "复合空间",
          "社区图书馆",
          "社区营造",
          "女性空间",
          "借阅"
        ],
        "sources": "北京青年报 https://epaper.ynet.com/html/2025-12/30/content_444562.htm",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "象外空间 北京 朝阳区福熙大道周边社区（具体门牌待补） 2024年创办的社区复合文化空间，集书店、咖啡、酒吧、餐饮与朝阳图书馆分馆于一体 社区公共借阅（儿童区90%图书可借）、女性独处阅读室，开放居民借用场地举办邻里小聚 日常开放；活动不定期 社区居民、创业者、数字游民及公众 自由进入（借用场地需预约） 借阅/进入免费（餐饮消费按需付费） 郭宗伟团队 营业中 复合空间 社区图书馆 社区营造 女性空间 借阅 北京青年报 https://epaper.ynet.com/html/2025-12/30/content_444562.htm",
        "children": []
      },
      {
        "name": "刺鱼书店 · 鱼堂 fishpond",
        "library": "spaces",
        "status": "listed",
        "city": "北京",
        "address": "海淀区四季青地区杏石口路50号",
        "intro": "主打中国香港、中国台湾地区及外版社科、艺术与生活类图书的独立书店，含性别议题内容",
        "activities": "长期提供独立外版人文选书与二楼「诗歌超市」（可自选诗页组装诗集）体验",
        "frequency": "日常开放",
        "audience": "公众开放",
        "openMethod": "自由进入",
        "freeEntry": true,
        "fee": "免费进入；购书/组装诗集按需付费",
        "operator": "独立主理团队",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "独立杂志",
          "诗歌",
          "性别议题",
          "艺术空间"
        ],
        "sources": "北京旅游网 https://www.visitbeijing.com.cn/article/4Mrd5nJBMtN",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "刺鱼书店 · 鱼堂 fishpond 北京 海淀区四季青地区杏石口路50号 主打中国香港、中国台湾地区及外版社科、艺术与生活类图书的独立书店，含性别议题内容 长期提供独立外版人文选书与二楼「诗歌超市」（可自选诗页组装诗集）体验 日常开放 公众开放 自由进入 免费进入；购书/组装诗集按需付费 独立主理团队 营业中 书店 独立杂志 诗歌 性别议题 艺术空间 北京旅游网 https://www.visitbeijing.com.cn/article/4Mrd5nJBMtN",
        "children": []
      },
      {
        "name": "分享收获农场",
        "library": "spaces",
        "status": "listed",
        "city": "北京",
        "address": "顺义区龙湾屯镇柳庄户村（另有通州西集镇马坊村、五常稻米基地）",
        "intro": "2012年创办的社区支持农业（CSA）农场，会员与农民共担风险",
        "activities": "「大地之子学园」食农教育、「新农人实习生」计划、农夫市集与公益讲座",
        "frequency": "定期/季节性持续",
        "audience": "会员家庭、实习青年及报名公众",
        "openMethod": "预约进入/活动报名",
        "freeEntry": false,
        "fee": "会员份额/活动收费（公益讲座以公告为准）",
        "operator": "石嫣博士及分享收获团队",
        "opStatus": "营业中",
        "tags": [
          "CSA",
          "乡野",
          "食农教育",
          "农夫市集",
          "公益讲座"
        ],
        "sources": "分享收获官网 http://www.fxshcsa.com/about/intro.html",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "分享收获农场 北京 顺义区龙湾屯镇柳庄户村（另有通州西集镇马坊村、五常稻米基地） 2012年创办的社区支持农业（CSA）农场，会员与农民共担风险 「大地之子学园」食农教育、「新农人实习生」计划、农夫市集与公益讲座 定期/季节性持续 会员家庭、实习青年及报名公众 预约进入/活动报名 会员份额/活动收费（公益讲座以公告为准） 石嫣博士及分享收获团队 营业中 CSA 乡野 食农教育 农夫市集 公益讲座 分享收获官网 http://www.fxshcsa.com/about/intro.html",
        "children": []
      },
      {
        "name": "小毛驴市民农园",
        "library": "spaces",
        "status": "listed",
        "city": "北京",
        "address": "海淀区苏家坨镇后沙涧村西（凤凰岭脚下）",
        "intro": "2008年发起的市民农园与「生活共创型农场」",
        "activities": "孵化野武可食用花园、青朱数学实践基地、荒野工坊、萤火虫自然营地、农夫学校等近10个主理人共创项目",
        "frequency": "日常/季节性持续",
        "audience": "会员家庭及报名访客",
        "openMethod": "预约进入/活动报名",
        "freeEntry": false,
        "fee": "份额会员/活动收费（具体待核实）",
        "operator": "温铁军等发起，园区运营团队",
        "opStatus": "营业中",
        "tags": [
          "CSA",
          "共创空间",
          "乡野",
          "自然教育",
          "工作坊"
        ],
        "sources": "小毛驴市民农园官方介绍（微信公众号）",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "小毛驴市民农园 北京 海淀区苏家坨镇后沙涧村西（凤凰岭脚下） 2008年发起的市民农园与「生活共创型农场」 孵化野武可食用花园、青朱数学实践基地、荒野工坊、萤火虫自然营地、农夫学校等近10个主理人共创项目 日常/季节性持续 会员家庭及报名访客 预约进入/活动报名 份额会员/活动收费（具体待核实） 温铁军等发起，园区运营团队 营业中 CSA 共创空间 乡野 自然教育 工作坊 小毛驴市民农园官方介绍（微信公众号）",
        "children": []
      },
      {
        "name": "space17剧场",
        "library": "spaces",
        "status": "listed",
        "city": "北京",
        "address": "丰台区马家堡街道（具体门牌待补）",
        "intro": "北京市演艺新空间，可变式主剧场+艺术工坊与社交主题餐厅",
        "activities": "青年导演原创话剧、Livehouse 演出、亲子剧，举办公益演出、公益读书会与街区主题市集",
        "frequency": "常态/演出排期",
        "audience": "公众开放",
        "openMethod": "购票进入或活动报名",
        "freeEntry": false,
        "fee": "演出需购票；部分公益活动免费（具体待核实）",
        "operator": "space17剧场运营方",
        "opStatus": "营业中",
        "tags": [
          "剧场",
          "演艺新空间",
          "音乐空间",
          "读书会",
          "市集"
        ],
        "sources": "人民网北京 https://bj.people.com.cn/n2/2026/0210/c82838-41499090.html",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "space17剧场 北京 丰台区马家堡街道（具体门牌待补） 北京市演艺新空间，可变式主剧场+艺术工坊与社交主题餐厅 青年导演原创话剧、Livehouse 演出、亲子剧，举办公益演出、公益读书会与街区主题市集 常态/演出排期 公众开放 购票进入或活动报名 演出需购票；部分公益活动免费（具体待核实） space17剧场运营方 营业中 剧场 演艺新空间 音乐空间 读书会 市集 人民网北京 https://bj.people.com.cn/n2/2026/0210/c82838-41499090.html",
        "children": []
      },
      {
        "name": "南阳共享际",
        "library": "spaces",
        "status": "listed",
        "city": "北京",
        "address": "东城区南阳胡同6号（近东四北大街）",
        "intro": "由中国对外演出公司旧排练场改造而成的复合戏剧文化与社群空间",
        "activities": "南阳共享际剧场常态举办先锋话剧、实验与沉浸式演出、现代舞、独立音乐、艺术展、工作坊及分享会",
        "frequency": "演出排期持续",
        "audience": "公众开放",
        "openMethod": "购票进入/活动报名",
        "freeEntry": false,
        "fee": "演出需购买门票（具体以票务平台为准）",
        "operator": "共享际运营方",
        "opStatus": "营业中",
        "tags": [
          "剧场",
          "实验戏剧",
          "音乐现场",
          "工作坊",
          "艺术空间"
        ],
        "sources": "北京市文化和旅游局 https://whlyj.beijing.gov.cn/zwgk/xwzx/gzdt/202602/t20260203_4487055.html ；人民网（people.com.cn）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "南阳共享际 北京 东城区南阳胡同6号（近东四北大街） 由中国对外演出公司旧排练场改造而成的复合戏剧文化与社群空间 南阳共享际剧场常态举办先锋话剧、实验与沉浸式演出、现代舞、独立音乐、艺术展、工作坊及分享会 演出排期持续 公众开放 购票进入/活动报名 演出需购买门票（具体以票务平台为准） 共享际运营方 营业中 剧场 实验戏剧 音乐现场 工作坊 艺术空间 北京市文化和旅游局 https://whlyj.beijing.gov.cn/zwgk/xwzx/gzdt/202602/t20260203_4487055.html ；人民网（people.com.cn）",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-16",
    "library": "spaces",
    "title": "西安",
    "intro": [],
    "items": [
      {
        "name": "麦田野孩子艺术书店 杨树里店",
        "library": "spaces",
        "status": "listed",
        "city": "西安",
        "address": "劳动南路民航小区（杨树里街区红砖院落内）",
        "intro": "2026年12月18日开业的社区美学艺术书店，融合阅读、咖啡、策展、沙龙与在地风物",
        "activities": "开业举办联合万邦书店的《100生活艺术家的人生书单展》（展期至2027年1月31日）及「麦田坐席」生活艺术沙龙与作家签售",
        "frequency": "近期新开（展览与沙龙持续）",
        "audience": "公众开放",
        "openMethod": "自由进入（活动需关注预告）",
        "freeEntry": true,
        "fee": "待核实",
        "operator": "麦田野集友好社区运营方",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "艺术空间",
          "展览",
          "沙龙",
          "签售",
          "社区美学"
        ],
        "sources": "搜狐报道（sohu.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "麦田野孩子艺术书店 杨树里店 西安 劳动南路民航小区（杨树里街区红砖院落内） 2026年12月18日开业的社区美学艺术书店，融合阅读、咖啡、策展、沙龙与在地风物 开业举办联合万邦书店的《100生活艺术家的人生书单展》（展期至2027年1月31日）及「麦田坐席」生活艺术沙龙与作家签售 近期新开（展览与沙龙持续） 公众开放 自由进入（活动需关注预告） 待核实 麦田野集友好社区运营方 营业中 书店 艺术空间 展览 沙龙 签售 社区美学 搜狐报道（sohu.com）",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-17",
    "library": "spaces",
    "title": "苏州",
    "intro": [],
    "items": [
      {
        "name": "苏州黎里数字游民OPC国际驿站",
        "library": "spaces",
        "status": "listed",
        "city": "苏州",
        "address": "吴江区黎里古镇（两座百年老宅改造）",
        "intro": "2026年9月启动的古镇 OPC（一人公司）社区，设办公区、会议室、茶室与二楼客房",
        "activities": "AI 共建项目与本地商户联名协作，提供远程协作与共居生态",
        "frequency": "日常开放",
        "audience": "OPC 创业者、数字游民及合作访客",
        "openMethod": "待核实（入驻/参观规则待补充）",
        "freeEntry": false,
        "fee": "待核实",
        "operator": "原乡映客创始人李延宁代表运营",
        "opStatus": "营业中",
        "tags": [
          "数字游民",
          "OPC",
          "共居",
          "共享办公",
          "共创空间"
        ],
        "sources": "数字游民社区目录 https://youmin.co/communities",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "苏州黎里数字游民OPC国际驿站 苏州 吴江区黎里古镇（两座百年老宅改造） 2026年9月启动的古镇 OPC（一人公司）社区，设办公区、会议室、茶室与二楼客房 AI 共建项目与本地商户联名协作，提供远程协作与共居生态 日常开放 OPC 创业者、数字游民及合作访客 待核实（入驻/参观规则待补充） 待核实 原乡映客创始人李延宁代表运营 营业中 数字游民 OPC 共居 共享办公 共创空间 数字游民社区目录 https://youmin.co/communities",
        "children": []
      },
      {
        "name": "众·戏剧文化艺术空间",
        "library": "spaces",
        "status": "listed",
        "city": "苏州",
        "address": "高新区狮山文化广场",
        "intro": "融合型新戏剧厂牌空间，打破台上台下界限",
        "activities": "开放式戏曲体验、话剧/喜剧/脱口秀演出，主办全国大学生戏剧展演，孵化狮山众戏夜、狮山合唱团与乐队",
        "frequency": "常态持续",
        "audience": "公众、大学生与戏剧爱好者",
        "openMethod": "购票或活动报名（具体排期见公告）",
        "freeEntry": false,
        "fee": "待核实",
        "operator": "三位主理人共创团队",
        "opStatus": "营业中",
        "tags": [
          "剧场",
          "戏剧",
          "脱口秀",
          "合唱团",
          "共创"
        ],
        "sources": "苏州高新区管委会 http://www.snd.gov.cn/hqqrmzf/zwxw/202611/d46e5cd7987241fc8fab17e8fe7955b8.shtml",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "众·戏剧文化艺术空间 苏州 高新区狮山文化广场 融合型新戏剧厂牌空间，打破台上台下界限 开放式戏曲体验、话剧/喜剧/脱口秀演出，主办全国大学生戏剧展演，孵化狮山众戏夜、狮山合唱团与乐队 常态持续 公众、大学生与戏剧爱好者 购票或活动报名（具体排期见公告） 待核实 三位主理人共创团队 营业中 剧场 戏剧 脱口秀 合唱团 共创 苏州高新区管委会 http://www.snd.gov.cn/hqqrmzf/zwxw/202611/d46e5cd7987241fc8fab17e8fe7955b8.shtml",
        "children": []
      },
      {
        "name": "黑胶猩猩",
        "library": "spaces",
        "status": "listed",
        "city": "苏州",
        "address": "高新区狮山文化广场一角",
        "intro": "黑胶唱片、唱机与文创小型文化客厅",
        "activities": "黑胶派对、节气声音作品，常办诗人、音乐人围坐沙龙",
        "frequency": "不定期/常态",
        "audience": "公众与音乐爱好者",
        "openMethod": "自由进入（派对/沙龙以预告为准）",
        "freeEntry": true,
        "fee": "待核实",
        "operator": "张大静",
        "opStatus": "营业中",
        "tags": [
          "音乐空间",
          "黑胶",
          "沙龙",
          "城市客厅"
        ],
        "sources": "苏州高新区管委会 http://www.snd.gov.cn/hqqrmzf/zwxw/202611/d46e5cd7987241fc8fab17e8fe7955b8.shtml",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "黑胶猩猩 苏州 高新区狮山文化广场一角 黑胶唱片、唱机与文创小型文化客厅 黑胶派对、节气声音作品，常办诗人、音乐人围坐沙龙 不定期/常态 公众与音乐爱好者 自由进入（派对/沙龙以预告为准） 待核实 张大静 营业中 音乐空间 黑胶 沙龙 城市客厅 苏州高新区管委会 http://www.snd.gov.cn/hqqrmzf/zwxw/202611/d46e5cd7987241fc8fab17e8fe7955b8.shtml",
        "children": []
      },
      {
        "name": "TIHU手作商店",
        "library": "spaces",
        "status": "listed",
        "city": "苏州",
        "address": "高新区邓尉路（具体门牌待补）",
        "intro": "涵盖零门槛到高门槛工艺的手作集合空间",
        "activities": "拼豆、串珠、陶艺、烧玻璃等手作体验，与高新区团委「小青新」青年夜校合作主理人共创",
        "frequency": "日常开放及夜校排期",
        "audience": "青年及公众",
        "openMethod": "自由进入/课程报名",
        "freeEntry": true,
        "fee": "手作/课程收费（具体金额待核实）",
        "operator": "陈玉洁",
        "opStatus": "营业中",
        "tags": [
          "手作",
          "青年夜校",
          "陶艺",
          "共创"
        ],
        "sources": "苏州高新区管委会 http://www.snd.gov.cn/hqqrmzf/zwxw/202611/d46e5cd7987241fc8fab17e8fe7955b8.shtml",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "TIHU手作商店 苏州 高新区邓尉路（具体门牌待补） 涵盖零门槛到高门槛工艺的手作集合空间 拼豆、串珠、陶艺、烧玻璃等手作体验，与高新区团委「小青新」青年夜校合作主理人共创 日常开放及夜校排期 青年及公众 自由进入/课程报名 手作/课程收费（具体金额待核实） 陈玉洁 营业中 手作 青年夜校 陶艺 共创 苏州高新区管委会 http://www.snd.gov.cn/hqqrmzf/zwxw/202611/d46e5cd7987241fc8fab17e8fe7955b8.shtml",
        "children": []
      },
      {
        "name": "慢书房",
        "library": "spaces",
        "status": "listed",
        "city": "苏州",
        "address": "姑苏区蔡汇河头4号（观前街深处，近地铁临顿路站）",
        "intro": "主打人文社科与经典好书的小型独立书店",
        "activities": "长期举办作家分享会、女性读书会、亲子读书会、民谣与诗音乐会及共读计划（「月月有主题、周周有活动」）",
        "frequency": "每周/每月持续",
        "audience": "公众开放",
        "openMethod": "自由进入（参考 10:00–21:00；活动以公告为准）",
        "freeEntry": true,
        "fee": "免费进入；活动与购书费用待核实",
        "operator": "慢书房团队",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "读书会",
          "女性",
          "音乐",
          "沙龙",
          "独立书店"
        ],
        "sources": "中国经济时报 https://www.cet.com.cn/cms/show-10355119.html ；国家全民阅读官网（nationalreading.gov.cn）、百度地图（baidu.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "慢书房 苏州 姑苏区蔡汇河头4号（观前街深处，近地铁临顿路站） 主打人文社科与经典好书的小型独立书店 长期举办作家分享会、女性读书会、亲子读书会、民谣与诗音乐会及共读计划（「月月有主题、周周有活动」） 每周/每月持续 公众开放 自由进入（参考 10:00–21:00；活动以公告为准） 免费进入；活动与购书费用待核实 慢书房团队 营业中 书店 读书会 女性 音乐 沙龙 独立书店 中国经济时报 https://www.cet.com.cn/cms/show-10355119.html ；国家全民阅读官网（nationalreading.gov.cn）、百度地图（baidu.com）",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-18",
    "library": "spaces",
    "title": "湖州/安吉",
    "intro": [],
    "items": [
      {
        "name": "DNA数字游民公社",
        "library": "spaces",
        "status": "listed",
        "city": "湖州/安吉",
        "address": "安吉县溪龙乡横山村（废弃竹木加工厂改造）",
        "intro": "国内较早成规模的数字游民共居共创园区，设共享办公区、宿舍、食堂、咖啡与创意空间",
        "activities": "居民自发高频组织围炉煮茶、篝火晚会、户外骑行、桌游、手作工坊及技能互助与主题分享会，国际化程度较高",
        "frequency": "高频持续（自发组织）",
        "audience": "数字游民与旅居青年（访客需尊重住户办公）",
        "openMethod": "共居需提前申请预约；园区开放参观但非旅游景区",
        "freeEntry": false,
        "fee": "共居/工位按标准收费（具体待核实）",
        "operator": "DNA 运营团队",
        "opStatus": "营业中",
        "tags": [
          "数字游民",
          "共居",
          "共享办公",
          "乡野",
          "自组织",
          "手作"
        ],
        "sources": "人民网（people.com.cn）、数字游民社区目录（youmin.co）、浙江在线（zjol.com.cn）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "DNA数字游民公社 湖州/安吉 安吉县溪龙乡横山村（废弃竹木加工厂改造） 国内较早成规模的数字游民共居共创园区，设共享办公区、宿舍、食堂、咖啡与创意空间 居民自发高频组织围炉煮茶、篝火晚会、户外骑行、桌游、手作工坊及技能互助与主题分享会，国际化程度较高 高频持续（自发组织） 数字游民与旅居青年（访客需尊重住户办公） 共居需提前申请预约；园区开放参观但非旅游景区 共居/工位按标准收费（具体待核实） DNA 运营团队 营业中 数字游民 共居 共享办公 乡野 自组织 手作 人民网（people.com.cn）、数字游民社区目录（youmin.co）、浙江在线（zjol.com.cn）",
        "children": []
      },
      {
        "name": "DN余村（余村数字游民公社）",
        "library": "spaces",
        "status": "listed",
        "city": "湖州/安吉",
        "address": "安吉县天荒坪镇余村「青来集」青年人才社区",
        "intro": "开放式乡村青年人才与数字游民社区，包含共享办公、草坪广场、咖啡馆与客房",
        "activities": "常态举办青年市集、音乐演出、社群分享会、艺术展、乡村共创讨论与研学活动",
        "frequency": "持续举办",
        "audience": "数字游民、游客与公众访客",
        "openMethod": "公共草坪/商业配套自由进入；工位/共居需预约申请",
        "freeEntry": true,
        "fee": "公共区域免费进入；餐饮/工位/住宿按需付费",
        "operator": "大余村青年人才社区运营方",
        "opStatus": "营业中",
        "tags": [
          "数字游民",
          "共居",
          "开放式社区",
          "市集",
          "音乐",
          "艺术展"
        ],
        "sources": "新华网（xinhuanet.com）、人民网（people.com.cn）、中国蓝新闻（cztv.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "DN余村（余村数字游民公社） 湖州/安吉 安吉县天荒坪镇余村「青来集」青年人才社区 开放式乡村青年人才与数字游民社区，包含共享办公、草坪广场、咖啡馆与客房 常态举办青年市集、音乐演出、社群分享会、艺术展、乡村共创讨论与研学活动 持续举办 数字游民、游客与公众访客 公共草坪/商业配套自由进入；工位/共居需预约申请 公共区域免费进入；餐饮/工位/住宿按需付费 大余村青年人才社区运营方 营业中 数字游民 共居 开放式社区 市集 音乐 艺术展 新华网（xinhuanet.com）、人民网（people.com.cn）、中国蓝新闻（cztv.com）",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-19",
    "library": "spaces",
    "title": "宁德/屏南",
    "intro": [],
    "items": [
      {
        "name": "DAO龙潭数字游民基地",
        "library": "spaces",
        "status": "listed",
        "city": "宁德/屏南",
        "address": "屏南县熙岭乡龙潭村",
        "intro": "2026年4月正式挂牌的古村数字游民基地，由 SeeDAO 联合当地共建，配套「DAO龙潭」治理小程序",
        "activities": "连续举办两届「数字游民生活周」（上百场人文艺术、非遗四平戏、植物拓印、AI与哲学活动）及「数智乡建黑客松大赛」、新老村民象棋赛与开源农场共创",
        "frequency": "常态驻留 + 季节性生活周",
        "audience": "数字游民、共创者与在地村民",
        "openMethod": "驻留/生活周通过小程序或社群报名；古村公共空间开放",
        "freeEntry": false,
        "fee": "待核实",
        "operator": "熙岭乡政府、SeeDAO（白鱼团队）、屏南乡村振兴研究院共建",
        "opStatus": "营业中",
        "tags": [
          "数字游民",
          "共居",
          "乡野",
          "DAO",
          "黑客松",
          "生活周"
        ],
        "sources": "央视网（cctv.com）、SeeDAO（seedao.xyz）、农民日报（farmer.com.cn）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "DAO龙潭数字游民基地 宁德/屏南 屏南县熙岭乡龙潭村 2026年4月正式挂牌的古村数字游民基地，由 SeeDAO 联合当地共建，配套「DAO龙潭」治理小程序 连续举办两届「数字游民生活周」（上百场人文艺术、非遗四平戏、植物拓印、AI与哲学活动）及「数智乡建黑客松大赛」、新老村民象棋赛与开源农场共创 常态驻留 + 季节性生活周 数字游民、共创者与在地村民 驻留/生活周通过小程序或社群报名；古村公共空间开放 待核实 熙岭乡政府、SeeDAO（白鱼团队）、屏南乡村振兴研究院共建 营业中 数字游民 共居 乡野 DAO 黑客松 生活周 央视网（cctv.com）、SeeDAO（seedao.xyz）、农民日报（farmer.com.cn）",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-20",
    "library": "spaces",
    "title": "丽水",
    "intro": [],
    "items": [
      {
        "name": "52赫兹不坐班社区",
        "library": "spaces",
        "status": "listed",
        "city": "丽水",
        "address": "莲都区古堰画乡景区旁",
        "intro": "以95后远程工作者和艺术创意青年为主的数字游民共居社区",
        "activities": "密集开展社区自组织活动与远程协作交流",
        "frequency": "高频/常态",
        "audience": "数字游民及参与活动访客",
        "openMethod": "待核实（共居申请及外部活动参与方式待补充）",
        "freeEntry": false,
        "fee": "待核实",
        "operator": "莲都农文旅集团支持运营",
        "opStatus": "营业中",
        "tags": [
          "数字游民",
          "共居",
          "共享办公",
          "自组织",
          "社群"
        ],
        "sources": "数字游民社区目录 https://youmin.co/communities",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "52赫兹不坐班社区 丽水 莲都区古堰画乡景区旁 以95后远程工作者和艺术创意青年为主的数字游民共居社区 密集开展社区自组织活动与远程协作交流 高频/常态 数字游民及参与活动访客 待核实（共居申请及外部活动参与方式待补充） 待核实 莲都农文旅集团支持运营 营业中 数字游民 共居 共享办公 自组织 社群 数字游民社区目录 https://youmin.co/communities",
        "children": []
      },
      {
        "name": "湖山Cohere青年共创社区（遂昌）",
        "library": "spaces",
        "status": "listed",
        "city": "丽水",
        "address": "遂昌县湖山乡（天工之城/湖山老街闲置物业改造）",
        "intro": "由杭州 Q Space 创始人徐仲等创办的乡村数字游民共居社区，含共享办公、公寓与公共厨房",
        "activities": "环湖徒步、围炉煮茶、八段锦晨练、艺术疗愈工作坊与 AI 技术分享会",
        "frequency": "常态持续",
        "audience": "数字游民及在地居民",
        "openMethod": "共居需申请；部分活动面向在地协同开展",
        "freeEntry": false,
        "fee": "待核实",
        "operator": "徐仲团队（丽水数字游民引进基地）",
        "opStatus": "营业中",
        "tags": [
          "数字游民",
          "共居",
          "共享办公",
          "乡野",
          "疗愈",
          "AI分享"
        ],
        "sources": "新华网（xinhuanet.com）、丽水新闻网（lsnews.com.cn）、数字游民社区目录（youmin.co）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "湖山Cohere青年共创社区（遂昌） 丽水 遂昌县湖山乡（天工之城/湖山老街闲置物业改造） 由杭州 Q Space 创始人徐仲等创办的乡村数字游民共居社区，含共享办公、公寓与公共厨房 环湖徒步、围炉煮茶、八段锦晨练、艺术疗愈工作坊与 AI 技术分享会 常态持续 数字游民及在地居民 共居需申请；部分活动面向在地协同开展 待核实 徐仲团队（丽水数字游民引进基地） 营业中 数字游民 共居 共享办公 乡野 疗愈 AI分享 新华网（xinhuanet.com）、丽水新闻网（lsnews.com.cn）、数字游民社区目录（youmin.co）",
        "children": []
      },
      {
        "name": "云栖青年+社区（缙云新西坑）",
        "library": "spaces",
        "status": "listed",
        "city": "丽水",
        "address": "缙云县溶江乡新西坑村（云栖湖畔）",
        "intro": "丽水《数字游民召集令》招募基地之一，依托云栖客栈等打造共居与办公空间",
        "activities": "联动外部青年团队（如 MoWa1024）推出「共富认养系列」（有亩田/有间房等），开展乡村年俗与农产品共创活动",
        "frequency": "阶段性/持续开展",
        "audience": "数字游民、青年团队及访客",
        "openMethod": "共居申请/活动报名",
        "freeEntry": false,
        "fee": "待核实",
        "operator": "缙云县引进运营团队",
        "opStatus": "营业中",
        "tags": [
          "数字游民",
          "共居",
          "乡野",
          "乡村共创",
          "年俗"
        ],
        "sources": "新华网（xinhuanet.com）、丽水新闻网（lsnews.com.cn）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "云栖青年+社区（缙云新西坑） 丽水 缙云县溶江乡新西坑村（云栖湖畔） 丽水《数字游民召集令》招募基地之一，依托云栖客栈等打造共居与办公空间 联动外部青年团队（如 MoWa1024）推出「共富认养系列」（有亩田/有间房等），开展乡村年俗与农产品共创活动 阶段性/持续开展 数字游民、青年团队及访客 共居申请/活动报名 待核实 缙云县引进运营团队 营业中 数字游民 共居 乡野 乡村共创 年俗 新华网（xinhuanet.com）、丽水新闻网（lsnews.com.cn）",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-21",
    "library": "spaces",
    "title": "黄山/黟县",
    "intro": [],
    "items": [
      {
        "name": "NCC黑多岛",
        "library": "spaces",
        "status": "listed",
        "city": "黄山/黟县",
        "address": "黟县碧阳镇「黟川两岸」创意街区（近黟县古城）",
        "intro": "NCC 社区与当地共建的临河数字游民社区，含共享办公、美术馆、书店、小剧场、咖啡与户外草坪",
        "activities": "「HeyDo合作社开放日」、乡村创业沙龙、AI营销/3D文创与徽州鱼灯/漆扇非遗工坊、躺岛影院、篝火夜话，并承办过数字游民大会",
        "frequency": "高频持续",
        "audience": "数字游民、创客及开放日/活动访客",
        "openMethod": "开放日/活动报名进入；共居通过申请通道",
        "freeEntry": false,
        "fee": "待核实",
        "operator": "NCC 社区与当地共建团队",
        "opStatus": "营业中",
        "tags": [
          "数字游民",
          "共居",
          "艺术空间",
          "剧场",
          "非遗工坊",
          "大会"
        ],
        "sources": "中国新闻网（chinanews.com.cn）、新华网（news.cn）、安徽新闻网（anhuinews.com）、youmin.co",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "NCC黑多岛 黄山/黟县 黟县碧阳镇「黟川两岸」创意街区（近黟县古城） NCC 社区与当地共建的临河数字游民社区，含共享办公、美术馆、书店、小剧场、咖啡与户外草坪 「HeyDo合作社开放日」、乡村创业沙龙、AI营销/3D文创与徽州鱼灯/漆扇非遗工坊、躺岛影院、篝火夜话，并承办过数字游民大会 高频持续 数字游民、创客及开放日/活动访客 开放日/活动报名进入；共居通过申请通道 待核实 NCC 社区与当地共建团队 营业中 数字游民 共居 艺术空间 剧场 非遗工坊 大会 中国新闻网（chinanews.com.cn）、新华网（news.cn）、安徽新闻网（anhuinews.com）、youmin.co",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-22",
    "library": "spaces",
    "title": "普洱",
    "intro": [],
    "items": [
      {
        "name": "土星计划数字游民社区",
        "library": "spaces",
        "status": "listed",
        "city": "普洱",
        "address": "思茅区老爪箐居民小组",
        "intro": "盘活闲置院落打造的「远程办公+在地生活+乡村共创」社区，含共享办公、住宿与咖啡空间",
        "activities": "数字游民与村民共创在地文创及农产品线上销路",
        "frequency": "日常持续",
        "audience": "数字游民、村民与访客",
        "openMethod": "待核实（共居申请与日常到访规则待补充）",
        "freeEntry": false,
        "fee": "待核实",
        "operator": "寇建雯（创始人）",
        "opStatus": "营业中",
        "tags": [
          "数字游民",
          "共居",
          "共享办公",
          "乡野",
          "共创空间",
          "咖啡"
        ],
        "sources": "云南日报 https://ynlvju.cn/views/news/detailView.thtml?id=9193",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "土星计划数字游民社区 普洱 思茅区老爪箐居民小组 盘活闲置院落打造的「远程办公+在地生活+乡村共创」社区，含共享办公、住宿与咖啡空间 数字游民与村民共创在地文创及农产品线上销路 日常持续 数字游民、村民与访客 待核实（共居申请与日常到访规则待补充） 待核实 寇建雯（创始人） 营业中 数字游民 共居 共享办公 乡野 共创空间 咖啡 云南日报 https://ynlvju.cn/views/news/detailView.thtml?id=9193",
        "children": []
      },
      {
        "name": "芒芒村",
        "library": "spaces",
        "status": "listed",
        "city": "普洱",
        "address": "孟连县（距县城约5公里，原咖啡庄园）",
        "intro": "2025年3月试运营，集咖啡种植加工、咖啡馆、共享办公、住宿与研学于一体",
        "activities": "咖啡采摘体验、傣族织锦与在地研学活动",
        "frequency": "日常开放；体验需预约",
        "audience": "数字游民、研学及公众访客",
        "openMethod": "预约进入/自由到访待核实",
        "freeEntry": false,
        "fee": "待核实",
        "operator": "芒芒村运营团队",
        "opStatus": "营业中",
        "tags": [
          "数字游民",
          "共享办公",
          "咖啡",
          "乡野",
          "研学",
          "非遗"
        ],
        "sources": "云南日报 https://ynlvju.cn/views/news/detailView.thtml?id=9108",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "芒芒村 普洱 孟连县（距县城约5公里，原咖啡庄园） 2025年3月试运营，集咖啡种植加工、咖啡馆、共享办公、住宿与研学于一体 咖啡采摘体验、傣族织锦与在地研学活动 日常开放；体验需预约 数字游民、研学及公众访客 预约进入/自由到访待核实 待核实 芒芒村运营团队 营业中 数字游民 共享办公 咖啡 乡野 研学 非遗 云南日报 https://ynlvju.cn/views/news/detailView.thtml?id=9108",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-23",
    "library": "spaces",
    "title": "沈阳",
    "intro": [],
    "items": [
      {
        "name": "中山路118书局",
        "library": "spaces",
        "status": "listed",
        "city": "沈阳",
        "address": "和平区中山路118号（中山广场东侧）",
        "intro": "1920年百年欧式老建筑活化的复合型城市文化会客厅，集阅读、咖啡、文创、黑胶唱片与数字体验于一体",
        "activities": "不定期举办名家签售、非遗体验、青年文化沙龙与全民阅读分享活动",
        "frequency": "不定期",
        "audience": "公众开放",
        "openMethod": "自由进入（参考 09:00–20:00）",
        "freeEntry": true,
        "fee": "免费进入；饮品/购书按需付费",
        "operator": "和平区相关单位与沈阳广播电视台等共建",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "历史建筑",
          "黑胶",
          "非遗",
          "沙龙",
          "免费"
        ],
        "sources": "沈阳市人民政府（shenyang.gov.cn）、中国新闻网（chinanews.com.cn）、东北新闻网（lnd.com.cn）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "中山路118书局 沈阳 和平区中山路118号（中山广场东侧） 1920年百年欧式老建筑活化的复合型城市文化会客厅，集阅读、咖啡、文创、黑胶唱片与数字体验于一体 不定期举办名家签售、非遗体验、青年文化沙龙与全民阅读分享活动 不定期 公众开放 自由进入（参考 09:00–20:00） 免费进入；饮品/购书按需付费 和平区相关单位与沈阳广播电视台等共建 营业中 书店 历史建筑 黑胶 非遗 沙龙 免费 沈阳市人民政府（shenyang.gov.cn）、中国新闻网（chinanews.com.cn）、东北新闻网（lnd.com.cn）",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-24",
    "library": "spaces",
    "title": "长春",
    "intro": [],
    "items": [
      {
        "name": "这有书",
        "library": "spaces",
        "status": "listed",
        "city": "长春",
        "address": "东南湖大路716号",
        "intro": "2025年12月开业，设24小时深夜书房、咖啡馆、中古家具专区与文创美学区",
        "activities": "常态化举办分享会与手作工坊，定位「城市文化客厅」",
        "frequency": "常态持续",
        "audience": "公众开放",
        "openMethod": "自由进入（含24小时区域，活动以公告为准）",
        "freeEntry": true,
        "fee": "待核实",
        "operator": "吉林省新华书店集团",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "复合空间",
          "24小时",
          "城市客厅",
          "分享会",
          "手作"
        ],
        "sources": "吉林发布 https://www.toutiao.com/article/7582517506032599593",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "这有书 长春 东南湖大路716号 2025年12月开业，设24小时深夜书房、咖啡馆、中古家具专区与文创美学区 常态化举办分享会与手作工坊，定位「城市文化客厅」 常态持续 公众开放 自由进入（含24小时区域，活动以公告为准） 待核实 吉林省新华书店集团 营业中 书店 复合空间 24小时 城市客厅 分享会 手作 吉林发布 https://www.toutiao.com/article/7582517506032599593",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-25",
    "library": "spaces",
    "title": "常州/溧阳",
    "intro": [],
    "items": [
      {
        "name": "瓦尔登书局",
        "library": "spaces",
        "status": "listed",
        "city": "常州/溧阳",
        "address": "溧阳市石塘村（另有金坛三星村考古遗址公园 2.0 点位）",
        "intro": "2023年改造夯土老宅而成，集图书、文创、咖啡、音乐舞台与展览于一体",
        "activities": "常态化读书会、艺术沙龙，2.0点位打造「考古会客厅」讲座与新书分享",
        "frequency": "常态持续",
        "audience": "公众与乡野青年",
        "openMethod": "自由进入（活动以公告为准）",
        "freeEntry": true,
        "fee": "待核实",
        "operator": "桂馨远与伙伴团队",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "乡野",
          "艺术空间",
          "读书会",
          "沙龙",
          "音乐舞台"
        ],
        "sources": "中国经济时报 https://www.cet.com.cn/cms/show-10355119.html",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "瓦尔登书局 常州/溧阳 溧阳市石塘村（另有金坛三星村考古遗址公园 2.0 点位） 2023年改造夯土老宅而成，集图书、文创、咖啡、音乐舞台与展览于一体 常态化读书会、艺术沙龙，2.0点位打造「考古会客厅」讲座与新书分享 常态持续 公众与乡野青年 自由进入（活动以公告为准） 待核实 桂馨远与伙伴团队 营业中 书店 乡野 艺术空间 读书会 沙龙 音乐舞台 中国经济时报 https://www.cet.com.cn/cms/show-10355119.html",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-26",
    "library": "spaces",
    "title": "无锡",
    "intro": [],
    "items": [
      {
        "name": "二亩半密涅瓦书店",
        "library": "spaces",
        "status": "listed",
        "city": "无锡",
        "address": "滨湖区经贸路与银福路交叉口南约120米（二亩半艺术空间二楼）",
        "intro": "2024年4月创立的女性主题独立书店，店名出自黑格尔「密涅瓦的猫头鹰只在黄昏时起飞」",
        "activities": "围绕女性成长与社科艺术选书，开展对话活动并参与「阅读一小时」等公共阅读活动",
        "frequency": "不定期",
        "audience": "公众开放（女性主题）",
        "openMethod": "自由进入（活动需关注公告）",
        "freeEntry": true,
        "fee": "待核实",
        "operator": "二亩半艺术空间/独立主理",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "女性空间",
          "艺术空间",
          "沙龙",
          "独立书店"
        ],
        "sources": "腾讯新闻（qq.com）、搜狐（sohu.com）、大众点评（dianping.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "二亩半密涅瓦书店 无锡 滨湖区经贸路与银福路交叉口南约120米（二亩半艺术空间二楼） 2024年4月创立的女性主题独立书店，店名出自黑格尔「密涅瓦的猫头鹰只在黄昏时起飞」 围绕女性成长与社科艺术选书，开展对话活动并参与「阅读一小时」等公共阅读活动 不定期 公众开放（女性主题） 自由进入（活动需关注公告） 待核实 二亩半艺术空间/独立主理 营业中 书店 女性空间 艺术空间 沙龙 独立书店 腾讯新闻（qq.com）、搜狐（sohu.com）、大众点评（dianping.com）",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-27",
    "library": "spaces",
    "title": "舟山",
    "intro": [],
    "items": [
      {
        "name": "岛与书房",
        "library": "spaces",
        "status": "listed",
        "city": "舟山",
        "address": "普陀区滨港路235号（沈家门渔港青龙山南入口附近）",
        "intro": "渔港文旅驿站复合空间（灯坞Tungstenwood线下共创空间），集滨海阅读、咖啡、文创与文旅资讯服务于一体",
        "activities": "配数千册图书及自助借阅设备（普陀区通借通还），联动开展海岛作家分享会、读书沙龙与文旅市集",
        "frequency": "日常借阅开放；活动不定期",
        "audience": "社区居民、儿童及公众访客",
        "openMethod": "自由进入",
        "freeEntry": true,
        "fee": "免费阅读借阅；咖啡/文创按需付费",
        "operator": "普陀文旅驿站运营方/灯坞",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "公共阅读",
          "通借通还",
          "海岛",
          "沙龙",
          "市集"
        ],
        "sources": "潮新闻（tidenews.com.cn）、携程（trip.com）、搜狐（sohu.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "岛与书房 舟山 普陀区滨港路235号（沈家门渔港青龙山南入口附近） 渔港文旅驿站复合空间（灯坞Tungstenwood线下共创空间），集滨海阅读、咖啡、文创与文旅资讯服务于一体 配数千册图书及自助借阅设备（普陀区通借通还），联动开展海岛作家分享会、读书沙龙与文旅市集 日常借阅开放；活动不定期 社区居民、儿童及公众访客 自由进入 免费阅读借阅；咖啡/文创按需付费 普陀文旅驿站运营方/灯坞 营业中 书店 公共阅读 通借通还 海岛 沙龙 市集 潮新闻（tidenews.com.cn）、携程（trip.com）、搜狐（sohu.com）",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-28",
    "library": "spaces",
    "title": "郑州",
    "intro": [],
    "items": [
      {
        "name": "理在·阅空间",
        "library": "spaces",
        "status": "listed",
        "city": "郑州",
        "address": "金水区金水东路尚座中心B座4楼",
        "intro": "由中原出版传媒集团打造的复合式文化空间，集阅读、剧场、策展、科技装置与咖啡于一体",
        "activities": "举办文化沙龙/主理人面对面、依托出版图书改编的沉浸式演书剧目、交互艺术展与文创市集",
        "frequency": "常态持续",
        "audience": "公众开放",
        "openMethod": "自由进入（参考 10:00–22:00；部分区域/剧目需预约）",
        "freeEntry": true,
        "fee": "待核实（部分演出/深度阅读区按公告）",
        "operator": "中原出版传媒集团",
        "opStatus": "营业中",
        "tags": [
          "复合空间",
          "书店",
          "剧场",
          "展览",
          "沙龙",
          "沉浸式"
        ],
        "sources": "郑州晚报 https://zzwb.zhengguannews.cn/news/98100.html ；搜狐（sohu.com）、知天地（zhitiandi.com）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "理在·阅空间 郑州 金水区金水东路尚座中心B座4楼 由中原出版传媒集团打造的复合式文化空间，集阅读、剧场、策展、科技装置与咖啡于一体 举办文化沙龙/主理人面对面、依托出版图书改编的沉浸式演书剧目、交互艺术展与文创市集 常态持续 公众开放 自由进入（参考 10:00–22:00；部分区域/剧目需预约） 待核实（部分演出/深度阅读区按公告） 中原出版传媒集团 营业中 复合空间 书店 剧场 展览 沙龙 沉浸式 郑州晚报 https://zzwb.zhengguannews.cn/news/98100.html ；搜狐（sohu.com）、知天地（zhitiandi.com）",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-29",
    "library": "spaces",
    "title": "咸宁",
    "intro": [],
    "items": [
      {
        "name": "NO ART 无艺术书店（梓有集）",
        "library": "spaces",
        "status": "listed",
        "city": "咸宁",
        "address": "咸安区贺胜桥镇桃林村桃源大道（梓有集度假区·梓美术馆建筑群内）",
        "intro": "武汉独立设计书店在梓有集的分店，紧邻湖面与梓美术馆，融合书籍、咖啡与文创",
        "activities": "承载小型快闪与艺术展览延伸，联动度假区当代艺术展、非遗叶画手作与艺术生活节/市集",
        "frequency": "不定期",
        "audience": "住客及公众访客",
        "openMethod": "度假区进入（非住客可能需购消费代金券入园，具体以现场公示为准）",
        "freeEntry": false,
        "fee": "需消费代金券/按需消费（具体金额待核实）",
        "operator": "NO ART 与梓有集运营方",
        "opStatus": "营业中",
        "tags": [
          "书店",
          "独立杂志",
          "艺术空间",
          "展览",
          "咖啡",
          "度假区"
        ],
        "sources": "谷德设计网（gooood.cn）、凤凰网（ifeng.com）、湖北日报（hubeidaily.net）",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "NO ART 无艺术书店（梓有集） 咸宁 咸安区贺胜桥镇桃林村桃源大道（梓有集度假区·梓美术馆建筑群内） 武汉独立设计书店在梓有集的分店，紧邻湖面与梓美术馆，融合书籍、咖啡与文创 承载小型快闪与艺术展览延伸，联动度假区当代艺术展、非遗叶画手作与艺术生活节/市集 不定期 住客及公众访客 度假区进入（非住客可能需购消费代金券入园，具体以现场公示为准） 需消费代金券/按需消费（具体金额待核实） NO ART 与梓有集运营方 营业中 书店 独立杂志 艺术空间 展览 咖啡 度假区 谷德设计网（gooood.cn）、凤凰网（ifeng.com）、湖北日报（hubeidaily.net）",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-30",
    "library": "spaces",
    "title": "珠海",
    "intro": [],
    "items": [
      {
        "name": "706珠海节点 · 野草莓 Strawberry's",
        "library": "spaces",
        "status": "listed",
        "city": "珠海",
        "address": "香洲区唐家湾镇金发路328号恒隆·华萃园",
        "intro": "706珠海「客厅对话」合作场地，野草莓独立咖啡创意空间",
        "activities": "举办706「客厅对话」小型文化交流与创意社群活动",
        "frequency": "不定期（依排期）",
        "audience": "城市青年及报名公众",
        "openMethod": "自由进入/活动报名",
        "freeEntry": true,
        "fee": "待核实",
        "operator": "康康（706珠海主理人）及野草莓场地主理方",
        "opStatus": "活跃节点",
        "tags": [
          "706系",
          "城市客厅",
          "沙龙",
          "社群"
        ],
        "sources": "706「客厅对话」排期推文；706官网 https://706er.com/city-nodes",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "706珠海节点 · 野草莓 Strawberry's 珠海 香洲区唐家湾镇金发路328号恒隆·华萃园 706珠海「客厅对话」合作场地，野草莓独立咖啡创意空间 举办706「客厅对话」小型文化交流与创意社群活动 不定期（依排期） 城市青年及报名公众 自由进入/活动报名 待核实 康康（706珠海主理人）及野草莓场地主理方 活跃节点 706系 城市客厅 沙龙 社群 706「客厅对话」排期推文；706官网 https://706er.com/city-nodes",
        "children": []
      },
      {
        "name": "珠海乐坊Livehouse",
        "library": "spaces",
        "status": "listed",
        "city": "珠海",
        "address": "香洲区乐士文化区",
        "intro": "珠海本土音乐演出与孵化空间，强调近距离现场体验",
        "activities": "独立乐队演出、无巡演时段接戏剧与相声，兼作本土音乐人孵化器",
        "frequency": "演出排期持续",
        "audience": "公众与音乐爱好者",
        "openMethod": "购票进入（依场次）",
        "freeEntry": false,
        "fee": "需购买门票（具体金额待核实）",
        "operator": "梁楚（主理人）",
        "opStatus": "营业中",
        "tags": [
          "音乐空间",
          "Livehouse",
          "戏剧",
          "本土音乐"
        ],
        "sources": "南方日报 https://epaper.nfnews.com/nfdaily/html/202603/12/content_10164902.html",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "珠海乐坊Livehouse 珠海 香洲区乐士文化区 珠海本土音乐演出与孵化空间，强调近距离现场体验 独立乐队演出、无巡演时段接戏剧与相声，兼作本土音乐人孵化器 演出排期持续 公众与音乐爱好者 购票进入（依场次） 需购买门票（具体金额待核实） 梁楚（主理人） 营业中 音乐空间 Livehouse 戏剧 本土音乐 南方日报 https://epaper.nfnews.com/nfdaily/html/202603/12/content_10164902.html",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-31",
    "library": "spaces",
    "title": "惠州",
    "intro": [],
    "items": [
      {
        "name": "数字游民星光公社",
        "library": "spaces",
        "status": "listed",
        "city": "惠州",
        "address": "惠城区汝湖镇新光村",
        "intro": "借旧村盘活项目改造两栋旧民房而成的酒吧/咖啡馆、共享厨房、办公与住宿复合空间，2026年春节前试运营",
        "activities": "聚集财税、设计、金融、教育等自由职业者共居与跨界交流",
        "frequency": "日常开放",
        "audience": "数字游民及自由职业者",
        "openMethod": "待核实（入驻及外部到访规则待补充）",
        "freeEntry": false,
        "fee": "待核实",
        "operator": "李耀霖",
        "opStatus": "营业中",
        "tags": [
          "数字游民",
          "共居",
          "共享办公",
          "咖啡",
          "乡野"
        ],
        "sources": "数字游民社区目录 https://youmin.co/communities/xingguang-gongshe",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "数字游民星光公社 惠州 惠城区汝湖镇新光村 借旧村盘活项目改造两栋旧民房而成的酒吧/咖啡馆、共享厨房、办公与住宿复合空间，2026年春节前试运营 聚集财税、设计、金融、教育等自由职业者共居与跨界交流 日常开放 数字游民及自由职业者 待核实（入驻及外部到访规则待补充） 待核实 李耀霖 营业中 数字游民 共居 共享办公 咖啡 乡野 数字游民社区目录 https://youmin.co/communities/xingguang-gongshe",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-32",
    "library": "spaces",
    "title": "宜兴",
    "intro": [],
    "items": [
      {
        "name": "BTU 宜兴 Cofive 青年社区",
        "library": "spaces",
        "status": "listed",
        "city": "宜兴",
        "address": "湖㳇镇张阳村",
        "intro": "2025年11月开放的闲置厂房改造青年社区，采用「前店中厂后家」嵌入式产业模式",
        "activities": "将酿酒、咖啡、体育等消费品牌生产与数字办公共居结合，支持两周至三个月旅居共创",
        "frequency": "日常持续",
        "audience": "数字游民、创客及访客",
        "openMethod": "待核实（入驻申请与外部参观途径待补充）",
        "freeEntry": false,
        "fee": "待核实",
        "operator": "BTU Cofive 团队",
        "opStatus": "营业中",
        "tags": [
          "数字游民",
          "共居",
          "共享办公",
          "共创空间",
          "乡野"
        ],
        "sources": "数字游民社区目录 https://youmin.co/communities",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "BTU 宜兴 Cofive 青年社区 宜兴 湖㳇镇张阳村 2025年11月开放的闲置厂房改造青年社区，采用「前店中厂后家」嵌入式产业模式 将酿酒、咖啡、体育等消费品牌生产与数字办公共居结合，支持两周至三个月旅居共创 日常持续 数字游民、创客及访客 待核实（入驻申请与外部参观途径待补充） 待核实 BTU Cofive 团队 营业中 数字游民 共居 共享办公 共创空间 乡野 数字游民社区目录 https://youmin.co/communities",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-33",
    "library": "spaces",
    "title": "昆明",
    "intro": [],
    "items": [
      {
        "name": "立夏有乐社区共创空间",
        "library": "spaces",
        "status": "listed",
        "city": "昆明",
        "address": "西山区金碧街道立夏路社区",
        "intro": "2025年9月以「社区合伙人+共创空间」模式盘活的社区公共空间，以空间换服务引入团队",
        "activities": "运营一年举办活动近300场、组建30余个社群，设「90天快闪实验室」与创业主题集市",
        "frequency": "高频持续",
        "audience": "社区居民、青年及公众",
        "openMethod": "自由进入（活动按预告报名）",
        "freeEntry": true,
        "fee": "待核实",
        "operator": "立夏路社区与有乐社区营造团队",
        "opStatus": "营业中",
        "tags": [
          "社区营造",
          "共创空间",
          "城市客厅",
          "市集",
          "公共空间"
        ],
        "sources": "云南网 https://yn.yunnan.cn/system/2026/10/09/034167777.shtml",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "立夏有乐社区共创空间 昆明 西山区金碧街道立夏路社区 2025年9月以「社区合伙人+共创空间」模式盘活的社区公共空间，以空间换服务引入团队 运营一年举办活动近300场、组建30余个社群，设「90天快闪实验室」与创业主题集市 高频持续 社区居民、青年及公众 自由进入（活动按预告报名） 待核实 立夏路社区与有乐社区营造团队 营业中 社区营造 共创空间 城市客厅 市集 公共空间 云南网 https://yn.yunnan.cn/system/2026/10/09/034167777.shtml",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-34",
    "library": "spaces",
    "title": "张家港",
    "intro": [],
    "items": [
      {
        "name": "柒艺术空间（张家港社区美术馆）",
        "library": "spaces",
        "status": "listed",
        "city": "张家港",
        "address": "杨舍镇金港大道528号（澳洋科技仓储中心南楼）一楼",
        "intro": "张家港市美术馆「社区美术馆」项目首个落地空间，由柒月社会工作服务中心主理",
        "activities": "与艺术家乔万华、78个家庭近400名居民共创「风物造」展览，围绕家乡风物与旧物改造展开社区美育",
        "frequency": "阶段性展览/持续开展",
        "audience": "社区居民、家庭及公众",
        "openMethod": "自由进入（具体开放时段待核实）",
        "freeEntry": true,
        "fee": "待核实",
        "operator": "孙科峰（柒月社会工作服务中心理事长）",
        "opStatus": "营业中",
        "tags": [
          "社区美术馆",
          "艺术空间",
          "社区营造",
          "共创",
          "展览"
        ],
        "sources": "张家港政务网（zjg.gov.cn）、凤凰网（ifeng.com）、中工网 https://www.workercn.cn/c/2026-01-14/8708920.shtml",
        "verifiedDate": "2026-12-30（公开报道检索核实）",
        "rawText": "柒艺术空间（张家港社区美术馆） 张家港 杨舍镇金港大道528号（澳洋科技仓储中心南楼）一楼 张家港市美术馆「社区美术馆」项目首个落地空间，由柒月社会工作服务中心主理 与艺术家乔万华、78个家庭近400名居民共创「风物造」展览，围绕家乡风物与旧物改造展开社区美育 阶段性展览/持续开展 社区居民、家庭及公众 自由进入（具体开放时段待核实） 待核实 孙科峰（柒月社会工作服务中心理事长） 营业中 社区美术馆 艺术空间 社区营造 共创 展览 张家港政务网（zjg.gov.cn）、凤凰网（ifeng.com）、中工网 https://www.workercn.cn/c/2026-01-14/8708920.shtml",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-35",
    "library": "spaces",
    "title": "株洲",
    "intro": [],
    "items": [
      {
        "name": "WEFUN青年空间",
        "library": "spaces",
        "status": "listed",
        "city": "株洲",
        "address": "天元区泰山东路 COYI创享社区A2栋三楼（老厂房改造）",
        "intro": "老厂房改造的青年聚落，设录音棚、排练厅与自然手作小店",
        "activities": "汇聚「燥厂牌」原创音乐基地、元气YE校等主理人，覆盖音乐制作、舞蹈、非遗手作、潮玩设计",
        "frequency": "常态持续",
        "audience": "青年及公众",
        "openMethod": "待核实（具体预约/开放规则待补）",
        "freeEntry": false,
        "fee": "待核实",
        "operator": "李美姿（负责人）",
        "opStatus": "营业中",
        "tags": [
          "共创空间",
          "音乐空间",
          "手作",
          "夜校",
          "非遗"
        ],
        "sources": "凤凰网/株洲日报 https://news.ifeng.com/c/8xwRjbYtMBg",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "WEFUN青年空间 株洲 天元区泰山东路 COYI创享社区A2栋三楼（老厂房改造） 老厂房改造的青年聚落，设录音棚、排练厅与自然手作小店 汇聚「燥厂牌」原创音乐基地、元气YE校等主理人，覆盖音乐制作、舞蹈、非遗手作、潮玩设计 常态持续 青年及公众 待核实（具体预约/开放规则待补） 待核实 李美姿（负责人） 营业中 共创空间 音乐空间 手作 夜校 非遗 凤凰网/株洲日报 https://news.ifeng.com/c/8xwRjbYtMBg",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-36",
    "library": "spaces",
    "title": "临沂/沂南",
    "intro": [],
    "items": [
      {
        "name": "枫美术馆",
        "library": "spaces",
        "status": "listed",
        "city": "临沂/沂南",
        "address": "沂南县青驼镇芦山溪头村",
        "intro": "2025年5月开放的综合性文博艺术空间，设艺术展厅、陶瓷文化展区、非遗体验区与多功能厅",
        "activities": "建立「在地生成」艺术家驻留计划与「艺游自然」公共教育项目",
        "frequency": "常态/驻留档期",
        "audience": "公众、艺术创作者与家庭",
        "openMethod": "自由进入/预约参观（具体开放时间待核实）",
        "freeEntry": true,
        "fee": "待核实",
        "operator": "枫美术馆运营方",
        "opStatus": "营业中",
        "tags": [
          "美术馆",
          "艺术空间",
          "乡野",
          "艺术家驻留",
          "公共教育"
        ],
        "sources": "新华网/百度百科「枫美术馆」 https://baike.baidu.com/item/%E6%9E%AB%E7%BE%8E%E6%9C%AF%E9%A6%86/67375789",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "枫美术馆 临沂/沂南 沂南县青驼镇芦山溪头村 2025年5月开放的综合性文博艺术空间，设艺术展厅、陶瓷文化展区、非遗体验区与多功能厅 建立「在地生成」艺术家驻留计划与「艺游自然」公共教育项目 常态/驻留档期 公众、艺术创作者与家庭 自由进入/预约参观（具体开放时间待核实） 待核实 枫美术馆运营方 营业中 美术馆 艺术空间 乡野 艺术家驻留 公共教育 新华网/百度百科「枫美术馆」 https://baike.baidu.com/item/%E6%9E%AB%E7%BE%8E%E6%9C%AF%E9%A6%86/67375789",
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "space-sec-37",
    "library": "spaces",
    "title": "平湖",
    "intro": [],
    "items": [
      {
        "name": "特冒头新质农业无边界农场（杉青港基地）",
        "library": "spaces",
        "status": "listed",
        "city": "平湖",
        "address": "浙江平湖市新仓镇杉青港村",
        "intro": "95后青年新农人团队运营的 CSA 农场，稻田边设咖啡馆",
        "activities": "收集试种300多个番茄品种，通过 CSA 计划每周配送当季果蔬，开放预约采摘、露营、做饭，账号「杉树林里的朋友们」记录村民日常",
        "frequency": "每周配送及预约活动",
        "audience": "CSA 会员与预约公众",
        "openMethod": "预约进入",
        "freeEntry": false,
        "fee": "CSA 配送/预约体验收费（咖啡消费按需）",
        "operator": "特冒头新农人团队",
        "opStatus": "营业中",
        "tags": [
          "CSA",
          "乡野",
          "咖啡",
          "食农体验"
        ],
        "sources": "青年报 http://www.why.com.cn/epublish/qnb/html/2026-12/26/content_118_51574.htm",
        "verifiedDate": "2026-12-30（沿用既有来源记录，待二次复核）",
        "rawText": "特冒头新质农业无边界农场（杉青港基地） 平湖 浙江平湖市新仓镇杉青港村 95后青年新农人团队运营的 CSA 农场，稻田边设咖啡馆 收集试种300多个番茄品种，通过 CSA 计划每周配送当季果蔬，开放预约采摘、露营、做饭，账号「杉树林里的朋友们」记录村民日常 每周配送及预约活动 CSA 会员与预约公众 预约进入 CSA 配送/预约体验收费（咖啡消费按需） 特冒头新农人团队 营业中 CSA 乡野 咖啡 食农体验 青年报 http://www.why.com.cn/epublish/qnb/html/2026-12/26/content_118_51574.htm",
        "children": []
      }
    ],
    "subsections": []
  }
];
