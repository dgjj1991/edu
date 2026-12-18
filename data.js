/**
 * 一伙人教育资源库 · 双库整合结构化数据
 * ------------------------------------------------------------
 * 1. MATERIAL_SECTIONS：教育素材与课程库（视野/课程/培训/视频/创意/绘本/工具）
 * 2. NGO_SECTIONS：教育 NGO 与公益项目目录（源自《Education NGOs - 新阅读实验室》）
 * 维护方式：直接在对应板块的 items 数组中添加或修改条目，目录树与搜索会自动同步。
 */

const RESOURCE_META = {
  "siteName": "一伙人教育资源库",
  "subtitle": "教育素材与课程 · 教育 NGO 与公益项目收集目录",
  "homeUrl": "https://yihuoren.junjie.live",
  "homeLabel": "返回一伙人社区",
  "prefaceByLib": {
    "material": [
      "1）本版块整合自一线教育伙伴共同积累的《一起来添加教育素材》清单，覆盖【视野】【课程】【培训】【视频】【创意】【绘本】【工具】7 个板块。",
      "2）适合老师备课、志愿者带营、以及家长找高质量教育文章、绘本课与纪录片素材；每条均保留原始出处平台标签，点击标题直达原文。"
    ],
    "ngo": [
      "1）本版块整理自「新阅读实验室（simple-education.org）」2011–2019 年持续维护的《Education NGOs》清单，原站已停止更新，现结构化保存于此作为行业底稿，供持续核实与补充。",
      "2）内容以“软件类教育实践项目”为主（阅读、支教、全纳教育、创客 STEM、公益支持、社区学习等）；对于原清单注明“已解散 / 已挂”的项目，保留了历史快照链接（[快照]）方便溯源参考。"
    ],
    "ALL": [
      "1）本站由「教育素材与课程库（一线教学/备课/绘本/视频素材）」与「教育 NGO 机构目录（新阅读实验室历史清单）」两部分整合而成。",
      "2）可用上方 Tab 切换浏览单一资源库，或在搜索框输入关键词（如“绘本”“华德福”“支教”“乡村”），实时跨两个库联合检索。"
    ]
  }
};

const MATERIAL_SECTIONS = [
  {
    "id": "mat-1",
    "library": "material",
    "title": "视野",
    "intro": [
      {
        "text": "教学观察、教育观点、儿童发展与家长沟通视角",
        "segments": [
          {
            "type": "text",
            "text": "教学观察、教育观点、儿童发展与家长沟通视角"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "我在大陆上课很紧张，因为这里见不得冷场|独家",
        "url": "http://mp.weixin.qq.com/s/vkNuv0a4nd5U6p4FFT6LXg",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "面对新教育，家长该如何选择",
        "url": "http://mp.weixin.qq.com/s/oVG1ncdd_sj7fr509iwXzg",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "美国小学老师的一天是怎么过的",
        "url": "http://mp.weixin.qq.com/s/m0WF7Se4Yze2i8McB7ERPA",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "我们在什么样的教育局势下再谈支教",
        "url": "http://mp.weixin.qq.com/s/0SVvs8sztD2F48O-Het2LQ",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "乡村夏令营干货汇总",
        "url": "http://mp.weixin.qq.com/s/kjQB8zbHH8OEqgIkRBAjlA",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "陈慕天：改造课本",
        "url": "http://mp.weixin.qq.com/s/JiOzsreONc82nPYYQMUxFg",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "你的N岁孩子",
        "url": "http://9181.367edu.com/?a=wap.article&uid=9181&id=106555&share_wxid=&share_openid=",
        "archiveUrl": null,
        "status": "listed",
        "platform": null,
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
        "name": "日本性教育",
        "url": "http://mp.weixin.qq.com/s/imu7MNkl0IQO2d0ESzaZnw",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
        "rawText": "日本性教育",
        "segments": [
          {
            "type": "link",
            "text": "日本性教育",
            "url": "http://mp.weixin.qq.com/s/imu7MNkl0IQO2d0ESzaZnw",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "《石头汤》的2周上法",
        "url": "http://mp.weixin.qq.com/s/kSMA6TYRbP9LCmfGTstJIw",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
        "rawText": "美国老师讲绘本：《石头汤》的2周上法",
        "segments": [
          {
            "type": "text",
            "text": "美国老师讲绘本："
          },
          {
            "type": "link",
            "text": "《石头汤》的2周上法",
            "url": "http://mp.weixin.qq.com/s/kSMA6TYRbP9LCmfGTstJIw",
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
        "platform": "公众号",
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
        "name": "家长-孩子关系模式",
        "url": "http://mp.weixin.qq.com/s/mI7XWQNEzwMOFoH7kCfFDA",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "如何进行儿童观察",
        "url": "http://mp.weixin.qq.com/s/MAAbwn0fhHDlHH7XTGv-Mg",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "0-18岁阅读发展路径",
        "url": "http://mp.weixin.qq.com/s/M8xl68Bq82xw5wFp7wkoGA",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "滋养童年工作坊",
        "url": "http://mp.weixin.qq.com/s/p6s8EWAdseC1Rn_9Ak2M8Q",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "Sally谈治疗艺术",
        "url": "http://mp.weixin.qq.com/mp/appmsg/show?__biz=MjM5NTgxMjE4MQ%3D%3D&appmsgid=10000317&itemidx=1&sign=6cfcfd6ff01d24d651e00099790acf98&scene=2#wechat_redirect",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
        "rawText": "华德福：Sally谈治疗艺术",
        "segments": [
          {
            "type": "text",
            "text": "华德福："
          },
          {
            "type": "link",
            "text": "Sally谈治疗艺术",
            "url": "http://mp.weixin.qq.com/mp/appmsg/show?__biz=MjM5NTgxMjE4MQ%3D%3D&appmsgid=10000317&itemidx=1&sign=6cfcfd6ff01d24d651e00099790acf98&scene=2#wechat_redirect",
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
        "platform": "公众号",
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
        "name": "校园暴力",
        "url": "http://mp.weixin.qq.com/s/Z8VbEVxQmC6mMWOzPmEdrQ",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "关爱农村留守女孩 别忽略“难以启齿”生理困惑",
        "url": "http://mp.weixin.qq.com/s/WnQx5rddbRhrPSOtbiWrPA",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
        "rawText": "关爱农村留守女孩 别忽略“难以启齿”生理困惑",
        "segments": [
          {
            "type": "link",
            "text": "关爱农村留守女孩 别忽略“难以启齿”生理困惑",
            "url": "http://mp.weixin.qq.com/s/WnQx5rddbRhrPSOtbiWrPA",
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
        "platform": "公众号",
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
      }
    ],
    "subsections": []
  },
  {
    "id": "mat-2",
    "library": "material",
    "title": "课程",
    "intro": [
      {
        "text": "可直接参考的开源课程、绘本课、主题营会与青春期课程",
        "segments": [
          {
            "type": "text",
            "text": "可直接参考的开源课程、绘本课、主题营会与青春期课程"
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
        "platform": "蜂窝",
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
        "name": "红绿灯",
        "url": "https://shimo.im/doc/uE3F9NpH9GcecYC2",
        "archiveUrl": null,
        "status": "listed",
        "platform": "石墨文档",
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
        "platform": "石墨文档",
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
        "platform": "公众号",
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
        "name": "蜂窝：音乐主题课",
        "url": "http://fengwo.org.cn/2016/06/01/music/",
        "archiveUrl": null,
        "status": "listed",
        "platform": "蜂窝",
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
        "name": "http://fengwo.org.cn/2015/11/07/girlsboys/",
        "url": "http://fengwo.org.cn/2015/11/07/girlsboys/",
        "archiveUrl": null,
        "status": "listed",
        "platform": "蜂窝",
        "rawText": "蜂窝：男生女生有什么不同http://fengwo.org.cn/2015/11/07/girlsboys/",
        "segments": [
          {
            "type": "text",
            "text": "蜂窝：男生女生有什么不同"
          },
          {
            "type": "link",
            "text": "http://fengwo.org.cn/2015/11/07/girlsboys/",
            "url": "http://fengwo.org.cn/2015/11/07/girlsboys/",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "蜂窝：学生制作自己村子的旅行指南",
        "url": "http://mp.weixin.qq.com/s/7ErBQYCAYw4O-0zR3HIqZw",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "《我的地图书》",
        "url": "http://mp.weixin.qq.com/s/xlsHFYm40edAont0KoaKhw",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "platform": "公众号",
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
        "platform": "公众号",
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
        "name": "夏令营一日课程",
        "url": "http://mp.weixin.qq.com/s/gcBVVZeJV93FJJR_dx7Hgw",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "一年级一学期数学",
        "url": "http://mp.weixin.qq.com/s/6_eWEJIJ-KSB4oAah9rQ1w",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "家庭音乐会",
        "url": "http://mp.weixin.qq.com/s/bUgQFfhCyMBfT29wUAxDwA",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "绘本课",
        "url": "http://mp.weixin.qq.com/s?__biz=MjM5MzU3OTY4OQ==&mid=2654174609&idx=1&sn=bbce46949a64cba5898dcb10cfa4775b&mpshare=1&scene=1&srcid=1212tWywhdr5VAfyff2mz58M#rd",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
        "rawText": "石头汤：绘本课",
        "segments": [
          {
            "type": "text",
            "text": "石头汤："
          },
          {
            "type": "link",
            "text": "绘本课",
            "url": "http://mp.weixin.qq.com/s?__biz=MjM5MzU3OTY4OQ==&mid=2654174609&idx=1&sn=bbce46949a64cba5898dcb10cfa4775b&mpshare=1&scene=1&srcid=1212tWywhdr5VAfyff2mz58M#rd",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "性别差异真的存在吗？",
        "url": "http://mp.weixin.qq.com/s/ep69NCRGcaWAtK6zikOgEQ",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
        "rawText": "性别差异真的存在吗？",
        "segments": [
          {
            "type": "link",
            "text": "性别差异真的存在吗？",
            "url": "http://mp.weixin.qq.com/s/ep69NCRGcaWAtK6zikOgEQ",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "青春期男生女生课程"
      },
      {
        "name": "男生女生有什么不同【一堂课】",
        "url": "http://fengwo.org.cn/2015/11/07/girlsboys/",
        "archiveUrl": null,
        "status": "listed",
        "platform": "蜂窝",
        "rawText": "男生女生有什么不同【一堂课】",
        "segments": [
          {
            "type": "link",
            "text": "男生女生有什么不同【一堂课】",
            "url": "http://fengwo.org.cn/2015/11/07/girlsboys/",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "青春期男生女生课程"
      },
      {
        "name": "一分钟性教育视频",
        "url": "http://www.360kan.com/ct/OUPrbcWlMo7yDz.html",
        "archiveUrl": null,
        "status": "listed",
        "platform": null,
        "rawText": "一分钟性教育视频",
        "segments": [
          {
            "type": "link",
            "text": "一分钟性教育视频",
            "url": "http://www.360kan.com/ct/OUPrbcWlMo7yDz.html",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "青春期男生女生课程"
      },
      {
        "name": "如何给孩子进行性教育（分年龄、简单可操作）",
        "url": "https://zhuanlan.zhihu.com/p/20193583?refer=sexuality",
        "archiveUrl": null,
        "status": "listed",
        "platform": "知乎",
        "rawText": "如何给孩子进行性教育（分年龄、简单可操作）",
        "segments": [
          {
            "type": "link",
            "text": "如何给孩子进行性教育（分年龄、简单可操作）",
            "url": "https://zhuanlan.zhihu.com/p/20193583?refer=sexuality",
            "archiveUrl": null
          }
        ],
        "children": [],
        "groupTag": "青春期男生女生课程"
      },
      {
        "name": "如何回答孩子“我从哪里来”",
        "url": "http://t.im/149ib",
        "archiveUrl": null,
        "status": "listed",
        "platform": null,
        "rawText": "如何回答孩子“我从哪里来”（点击会出现原网址链接，再点“继续浏览”即可）",
        "segments": [
          {
            "type": "link",
            "text": "如何回答孩子“我从哪里来”",
            "url": "http://t.im/149ib",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（点击会出现原网址链接，再点“继续浏览”即可）"
          }
        ],
        "children": [],
        "groupTag": "青春期男生女生课程"
      },
      {
        "name": "我的青春期",
        "url": "http://v.qq.com/boke/page/t/0/d/t0163bfxd4d.html",
        "archiveUrl": null,
        "status": "listed",
        "platform": "腾讯视频",
        "rawText": "我的青春期（2min 动画片）",
        "segments": [
          {
            "type": "link",
            "text": "我的青春期",
            "url": "http://v.qq.com/boke/page/t/0/d/t0163bfxd4d.html",
            "archiveUrl": null
          },
          {
            "type": "text",
            "text": "（2min 动画片）"
          }
        ],
        "children": [],
        "groupTag": "青春期男生女生课程"
      }
    ],
    "subsections": []
  },
  {
    "id": "mat-3",
    "library": "material",
    "title": "培训",
    "intro": [
      {
        "text": "教师/志愿者赋能工作坊、戏剧与美感体验营",
        "segments": [
          {
            "type": "text",
            "text": "教师/志愿者赋能工作坊、戏剧与美感体验营"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "Jessica讲故事工作坊",
        "url": "http://mp.weixin.qq.com/s/_Dree2msMNn6rIIcGhc5ow",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "夏令营一日体验",
        "url": "http://mp.weixin.qq.com/s/iFH7CLTvuy5OAxt52pgEVQ",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "Vbus：应用戏剧新公益体验式工作坊",
        "url": "http://mp.weixin.qq.com/s/vONc5ALv_PeGSFUy5JpR_w",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "platform": "公众号",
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
        "platform": "公众号",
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
        "platform": "公众号",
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
        "platform": "公众号",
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
        "platform": "公众号",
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
        "platform": "公众号",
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
        "name": "1",
        "url": "http://mp.weixin.qq.com/s/RXW3LhIbnD72AHWBdG1-hQ",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "美感教育工作坊",
        "url": "http://mp.weixin.qq.com/s/P2WrXqG1KklP4jO4T5Lf5w",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
      }
    ],
    "subsections": []
  },
  {
    "id": "mat-4",
    "library": "material",
    "title": "视频",
    "intro": [
      {
        "text": "TED 演讲、教育纪录片、公益短片与思维科普视频",
        "segments": [
          {
            "type": "text",
            "text": "TED 演讲、教育纪录片、公益短片与思维科普视频"
          }
        ]
      },
      {
        "text": "主要视频搜集渠道：B站、腾讯视频（因为公众号只支持腾讯视频）、YOUTUBE、TED",
        "segments": [
          {
            "type": "text",
            "text": "主要视频搜集渠道：B站、腾讯视频（因为公众号只支持腾讯视频）、YOUTUBE、TED"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "性骚扰实验",
        "url": "http://mp.weixin.qq.com/s/7XDL5huF5Zqenp70GbrY5A",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
        "rawText": "性骚扰实验",
        "segments": [
          {
            "type": "link",
            "text": "性骚扰实验",
            "url": "http://mp.weixin.qq.com/s/7XDL5huF5Zqenp70GbrY5A",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "TED丨作业答案网上一秒就找到了，孩子为啥还要去上学？",
        "url": "http://mp.weixin.qq.com/s/TbwGdXoWba3gCt6KNY4DRA",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "这个准备了6年的节目让孩子觉得设计很好玩",
        "url": "http://mp.weixin.qq.com/s/hSBuAdNSYhia5AkqpM810g",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "泰国公益广告：弄脏衣服的孩子",
        "url": "http://m.weibo.cn/status/4033855574608932?wm=3333_2001&from=1069193010&sourcetype=weixin",
        "archiveUrl": null,
        "status": "listed",
        "platform": "微博",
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
        "name": "like a girl",
        "url": "http://mp.weixin.qq.com/s/ep69NCRGcaWAtK6zikOgEQ",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
        "rawText": "性别差异真的存在吗：like a girl",
        "segments": [
          {
            "type": "text",
            "text": "性别差异真的存在吗："
          },
          {
            "type": "link",
            "text": "like a girl",
            "url": "http://mp.weixin.qq.com/s/ep69NCRGcaWAtK6zikOgEQ",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "男女脑结构差异",
        "url": "http://mp.weixin.qq.com/s/NudUfslZJk_s41tCAMQNgg",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
        "rawText": "洪兰：男女脑结构差异",
        "segments": [
          {
            "type": "text",
            "text": "洪兰："
          },
          {
            "type": "link",
            "text": "男女脑结构差异",
            "url": "http://mp.weixin.qq.com/s/NudUfslZJk_s41tCAMQNgg",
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
        "platform": "公众号",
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
      },
      {
        "name": "head over heel头朝下的生活",
        "url": "https://www.bilibili.com/video/av2567846?from=search&seid=8752990624070062557",
        "archiveUrl": null,
        "status": "listed",
        "platform": "B站",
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
        "name": "生命是一条马拉松？",
        "url": "http://mp.weixin.qq.com/s/aLdbukQNIWEK6Y2wBKvLOA",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
        "rawText": "生命是一条马拉松？",
        "segments": [
          {
            "type": "link",
            "text": "生命是一条马拉松？",
            "url": "http://mp.weixin.qq.com/s/aLdbukQNIWEK6Y2wBKvLOA",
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
        "platform": "优酷",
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
        "name": "墙中洞",
        "url": "http://mp.weixin.qq.com/s/BwMp9auZUsEWBdWWY97zpA",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "自然美与感恩",
        "url": "https://www.bilibili.com/video/av21988347?from=search&seid=8477999353826840604",
        "archiveUrl": null,
        "status": "listed",
        "platform": "B站",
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
        "name": "泰国出走女孩",
        "url": "https://www.bilibili.com/video/av10633851/",
        "archiveUrl": null,
        "status": "listed",
        "platform": "B站",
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
        "platform": "B站",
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
        "name": "第二集教育",
        "url": "https://www.bilibili.com/video/av6009278?from=search&seid=4209498631688759003",
        "archiveUrl": null,
        "status": "listed",
        "platform": "B站",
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
        "platform": "B站",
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
        "platform": "B站",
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
        "platform": "豆瓣",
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
      }
    ],
    "subsections": []
  },
  {
    "id": "mat-5",
    "library": "material",
    "title": "创意",
    "intro": [
      {
        "text": "自然游戏、亲子游戏与动手绘画创意点子",
        "segments": [
          {
            "type": "text",
            "text": "自然游戏、亲子游戏与动手绘画创意点子"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "卫生巾·绘画",
        "url": "http://mp.weixin.qq.com/s/iVZ5k6ajrPzm2n3SwwgSjQ",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
        "rawText": "卫生巾·绘画",
        "segments": [
          {
            "type": "link",
            "text": "卫生巾·绘画",
            "url": "http://mp.weixin.qq.com/s/iVZ5k6ajrPzm2n3SwwgSjQ",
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
        "platform": "公众号",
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
        "name": "亲子游戏",
        "url": "http://mp.weixin.qq.com/s/yTHZwQgXME0Wq7AhZqCXOA",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
      },
      {
        "name": "玩·画",
        "url": "http://mp.weixin.qq.com/s/e7OxbC98FoHhtexXtKuaEA",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "几个游戏",
        "url": "http://mp.weixin.qq.com/s/DswPxUidSmgdUz3ZCnLc-A",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
      }
    ],
    "subsections": []
  },
  {
    "id": "mat-6",
    "library": "material",
    "title": "绘本",
    "intro": [
      {
        "text": "按生命、情绪、职业、低幼等主题整理的绘本推荐",
        "segments": [
          {
            "type": "text",
            "text": "按生命、情绪、职业、低幼等主题整理的绘本推荐"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "男孩的宇宙",
        "url": "http://mp.weixin.qq.com/s/07yBs21menuV7pQVsPuyUA",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "秋天",
        "url": "http://mp.weixin.qq.com/s/g8_5RhgP2DrFo5MmXByW2Q",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "《好好哭泣》",
        "url": "http://mp.weixin.qq.com/s/0_6UI5nkOaRqevNCJWn7uw",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
        "rawText": "死亡：《好好哭泣》",
        "segments": [
          {
            "type": "text",
            "text": "死亡："
          },
          {
            "type": "link",
            "text": "《好好哭泣》",
            "url": "http://mp.weixin.qq.com/s/0_6UI5nkOaRqevNCJWn7uw",
            "archiveUrl": null
          }
        ],
        "children": []
      },
      {
        "name": "低幼0-3岁",
        "url": "http://mp.weixin.qq.com/s/cZvQPB6UOhX0werHszHPew",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
        "rawText": "低幼0-3岁",
        "segments": [
          {
            "type": "link",
            "text": "低幼0-3岁",
            "url": "http://mp.weixin.qq.com/s/cZvQPB6UOhX0werHszHPew",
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
        "platform": "公众号",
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
        "name": "《当鸭子遇上死神》",
        "url": "http://mp.weixin.qq.com/mp/appmsg/show?__biz=MzA4MzMzMDcyOQ==&appmsgid=200083453&itemidx=2&sign=3ebe57003609a9d24a7c583da485394f&scene=2#wechat_redirect",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
        "rawText": "《当鸭子遇上死神》",
        "segments": [
          {
            "type": "link",
            "text": "《当鸭子遇上死神》",
            "url": "http://mp.weixin.qq.com/mp/appmsg/show?__biz=MzA4MzMzMDcyOQ==&appmsgid=200083453&itemidx=2&sign=3ebe57003609a9d24a7c583da485394f&scene=2#wechat_redirect",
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
    "title": "工具",
    "intro": [
      {
        "text": "教学卡片、网络素养与效率工具",
        "segments": [
          {
            "type": "text",
            "text": "教学卡片、网络素养与效率工具"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "超能力卡大合集",
        "url": "https://shimo.im/doc/CaM71NAjWJQjb9VH",
        "archiveUrl": null,
        "status": "listed",
        "platform": "石墨文档",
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
        "name": "“百度一下”就会搜索信息了？孩子需要知道更多搜索策略丨网络素养锦囊",
        "url": "http://mp.weixin.qq.com/s/neY9gQvQPut2YYdBOgx75g",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
        "name": "EXCEL",
        "url": "http://mp.weixin.qq.com/s/8WTUr0UftFmPMuP_-wyl0g",
        "archiveUrl": null,
        "status": "listed",
        "platform": "公众号",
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
    "title": "国内教育NGOs",
    "intro": [
      {
        "text": "1）内部链接可参 NGO and Education | AgencyList； 2）外部链接可参考 中国发展简报、搜狐公益频道、心平公益基金会、壹基金、南都公益基金、友成扶贫基金会、NPI公益组织发展中心等",
        "segments": [
          {
            "type": "text",
            "text": "1）内部链接可参 "
          },
          {
            "type": "link",
            "text": "NGO and Education",
            "url": "http://simple-education.org/w/NGO_and_Education",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/NGO_and_Education"
          },
          {
            "type": "text",
            "text": " | "
          },
          {
            "type": "link",
            "text": "AgencyList",
            "url": "http://simple-education.org/w/AgencyList",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/AgencyList"
          },
          {
            "type": "text",
            "text": "； 2）外部链接可参考 "
          },
          {
            "type": "link",
            "text": "中国发展简报",
            "url": "http://www.chinadevelopmentbrief.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chinadevelopmentbrief.org.cn/"
          },
          {
            "type": "text",
            "text": "、"
          },
          {
            "type": "link",
            "text": "搜狐公益频道",
            "url": "http://gongyi.sohu.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://gongyi.sohu.com/"
          },
          {
            "type": "text",
            "text": "、"
          },
          {
            "type": "link",
            "text": "心平公益基金会",
            "url": "http://www.xinping.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.xinping.org/"
          },
          {
            "type": "text",
            "text": "、"
          },
          {
            "type": "link",
            "text": "壹基金",
            "url": "http://www.onefoundation.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.onefoundation.cn/"
          },
          {
            "type": "text",
            "text": "、"
          },
          {
            "type": "link",
            "text": "南都公益基金",
            "url": "http://www.naradafoundation.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.naradafoundation.org/"
          },
          {
            "type": "text",
            "text": "、"
          },
          {
            "type": "link",
            "text": "友成扶贫基金会",
            "url": "http://www.youcheng.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.youcheng.org/"
          },
          {
            "type": "text",
            "text": "、"
          },
          {
            "type": "link",
            "text": "NPI公益组织发展中心",
            "url": "http://www.npi.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.npi.org.cn/"
          },
          {
            "type": "text",
            "text": "等"
          }
        ]
      }
    ],
    "items": [],
    "subsections": [
      {
        "id": "ngo-1-1",
        "title": "图书室项目",
        "intro": [],
        "items": [
          {
            "name": "中国滋根乡村教育与发展促进会",
            "url": "http://www.zigen.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.zigen.org.cn/",
            "status": "listed",
            "rawText": "中国滋根乡村教育与发展促进会 | 滋根基金会（爱的书库，班级阅读）",
            "segments": [
              {
                "type": "link",
                "text": "中国滋根乡村教育与发展促进会",
                "url": "http://www.zigen.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.zigen.org.cn/"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "滋根基金会",
                "url": "http://www.zigen.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.zigen.org/"
              },
              {
                "type": "text",
                "text": "（爱的书库，班级阅读）"
              }
            ],
            "children": []
          },
          {
            "name": "乡村教育促进会（OCEF）",
            "url": "http://www.ruralchina.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ruralchina.org/",
            "status": "listed",
            "rawText": "乡村教育促进会（OCEF）（图书室和阅读项目，综合实践课，关注课程和教学方法及乡村少儿文化研究）",
            "segments": [
              {
                "type": "link",
                "text": "乡村教育促进会（OCEF）",
                "url": "http://www.ruralchina.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ruralchina.org/"
              },
              {
                "type": "text",
                "text": "（图书室和阅读项目，综合实践课，关注课程和教学方法及乡村少儿文化研究）"
              }
            ],
            "children": []
          },
          {
            "name": "海外中国教育基金会（RCEF）",
            "url": "http://www.ocef.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ocef.org/",
            "status": "listed",
            "rawText": "海外中国教育基金会（RCEF）（图书馆，教师项目）",
            "segments": [
              {
                "type": "link",
                "text": "海外中国教育基金会（RCEF）",
                "url": "http://www.ocef.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ocef.org/"
              },
              {
                "type": "text",
                "text": "（图书馆，教师项目）"
              }
            ],
            "children": []
          },
          {
            "name": "青树教育基金会",
            "url": "http://www.evergreeneducation.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.evergreeneducation.org/",
            "status": "listed",
            "rawText": "青树教育基金会（图书馆）",
            "segments": [
              {
                "type": "link",
                "text": "青树教育基金会",
                "url": "http://www.evergreeneducation.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.evergreeneducation.org/"
              },
              {
                "type": "text",
                "text": "（图书馆）"
              }
            ],
            "children": []
          },
          {
            "name": "微笑图书室",
            "url": "http://www.smilinglibrary.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.smilinglibrary.org/",
            "status": "listed",
            "rawText": "微笑图书室",
            "segments": [
              {
                "type": "link",
                "text": "微笑图书室",
                "url": "http://www.smilinglibrary.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.smilinglibrary.org/"
              }
            ],
            "children": []
          },
          {
            "name": "梦想行动",
            "url": "http://www.dreamcorps.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.dreamcorps.org/",
            "status": "listed",
            "rawText": "梦想行动 （图书室，海外志愿者网络）",
            "segments": [
              {
                "type": "link",
                "text": "梦想行动",
                "url": "http://www.dreamcorps.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.dreamcorps.org/"
              },
              {
                "type": "text",
                "text": " （图书室，海外志愿者网络）"
              }
            ],
            "children": []
          },
          {
            "name": "立人乡村图书馆",
            "url": "http://www.xctsg.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.xctsg.org/",
            "status": "archived",
            "rawText": "立人乡村图书馆 | 李英强的立人教育札记 （已解散，图书室，公民教育）",
            "segments": [
              {
                "type": "link",
                "text": "立人乡村图书馆",
                "url": "http://www.xctsg.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.xctsg.org/"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "李英强的立人教育札记",
                "url": "http://blog.sina.com.cn/lirenjiaoyu",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/lirenjiaoyu"
              },
              {
                "type": "text",
                "text": " （已解散，图书室，公民教育）"
              }
            ],
            "children": []
          },
          {
            "name": "爱心传递慈善基金会（PLP）·蒲公英图书馆",
            "url": "http://passlove.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://passlove.org/",
            "status": "listed",
            "rawText": "爱心传递慈善基金会（PLP）·蒲公英图书馆 （图书馆，儿童绘本，海外志愿者网络）",
            "segments": [
              {
                "type": "link",
                "text": "爱心传递慈善基金会（PLP）·蒲公英图书馆",
                "url": "http://passlove.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://passlove.org/"
              },
              {
                "type": "text",
                "text": " （图书馆，儿童绘本，海外志愿者网络）"
              }
            ],
            "children": []
          },
          {
            "name": "健华图书馆",
            "url": "http://lib.nit.net.cn/jianhua/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://lib.nit.net.cn/jianhua/",
            "status": "listed",
            "rawText": "健华图书馆 （图书馆，海外捐助网络）",
            "segments": [
              {
                "type": "link",
                "text": "健华图书馆",
                "url": "http://lib.nit.net.cn/jianhua/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://lib.nit.net.cn/jianhua/"
              },
              {
                "type": "text",
                "text": " （图书馆，海外捐助网络）"
              }
            ],
            "children": []
          },
          {
            "name": "西雅图明日中华教育基金会",
            "url": "http://www.chinatomorrow.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chinatomorrow.org/",
            "status": "listed",
            "rawText": "西雅图明日中华教育基金会（乡村图书馆，教师培训，校舍援建）",
            "segments": [
              {
                "type": "link",
                "text": "西雅图明日中华教育基金会",
                "url": "http://www.chinatomorrow.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chinatomorrow.org/"
              },
              {
                "type": "text",
                "text": "（乡村图书馆，教师培训，校舍援建）"
              }
            ],
            "children": []
          },
          {
            "name": "格桑花西部助学",
            "url": "http://www.gesanghua.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.gesanghua.org/",
            "status": "listed",
            "rawText": "格桑花西部助学 （图书室，一对一资助平台）",
            "segments": [
              {
                "type": "link",
                "text": "格桑花西部助学",
                "url": "http://www.gesanghua.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.gesanghua.org/"
              },
              {
                "type": "text",
                "text": " （图书室，一对一资助平台）"
              }
            ],
            "children": []
          },
          {
            "name": "启明书社",
            "url": "http://www.sunriselibrary.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.sunriselibrary.org/",
            "status": "listed",
            "rawText": "启明书社",
            "segments": [
              {
                "type": "link",
                "text": "启明书社",
                "url": "http://www.sunriselibrary.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.sunriselibrary.org/"
              }
            ],
            "children": []
          },
          {
            "name": "真爱梦想基金会",
            "url": "http://www.adream.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.adream.org/",
            "status": "listed",
            "rawText": "真爱梦想基金会 （图书室，梦想课）",
            "segments": [
              {
                "type": "link",
                "text": "真爱梦想基金会",
                "url": "http://www.adream.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.adream.org/"
              },
              {
                "type": "text",
                "text": " （图书室，梦想课）"
              }
            ],
            "children": []
          },
          {
            "name": "麦田计划",
            "url": "http://www.mowo.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.mowo.cn/",
            "status": "listed",
            "rawText": "麦田计划 （图书馆，庞大的志愿者网络）",
            "segments": [
              {
                "type": "link",
                "text": "麦田计划",
                "url": "http://www.mowo.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.mowo.cn/"
              },
              {
                "type": "text",
                "text": " （图书馆，庞大的志愿者网络）"
              }
            ],
            "children": []
          },
          {
            "name": "乐助会",
            "url": "http://www.ahelp.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ahelp.cn/",
            "status": "listed",
            "rawText": "乐助会（乐助图书室）",
            "segments": [
              {
                "type": "link",
                "text": "乐助会",
                "url": "http://www.ahelp.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ahelp.cn/"
              },
              {
                "type": "text",
                "text": "（乐助图书室）"
              }
            ],
            "children": []
          },
          {
            "name": "广州小蜜蜂文化传播中心",
            "url": "http://www.littlebee.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.littlebee.org.cn/",
            "status": "listed",
            "rawText": "广州小蜜蜂文化传播中心 | 梁海光及其团队 （小蜜蜂图书馆，爱心中国行计划/支教，青年成长计划）",
            "segments": [
              {
                "type": "link",
                "text": "广州小蜜蜂文化传播中心",
                "url": "http://www.littlebee.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.littlebee.org.cn/"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "梁海光及其团队",
                "url": "http://www.littlebee.org.cn/index.php?option=com_content&view=article&id=64&Itemid=59",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.littlebee.org.cn/index.php?option=com_content&view=article&id=64&Itemid=59"
              },
              {
                "type": "text",
                "text": " （"
              },
              {
                "type": "link",
                "text": "小蜜蜂图书馆",
                "url": "http://www.littlebee.org.cn/index.php?option=com_content&view=article&id=61&Itemid=63",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.littlebee.org.cn/index.php?option=com_content&view=article&id=61&Itemid=63"
              },
              {
                "type": "text",
                "text": "，"
              },
              {
                "type": "link",
                "text": "爱心中国行计划/支教",
                "url": "http://www.littlebee.org.cn/index.php?option=com_content&view=article&id=60&Itemid=62",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.littlebee.org.cn/index.php?option=com_content&view=article&id=60&Itemid=62"
              },
              {
                "type": "text",
                "text": "，"
              },
              {
                "type": "link",
                "text": "青年成长计划",
                "url": "http://www.littlebee.org.cn/index.php?option=com_content&view=article&id=65&Itemid=64",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.littlebee.org.cn/index.php?option=com_content&view=article&id=65&Itemid=64"
              },
              {
                "type": "text",
                "text": "）"
              }
            ],
            "children": []
          },
          {
            "name": "担当者行动",
            "url": "http://www.dandang.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.dandang.org/",
            "status": "listed",
            "rawText": "担当者行动 （班级图书角）",
            "segments": [
              {
                "type": "link",
                "text": "担当者行动",
                "url": "http://www.dandang.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.dandang.org/"
              },
              {
                "type": "text",
                "text": " （班级图书角）"
              }
            ],
            "children": []
          },
          {
            "name": "纯山教育基金会",
            "url": "http://www.chunshan.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chunshan.org/",
            "status": "listed",
            "rawText": "纯山教育基金会（乡村图书馆，大学生资助）",
            "segments": [
              {
                "type": "link",
                "text": "纯山教育基金会",
                "url": "http://www.chunshan.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chunshan.org/"
              },
              {
                "type": "text",
                "text": "（乡村图书馆，大学生资助）"
              }
            ],
            "children": []
          },
          {
            "name": "华益助弱服务中心",
            "url": "http://www.huayicn.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.huayicn.org/",
            "status": "listed",
            "rawText": "华益助弱服务中心 （图书室，自主管理）",
            "segments": [
              {
                "type": "link",
                "text": "华益助弱服务中心",
                "url": "http://www.huayicn.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.huayicn.org/"
              },
              {
                "type": "text",
                "text": " （图书室，自主管理）"
              }
            ],
            "children": []
          },
          {
            "name": "农家女文化发展中心",
            "url": "http://www.nongjianv.org/web/Html/njnshsh/index.html",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.nongjianv.org/web/Html/njnshsh/index.html",
            "status": "listed",
            "rawText": "农家女文化发展中心 （农家女书社）",
            "segments": [
              {
                "type": "link",
                "text": "农家女文化发展中心",
                "url": "http://www.nongjianv.org/web/Html/njnshsh/index.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.nongjianv.org/web/Html/njnshsh/index.html"
              },
              {
                "type": "text",
                "text": " （农家女书社）"
              }
            ],
            "children": []
          },
          {
            "name": "北京桂馨慈善基金会",
            "url": "http://www.greenandshine.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.greenandshine.org/",
            "status": "listed",
            "rawText": "北京桂馨慈善基金会 （乡村图书室，乡村科学课教师培训，桂馨之桥奖学金）",
            "segments": [
              {
                "type": "link",
                "text": "北京桂馨慈善基金会",
                "url": "http://www.greenandshine.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.greenandshine.org/"
              },
              {
                "type": "text",
                "text": " （乡村图书室，乡村科学课教师培训，桂馨之桥奖学金）"
              }
            ],
            "children": []
          },
          {
            "name": "一书一时代",
            "url": "http://www.library-project.org/zhongwen/about_us.html",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.library-project.org/zhongwen/about_us.html",
            "status": "listed",
            "rawText": "一书一时代（06年汤姆创建，支持中国和越南的图书馆项目）",
            "segments": [
              {
                "type": "link",
                "text": "一书一时代",
                "url": "http://www.library-project.org/zhongwen/about_us.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.library-project.org/zhongwen/about_us.html"
              },
              {
                "type": "text",
                "text": "（06年汤姆创建，支持中国和越南的图书馆项目）"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-2",
        "title": "图书室支持组织",
        "intro": [],
        "items": [
          {
            "name": "棒棒糖儿童阅读导航",
            "url": "http://blog.sina.com.cn/51duorg",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/51duorg",
            "status": "listed",
            "rawText": "棒棒糖儿童阅读导航",
            "segments": [
              {
                "type": "link",
                "text": "棒棒糖儿童阅读导航",
                "url": "http://blog.sina.com.cn/51duorg",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/51duorg"
              }
            ],
            "children": []
          },
          {
            "name": "天下溪教育文化发展中心",
            "url": "http://www.brooks.ngo.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.brooks.ngo.cn/",
            "status": "listed",
            "rawText": "天下溪教育文化发展中心（公益图书采购）",
            "segments": [
              {
                "type": "link",
                "text": "天下溪教育文化发展中心",
                "url": "http://www.brooks.ngo.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.brooks.ngo.cn/"
              },
              {
                "type": "text",
                "text": "（公益图书采购）"
              }
            ],
            "children": []
          },
          {
            "name": "快乐阅读咨询",
            "url": "http://t.sina.com.cn/kuaileyuedu",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://t.sina.com.cn/kuaileyuedu",
            "status": "listed",
            "rawText": "快乐阅读咨询 （建馆咨询，地方助学委员会）",
            "segments": [
              {
                "type": "link",
                "text": "快乐阅读咨询",
                "url": "http://t.sina.com.cn/kuaileyuedu",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://t.sina.com.cn/kuaileyuedu"
              },
              {
                "type": "text",
                "text": " （建馆咨询，地方助学委员会）"
              }
            ],
            "children": []
          },
          {
            "name": "一公斤捐书网",
            "url": "http://1kgbook.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://1kgbook.org/",
            "status": "archived",
            "rawText": "一公斤捐书网 （图书管理软件，已挂起）",
            "segments": [
              {
                "type": "link",
                "text": "一公斤捐书网",
                "url": "http://1kgbook.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://1kgbook.org/"
              },
              {
                "type": "text",
                "text": " （图书管理软件，已挂起）"
              }
            ],
            "children": []
          },
          {
            "name": "多背一公斤",
            "url": "http://1kg.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://1kg.org/",
            "status": "listed",
            "rawText": "多背一公斤 | 爱聚 | 盒子工厂（乡村学校信息，信息平台，一公斤盒子）",
            "segments": [
              {
                "type": "link",
                "text": "多背一公斤",
                "url": "http://1kg.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://1kg.org/"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "爱聚",
                "url": "http://igeey.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://igeey.com/"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "盒子工厂",
                "url": "http://bigboxfactory.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://bigboxfactory.com/"
              },
              {
                "type": "text",
                "text": "（乡村学校信息，信息平台，一公斤盒子）"
              }
            ],
            "children": []
          },
          {
            "name": "数字阅读导航",
            "url": "http://ereading.bookdao.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://ereading.bookdao.com/",
            "status": "listed",
            "rawText": "数字阅读导航（via百道网，商业公司）",
            "segments": [
              {
                "type": "link",
                "text": "数字阅读导航",
                "url": "http://ereading.bookdao.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://ereading.bookdao.com/"
              },
              {
                "type": "text",
                "text": "（via百道网，商业公司）"
              }
            ],
            "children": [],
            "groupTag": "附"
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-3",
        "title": "支教组织",
        "intro": [],
        "items": [
          {
            "name": "北京益微青年公益发展中心",
            "url": "http://www.yiweiqingnian.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.yiweiqingnian.org/",
            "status": "listed",
            "rawText": "北京益微青年公益发展中心（支教组织培训）",
            "segments": [
              {
                "type": "link",
                "text": "北京益微青年公益发展中心",
                "url": "http://www.yiweiqingnian.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.yiweiqingnian.org/"
              },
              {
                "type": "text",
                "text": "（支教组织培训）"
              }
            ],
            "children": []
          },
          {
            "name": "PEER毅恒挚友",
            "url": "http://www.peerchina.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.peerchina.org/",
            "status": "listed",
            "rawText": "PEER毅恒挚友",
            "segments": [
              {
                "type": "link",
                "text": "PEER毅恒挚友",
                "url": "http://www.peerchina.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.peerchina.org/"
              }
            ],
            "children": []
          },
          {
            "name": "我们的自由天空",
            "url": "http://www.ourfreesky.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ourfreesky.org/",
            "status": "listed",
            "rawText": "我们的自由天空（支教，图书室）",
            "segments": [
              {
                "type": "link",
                "text": "我们的自由天空",
                "url": "http://www.ourfreesky.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ourfreesky.org/"
              },
              {
                "type": "text",
                "text": "（支教，图书室）"
              }
            ],
            "children": []
          },
          {
            "name": "为中国而教",
            "url": "http://www.21tfc.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.21tfc.org/",
            "status": "listed",
            "rawText": "为中国而教|豆瓣小组（支教，平民教育）",
            "segments": [
              {
                "type": "link",
                "text": "为中国而教",
                "url": "http://www.21tfc.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.21tfc.org/"
              },
              {
                "type": "text",
                "text": "|"
              },
              {
                "type": "link",
                "text": "豆瓣小组",
                "url": "https://www.douban.com/group/249043/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/https://www.douban.com/group/249043/"
              },
              {
                "type": "text",
                "text": "（支教，平民教育）"
              }
            ],
            "children": []
          },
          {
            "name": "美丽中国",
            "url": "http://www.meilizhongguo.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.meilizhongguo.org/",
            "status": "listed",
            "rawText": "美丽中国（支教，精英教育）",
            "segments": [
              {
                "type": "link",
                "text": "美丽中国",
                "url": "http://www.meilizhongguo.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.meilizhongguo.org/"
              },
              {
                "type": "text",
                "text": "（支教，精英教育）"
              }
            ],
            "children": []
          },
          {
            "name": "灯塔计划",
            "url": "http://www.lighthouse.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.lighthouse.org.cn/",
            "status": "listed",
            "rawText": "灯塔计划（短期支教，夏令营课程）",
            "segments": [
              {
                "type": "link",
                "text": "灯塔计划",
                "url": "http://www.lighthouse.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.lighthouse.org.cn/"
              },
              {
                "type": "text",
                "text": "（短期支教，夏令营课程）"
              }
            ],
            "children": []
          },
          {
            "name": "PEER挚友计划",
            "url": "http://www.peerchina.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.peerchina.org/",
            "status": "listed",
            "rawText": "PEER挚友计划（短期支教）",
            "segments": [
              {
                "type": "link",
                "text": "PEER挚友计划",
                "url": "http://www.peerchina.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.peerchina.org/"
              },
              {
                "type": "text",
                "text": "（短期支教）"
              }
            ],
            "children": []
          },
          {
            "name": "贵州人公益行动网络",
            "url": "http://www.guizhouren.net/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.guizhouren.net/",
            "status": "listed",
            "rawText": "贵州人公益行动网络（支教，图书室，助学）",
            "segments": [
              {
                "type": "link",
                "text": "贵州人公益行动网络",
                "url": "http://www.guizhouren.net/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.guizhouren.net/"
              },
              {
                "type": "text",
                "text": "（支教，图书室，助学）"
              }
            ],
            "children": []
          },
          {
            "name": "另一个美丽的世界",
            "url": "http://www.abworld.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.abworld.org.cn/",
            "status": "listed",
            "rawText": "另一个美丽的世界（外教接力课，一对一助学：“看得见的助学”，夏令营）",
            "segments": [
              {
                "type": "link",
                "text": "另一个美丽的世界",
                "url": "http://www.abworld.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.abworld.org.cn/"
              },
              {
                "type": "text",
                "text": "（外教接力课，一对一助学：“看得见的助学”，夏令营）"
              }
            ],
            "children": []
          },
          {
            "name": "传递童年教育促进会",
            "url": "http://www.transmitchildhood.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.transmitchildhood.org/",
            "status": "listed",
            "rawText": "传递童年教育促进会（大学生支教，网络教室）",
            "segments": [
              {
                "type": "link",
                "text": "传递童年教育促进会",
                "url": "http://www.transmitchildhood.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.transmitchildhood.org/"
              },
              {
                "type": "text",
                "text": "（大学生支教，网络教室）"
              }
            ],
            "children": []
          },
          {
            "name": "另参大学生支教",
            "url": "http://simple-education.org/w/Supporting_Education",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/Supporting_Education",
            "status": "listed",
            "rawText": "另参大学生支教",
            "segments": [
              {
                "type": "text",
                "text": "另参"
              },
              {
                "type": "link",
                "text": "大学生支教",
                "url": "http://simple-education.org/w/Supporting_Education",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/Supporting_Education"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-4",
        "title": "助学金/奖学金项目",
        "intro": [],
        "items": [
          {
            "name": "希望之光",
            "url": "http://www.lohcn.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.lohcn.org/",
            "status": "listed",
            "rawText": "希望之光",
            "segments": [
              {
                "type": "link",
                "text": "希望之光",
                "url": "http://www.lohcn.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.lohcn.org/"
              }
            ],
            "children": []
          },
          {
            "name": "心守家园",
            "url": "http://www.you2v.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.you2v.com/",
            "status": "listed",
            "rawText": "心守家园",
            "segments": [
              {
                "type": "link",
                "text": "心守家园",
                "url": "http://www.you2v.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.you2v.com/"
              }
            ],
            "children": []
          },
          {
            "name": "守望志愿团体",
            "url": "http://www.tohope.net/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.tohope.net/",
            "status": "listed",
            "rawText": "守望志愿团体（留英学生发起，ToHope奖学金，一对一资助，课外书计划）",
            "segments": [
              {
                "type": "link",
                "text": "守望志愿团体",
                "url": "http://www.tohope.net/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.tohope.net/"
              },
              {
                "type": "text",
                "text": "（留英学生发起，ToHope奖学金，一对一资助，课外书计划）"
              }
            ],
            "children": []
          },
          {
            "name": "百溪助学网",
            "url": "http://www.baixi.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.baixi.org/",
            "status": "listed",
            "rawText": "百溪助学网（助学金：一对一资助、团体认捐，助教金）",
            "segments": [
              {
                "type": "link",
                "text": "百溪助学网",
                "url": "http://www.baixi.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.baixi.org/"
              },
              {
                "type": "text",
                "text": "（助学金：一对一资助、团体认捐，助教金）"
              }
            ],
            "children": []
          },
          {
            "name": "华中师大·圣兵爱心社",
            "url": "http://shengbing.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://shengbing.org/",
            "status": "listed",
            "rawText": "华中师大·圣兵爱心社（大学生送报、义卖、废品回收和联合资助）",
            "segments": [
              {
                "type": "link",
                "text": "华中师大·圣兵爱心社",
                "url": "http://shengbing.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://shengbing.org/"
              },
              {
                "type": "text",
                "text": "（大学生送报、义卖、废品回收和联合资助）"
              }
            ],
            "children": []
          },
          {
            "name": "壹个村小",
            "url": "http://www.one-school.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.one-school.org/",
            "status": "listed",
            "rawText": "壹个村小 （一对一资助、图书室、支教）",
            "segments": [
              {
                "type": "link",
                "text": "壹个村小",
                "url": "http://www.one-school.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.one-school.org/"
              },
              {
                "type": "text",
                "text": " （一对一资助、图书室、支教）"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-5",
        "title": "教师培训",
        "intro": [],
        "items": [
          {
            "name": "活知识立群社",
            "url": "http://www.likecom.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.likecom.org/",
            "status": "listed",
            "rawText": "活知识立群社（四川灾区教师培训）",
            "segments": [
              {
                "type": "link",
                "text": "活知识立群社",
                "url": "http://www.likecom.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.likecom.org/"
              },
              {
                "type": "text",
                "text": "（四川灾区教师培训）"
              }
            ],
            "children": []
          },
          {
            "name": "北京泓德中育文化发展中心",
            "url": "http://www.hdzy.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.hdzy.org/",
            "status": "listed",
            "rawText": "北京泓德中育文化发展中心（西部少数民族地区教师培训）",
            "segments": [
              {
                "type": "link",
                "text": "北京泓德中育文化发展中心",
                "url": "http://www.hdzy.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.hdzy.org/"
              },
              {
                "type": "text",
                "text": "（西部少数民族地区教师培训）"
              }
            ],
            "children": []
          },
          {
            "name": "崔永元公益基金",
            "url": "http://www.xiaocui.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.xiaocui.org/",
            "status": "listed",
            "rawText": "崔永元公益基金（乡村教师培训）",
            "segments": [
              {
                "type": "link",
                "text": "崔永元公益基金",
                "url": "http://www.xiaocui.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.xiaocui.org/"
              },
              {
                "type": "text",
                "text": "（乡村教师培训）"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-6",
        "title": "流动儿童项目",
        "intro": [],
        "items": [
          {
            "name": "四环游戏小组",
            "url": "http://blog.sina.com.cn/mysihuan",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/mysihuan",
            "status": "listed",
            "rawText": "四环游戏小组（妈妈老师，社区托幼）",
            "segments": [
              {
                "type": "link",
                "text": "四环游戏小组",
                "url": "http://blog.sina.com.cn/mysihuan",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/mysihuan"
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
            "rawText": "北京农民之子文化发展中心（网站挂掉了）/培田社工 |（自然教育项目-燕山学堂，流动儿童教育项目-教师之家，社区教育项目-半塔社区学习中心和学习圈文化，生态教育项目-半塔市民园艺学校，青年项目-培田计划）",
            "segments": [
              {
                "type": "link",
                "text": "北京农民之子文化发展中心",
                "url": "http://www.bjnmzz.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.bjnmzz.org/"
              },
              {
                "type": "text",
                "text": "（网站挂掉了）/培田社工 |（自然教育项目-燕山学堂，流动儿童教育项目-教师之家，社区教育项目-半塔社区学习中心和学习圈文化，生态教育项目-半塔市民园艺学校，青年项目-培田计划）"
              }
            ],
            "children": []
          },
          {
            "name": "工友之家",
            "url": "http://weibo.com/tongxinxuexiao",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://weibo.com/tongxinxuexiao",
            "status": "listed",
            "rawText": "工友之家（同心学校，同心童子军）",
            "segments": [
              {
                "type": "link",
                "text": "工友之家",
                "url": "http://weibo.com/tongxinxuexiao",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://weibo.com/tongxinxuexiao"
              },
              {
                "type": "text",
                "text": "（同心学校，同心童子军）"
              }
            ],
            "children": []
          },
          {
            "name": "新公民计划",
            "url": "http://www.xingongmin.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.xingongmin.org.cn/",
            "status": "archived",
            "rawText": "新公民计划（园丁奖-已挂，微澜计划）",
            "segments": [
              {
                "type": "link",
                "text": "新公民计划",
                "url": "http://www.xingongmin.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.xingongmin.org.cn/"
              },
              {
                "type": "text",
                "text": "（园丁奖-已挂，微澜计划）"
              }
            ],
            "children": []
          },
          {
            "name": "打工之友",
            "url": "http://www.dgzd.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.dgzd.org.cn/",
            "status": "archived",
            "rawText": "打工之友 / 打工子弟学校 （民办学校，已挂）",
            "segments": [
              {
                "type": "link",
                "text": "打工之友",
                "url": "http://www.dgzd.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.dgzd.org.cn/"
              },
              {
                "type": "text",
                "text": " / 打工子弟学校 （民办学校，已挂）"
              }
            ],
            "children": []
          },
          {
            "name": "活力社区",
            "url": "http://www.vcommunities.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.vcommunities.org/",
            "status": "listed",
            "rawText": "活力社区（活力亲子园，活力学堂）",
            "segments": [
              {
                "type": "link",
                "text": "活力社区",
                "url": "http://www.vcommunities.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.vcommunities.org/"
              },
              {
                "type": "text",
                "text": "（活力亲子园，活力学堂）"
              }
            ],
            "children": []
          },
          {
            "name": "科蚪实务学堂",
            "url": "",
            "archiveUrl": null,
            "status": "listed",
            "rawText": "科蚪实务学堂（打工子弟职业教育探索项目）（创办人欧阳艳琴等）",
            "segments": [
              {
                "type": "text",
                "text": "科蚪实务学堂（打工子弟职业教育探索项目）（创办人欧阳艳琴等）"
              }
            ],
            "children": []
          },
          {
            "name": "常青藤社会工作服务中心",
            "url": "http://www.evergreen.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.evergreen.org.cn/",
            "status": "listed",
            "rawText": "常青藤社会工作服务中心/常青藤可持续发展研究所（创办人林岳，在城长生活馆、小木屋成长营、校外艺术教育、国际交流平台）",
            "segments": [
              {
                "type": "link",
                "text": "常青藤社会工作服务中心",
                "url": "http://www.evergreen.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.evergreen.org.cn/"
              },
              {
                "type": "text",
                "text": "/常青藤可持续发展研究所（创办人林岳，在城长生活馆、小木屋成长营、校外艺术教育、国际交流平台）"
              }
            ],
            "children": []
          },
          {
            "name": "上海久牵志愿者服务社",
            "url": "http://www.jiuqian.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.jiuqian.org/",
            "status": "listed",
            "rawText": "上海久牵志愿者服务社（创办人张轶超，特色课程：音乐艺术、人文阅读，特色活动：家乡拼图、回乡之旅、小小园丁）",
            "segments": [
              {
                "type": "link",
                "text": "上海久牵志愿者服务社",
                "url": "http://www.jiuqian.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.jiuqian.org/"
              },
              {
                "type": "text",
                "text": "（创办人张轶超，特色课程：音乐艺术、人文阅读，特色活动：家乡拼图、回乡之旅、小小园丁）"
              }
            ],
            "children": []
          },
          {
            "name": "广州青草青少年成长服务中心",
            "url": "",
            "archiveUrl": null,
            "status": "listed",
            "rawText": "广州青草青少年成长服务中心（公众号：青草公益团队）",
            "segments": [
              {
                "type": "text",
                "text": "广州青草青少年成长服务中心（公众号：青草公益团队）"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-7",
        "title": "留守儿童项目",
        "intro": [],
        "items": [
          {
            "name": "北京歌路营教育咨询中心",
            "url": "http://www.growinghome.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.growinghome.org.cn/",
            "status": "listed",
            "rawText": "北京歌路营教育咨询中心 | 新浪博客 （住校生睡前故事项目“一千零一夜”故事）",
            "segments": [
              {
                "type": "link",
                "text": "北京歌路营教育咨询中心",
                "url": "http://www.growinghome.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.growinghome.org.cn/"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "新浪博客",
                "url": "http://blog.sina.com.cn/growinghome",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/growinghome"
              },
              {
                "type": "text",
                "text": " （住校生睡前故事项目“一千零一夜”故事）"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-8",
        "title": "特殊教育/全纳教育项目",
        "intro": [],
        "items": [
          {
            "name": "北京乐朗乐读教育培训中心",
            "url": "http://www.123langlang.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.123langlang.com/",
            "status": "listed",
            "rawText": "北京乐朗乐读教育培训中心（读写困难）",
            "segments": [
              {
                "type": "link",
                "text": "北京乐朗乐读教育培训中心",
                "url": "http://www.123langlang.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.123langlang.com/"
              },
              {
                "type": "text",
                "text": "（读写困难）"
              }
            ],
            "children": []
          },
          {
            "name": "北京星星雨教育研究所",
            "url": "http://www.guduzh.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.guduzh.org.cn/",
            "status": "listed",
            "rawText": "北京星星雨教育研究所（孤独症、自闭症，创办于1993年）",
            "segments": [
              {
                "type": "link",
                "text": "北京星星雨教育研究所",
                "url": "http://www.guduzh.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.guduzh.org.cn/"
              },
              {
                "type": "text",
                "text": "（孤独症、自闭症，创办于1993年）"
              }
            ],
            "children": []
          },
          {
            "name": "北京市盲人学校",
            "url": "http://mrxx.bjedu.gov.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://mrxx.bjedu.gov.cn/",
            "status": "listed",
            "rawText": "北京市盲人学校（建于1874年，北京市唯一一所盲人学校）",
            "segments": [
              {
                "type": "link",
                "text": "北京市盲人学校",
                "url": "http://mrxx.bjedu.gov.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://mrxx.bjedu.gov.cn/"
              },
              {
                "type": "text",
                "text": "（建于1874年，北京市唯一一所盲人学校）"
              }
            ],
            "children": []
          },
          {
            "name": "西藏盲童学校",
            "url": "http://blog.sina.com.cn/xizangmangtong",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/xizangmangtong",
            "status": "listed",
            "rawText": "西藏盲童学校 | 豆瓣小组 | 图片 （德国盲人姑娘萨布瑞亚和丈夫保罗于1999年创办，拉萨唯一一所盲童学校）",
            "segments": [
              {
                "type": "link",
                "text": "西藏盲童学校",
                "url": "http://blog.sina.com.cn/xizangmangtong",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/xizangmangtong"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "豆瓣小组",
                "url": "http://www.douban.com/group/Sabriye/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.douban.com/group/Sabriye/"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "图片",
                "url": "http://blog.sina.com.cn/s/blog_5caed31f0100arou.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/s/blog_5caed31f0100arou.html"
              },
              {
                "type": "text",
                "text": " （德国盲人姑娘萨布瑞亚和丈夫保罗于1999年创办，拉萨唯一一所盲童学校）"
              }
            ],
            "children": []
          },
          {
            "name": "中国金钥匙视障教育研究中心",
            "url": "http://www.goldenkey.org.cn/cn/Intro/knowus_cn.html",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.goldenkey.org.cn/cn/Intro/knowus_cn.html",
            "status": "listed",
            "rawText": "中国金钥匙视障教育研究中心（全纳教育） | 金钥匙工程的基本理论和设计思想 | 金钥匙的创办人",
            "segments": [
              {
                "type": "link",
                "text": "中国金钥匙视障教育研究中心",
                "url": "http://www.goldenkey.org.cn/cn/Intro/knowus_cn.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.goldenkey.org.cn/cn/Intro/knowus_cn.html"
              },
              {
                "type": "text",
                "text": "（全纳教育） | "
              },
              {
                "type": "link",
                "text": "金钥匙工程的基本理论和设计思想",
                "url": "http://www.goldenkey.org.cn/cn/Intro/theory_cn.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.goldenkey.org.cn/cn/Intro/theory_cn.html"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "金钥匙的创办人",
                "url": "http://www.goldenkey.org.cn/cn/Intro/founder_cn.html#3",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.goldenkey.org.cn/cn/Intro/founder_cn.html#3"
              }
            ],
            "children": []
          },
          {
            "name": "北京培奇全纳教育",
            "url": "http://blog.sina.com.cn/peiqiquanna",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/peiqiquanna",
            "status": "listed",
            "rawText": "北京培奇全纳教育 | 培奇幼儿园 | 创办人王书荃_百度百科（早教专家，中央教科所研究员）",
            "segments": [
              {
                "type": "link",
                "text": "北京培奇全纳教育",
                "url": "http://blog.sina.com.cn/peiqiquanna",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/peiqiquanna"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "培奇幼儿园",
                "url": "http://blog.sina.com.cn/peiqiyoueryuan",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/peiqiyoueryuan"
              },
              {
                "type": "text",
                "text": " | 创办人"
              },
              {
                "type": "link",
                "text": "王书荃_百度百科",
                "url": "http://baike.baidu.com/view/3111782.htm",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://baike.baidu.com/view/3111782.htm"
              },
              {
                "type": "text",
                "text": "（早教专家，中央教科所研究员）"
              }
            ],
            "children": [
              {
                "name": "全纳教育_百度百科",
                "url": "http://baike.baidu.com/view/1501701.htm",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://baike.baidu.com/view/1501701.htm",
                "status": "listed",
                "rawText": "全纳教育_百度百科——简单说，就是主张将各种类型的儿童都纳入普通学校，共同接受普通教育，促进学生参与学习和活动的积极性，减少和避免被排斥的状况",
                "segments": [
                  {
                    "type": "link",
                    "text": "全纳教育_百度百科",
                    "url": "http://baike.baidu.com/view/1501701.htm",
                    "archiveUrl": "https://web.archive.org/web/20240616053520/http://baike.baidu.com/view/1501701.htm"
                  },
                  {
                    "type": "text",
                    "text": "——简单说，就是主张将各种类型的儿童都纳入普通学校，共同接受普通教育，促进学生参与学习和活动的积极性，减少和避免被排斥的状况"
                  }
                ],
                "children": []
              },
              {
                "name": "全纳教育：打破智障儿教育的围墙",
                "url": "http://www.people.com.cn/GB/kejiao/230/3688/3706/20010409/436380.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.people.com.cn/GB/kejiao/230/3688/3706/20010409/436380.html",
                "status": "listed",
                "rawText": "全纳教育：打破智障儿教育的围墙（中青报，2001年）",
                "segments": [
                  {
                    "type": "link",
                    "text": "全纳教育：打破智障儿教育的围墙",
                    "url": "http://www.people.com.cn/GB/kejiao/230/3688/3706/20010409/436380.html",
                    "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.people.com.cn/GB/kejiao/230/3688/3706/20010409/436380.html"
                  },
                  {
                    "type": "text",
                    "text": "（中青报，2001年）"
                  }
                ],
                "children": []
              },
              {
                "name": "北京儿童差异化教育正式引入昆明",
                "url": "http://www.chinanews.com/edu/news/2010/05-21/2298202.shtml",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chinanews.com/edu/news/2010/05-21/2298202.shtml",
                "status": "listed",
                "rawText": "北京儿童差异化教育正式引入昆明（中国新闻网，2010年）",
                "segments": [
                  {
                    "type": "link",
                    "text": "北京儿童差异化教育正式引入昆明",
                    "url": "http://www.chinanews.com/edu/news/2010/05-21/2298202.shtml",
                    "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chinanews.com/edu/news/2010/05-21/2298202.shtml"
                  },
                  {
                    "type": "text",
                    "text": "（中国新闻网，2010年）"
                  }
                ],
                "children": []
              }
            ]
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-9",
        "title": "孤残、流浪、特殊病等儿童教育项目",
        "intro": [],
        "items": [
          {
            "name": "北京光爱学校",
            "url": "http://www.bjgaxx.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.bjgaxx.cn/",
            "status": "listed",
            "rawText": "北京光爱学校 | 学校简介 | 办学模式 | 志愿者文明公约（流浪孤残贫困失学儿童，免费寄宿制，心理艺术文化素质教育，由paula推荐）",
            "segments": [
              {
                "type": "link",
                "text": "北京光爱学校",
                "url": "http://www.bjgaxx.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.bjgaxx.cn/"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "学校简介",
                "url": "http://www.bjgaxx.cn/news_detail.asp?id=156",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.bjgaxx.cn/news_detail.asp?id=156"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "办学模式",
                "url": "http://www.bjgaxx.cn/news_detail.asp?id=11",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.bjgaxx.cn/news_detail.asp?id=11"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "志愿者文明公约",
                "url": "http://www.bjgaxx.cn/news_detail.asp?id=143",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.bjgaxx.cn/news_detail.asp?id=143"
              },
              {
                "type": "text",
                "text": "（流浪孤残贫困失学儿童，免费寄宿制，心理艺术文化素质教育，由paula推荐）"
              }
            ],
            "children": []
          },
          {
            "name": "丽江人子生活馆",
            "url": "http://sonofman.blog.sohu.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://sonofman.blog.sohu.com/",
            "status": "listed",
            "rawText": "丽江人子生活馆（流浪儿童，成人伴读）",
            "segments": [
              {
                "type": "link",
                "text": "丽江人子生活馆",
                "url": "http://sonofman.blog.sohu.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://sonofman.blog.sohu.com/"
              },
              {
                "type": "text",
                "text": "（流浪儿童，成人伴读）"
              }
            ],
            "children": []
          },
          {
            "name": "半边天基金会",
            "url": "http://www.halfthesky.org/sc/index.php",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.halfthesky.org/sc/index.php",
            "status": "listed",
            "rawText": "半边天基金会（孤儿院，春晖承办）",
            "segments": [
              {
                "type": "link",
                "text": "半边天基金会",
                "url": "http://www.halfthesky.org/sc/index.php",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.halfthesky.org/sc/index.php"
              },
              {
                "type": "text",
                "text": "（孤儿院，春晖承办）"
              }
            ],
            "children": []
          },
          {
            "name": "太阳村",
            "url": "http://www.sunvillage.com.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.sunvillage.com.cn/",
            "status": "listed",
            "rawText": "太阳村（服刑人员子女教育项目）",
            "segments": [
              {
                "type": "link",
                "text": "太阳村",
                "url": "http://www.sunvillage.com.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.sunvillage.com.cn/"
              },
              {
                "type": "text",
                "text": "（服刑人员子女教育项目）"
              }
            ],
            "children": []
          },
          {
            "name": "瓷娃娃",
            "url": "http://blog.sina.com.cn/chinadollscn",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/chinadollscn",
            "status": "listed",
            "rawText": "瓷娃娃（脆骨病人家庭小型互助网络）",
            "segments": [
              {
                "type": "link",
                "text": "瓷娃娃",
                "url": "http://blog.sina.com.cn/chinadollscn",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/chinadollscn"
              },
              {
                "type": "text",
                "text": "（脆骨病人家庭小型互助网络）"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-10",
        "title": "少数民族教育",
        "intro": [],
        "items": [
          {
            "name": "青海吉美坚赞福利学校",
            "url": "http://www.nppcn.com/topic/fulixx/jingcai.html",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.nppcn.com/topic/fulixx/jingcai.html",
            "status": "listed",
            "rawText": "青海吉美坚赞福利学校| NPP对该项目的介绍（为牧童和年轻僧人提供特色教育，4年小学+ 2年初中）",
            "segments": [
              {
                "type": "link",
                "text": "青海吉美坚赞福利学校",
                "url": "http://www.nppcn.com/topic/fulixx/jingcai.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.nppcn.com/topic/fulixx/jingcai.html"
              },
              {
                "type": "text",
                "text": "| "
              },
              {
                "type": "link",
                "text": "NPP对该项目的介绍",
                "url": "http://www.nppfoundation.org/html/item/object02.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.nppfoundation.org/html/item/object02.html"
              },
              {
                "type": "text",
                "text": "（为牧童和年轻僧人提供特色教育，4年小学+ 2年初中）"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-11",
        "title": "职业学校",
        "intro": [],
        "items": [
          {
            "name": "富平学校",
            "url": "http://www.fdi.ngo.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.fdi.ngo.cn/",
            "status": "listed",
            "rawText": "富平学校（家政）",
            "segments": [
              {
                "type": "link",
                "text": "富平学校",
                "url": "http://www.fdi.ngo.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.fdi.ngo.cn/"
              },
              {
                "type": "text",
                "text": "（家政）"
              }
            ],
            "children": []
          },
          {
            "name": "百年职校",
            "url": "http://www.bnvs.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.bnvs.cn/",
            "status": "listed",
            "rawText": "百年职校",
            "segments": [
              {
                "type": "link",
                "text": "百年职校",
                "url": "http://www.bnvs.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.bnvs.cn/"
              }
            ],
            "children": []
          },
          {
            "name": "浙江省义乌工商职业技术学院",
            "url": "http://www.baidu.com/link?url=inoNGJqjJ4zBBpC8yDF8xDh8vibi4E69SmUBra",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.baidu.com/link?url=inoNGJqjJ4zBBpC8yDF8xDh8vibi4E69SmUBra",
            "status": "listed",
            "rawText": "浙江省义乌工商职业技术学院 | 知乎讨论：如何看待浙江义乌工商职业技术学院这样的“淘宝大学”？",
            "segments": [
              {
                "type": "link",
                "text": "浙江省义乌工商职业技术学院",
                "url": "http://www.baidu.com/link?url=inoNGJqjJ4zBBpC8yDF8xDh8vibi4E69SmUBra",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.baidu.com/link?url=inoNGJqjJ4zBBpC8yDF8xDh8vibi4E69SmUBra"
              },
              {
                "type": "text",
                "text": " | 知乎讨论："
              },
              {
                "type": "link",
                "text": "如何看待浙江义乌工商职业技术学院这样的“淘宝大学”？",
                "url": "http://www.zhihu.com/question/19893599",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.zhihu.com/question/19893599"
              }
            ],
            "children": []
          },
          {
            "name": "工人大学",
            "url": "",
            "archiveUrl": null,
            "status": "listed",
            "rawText": "工人大学",
            "segments": [
              {
                "type": "text",
                "text": "工人大学"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-12",
        "title": "培优项目",
        "intro": [],
        "items": [
          {
            "name": "国华纪念中学",
            "url": "http://www.sdgh.net/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.sdgh.net/",
            "status": "listed",
            "rawText": "国华纪念中学（via碧桂园）——为了扶助家境贫困、勤奋向上、素质超群的优秀学生，顺德人慷慨解囊，投入巨资创办一所全新的精英学校——顺德市国华纪念中学，面向全国招收品学兼优的贫困学生，免费为他们提供良好的教育，把他们培养成为对人生哲理、社会发展、世界未来有深刻理解的人才精英，成为国家的栋梁",
            "segments": [
              {
                "type": "link",
                "text": "国华纪念中学",
                "url": "http://www.sdgh.net/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.sdgh.net/"
              },
              {
                "type": "text",
                "text": "（via碧桂园）——为了扶助家境贫困、勤奋向上、素质超群的优秀学生，顺德人慷慨解囊，投入巨资创办一所全新的精英学校——顺德市国华纪念中学，面向全国招收品学兼优的贫困学生，免费为他们提供良好的教育，把他们培养成为对人生哲理、社会发展、世界未来有深刻理解的人才精英，成为国家的栋梁"
              }
            ],
            "children": []
          },
          {
            "name": "南科大",
            "url": "http://www.sustc.edu.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.sustc.edu.cn/",
            "status": "listed",
            "rawText": "南科大 | 凤凰网南科大专题",
            "segments": [
              {
                "type": "link",
                "text": "南科大",
                "url": "http://www.sustc.edu.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.sustc.edu.cn/"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "凤凰网南科大专题",
                "url": "http://edu.ifeng.com/news/special/nanfangkeda/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://edu.ifeng.com/news/special/nanfangkeda/"
              }
            ],
            "children": []
          },
          {
            "name": "ICE:Inter Cultrual Education",
            "url": "http://www.icehongkong.com/index.php?option=com_content&view=article&id=72&Itemid=13&lang=zh",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.icehongkong.com/index.php?option=com_content&view=article&id=72&Itemid=13&lang=zh",
            "status": "listed",
            "rawText": "ICE:Inter Cultrual Education（跨文化教育工作坊，香港）| 发起人Freddy的Ted演讲",
            "segments": [
              {
                "type": "link",
                "text": "ICE:Inter Cultrual Education",
                "url": "http://www.icehongkong.com/index.php?option=com_content&view=article&id=72&Itemid=13&lang=zh",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.icehongkong.com/index.php?option=com_content&view=article&id=72&Itemid=13&lang=zh"
              },
              {
                "type": "text",
                "text": "（跨文化教育工作坊，香港）| 发起人"
              },
              {
                "type": "link",
                "text": "Freddy",
                "url": "http://www.douban.com/note/166840638/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.douban.com/note/166840638/"
              },
              {
                "type": "text",
                "text": "的Ted演讲"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-13",
        "title": "另类教育实验",
        "intro": [],
        "items": [
          {
            "name": "华德福教育网络",
            "url": "http://simple-education.org/w/Waldorf_Education",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/Waldorf_Education",
            "status": "listed",
            "rawText": "华德福教育网络 | HiWaldorf | 全球华德福教育网上资源列表",
            "segments": [
              {
                "type": "link",
                "text": "华德福教育网络",
                "url": "http://simple-education.org/w/Waldorf_Education",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/Waldorf_Education"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "HiWaldorf",
                "url": "http://hiwaldorf.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://hiwaldorf.com/"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "全球华德福教育网上资源列表",
                "url": "http://blog.sina.com.cn/s/blog_71a2290b0100o3mp.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/s/blog_71a2290b0100o3mp.html"
              }
            ],
            "children": []
          },
          {
            "name": "晏阳初平民教育发展中心",
            "url": "http://www.massedu.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.massedu.cn/",
            "status": "listed",
            "rawText": "晏阳初平民教育发展中心 | 爱故乡计划（平民教育与乡村建设）",
            "segments": [
              {
                "type": "link",
                "text": "晏阳初平民教育发展中心",
                "url": "http://www.massedu.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.massedu.cn/"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "爱故乡计划",
                "url": "http://iguxiang.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://iguxiang.org/"
              },
              {
                "type": "text",
                "text": "（平民教育与乡村建设）"
              }
            ],
            "children": []
          },
          {
            "name": "中国孩子合唱队",
            "url": "http://blog.sina.com.cn/s/blog_6627f3390100op9n.html",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/s/blog_6627f3390100op9n.html",
            "status": "listed",
            "rawText": "中国孩子合唱队",
            "segments": [
              {
                "type": "link",
                "text": "中国孩子合唱队",
                "url": "http://blog.sina.com.cn/s/blog_6627f3390100op9n.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/s/blog_6627f3390100op9n.html"
              }
            ],
            "children": []
          },
          {
            "name": "教育在线论坛",
            "url": "http://bbs.eduol.cn/bbs_index.html",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://bbs.eduol.cn/bbs_index.html",
            "status": "listed",
            "rawText": "教育在线论坛（新教育实验）",
            "segments": [
              {
                "type": "link",
                "text": "教育在线论坛",
                "url": "http://bbs.eduol.cn/bbs_index.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://bbs.eduol.cn/bbs_index.html"
              },
              {
                "type": "text",
                "text": "（新教育实验）"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-14",
        "title": "思维和艺术教育",
        "intro": [],
        "items": [
          {
            "name": "DFC中国",
            "url": "http://www.dfcworld.com/dfc/china/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.dfcworld.com/dfc/china/",
            "status": "listed",
            "rawText": "DFC中国（中国孩童创意行动挑战赛，四个步骤：1. 感受：找一个你生活中不喜欢／感到困扰的问题！2. 想像：想出一个有创意的解决方法！3. 实践：找出不多於一星期的时间，实践所选择的点子。4. 分享：可从以下方式选择一种——影片档案: 上载至土豆网（影片介绍你的四个步骤不能多於10分钟），文字档案加上照片，请把影片/文字报告电邮至：designforchangechina@gmail.com，主题请注明“梦想创意行动挑战赛DESIGN FOR CHANGE CHINA”）",
            "segments": [
              {
                "type": "link",
                "text": "DFC中国",
                "url": "http://www.dfcworld.com/dfc/china/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.dfcworld.com/dfc/china/"
              },
              {
                "type": "text",
                "text": "（中国孩童创意行动挑战赛，四个步骤：1. 感受：找一个你生活中不喜欢／感到困扰的问题！2. 想像：想出一个有创意的解决方法！3. 实践：找出不多於一星期的时间，实践所选择的点子。4. 分享：可从以下方式选择一种——影片档案: 上载至土豆网（影片介绍你的四个步骤不能多於10分钟），文字档案加上照片，请把影片/文字报告电邮至：designforchangechina@gmail.com，主题请注明“梦想创意行动挑战赛DESIGN FOR CHANGE CHINA”）"
              }
            ],
            "children": []
          },
          {
            "name": "花旦工作室",
            "url": "http://weibo.com/n/%E8%8A%B1%E6%97%A6%E5%B7%A5%E4%BD%9C%E5%AE%A4",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://weibo.com/n/%E8%8A%B1%E6%97%A6%E5%B7%A5%E4%BD%9C%E5%AE%A4",
            "status": "listed",
            "rawText": "花旦工作室",
            "segments": [
              {
                "type": "link",
                "text": "花旦工作室",
                "url": "http://weibo.com/n/%E8%8A%B1%E6%97%A6%E5%B7%A5%E4%BD%9C%E5%AE%A4",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://weibo.com/n/%E8%8A%B1%E6%97%A6%E5%B7%A5%E4%BD%9C%E5%AE%A4"
              }
            ],
            "children": []
          },
          {
            "name": "木棉剧团",
            "url": "http://weibo.com/n/%E6%9C%A8%E6%A3%89%E5%89%A7%E5%9B%A2",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://weibo.com/n/%E6%9C%A8%E6%A3%89%E5%89%A7%E5%9B%A2",
            "status": "listed",
            "rawText": "木棉剧团",
            "segments": [
              {
                "type": "link",
                "text": "木棉剧团",
                "url": "http://weibo.com/n/%E6%9C%A8%E6%A3%89%E5%89%A7%E5%9B%A2",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://weibo.com/n/%E6%9C%A8%E6%A3%89%E5%89%A7%E5%9B%A2"
              }
            ],
            "children": []
          },
          {
            "name": "北京音画梦想",
            "url": "http://www.artdreamchina.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.artdreamchina.org/",
            "status": "listed",
            "rawText": "北京音画梦想（艺术教育）",
            "segments": [
              {
                "type": "text",
                "text": "北京"
              },
              {
                "type": "link",
                "text": "音画梦想",
                "url": "http://www.artdreamchina.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.artdreamchina.org/"
              },
              {
                "type": "text",
                "text": "（艺术教育）"
              }
            ],
            "children": []
          },
          {
            "name": "北京荷风艺术基金会",
            "url": "http://www.hefeng.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.hefeng.org.cn/",
            "status": "listed",
            "rawText": "北京荷风艺术基金会（李风发起）",
            "segments": [
              {
                "type": "link",
                "text": "北京荷风艺术基金会",
                "url": "http://www.hefeng.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.hefeng.org.cn/"
              },
              {
                "type": "text",
                "text": "（李风发起）"
              }
            ],
            "children": []
          },
          {
            "name": "北京阳光未来艺术教育基金会",
            "url": "http://www.sunfoundation.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.sunfoundation.org.cn/",
            "status": "listed",
            "rawText": "北京阳光未来艺术教育基金会（杨澜女士发起）",
            "segments": [
              {
                "type": "link",
                "text": "北京阳光未来艺术教育基金会",
                "url": "http://www.sunfoundation.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.sunfoundation.org.cn/"
              },
              {
                "type": "text",
                "text": "（杨澜女士发起）"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-15",
        "title": "乡土教材和乡土教育",
        "intro": [],
        "items": [
          {
            "name": "北京天下溪教育咨询中心",
            "url": "http://www.brooks.ngo.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.brooks.ngo.cn/",
            "status": "listed",
            "rawText": "北京天下溪教育咨询中心 | 全国乡土教育联盟（乡土教材开发）",
            "segments": [
              {
                "type": "text",
                "text": "北京"
              },
              {
                "type": "link",
                "text": "天下溪教育咨询中心",
                "url": "http://www.brooks.ngo.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.brooks.ngo.cn/"
              },
              {
                "type": "text",
                "text": " | 全国乡土教育联盟（乡土教材开发）"
              }
            ],
            "children": []
          },
          {
            "name": "成都和公益",
            "url": "http://weibo.com/ihegongyi",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://weibo.com/ihegongyi",
            "status": "listed",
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
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://weibo.com/ihegongyi"
              },
              {
                "type": "text",
                "text": "（爷爷奶奶一堂课）"
              }
            ],
            "children": []
          },
          {
            "name": "成都蝶趣文化中心",
            "url": "http://caidie.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://caidie.org/",
            "status": "listed",
            "rawText": "成都蝶趣文化中心 | 孩子们；（童谣工程，儿童专题翻译）",
            "segments": [
              {
                "type": "link",
                "text": "成都蝶趣文化中心",
                "url": "http://caidie.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://caidie.org/"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "孩子们",
                "url": "http://haizimen.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://haizimen.org/"
              },
              {
                "type": "text",
                "text": "；（童谣工程，儿童专题翻译）"
              }
            ],
            "children": []
          },
          {
            "name": "上海禾邻社",
            "url": "https://site.douban.com/helinshe/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/https://site.douban.com/helinshe/",
            "status": "listed",
            "rawText": "上海禾邻社（乡土艺术教育课程体系和《全民植物地图》等公共艺术活动）",
            "segments": [
              {
                "type": "text",
                "text": "上海"
              },
              {
                "type": "link",
                "text": "禾邻社",
                "url": "https://site.douban.com/helinshe/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/https://site.douban.com/helinshe/"
              },
              {
                "type": "text",
                "text": "（乡土艺术教育课程体系和《全民植物地图》等公共艺术活动）"
              }
            ],
            "children": []
          },
          {
            "name": "台湾宜兰乡土教材",
            "url": "http://media.ilc.edu.tw/6y/h600.htm",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://media.ilc.edu.tw/6y/h600.htm",
            "status": "listed",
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
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://media.ilc.edu.tw/6y/h600.htm"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-16",
        "title": "科技教育",
        "intro": [],
        "items": [],
        "groups": [
          {
            "id": "ngo-1-16-1",
            "title": "创客空间和STEM教育",
            "intro": [
              {
                "text": "（含创客空间和STEM教育，以及Living labs、AIP应用创新园区等）",
                "segments": [
                  {
                    "type": "text",
                    "text": "（含"
                  },
                  {
                    "type": "link",
                    "text": "创客空间",
                    "url": "http://simple-education.org/w/Fab_Lab",
                    "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/Fab_Lab"
                  },
                  {
                    "type": "text",
                    "text": "和STEM教育，以及Living labs、AIP应用创新园区等）"
                  }
                ]
              }
            ],
            "items": [
              {
                "name": "上海新单位",
                "url": "http://xindanwei.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://xindanwei.com/",
                "status": "listed",
                "rawText": "上海新单位（国内最早的创客空间）",
                "segments": [
                  {
                    "type": "link",
                    "text": "上海新单位",
                    "url": "http://xindanwei.com/",
                    "archiveUrl": "https://web.archive.org/web/20240616053520/http://xindanwei.com/"
                  },
                  {
                    "type": "text",
                    "text": "（国内最早的创客空间）"
                  }
                ],
                "children": []
              },
              {
                "name": "上海蘑菇云创客空间",
                "url": "http://www.weibo.com/u/3863476809",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.weibo.com/u/3863476809",
                "status": "listed",
                "rawText": "上海蘑菇云创客空间：位于张江软件园内，Q群：304524696，微信公号：mushroomcloudsh",
                "segments": [
                  {
                    "type": "link",
                    "text": "上海蘑菇云创客空间",
                    "url": "http://www.weibo.com/u/3863476809",
                    "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.weibo.com/u/3863476809"
                  },
                  {
                    "type": "text",
                    "text": "：位于张江软件园内，Q群：304524696，微信公号：mushroomcloudsh"
                  }
                ],
                "children": []
              },
              {
                "name": "杭州创客空间",
                "url": "http://weibo.com/HZHackerspac",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://weibo.com/HZHackerspac",
                "status": "listed",
                "rawText": "杭州创客空间（开源文化）：Q群：147202617",
                "segments": [
                  {
                    "type": "link",
                    "text": "杭州创客空间",
                    "url": "http://weibo.com/HZHackerspac",
                    "archiveUrl": "https://web.archive.org/web/20240616053520/http://weibo.com/HZHackerspac"
                  },
                  {
                    "type": "text",
                    "text": "（开源文化）：Q群：147202617"
                  }
                ],
                "children": []
              },
              {
                "name": "Make for Kids",
                "url": "http://makeforkids.com/wp/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://makeforkids.com/wp/",
                "status": "listed",
                "rawText": "Make for Kids：Bulid to Learn",
                "segments": [
                  {
                    "type": "link",
                    "text": "Make for Kids",
                    "url": "http://makeforkids.com/wp/",
                    "archiveUrl": "https://web.archive.org/web/20240616053520/http://makeforkids.com/wp/"
                  },
                  {
                    "type": "text",
                    "text": "：Bulid to Learn"
                  }
                ],
                "children": []
              },
              {
                "name": "北京创客空间",
                "url": "http://www.bjmakerspace.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.bjmakerspace.com/",
                "status": "listed",
                "rawText": "北京创客空间",
                "segments": [
                  {
                    "type": "link",
                    "text": "北京创客空间",
                    "url": "http://www.bjmakerspace.com/",
                    "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.bjmakerspace.com/"
                  }
                ],
                "children": []
              },
              {
                "name": "南京创客空间",
                "url": "http://www.do-idea.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.do-idea.org/",
                "status": "listed",
                "rawText": "南京创客空间",
                "segments": [
                  {
                    "type": "link",
                    "text": "南京创客空间",
                    "url": "http://www.do-idea.org/",
                    "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.do-idea.org/"
                  }
                ],
                "children": []
              },
              {
                "name": "西安泥巴创客空间",
                "url": "http://www.xianmakerspace.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.xianmakerspace.com/",
                "status": "listed",
                "rawText": "西安泥巴创客空间",
                "segments": [
                  {
                    "type": "link",
                    "text": "西安泥巴创客空间",
                    "url": "http://www.xianmakerspace.com/",
                    "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.xianmakerspace.com/"
                  }
                ],
                "children": []
              },
              {
                "name": "深圳柴火创客空间",
                "url": "http://www.chaihuo.org/blog/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chaihuo.org/blog/",
                "status": "listed",
                "rawText": "深圳柴火创客空间",
                "segments": [
                  {
                    "type": "link",
                    "text": "深圳柴火创客空间",
                    "url": "http://www.chaihuo.org/blog/",
                    "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chaihuo.org/blog/"
                  }
                ],
                "children": []
              },
              {
                "name": "上海STEM运中心",
                "url": "https://www.stemcloud.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/https://www.stemcloud.cn/",
                "status": "listed",
                "rawText": "上海STEM运中心",
                "segments": [
                  {
                    "type": "link",
                    "text": "上海STEM运中心",
                    "url": "https://www.stemcloud.cn/",
                    "archiveUrl": "https://web.archive.org/web/20240616053520/https://www.stemcloud.cn/"
                  }
                ],
                "children": []
              },
              {
                "name": "Fab Foundation",
                "url": "http://www.fabfoundation.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.fabfoundation.org/",
                "status": "listed",
                "rawText": "Fab Foundation | Fab Central | Fab lab（wikipedia）",
                "segments": [
                  {
                    "type": "link",
                    "text": "Fab Foundation",
                    "url": "http://www.fabfoundation.org/",
                    "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.fabfoundation.org/"
                  },
                  {
                    "type": "text",
                    "text": " | "
                  },
                  {
                    "type": "link",
                    "text": "Fab Central",
                    "url": "http://fab.cba.mit.edu/",
                    "archiveUrl": "https://web.archive.org/web/20240616053520/http://fab.cba.mit.edu/"
                  },
                  {
                    "type": "text",
                    "text": " | "
                  },
                  {
                    "type": "link",
                    "text": "Fab lab",
                    "url": "http://en.wikipedia.org/wiki/Fab_lab",
                    "archiveUrl": "https://web.archive.org/web/20240616053520/http://en.wikipedia.org/wiki/Fab_lab"
                  },
                  {
                    "type": "text",
                    "text": "（wikipedia）"
                  }
                ],
                "children": [],
                "groupTag": "附国外相关机构或项目"
              },
              {
                "name": "PBS STEM",
                "url": "http://www.pbs.org/teachers/stem",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.pbs.org/teachers/stem",
                "status": "listed",
                "rawText": "PBS STEM（媒体公司PBS 2001年建的STEM学习网站）",
                "segments": [
                  {
                    "type": "link",
                    "text": "PBS STEM",
                    "url": "http://www.pbs.org/teachers/stem",
                    "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.pbs.org/teachers/stem"
                  },
                  {
                    "type": "text",
                    "text": "（媒体公司PBS 2001年建的STEM学习网站）"
                  }
                ],
                "children": [],
                "groupTag": "附国外相关机构或项目"
              },
              {
                "name": "教学工程",
                "url": "http://www.teachengineering.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.teachengineering.org/",
                "status": "listed",
                "rawText": "教学工程（美国某大学2003年建）",
                "segments": [
                  {
                    "type": "link",
                    "text": "教学工程",
                    "url": "http://www.teachengineering.org/",
                    "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.teachengineering.org/"
                  },
                  {
                    "type": "text",
                    "text": "（美国某大学2003年建）"
                  }
                ],
                "children": [],
                "groupTag": "附国外相关机构或项目"
              }
            ]
          },
          {
            "id": "ngo-1-16-2",
            "title": "另类科普",
            "intro": [],
            "items": [
              {
                "name": "科学松鼠会",
                "url": "http://songshuhui.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://songshuhui.com/",
                "status": "listed",
                "rawText": "科学松鼠会 | 果壳网",
                "segments": [
                  {
                    "type": "link",
                    "text": "科学松鼠会",
                    "url": "http://songshuhui.com/",
                    "archiveUrl": "https://web.archive.org/web/20240616053520/http://songshuhui.com/"
                  },
                  {
                    "type": "text",
                    "text": " | "
                  },
                  {
                    "type": "link",
                    "text": "果壳网",
                    "url": "http://guokr.com/",
                    "archiveUrl": "https://web.archive.org/web/20240616053520/http://guokr.com/"
                  }
                ],
                "children": []
              },
              {
                "name": "达尔问自然求知社",
                "url": "http://www.bjep.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.bjep.org.cn/",
                "status": "archived",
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
                "name": "印度喀拉拉邦民众科学运动",
                "url": "http://simple-education.org/w/KSSP",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/KSSP",
                "status": "listed",
                "rawText": "印度喀拉拉邦民众科学运动",
                "segments": [
                  {
                    "type": "link",
                    "text": "印度喀拉拉邦民众科学运动",
                    "url": "http://simple-education.org/w/KSSP",
                    "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/KSSP"
                  }
                ],
                "children": [],
                "groupTag": "附国外相关机构"
              },
              {
                "name": "HowStuffWorks",
                "url": "http://www.howstuffworks.com/about-hsw.htm",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.howstuffworks.com/about-hsw.htm",
                "status": "listed",
                "rawText": "HowStuffWorks（美国版“十万个为什么”）",
                "segments": [
                  {
                    "type": "link",
                    "text": "HowStuffWorks",
                    "url": "http://www.howstuffworks.com/about-hsw.htm",
                    "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.howstuffworks.com/about-hsw.htm"
                  },
                  {
                    "type": "text",
                    "text": "（美国版“十万个为什么”）"
                  }
                ],
                "children": [],
                "groupTag": "附国外相关机构"
              }
            ]
          }
        ]
      },
      {
        "id": "ngo-1-17",
        "title": "职前教育",
        "intro": [],
        "items": [
          {
            "name": "视野中国",
            "url": "http://www.cyeachina.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.cyeachina.org/",
            "status": "listed",
            "rawText": "视野中国",
            "segments": [
              {
                "type": "link",
                "text": "视野中国",
                "url": "http://www.cyeachina.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.cyeachina.org/"
              }
            ],
            "children": []
          },
          {
            "name": "科蚪实务学堂",
            "url": "",
            "archiveUrl": null,
            "status": "listed",
            "rawText": "科蚪实务学堂：[公众号：kidsdoit]",
            "segments": [
              {
                "type": "text",
                "text": "科蚪实务学堂：[公众号：kidsdoit]"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-18",
        "title": "志愿者与伙伴组织",
        "intro": [],
        "items": [
          {
            "name": "北京美新路公益基金会",
            "url": "http://www.newpathfound.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.newpathfound.org/",
            "status": "listed",
            "rawText": "北京美新路公益基金会（大朋友项目）",
            "segments": [
              {
                "type": "link",
                "text": "北京美新路公益基金会",
                "url": "http://www.newpathfound.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.newpathfound.org/"
              },
              {
                "type": "text",
                "text": "（大朋友项目）"
              }
            ],
            "children": []
          },
          {
            "name": "我学网",
            "url": "http://5xue.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://5xue.com/",
            "status": "listed",
            "rawText": "我学网（开复学生网）",
            "segments": [
              {
                "type": "link",
                "text": "我学网",
                "url": "http://5xue.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://5xue.com/"
              },
              {
                "type": "text",
                "text": "（开复学生网）"
              }
            ],
            "children": []
          },
          {
            "name": "青年和学生组织",
            "url": "http://simple-education.org/w/Student_Organization",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/Student_Organization",
            "status": "listed",
            "rawText": "其他请参：青年和学生组织",
            "segments": [
              {
                "type": "text",
                "text": "其他请参："
              },
              {
                "type": "link",
                "text": "青年和学生组织",
                "url": "http://simple-education.org/w/Student_Organization",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/Student_Organization"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-19",
        "title": "在家上学（homeschooling）",
        "intro": [],
        "items": [
          {
            "name": "在家上学联盟",
            "url": "http://www.bsxlm.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.bsxlm.com/",
            "status": "listed",
            "rawText": "在家上学联盟（维基词条：homeschooling）",
            "segments": [
              {
                "type": "link",
                "text": "在家上学联盟",
                "url": "http://www.bsxlm.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.bsxlm.com/"
              },
              {
                "type": "text",
                "text": "（维基词条："
              },
              {
                "type": "link",
                "text": "homeschooling",
                "url": "http://en.wikipedia.org/wiki/Homeschooling",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://en.wikipedia.org/wiki/Homeschooling"
              },
              {
                "type": "text",
                "text": "）"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-20",
        "title": "社团发展",
        "intro": [],
        "items": [
          {
            "name": "北京青少年社团发展促进中心",
            "url": "",
            "archiveUrl": null,
            "status": "listed",
            "rawText": "北京青少年社团发展促进中心",
            "segments": [
              {
                "type": "text",
                "text": "北京青少年社团发展促进中心"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-21",
        "title": "观点和资讯",
        "intro": [],
        "items": [
          {
            "name": "《立场-教育对话",
            "url": "http://www.lichang.org/geqizazhi.html",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.lichang.org/geqizazhi.html",
            "status": "listed",
            "rawText": "《立场-教育对话》（电子杂志）",
            "segments": [
              {
                "type": "text",
                "text": "《"
              },
              {
                "type": "link",
                "text": "立场-教育对话",
                "url": "http://www.lichang.org/geqizazhi.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.lichang.org/geqizazhi.html"
              },
              {
                "type": "text",
                "text": "》（电子杂志）"
              }
            ],
            "children": []
          },
          {
            "name": "益学会",
            "url": "http://fanyi.edu2do.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://fanyi.edu2do.com/",
            "status": "archived",
            "rawText": "益学会（教育中文翻译，已挂）",
            "segments": [
              {
                "type": "link",
                "text": "益学会",
                "url": "http://fanyi.edu2do.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://fanyi.edu2do.com/"
              },
              {
                "type": "text",
                "text": "（教育中文翻译，已挂）"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-22",
        "title": "政策研究与倡导",
        "intro": [],
        "items": [
          {
            "name": "21世纪教育研究院",
            "url": "http://www.eduinnovations.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.eduinnovations.cn/",
            "status": "listed",
            "rawText": "21世纪教育研究院（“教育公平”倡导，民办教育等传统教育政策研究与谏言）",
            "segments": [
              {
                "type": "link",
                "text": "21世纪教育研究院",
                "url": "http://www.eduinnovations.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.eduinnovations.cn/"
              },
              {
                "type": "text",
                "text": "（“教育公平”倡导，民办教育等传统教育政策研究与谏言）"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-23",
        "title": "教育NGO支持",
        "intro": [],
        "items": [
          {
            "name": "西部阳光农村发展基金会",
            "url": "http://www.westsa.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.westsa.org/",
            "status": "listed",
            "rawText": "西部阳光农村发展基金会（教育公益组织支持平台，项目型基金会）",
            "segments": [
              {
                "type": "link",
                "text": "西部阳光农村发展基金会",
                "url": "http://www.westsa.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.westsa.org/"
              },
              {
                "type": "text",
                "text": "（教育公益组织支持平台，项目型基金会）"
              }
            ],
            "children": []
          },
          {
            "name": "NPP新公益伙伴",
            "url": "http://www.nppcn.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.nppcn.com/",
            "status": "listed",
            "rawText": "NPP新公益伙伴 | NPP援助标准",
            "segments": [
              {
                "type": "link",
                "text": "NPP新公益伙伴",
                "url": "http://www.nppcn.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.nppcn.com/"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "NPP援助标准",
                "url": "http://www.nppfoundation.org/html/item/default.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.nppfoundation.org/html/item/default.html"
              }
            ],
            "children": []
          },
          {
            "name": "ABC美好社会咨询社",
            "url": "http://www.theabconline.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.theabconline.org/",
            "status": "listed",
            "rawText": "ABC美好社会咨询社",
            "segments": [
              {
                "type": "link",
                "text": "ABC美好社会咨询社",
                "url": "http://www.theabconline.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.theabconline.org/"
              }
            ],
            "children": []
          },
          {
            "name": "NPI公益组织发展中心",
            "url": "http://www.npi.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.npi.org.cn/",
            "status": "listed",
            "rawText": "NPI公益组织发展中心",
            "segments": [
              {
                "type": "link",
                "text": "NPI公益组织发展中心",
                "url": "http://www.npi.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.npi.org.cn/"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-24",
        "title": "议事规则与参与式培训",
        "intro": [],
        "items": [
          {
            "name": "罗伯特议事规则",
            "url": "http://hi.baidu.com/rrnr",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://hi.baidu.com/rrnr",
            "status": "listed",
            "rawText": "罗伯特议事规则",
            "segments": [
              {
                "type": "link",
                "text": "罗伯特议事规则",
                "url": "http://hi.baidu.com/rrnr",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://hi.baidu.com/rrnr"
              }
            ],
            "children": []
          },
          {
            "name": "社区参与行动服务中心",
            "url": "http://www.communityaction.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.communityaction.org.cn/",
            "status": "listed",
            "rawText": "社区参与行动服务中心",
            "segments": [
              {
                "type": "link",
                "text": "社区参与行动服务中心",
                "url": "http://www.communityaction.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.communityaction.org.cn/"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-25",
        "title": "社区学习中心",
        "intro": [],
        "items": [
          {
            "name": "成都武侯区新空间青少年发展中心",
            "url": "http://www.t-zone21.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.t-zone21.cn/",
            "status": "listed",
            "rawText": "成都武侯区新空间青少年发展中心",
            "segments": [
              {
                "type": "link",
                "text": "成都武侯区新空间青少年发展中心",
                "url": "http://www.t-zone21.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.t-zone21.cn/"
              }
            ],
            "children": []
          },
          {
            "name": "晏阳初平民教育发展中心",
            "url": "",
            "archiveUrl": null,
            "status": "listed",
            "rawText": "晏阳初平民教育发展中心：",
            "segments": [
              {
                "type": "text",
                "text": "晏阳初平民教育发展中心："
              }
            ],
            "children": []
          },
          {
            "name": "福前文化中心",
            "url": "http://fuqian.blog.sohu.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://fuqian.blog.sohu.com/",
            "status": "listed",
            "rawText": "社区文化中心：福前文化中心",
            "segments": [
              {
                "type": "text",
                "text": "社区文化中心："
              },
              {
                "type": "link",
                "text": "福前文化中心",
                "url": "http://fuqian.blog.sohu.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://fuqian.blog.sohu.com/"
              }
            ],
            "children": []
          },
          {
            "name": "培田社区大学",
            "url": "http://peitiandaxue.blog.sohu.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://peitiandaxue.blog.sohu.com/",
            "status": "listed",
            "rawText": "社区大学：福建连城培田社区大学、福建莆田汀塘社区大学、福建厦门安兜社区大学、福建福州关源里社区大学、江西南昌大湖社区大学等",
            "segments": [
              {
                "type": "text",
                "text": "社区大学：福建连城"
              },
              {
                "type": "link",
                "text": "培田社区大学",
                "url": "http://peitiandaxue.blog.sohu.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://peitiandaxue.blog.sohu.com/"
              },
              {
                "type": "text",
                "text": "、福建莆田"
              },
              {
                "type": "link",
                "text": "汀塘社区大学",
                "url": "http://blog.sina.com.cn/tingtangshequdaxue",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/tingtangshequdaxue"
              },
              {
                "type": "text",
                "text": "、福建厦门"
              },
              {
                "type": "link",
                "text": "安兜社区大学",
                "url": "http://www.guoren.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.guoren.org/"
              },
              {
                "type": "text",
                "text": "、福建福州"
              },
              {
                "type": "link",
                "text": "关源里社区大学",
                "url": "http://blog.sina.com.cn/u/3210392921",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/u/3210392921"
              },
              {
                "type": "text",
                "text": "、江西南昌"
              },
              {
                "type": "link",
                "text": "大湖社区大学",
                "url": "http://blog.sina.com.cn/dahusheda",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/dahusheda"
              },
              {
                "type": "text",
                "text": "等"
              }
            ],
            "children": []
          },
          {
            "name": "农民之子文化发展中心",
            "url": "",
            "archiveUrl": null,
            "status": "listed",
            "rawText": "农民之子文化发展中心：",
            "segments": [
              {
                "type": "text",
                "text": "农民之子文化发展中心："
              }
            ],
            "children": []
          },
          {
            "name": "半塔社区学习中心",
            "url": "",
            "archiveUrl": null,
            "status": "listed",
            "rawText": "半塔社区学习中心",
            "segments": [
              {
                "type": "text",
                "text": "半塔社区学习中心"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-26",
        "title": "技术文化传播与支持",
        "intro": [],
        "items": [
          {
            "name": "E惠社",
            "url": "http://www.ecauses.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ecauses.org/",
            "status": "listed",
            "rawText": "E惠社；（新媒体技术传播）",
            "segments": [
              {
                "type": "link",
                "text": "E惠社",
                "url": "http://www.ecauses.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ecauses.org/"
              },
              {
                "type": "text",
                "text": "；（新媒体技术传播）"
              }
            ],
            "children": []
          },
          {
            "name": "中国公益2.0",
            "url": "http://www.ngo20.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ngo20.org/",
            "status": "listed",
            "rawText": "中国公益2.0；（Web2.0技术培训）",
            "segments": [
              {
                "type": "link",
                "text": "中国公益2.0",
                "url": "http://www.ngo20.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ngo20.org/"
              },
              {
                "type": "text",
                "text": "；（Web2.0技术培训）"
              }
            ],
            "children": []
          },
          {
            "name": "由百度、英特尔、神州数码等联合发起",
            "url": "http://www.techweb.com.cn/internet/2010-12-22/727668.shtml",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.techweb.com.cn/internet/2010-12-22/727668.shtml",
            "status": "listed",
            "rawText": "ICT专业志愿者联盟（由百度、英特尔、神州数码等联合发起）",
            "segments": [
              {
                "type": "text",
                "text": "ICT专业志愿者联盟（"
              },
              {
                "type": "link",
                "text": "由百度、英特尔、神州数码等联合发起",
                "url": "http://www.techweb.com.cn/internet/2010-12-22/727668.shtml",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.techweb.com.cn/internet/2010-12-22/727668.shtml"
              },
              {
                "type": "text",
                "text": "）"
              }
            ],
            "children": []
          },
          {
            "name": "震旦纪公益数据库技术中心",
            "url": "http://www.ch-aurora.org/vision1.html",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ch-aurora.org/vision1.html",
            "status": "listed",
            "rawText": "震旦纪公益数据库技术中心（公益组织信息化咨询、系统开发、系统维护等）",
            "segments": [
              {
                "type": "link",
                "text": "震旦纪公益数据库技术中心",
                "url": "http://www.ch-aurora.org/vision1.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ch-aurora.org/vision1.html"
              },
              {
                "type": "text",
                "text": "（公益组织信息化咨询、系统开发、系统维护等）"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-27",
        "title": "数字化援助",
        "intro": [],
        "items": [
          {
            "name": "千乡万才工程",
            "url": "http://www.yellowsheepriver.com/plan/index.php",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.yellowsheepriver.com/plan/index.php",
            "status": "listed",
            "rawText": "千乡万才工程；（职业中学，电脑课）",
            "segments": [
              {
                "type": "link",
                "text": "千乡万才工程",
                "url": "http://www.yellowsheepriver.com/plan/index.php",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.yellowsheepriver.com/plan/index.php"
              },
              {
                "type": "text",
                "text": "；（职业中学，电脑课）"
              }
            ],
            "children": []
          },
          {
            "name": "西部故事",
            "url": "http://www.westchinastory.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.westchinastory.com/",
            "status": "listed",
            "rawText": "西部故事；（电脑课）",
            "segments": [
              {
                "type": "link",
                "text": "西部故事",
                "url": "http://www.westchinastory.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.westchinastory.com/"
              },
              {
                "type": "text",
                "text": "；（电脑课）"
              }
            ],
            "children": []
          },
          {
            "name": "让影像发声",
            "url": "http://1416.me/category/%E8%A7%86%E8%A7%89%E6%96%87%E5%8C%96/%E8%AE%A9%E5%BD%B1%E5%83%8F%E5%8F%91%E5%A3%B0",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://1416.me/category/%E8%A7%86%E8%A7%89%E6%96%87%E5%8C%96/%E8%AE%A9%E5%BD%B1%E5%83%8F%E5%8F%91%E5%A3%B0",
            "status": "listed",
            "rawText": "1416教室：让影像发声",
            "segments": [
              {
                "type": "text",
                "text": "1416教室："
              },
              {
                "type": "link",
                "text": "让影像发声",
                "url": "http://1416.me/category/%E8%A7%86%E8%A7%89%E6%96%87%E5%8C%96/%E8%AE%A9%E5%BD%B1%E5%83%8F%E5%8F%91%E5%A3%B0",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://1416.me/category/%E8%A7%86%E8%A7%89%E6%96%87%E5%8C%96/%E8%AE%A9%E5%BD%B1%E5%83%8F%E5%8F%91%E5%A3%B0"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-28",
        "title": "网络教研",
        "intro": [],
        "items": [
          {
            "name": "教育大发现",
            "url": "http://sociallearnlab.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://sociallearnlab.org/",
            "status": "listed",
            "rawText": "教育大发现",
            "segments": [
              {
                "type": "link",
                "text": "教育大发现",
                "url": "http://sociallearnlab.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://sociallearnlab.org/"
              }
            ],
            "children": []
          },
          {
            "name": "鸢尾花项目",
            "url": "http://blog.iiris.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.iiris.cn/",
            "status": "listed",
            "rawText": "鸢尾花项目",
            "segments": [
              {
                "type": "link",
                "text": "鸢尾花项目",
                "url": "http://blog.iiris.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.iiris.cn/"
              }
            ],
            "children": []
          },
          {
            "name": "惟存教育",
            "url": "http://beijing.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://beijing.org.cn/",
            "status": "listed",
            "rawText": "惟存教育",
            "segments": [
              {
                "type": "link",
                "text": "惟存教育",
                "url": "http://beijing.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://beijing.org.cn/"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-29",
        "title": "多元对话平台",
        "intro": [],
        "items": [
          {
            "name": "中文网志年会·教育圆桌",
            "url": "http://cnbloggercon.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://cnbloggercon.org/",
            "status": "listed",
            "rawText": "中文网志年会·教育圆桌",
            "segments": [
              {
                "type": "link",
                "text": "中文网志年会·教育圆桌",
                "url": "http://cnbloggercon.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://cnbloggercon.org/"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-1-30",
        "title": "开放教育研究与支持",
        "intro": [],
        "items": [
          {
            "name": "新阅读实验室",
            "url": "http://simple-education.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/",
            "status": "listed",
            "rawText": "新阅读实验室（研究和倡导）",
            "segments": [
              {
                "type": "link",
                "text": "新阅读实验室",
                "url": "http://simple-education.org/",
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
            "name": "未来教育家工作坊",
            "url": "http://simple-education.org/w/%E9%A6%96%E9%A1%B5",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/%E9%A6%96%E9%A1%B5",
            "status": "listed",
            "rawText": "未来教育家工作坊",
            "segments": [
              {
                "type": "link",
                "text": "未来教育家工作坊",
                "url": "http://simple-education.org/w/%E9%A6%96%E9%A1%B5",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://simple-education.org/w/%E9%A6%96%E9%A1%B5"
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
    "id": "ngo-2",
    "library": "ngo",
    "title": "国际教育NGOs",
    "intro": [
      {
        "text": "有些项目有中文服务，有的是对国际项目的翻译，有的是国际项目的本土化，有的只是国外的教育项目，在这儿只是列出一些经典和新锐项目，仅供参考。",
        "segments": [
          {
            "type": "text",
            "text": "有些项目有中文服务，有的是对国际项目的翻译，有的是国际项目的本土化，有的只是国外的教育项目，在这儿只是列出一些经典和新锐项目，仅供参考。"
          }
        ]
      }
    ],
    "items": [],
    "subsections": [
      {
        "id": "ngo-2-1",
        "title": "经典项目",
        "intro": [],
        "items": [
          {
            "name": "维基百科",
            "url": "http://wikipedia.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://wikipedia.org/",
            "status": "listed",
            "rawText": "维基百科",
            "segments": [
              {
                "type": "link",
                "text": "维基百科",
                "url": "http://wikipedia.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://wikipedia.org/"
              }
            ],
            "children": []
          },
          {
            "name": "四健会（4-H Club）",
            "url": "http://www.4-h.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.4-h.org/",
            "status": "listed",
            "rawText": "四健会（4-H Club）（英文，1902年由美国农业部发起的以会员制为特征的农村青年教育网络）",
            "segments": [
              {
                "type": "link",
                "text": "四健会（4-H Club）",
                "url": "http://www.4-h.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.4-h.org/"
              },
              {
                "type": "text",
                "text": "（英文，1902年由美国农业部发起的以会员制为特征的农村青年教育网络）"
              }
            ],
            "children": []
          },
          {
            "name": "Big Sister Big Brother",
            "url": "http://www.bbbs.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.bbbs.org/",
            "status": "listed",
            "rawText": "Big Sister Big Brother | 加拿大站（大哥哥大姐姐，大朋友计划）",
            "segments": [
              {
                "type": "link",
                "text": "Big Sister Big Brother",
                "url": "http://www.bbbs.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.bbbs.org/"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "加拿大站",
                "url": "http://www.bbbsy.ca/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.bbbsy.ca/"
              },
              {
                "type": "text",
                "text": "（大哥哥大姐姐，大朋友计划）"
              }
            ],
            "children": []
          },
          {
            "name": "KaBOOM!",
            "url": "http://kaboom.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://kaboom.org/",
            "status": "listed",
            "rawText": "KaBOOM!（参容懂：儿童游乐场里玩出来的社区建设）",
            "segments": [
              {
                "type": "link",
                "text": "KaBOOM!",
                "url": "http://kaboom.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://kaboom.org/"
              },
              {
                "type": "text",
                "text": "（参容懂："
              },
              {
                "type": "link",
                "text": "儿童游乐场里玩出来的社区建设",
                "url": "http://blog.sina.com.cn/s/blog_540d32ad0100uavy.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/s/blog_540d32ad0100uavy.html"
              },
              {
                "type": "text",
                "text": "）"
              }
            ],
            "children": []
          },
          {
            "name": "根与芽小组",
            "url": "http://www.genyuya.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.genyuya.org.cn/",
            "status": "listed",
            "rawText": "根与芽小组（青少年社区与环境教育）",
            "segments": [
              {
                "type": "link",
                "text": "根与芽小组",
                "url": "http://www.genyuya.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.genyuya.org.cn/"
              },
              {
                "type": "text",
                "text": "（青少年社区与环境教育）"
              }
            ],
            "children": []
          },
          {
            "name": "JAChina国际青年成就",
            "url": "http://jachina.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://jachina.org/",
            "status": "listed",
            "rawText": "JAChina国际青年成就（青少年商业与经济教育）",
            "segments": [
              {
                "type": "link",
                "text": "JAChina国际青年成就",
                "url": "http://jachina.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://jachina.org/"
              },
              {
                "type": "text",
                "text": "（青少年商业与经济教育）"
              }
            ],
            "children": []
          },
          {
            "name": "雷励计划",
            "url": "http://www.raleigh.org.cn/?fpage/c000011",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.raleigh.org.cn/?fpage/c000011",
            "status": "listed",
            "rawText": "雷励计划（青少年远征项目）",
            "segments": [
              {
                "type": "link",
                "text": "雷励计划",
                "url": "http://www.raleigh.org.cn/?fpage/c000011",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.raleigh.org.cn/?fpage/c000011"
              },
              {
                "type": "text",
                "text": "（青少年远征项目）"
              }
            ],
            "children": []
          },
          {
            "name": "2061计划",
            "url": "http://www.project2061.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.project2061.org/",
            "status": "listed",
            "rawText": "2061计划（英文）（科学教育）",
            "segments": [
              {
                "type": "link",
                "text": "2061计划",
                "url": "http://www.project2061.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.project2061.org/"
              },
              {
                "type": "text",
                "text": "（英文）（科学教育）"
              }
            ],
            "children": []
          },
          {
            "name": "开放式课程计划",
            "url": "http://myoops.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://myoops.org/",
            "status": "listed",
            "rawText": "开放式课程计划（国外大学公开课翻译计划）",
            "segments": [
              {
                "type": "link",
                "text": "开放式课程计划",
                "url": "http://myoops.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://myoops.org/"
              },
              {
                "type": "text",
                "text": "（国外大学公开课翻译计划）"
              }
            ],
            "children": []
          },
          {
            "name": "学术地球",
            "url": "http://www.academicearth.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.academicearth.org/",
            "status": "listed",
            "rawText": "学术地球",
            "segments": [
              {
                "type": "link",
                "text": "学术地球",
                "url": "http://www.academicearth.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.academicearth.org/"
              }
            ],
            "children": []
          },
          {
            "name": "TEDtoChina",
            "url": "http://tedtochina.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://tedtochina.org/",
            "status": "listed",
            "rawText": "TEDtoChina（TED·世界精英大会中文版）",
            "segments": [
              {
                "type": "link",
                "text": "TEDtoChina",
                "url": "http://tedtochina.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://tedtochina.org/"
              },
              {
                "type": "text",
                "text": "（TED·世界精英大会中文版）"
              }
            ],
            "children": []
          },
          {
            "name": "Teach For America",
            "url": "http://www.teachforamerica.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.teachforamerica.org/",
            "status": "listed",
            "rawText": "Teach For America（在二十多年间，“美国援教”共有过14000多名成员，他们大多和巴斯夫妇一样，毕业自“常春藤”大学，在签订2年的服务合约之后，自愿到教育质量最差、最贫困、社会问题最多的社区任教。）",
            "segments": [
              {
                "type": "link",
                "text": "Teach For America",
                "url": "http://www.teachforamerica.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.teachforamerica.org/"
              },
              {
                "type": "text",
                "text": "（在二十多年间，“美国援教”共有过14000多名成员，他们大多和巴斯夫妇一样，毕业自“常春藤”大学，在签订2年的服务合约之后，自愿到教育质量最差、最贫困、社会问题最多的社区任教。）"
              }
            ],
            "children": []
          },
          {
            "name": "KIPP: Knowledge Is Power Program（知识就是力量项目）",
            "url": "http://www.kipp.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.kipp.org/",
            "status": "listed",
            "rawText": "KIPP: Knowledge Is Power Program（知识就是力量项目）（全美最成功的特许学校体系，目前KIPP在21个州和地区开设了109所分校，受惠的“穷孩子”超过32000个。而从1990年，特许学校在公立学校系统改革受阻的背景下兴起至今，已经有5000所在全美各地展开过尝试。）",
            "segments": [
              {
                "type": "link",
                "text": "KIPP: Knowledge Is Power Program（知识就是力量项目）",
                "url": "http://www.kipp.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.kipp.org/"
              },
              {
                "type": "text",
                "text": "（全美最成功的特许学校体系，目前KIPP在21个州和地区开设了109所分校，受惠的“穷孩子”超过32000个。而从1990年，特许学校在公立学校系统改革受阻的背景下兴起至今，已经有5000所在全美各地展开过尝试。）"
              }
            ],
            "children": []
          },
          {
            "name": "香港乐施会",
            "url": "http://www.oxfam.org.hk/sc/globalcitizenshipeducation.aspx",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.oxfam.org.hk/sc/globalcitizenshipeducation.aspx",
            "status": "listed",
            "rawText": "香港乐施会（世界公民教育，发展教育/贫穷议题的互动，发展教育资源图书馆，无穷校园CyberSchool）",
            "segments": [
              {
                "type": "link",
                "text": "香港乐施会",
                "url": "http://www.oxfam.org.hk/sc/globalcitizenshipeducation.aspx",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.oxfam.org.hk/sc/globalcitizenshipeducation.aspx"
              },
              {
                "type": "text",
                "text": "（世界公民教育，发展教育/贫穷议题的互动，发展教育资源图书馆，无穷校园CyberSchool）"
              }
            ],
            "children": []
          },
          {
            "name": "联合国教科文组织的教育统计",
            "url": "http://www.uis.unesco.org/Education/Pages/default.aspx",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.uis.unesco.org/Education/Pages/default.aspx",
            "status": "listed",
            "rawText": "联合国教科文组织的教育统计",
            "segments": [
              {
                "type": "link",
                "text": "联合国教科文组织的教育统计",
                "url": "http://www.uis.unesco.org/Education/Pages/default.aspx",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.uis.unesco.org/Education/Pages/default.aspx"
              }
            ],
            "children": []
          },
          {
            "name": "eldis的教育主题资源",
            "url": "http://www.eldis.org/go/topics/resource-guides/education/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.eldis.org/go/topics/resource-guides/education/",
            "status": "listed",
            "rawText": "eldis的教育主题资源（Eldis aims to share the best in development, policy, practice and research）",
            "segments": [
              {
                "type": "link",
                "text": "eldis的教育主题资源",
                "url": "http://www.eldis.org/go/topics/resource-guides/education/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.eldis.org/go/topics/resource-guides/education/"
              },
              {
                "type": "text",
                "text": "（Eldis aims to share the best in development, policy, practice and research）"
              }
            ],
            "children": []
          },
          {
            "name": "Right to Education",
            "url": "http://www.right-to-education.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.right-to-education.org/",
            "status": "listed",
            "rawText": "Right to Education（弱势群体或面向处境不利者提供的教育）",
            "segments": [
              {
                "type": "link",
                "text": "Right to Education",
                "url": "http://www.right-to-education.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.right-to-education.org/"
              },
              {
                "type": "text",
                "text": "（弱势群体或面向处境不利者提供的教育）"
              }
            ],
            "children": []
          },
          {
            "name": "解放儿童",
            "url": "http://freethechildren.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://freethechildren.com/",
            "status": "listed",
            "rawText": "解放儿童（95年由12个12岁的儿童发起，提出“孩子帮孩子”的口号）",
            "segments": [
              {
                "type": "link",
                "text": "解放儿童",
                "url": "http://freethechildren.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://freethechildren.com/"
              },
              {
                "type": "text",
                "text": "（95年由12个12岁的儿童发起，提出“孩子帮孩子”的口号）"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-2-2",
        "title": "新锐项目",
        "intro": [],
        "items": [
          {
            "name": "WISE Awards",
            "url": "http://www.wise-qatar.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.wise-qatar.org/",
            "status": "listed",
            "rawText": "WISE Awards（世界教育创新峰会：World Innovation Summit for Education，卡塔尔）| 网易公开课_WISE教育创新专区",
            "segments": [
              {
                "type": "link",
                "text": "WISE Awards",
                "url": "http://www.wise-qatar.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.wise-qatar.org/"
              },
              {
                "type": "text",
                "text": "（世界教育创新峰会：World Innovation Summit for Education，卡塔尔）| "
              },
              {
                "type": "link",
                "text": "网易公开课_WISE教育创新专区",
                "url": "http://open.163.com/special/openclass/wise.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://open.163.com/special/openclass/wise.html"
              }
            ],
            "children": []
          },
          {
            "name": "Vigyan Ashram（学生之家）",
            "url": "http://www.vigyanashram.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.vigyanashram.com/",
            "status": "listed",
            "rawText": "Vigyan Ashram（学生之家）（印度乡村科学教育，Fab Lab）",
            "segments": [
              {
                "type": "link",
                "text": "Vigyan Ashram（学生之家）",
                "url": "http://www.vigyanashram.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.vigyanashram.com/"
              },
              {
                "type": "text",
                "text": "（印度乡村科学教育，Fab Lab）"
              }
            ],
            "children": []
          },
          {
            "name": "Agastya",
            "url": "http://www.agastyal.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.agastyal.org/",
            "status": "listed",
            "rawText": "Agastya（印度乡村科学教育）：Sparking Creativity in Rural India!",
            "segments": [
              {
                "type": "link",
                "text": "Agastya",
                "url": "http://www.agastyal.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.agastyal.org/"
              },
              {
                "type": "text",
                "text": "（印度乡村科学教育）：Sparking Creativity in Rural India!"
              }
            ],
            "children": []
          },
          {
            "name": "等待超人",
            "url": "http://waitingforsuperman.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://waitingforsuperman.com/",
            "status": "listed",
            "rawText": "等待超人（Waiting for Superman）",
            "segments": [
              {
                "type": "link",
                "text": "等待超人",
                "url": "http://waitingforsuperman.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://waitingforsuperman.com/"
              },
              {
                "type": "text",
                "text": "（Waiting for Superman）"
              }
            ],
            "children": []
          },
          {
            "name": "教育乌托邦",
            "url": "http://edutopia.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://edutopia.org/",
            "status": "listed",
            "rawText": "教育乌托邦（Edutopia）",
            "segments": [
              {
                "type": "link",
                "text": "教育乌托邦",
                "url": "http://edutopia.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://edutopia.org/"
              },
              {
                "type": "text",
                "text": "（Edutopia）"
              }
            ],
            "children": []
          },
          {
            "name": "选择捐赠",
            "url": "http://www.donorschoose.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.donorschoose.org/",
            "status": "listed",
            "rawText": "选择捐赠（Donors Choose）",
            "segments": [
              {
                "type": "link",
                "text": "选择捐赠",
                "url": "http://www.donorschoose.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.donorschoose.org/"
              },
              {
                "type": "text",
                "text": "（Donors Choose）"
              }
            ],
            "children": []
          },
          {
            "name": "Khan Academy",
            "url": "http://www.khanacademy.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.khanacademy.org/",
            "status": "listed",
            "rawText": "Khan Academy（墙外）",
            "segments": [
              {
                "type": "link",
                "text": "Khan Academy",
                "url": "http://www.khanacademy.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.khanacademy.org/"
              },
              {
                "type": "text",
                "text": "（墙外）"
              }
            ],
            "children": []
          },
          {
            "name": "Classroom 2.0",
            "url": "http://www.classroom20.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.classroom20.com/",
            "status": "listed",
            "rawText": "Classroom 2.0",
            "segments": [
              {
                "type": "link",
                "text": "Classroom 2.0",
                "url": "http://www.classroom20.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.classroom20.com/"
              }
            ],
            "children": []
          },
          {
            "name": "MadeHow",
            "url": "http://www.madehow.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.madehow.com/",
            "status": "listed",
            "rawText": "MadeHow（产品是怎么制造出来的）",
            "segments": [
              {
                "type": "link",
                "text": "MadeHow",
                "url": "http://www.madehow.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.madehow.com/"
              },
              {
                "type": "text",
                "text": "（产品是怎么制造出来的）"
              }
            ],
            "children": []
          },
          {
            "name": "把相机交给孩子",
            "url": "http://www.kids-with-cameras.org/home/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.kids-with-cameras.org/home/",
            "status": "listed",
            "rawText": "把相机交给孩子",
            "segments": [
              {
                "type": "link",
                "text": "把相机交给孩子",
                "url": "http://www.kids-with-cameras.org/home/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.kids-with-cameras.org/home/"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-2-3",
        "title": "其他项目",
        "intro": [],
        "items": [
          {
            "name": "另立全球化知识合作社",
            "url": "http://www.alter-globalization.org.tw/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.alter-globalization.org.tw/",
            "status": "listed",
            "rawText": "另立全球化知识合作社",
            "segments": [
              {
                "type": "link",
                "text": "另立全球化知识合作社",
                "url": "http://www.alter-globalization.org.tw/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.alter-globalization.org.tw/"
              }
            ],
            "children": []
          },
          {
            "name": "阅读之家（Room to Read）",
            "url": "http://www.roomtoread.org/Page.aspx?pid=279",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.roomtoread.org/Page.aspx?pid=279",
            "status": "listed",
            "rawText": "阅读之家（Room to Read） | 参Our Story | 另参《离开微软，改变世界》（图书室，援建学校）",
            "segments": [
              {
                "type": "link",
                "text": "阅读之家（Room to Read）",
                "url": "http://www.roomtoread.org/Page.aspx?pid=279",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.roomtoread.org/Page.aspx?pid=279"
              },
              {
                "type": "text",
                "text": " | 参"
              },
              {
                "type": "link",
                "text": "Our Story",
                "url": "http://www.roomtoread.org/page.aspx?pid=410",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.roomtoread.org/page.aspx?pid=410"
              },
              {
                "type": "text",
                "text": " | 另参《"
              },
              {
                "type": "link",
                "text": "离开微软，改变世界",
                "url": "http://book.douban.com/subject/2159830/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://book.douban.com/subject/2159830/"
              },
              {
                "type": "text",
                "text": "》（图书室，援建学校）"
              }
            ],
            "children": []
          },
          {
            "name": "BRAC",
            "url": "http://www.brac.net/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.brac.net/",
            "status": "listed",
            "rawText": "BRAC（墙外） （孟加拉、阿富汗和非洲地区）",
            "segments": [
              {
                "type": "link",
                "text": "BRAC",
                "url": "http://www.brac.net/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.brac.net/"
              },
              {
                "type": "text",
                "text": "（墙外） （孟加拉、阿富汗和非洲地区）"
              }
            ],
            "children": []
          },
          {
            "name": "ASHA",
            "url": "http://www.ashanet.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ashanet.org/",
            "status": "listed",
            "rawText": "ASHA（印度）",
            "segments": [
              {
                "type": "link",
                "text": "ASHA",
                "url": "http://www.ashanet.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ashanet.org/"
              },
              {
                "type": "text",
                "text": "（印度）"
              }
            ],
            "children": []
          },
          {
            "name": "Agastya International Foundation",
            "url": "http://agastya.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://agastya.org/",
            "status": "listed",
            "rawText": "Agastya International Foundation（印度，科学教育）",
            "segments": [
              {
                "type": "link",
                "text": "Agastya International Foundation",
                "url": "http://agastya.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://agastya.org/"
              },
              {
                "type": "text",
                "text": "（印度，科学教育）"
              }
            ],
            "children": []
          },
          {
            "name": "Aflatoun Child Social & Financial Education",
            "url": "http://aflatoun.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://aflatoun.org/",
            "status": "listed",
            "rawText": "Aflatoun Child Social & Financial Education",
            "segments": [
              {
                "type": "link",
                "text": "Aflatoun Child Social & Financial Education",
                "url": "http://aflatoun.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://aflatoun.org/"
              }
            ],
            "children": []
          },
          {
            "name": "Save the Children",
            "url": "http://www.savethechildren.org.uk/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.savethechildren.org.uk/",
            "status": "listed",
            "rawText": "Save the Children",
            "segments": [
              {
                "type": "link",
                "text": "Save the Children",
                "url": "http://www.savethechildren.org.uk/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.savethechildren.org.uk/"
              }
            ],
            "children": []
          },
          {
            "name": "Global Campaign for Education",
            "url": "http://www.campaignforeducation.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.campaignforeducation.org/",
            "status": "listed",
            "rawText": "Global Campaign for Education",
            "segments": [
              {
                "type": "link",
                "text": "Global Campaign for Education",
                "url": "http://www.campaignforeducation.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.campaignforeducation.org/"
              }
            ],
            "children": []
          },
          {
            "name": "Girls and Women",
            "url": "http://www.girlsandwomen.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.girlsandwomen.com/",
            "status": "listed",
            "rawText": "Girls and Women",
            "segments": [
              {
                "type": "link",
                "text": "Girls and Women",
                "url": "http://www.girlsandwomen.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.girlsandwomen.com/"
              }
            ],
            "children": []
          },
          {
            "name": "Idasa",
            "url": "http://www.idasa.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.idasa.org/",
            "status": "listed",
            "rawText": "Idasa（待查）",
            "segments": [
              {
                "type": "link",
                "text": "Idasa",
                "url": "http://www.idasa.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.idasa.org/"
              },
              {
                "type": "text",
                "text": "（待查）"
              }
            ],
            "children": []
          },
          {
            "name": "Sudbury Valley School",
            "url": "http://en.wikipedia.org/wiki/Sudbury_Valley_School",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://en.wikipedia.org/wiki/Sudbury_Valley_School",
            "status": "listed",
            "rawText": "Sudbury Valley School（瑟谷学校） | Subury Model（by迷思mythmist推荐）",
            "segments": [
              {
                "type": "link",
                "text": "Sudbury Valley School",
                "url": "http://en.wikipedia.org/wiki/Sudbury_Valley_School",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://en.wikipedia.org/wiki/Sudbury_Valley_School"
              },
              {
                "type": "text",
                "text": "（瑟谷学校） | "
              },
              {
                "type": "link",
                "text": "Subury Model",
                "url": "http://en.wikipedia.org/wiki/Sudbury_school",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://en.wikipedia.org/wiki/Sudbury_school"
              },
              {
                "type": "text",
                "text": "（by"
              },
              {
                "type": "link",
                "text": "迷思mythmist",
                "url": "http://weibo.com/1921808045/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://weibo.com/1921808045/"
              },
              {
                "type": "text",
                "text": "推荐）"
              }
            ],
            "children": []
          },
          {
            "name": "种籽学苑",
            "url": "http://www.seedling.tw/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.seedling.tw/",
            "status": "listed",
            "rawText": "种籽学苑 | 李雅卿_维基百科 | 台北市自主学习试验计划·学生手册 | 自主学习促进会的自学地图 | 台湾另类学校的链接 | 国际民主教育网 | 在家上学_维基百科 | 民主学校_维基百科 | 另类教育_危机百科",
            "segments": [
              {
                "type": "link",
                "text": "种籽学苑",
                "url": "http://www.seedling.tw/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.seedling.tw/"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "李雅卿_维基百科",
                "url": "http://zh.wikipedia.org/wiki/%E6%9D%8E%E9%9B%85%E5%8D%BF",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://zh.wikipedia.org/wiki/%E6%9D%8E%E9%9B%85%E5%8D%BF"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "台北市自主学习试验计划·学生手册",
                "url": "http://www.alearn.org.tw/alearn_schools/st_handbook/index.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.alearn.org.tw/alearn_schools/st_handbook/index.html"
              },
              {
                "type": "text",
                "text": " | 自主学习促进会的"
              },
              {
                "type": "link",
                "text": "自学地图",
                "url": "http://www.alearn.org.tw/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.alearn.org.tw/"
              },
              {
                "type": "text",
                "text": " | 台湾另类学校的"
              },
              {
                "type": "link",
                "text": "链接",
                "url": "http://www.alearn.org.tw/mag/doc/b000201.htm",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.alearn.org.tw/mag/doc/b000201.htm"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "国际民主教育网",
                "url": "http://www.educationrevolution.org/demschool.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.educationrevolution.org/demschool.html"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "在家上学_维基百科",
                "url": "http://zh.wikipedia.org/wiki/%E5%9C%A8%E5%AE%B6%E8%87%AA%E5%AD%B8",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://zh.wikipedia.org/wiki/%E5%9C%A8%E5%AE%B6%E8%87%AA%E5%AD%B8"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "民主学校_维基百科",
                "url": "http://zh.wikipedia.org/wiki/%E6%B0%91%E4%B8%BB%E5%AD%B8%E6%A0%A1",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://zh.wikipedia.org/wiki/%E6%B0%91%E4%B8%BB%E5%AD%B8%E6%A0%A1"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "另类教育_危机百科",
                "url": "http://zh.wikipedia.org/wiki/%E5%8F%A6%E7%B1%BB%E5%AD%A6%E6%A0%A1",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://zh.wikipedia.org/wiki/%E5%8F%A6%E7%B1%BB%E5%AD%A6%E6%A0%A1"
              }
            ],
            "children": []
          },
          {
            "name": "Bookstart",
            "url": "http://www.bookstart.org.uk/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.bookstart.org.uk/",
            "status": "listed",
            "rawText": "Bookstart：inspiring a love of books in every child（哈哈姐推荐的儿童阅读网站）",
            "segments": [
              {
                "type": "link",
                "text": "Bookstart",
                "url": "http://www.bookstart.org.uk/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.bookstart.org.uk/"
              },
              {
                "type": "text",
                "text": "：inspiring a love of books in every child（哈哈姐推荐的儿童阅读网站）"
              }
            ],
            "children": []
          },
          {
            "name": "BookTime",
            "url": "http://www.booktime.org.uk/sitemap/#/d/readingjourney/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.booktime.org.uk/sitemap/#/d/readingjourney/",
            "status": "listed",
            "rawText": "BookTime（哈哈姐推荐的儿童阅读网站）",
            "segments": [
              {
                "type": "link",
                "text": "BookTime",
                "url": "http://www.booktime.org.uk/sitemap/#/d/readingjourney/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.booktime.org.uk/sitemap/#/d/readingjourney/"
              },
              {
                "type": "text",
                "text": "（哈哈姐推荐的儿童阅读网站）"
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
    "id": "ngo-3",
    "library": "ngo",
    "title": "慈善基金会",
    "intro": [
      {
        "text": "由于对慈善基金会的关注还很不够，所以哪些基金会专注于哪一块，尤其是哪些基金会专注于教育项目，还有待挖掘，许多基金会本身似乎也还在寻找自己的方向。（另注：部分“项目型基金会”，如滋根基金会、桂鑫慈善基金会、真爱梦想基金会等，因为部分项目在基金会事务中所占分量比较重，在上面汇总各类公益教育项目时已经纳入列表，这儿没有再添加。）",
        "segments": [
          {
            "type": "text",
            "text": "由于对慈善基金会的关注还很不够，所以哪些基金会专注于哪一块，尤其是哪些基金会专注于教育项目，还有待挖掘，许多基金会本身似乎也还在寻找自己的方向。（另注：部分“项目型基金会”，如滋根基金会、桂鑫慈善基金会、真爱梦想基金会等，因为部分项目在基金会事务中所占分量比较重，在上面汇总各类公益教育项目时已经纳入列表，这儿没有再添加。）"
          }
        ]
      }
    ],
    "items": [],
    "subsections": [
      {
        "id": "ngo-3-1",
        "title": "拟专项",
        "intro": [],
        "items": [
          {
            "name": "心平公益基金会",
            "url": "http://www.xinping.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.xinping.org/",
            "status": "listed",
            "rawText": "心平公益基金会（专注于图书馆项目）",
            "segments": [
              {
                "type": "link",
                "text": "心平公益基金会",
                "url": "http://www.xinping.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.xinping.org/"
              },
              {
                "type": "text",
                "text": "（专注于图书馆项目）"
              }
            ],
            "children": []
          },
          {
            "name": "香港陈一心家族基金会",
            "url": "http://www.chenyetsenfoundation.org/index_sc.html",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chenyetsenfoundation.org/index_sc.html",
            "status": "listed",
            "rawText": "香港陈一心家族基金会（专注于儿童阅读和图书馆建设）",
            "segments": [
              {
                "type": "link",
                "text": "香港陈一心家族基金会",
                "url": "http://www.chenyetsenfoundation.org/index_sc.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chenyetsenfoundation.org/index_sc.html"
              },
              {
                "type": "text",
                "text": "（专注于儿童阅读和图书馆建设）"
              }
            ],
            "children": []
          },
          {
            "name": "康运基金会",
            "url": "http://blog.sina.com.cn/kangyunfoundation",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/kangyunfoundation",
            "status": "listed",
            "rawText": "康运基金会",
            "segments": [
              {
                "type": "link",
                "text": "康运基金会",
                "url": "http://blog.sina.com.cn/kangyunfoundation",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://blog.sina.com.cn/kangyunfoundation"
              }
            ],
            "children": []
          },
          {
            "name": "华民慈善基金会",
            "url": "http://www.chinahuamin.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chinahuamin.org/",
            "status": "listed",
            "rawText": "华民慈善基金会（大学生就业扶助项目）",
            "segments": [
              {
                "type": "link",
                "text": "华民慈善基金会",
                "url": "http://www.chinahuamin.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chinahuamin.org/"
              },
              {
                "type": "text",
                "text": "（"
              },
              {
                "type": "link",
                "text": "大学生就业扶助项目",
                "url": "http://dxsjy.chinahuamin.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://dxsjy.chinahuamin.org/"
              },
              {
                "type": "text",
                "text": "）"
              }
            ],
            "children": []
          },
          {
            "name": "友成企业家扶贫基金会",
            "url": "http://www.youcheng.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.youcheng.org/",
            "status": "listed",
            "rawText": "友成企业家扶贫基金会（友成大学）",
            "segments": [
              {
                "type": "link",
                "text": "友成企业家扶贫基金会",
                "url": "http://www.youcheng.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.youcheng.org/"
              },
              {
                "type": "text",
                "text": "（友成大学）"
              }
            ],
            "children": []
          },
          {
            "name": "光华基金会",
            "url": "http://www.ghstf.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ghstf.org/",
            "status": "listed",
            "rawText": "光华基金会（农家书屋，书海工程，新农村建设支持行动，专项基金）",
            "segments": [
              {
                "type": "link",
                "text": "光华基金会",
                "url": "http://www.ghstf.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ghstf.org/"
              },
              {
                "type": "text",
                "text": "（"
              },
              {
                "type": "link",
                "text": "农家书屋",
                "url": "http://www.zgnjsw.gov.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.zgnjsw.gov.cn/"
              },
              {
                "type": "text",
                "text": "，"
              },
              {
                "type": "link",
                "text": "书海工程",
                "url": "http://www.dobooks.net/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.dobooks.net/"
              },
              {
                "type": "text",
                "text": "，"
              },
              {
                "type": "link",
                "text": "新农村建设支持行动",
                "url": "http://www.wzjz.org/newweb/index.asp",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.wzjz.org/newweb/index.asp"
              },
              {
                "type": "text",
                "text": "，"
              },
              {
                "type": "link",
                "text": "专项基金",
                "url": "http://www.ghstf.org/2009-03-30-05-40-52.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ghstf.org/2009-03-30-05-40-52.html"
              },
              {
                "type": "text",
                "text": "）"
              }
            ],
            "children": []
          },
          {
            "name": "中国青少年发展基金会",
            "url": "http://www.cydf.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.cydf.org.cn/",
            "status": "listed",
            "rawText": "中国青少年发展基金会",
            "segments": [
              {
                "type": "link",
                "text": "中国青少年发展基金会",
                "url": "http://www.cydf.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.cydf.org.cn/"
              }
            ],
            "children": []
          },
          {
            "name": "中国少年儿童基金会",
            "url": "http://www.cctf.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.cctf.org.cn/",
            "status": "listed",
            "rawText": "中国少年儿童基金会 （春蕾计划，安康计划，教育资源援助）",
            "segments": [
              {
                "type": "link",
                "text": "中国少年儿童基金会",
                "url": "http://www.cctf.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.cctf.org.cn/"
              },
              {
                "type": "text",
                "text": " （春蕾计划，安康计划，"
              },
              {
                "type": "link",
                "text": "教育资源援助",
                "url": "http://cctf-org-cn.host400.cinternet.com.cn/ziyuan/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://cctf-org-cn.host400.cinternet.com.cn/ziyuan/"
              },
              {
                "type": "text",
                "text": "）"
              }
            ],
            "children": []
          },
          {
            "name": "宋庆龄基金会",
            "url": "http://www.sclf.org/gysy/gyxmf/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.sclf.org/gysy/gyxmf/",
            "status": "listed",
            "rawText": "宋庆龄基金会",
            "segments": [
              {
                "type": "link",
                "text": "宋庆龄基金会",
                "url": "http://www.sclf.org/gysy/gyxmf/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.sclf.org/gysy/gyxmf/"
              }
            ],
            "children": []
          },
          {
            "name": "北京华育助学基金会",
            "url": "http://www.huayv.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.huayv.org.cn/",
            "status": "listed",
            "rawText": "北京华育助学基金会",
            "segments": [
              {
                "type": "link",
                "text": "北京华育助学基金会",
                "url": "http://www.huayv.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.huayv.org.cn/"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-3-2",
        "title": "综合",
        "intro": [],
        "items": [
          {
            "name": "公益360网",
            "url": "http://www.chinag360.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chinag360.com/",
            "status": "listed",
            "rawText": "公益360网",
            "segments": [
              {
                "type": "link",
                "text": "公益360网",
                "url": "http://www.chinag360.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chinag360.com/"
              }
            ],
            "children": []
          },
          {
            "name": "南都基金会",
            "url": "http://www.naradafoundation.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.naradafoundation.org/",
            "status": "listed",
            "rawText": "南都基金会",
            "segments": [
              {
                "type": "link",
                "text": "南都基金会",
                "url": "http://www.naradafoundation.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.naradafoundation.org/"
              }
            ],
            "children": []
          },
          {
            "name": "壹基金",
            "url": "http://www.onefoundation.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.onefoundation.cn/",
            "status": "listed",
            "rawText": "壹基金",
            "segments": [
              {
                "type": "link",
                "text": "壹基金",
                "url": "http://www.onefoundation.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.onefoundation.cn/"
              }
            ],
            "children": []
          },
          {
            "name": "中国扶贫基金会",
            "url": "http://www.fupin.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.fupin.org.cn/",
            "status": "listed",
            "rawText": "中国扶贫基金会",
            "segments": [
              {
                "type": "link",
                "text": "中国扶贫基金会",
                "url": "http://www.fupin.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.fupin.org.cn/"
              }
            ],
            "children": []
          },
          {
            "name": "中国妇女发展基金会",
            "url": "http://www.cwdf.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.cwdf.org.cn/",
            "status": "listed",
            "rawText": "中国妇女发展基金会",
            "segments": [
              {
                "type": "link",
                "text": "中国妇女发展基金会",
                "url": "http://www.cwdf.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.cwdf.org.cn/"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-3-3",
        "title": "相关论坛",
        "intro": [],
        "items": [
          {
            "name": "非公募基金发展论坛",
            "url": "http://www.cpff.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.cpff.org.cn/",
            "status": "listed",
            "rawText": "非公募基金发展论坛·腾讯公益频道对第二届（2011）论坛的报道",
            "segments": [
              {
                "type": "link",
                "text": "非公募基金发展论坛",
                "url": "http://www.cpff.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.cpff.org.cn/"
              },
              {
                "type": "text",
                "text": "·"
              },
              {
                "type": "link",
                "text": "腾讯公益频道对第二届（2011）论坛的报道",
                "url": "http://gongyi.qq.com/zt2010/cpff/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://gongyi.qq.com/zt2010/cpff/"
              }
            ],
            "children": []
          },
          {
            "name": "基金会中心网",
            "url": "http://www.foundationcenter.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.foundationcenter.org.cn/",
            "status": "listed",
            "rawText": "基金会中心网",
            "segments": [
              {
                "type": "link",
                "text": "基金会中心网",
                "url": "http://www.foundationcenter.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.foundationcenter.org.cn/"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-3-4",
        "title": "国际",
        "intro": [],
        "items": [
          {
            "name": "联合国儿童基金会",
            "url": "http://www.unicef.org/chinese/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.unicef.org/chinese/",
            "status": "listed",
            "rawText": "联合国儿童基金会（UNICEF）| 相关资源：学生和教师 | 青年 | 发展专家",
            "segments": [
              {
                "type": "link",
                "text": "联合国儿童基金会",
                "url": "http://www.unicef.org/chinese/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.unicef.org/chinese/"
              },
              {
                "type": "text",
                "text": "（UNICEF）| 相关资源："
              },
              {
                "type": "link",
                "text": "学生和教师",
                "url": "http://www.unicef.org/chinese/siteguide/resources.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.unicef.org/chinese/siteguide/resources.html"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "青年",
                "url": "http://www.unicef.org/chinese/siteguide/resources_20968.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.unicef.org/chinese/siteguide/resources_20968.html"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "发展专家",
                "url": "http://www.unicef.org/chinese/siteguide/resources_development.html",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.unicef.org/chinese/siteguide/resources_development.html"
              }
            ],
            "children": []
          },
          {
            "name": "福特基金会",
            "url": "http://www.fordfoundation.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.fordfoundation.org/",
            "status": "listed",
            "rawText": "福特基金会 | 国际奖学金计划 （关注教育改革和文化多样性）",
            "segments": [
              {
                "type": "link",
                "text": "福特基金会",
                "url": "http://www.fordfoundation.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.fordfoundation.org/"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "国际奖学金计划",
                "url": "http://www.china-ifp.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.china-ifp.org/"
              },
              {
                "type": "text",
                "text": " （关注教育改革和文化多样性）"
              }
            ],
            "children": []
          },
          {
            "name": "比尔和梅琳达·盖茨基金会",
            "url": "http://www.gatesfoundation.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.gatesfoundation.org/",
            "status": "listed",
            "rawText": "比尔和梅琳达·盖茨基金会 | 搜狐专题",
            "segments": [
              {
                "type": "link",
                "text": "比尔和梅琳达·盖茨基金会",
                "url": "http://www.gatesfoundation.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.gatesfoundation.org/"
              },
              {
                "type": "text",
                "text": " | "
              },
              {
                "type": "link",
                "text": "搜狐专题",
                "url": "http://gongyi.sohu.com/bmgf/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://gongyi.sohu.com/bmgf/"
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
    "id": "ngo-4",
    "library": "ngo",
    "title": "NGO研究机构",
    "intro": [],
    "items": [
      {
        "name": "中国人民大学非营利组织研究所",
        "url": "http://www.nporuc.org/",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.nporuc.org/",
        "status": "listed",
        "rawText": "中国人民大学非营利组织研究所 | 康晓光（专栏1，专栏2）",
        "segments": [
          {
            "type": "link",
            "text": "中国人民大学非营利组织研究所",
            "url": "http://www.nporuc.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.nporuc.org/"
          },
          {
            "type": "text",
            "text": " | 康晓光（"
          },
          {
            "type": "link",
            "text": "专栏1",
            "url": "http://www.nporuc.org/html/section/index.html",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.nporuc.org/html/section/index.html"
          },
          {
            "type": "text",
            "text": "，"
          },
          {
            "type": "link",
            "text": "专栏2",
            "url": "http://www.chinadevelopmentbrief.org.cn/columnpeople.php?id=19",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chinadevelopmentbrief.org.cn/columnpeople.php?id=19"
          },
          {
            "type": "text",
            "text": "）"
          }
        ],
        "children": []
      },
      {
        "name": "北大公民社会研究中心",
        "url": "http://www.ccsspku.org/",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ccsspku.org/",
        "status": "listed",
        "rawText": "北大公民社会研究中心 | 研究团队",
        "segments": [
          {
            "type": "link",
            "text": "北大公民社会研究中心",
            "url": "http://www.ccsspku.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ccsspku.org/"
          },
          {
            "type": "text",
            "text": " | "
          },
          {
            "type": "link",
            "text": "研究团队",
            "url": "http://www.ccsspku.org/about/group",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ccsspku.org/about/group"
          }
        ],
        "children": []
      },
      {
        "name": "清华大学NGO研究所",
        "url": "http://www.ngorc.org.cn/",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ngorc.org.cn/",
        "status": "archived",
        "rawText": "清华大学NGO研究所（网址失效） | 贾西津（专栏）",
        "segments": [
          {
            "type": "link",
            "text": "清华大学NGO研究所",
            "url": "http://www.ngorc.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ngorc.org.cn/"
          },
          {
            "type": "text",
            "text": "（网址失效） | 贾西津（"
          },
          {
            "type": "link",
            "text": "专栏",
            "url": "http://www.chinadevelopmentbrief.org.cn/columnpeople.php?id=17",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chinadevelopmentbrief.org.cn/columnpeople.php?id=17"
          },
          {
            "type": "text",
            "text": "）"
          }
        ],
        "children": []
      },
      {
        "name": "清华大学创新与社会责任研究中心",
        "url": "http://www.cisr-tsinghua.com/Index.asp",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.cisr-tsinghua.com/Index.asp",
        "status": "listed",
        "rawText": "清华大学创新与社会责任研究中心 | 邓国胜（专栏）",
        "segments": [
          {
            "type": "link",
            "text": "清华大学创新与社会责任研究中心",
            "url": "http://www.cisr-tsinghua.com/Index.asp",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.cisr-tsinghua.com/Index.asp"
          },
          {
            "type": "text",
            "text": " | 邓国胜（"
          },
          {
            "type": "link",
            "text": "专栏",
            "url": "http://www.chinadevelopmentbrief.org.cn/columnpeople.php?id=11",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chinadevelopmentbrief.org.cn/columnpeople.php?id=11"
          },
          {
            "type": "text",
            "text": "）"
          }
        ],
        "children": []
      },
      {
        "name": "中山大学公民社会中心",
        "url": "http://ics.sysu.edu.cn/",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://ics.sysu.edu.cn/",
        "status": "listed",
        "rawText": "中山大学公民社会中心 | 朱健刚（专栏） | 研究团队",
        "segments": [
          {
            "type": "link",
            "text": "中山大学公民社会中心",
            "url": "http://ics.sysu.edu.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://ics.sysu.edu.cn/"
          },
          {
            "type": "text",
            "text": " | 朱健刚（"
          },
          {
            "type": "link",
            "text": "专栏",
            "url": "http://www.chinadevelopmentbrief.org.cn/columnpeople.php?id=4",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chinadevelopmentbrief.org.cn/columnpeople.php?id=4"
          },
          {
            "type": "text",
            "text": "） | "
          },
          {
            "type": "link",
            "text": "研究团队",
            "url": "http://ics.sysu.edu.cn/yjpt/yjtd/index.htm",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://ics.sysu.edu.cn/yjpt/yjtd/index.htm"
          }
        ],
        "children": []
      },
      {
        "name": "浙大公民社会研究中心",
        "url": "http://www.icsd.org.cn/",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.icsd.org.cn/",
        "status": "listed",
        "rawText": "浙大公民社会研究中心 | 研究团队",
        "segments": [
          {
            "type": "link",
            "text": "浙大公民社会研究中心",
            "url": "http://www.icsd.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.icsd.org.cn/"
          },
          {
            "type": "text",
            "text": " | "
          },
          {
            "type": "link",
            "text": "研究团队",
            "url": "http://www.icsd.org.cn/group.php",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.icsd.org.cn/group.php"
          }
        ],
        "children": []
      },
      {
        "name": "社科院社会政策研究中心",
        "url": "http://www.chinasocialpolicy.org/",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chinasocialpolicy.org/",
        "status": "listed",
        "rawText": "社科院社会政策研究中心 | 杨团（简介，专栏）",
        "segments": [
          {
            "type": "link",
            "text": "社科院社会政策研究中心",
            "url": "http://www.chinasocialpolicy.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chinasocialpolicy.org/"
          },
          {
            "type": "text",
            "text": " | 杨团（"
          },
          {
            "type": "link",
            "text": "简介",
            "url": "http://finance.sina.com.cn/roll/20040429/1036745449.shtml",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://finance.sina.com.cn/roll/20040429/1036745449.shtml"
          },
          {
            "type": "text",
            "text": "，"
          },
          {
            "type": "link",
            "text": "专栏",
            "url": "http://www.chinadevelopmentbrief.org.cn/columnpeople.php?id=2",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chinadevelopmentbrief.org.cn/columnpeople.php?id=2"
          },
          {
            "type": "text",
            "text": "）"
          }
        ],
        "children": []
      },
      {
        "name": "北师大壹基金公益研究院",
        "url": "http://www.onefoundation.cn/zhuanti/bnu/index.htm",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.onefoundation.cn/zhuanti/bnu/index.htm",
        "status": "listed",
        "rawText": "北师大壹基金公益研究院",
        "segments": [
          {
            "type": "link",
            "text": "北师大壹基金公益研究院",
            "url": "http://www.onefoundation.cn/zhuanti/bnu/index.htm",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.onefoundation.cn/zhuanti/bnu/index.htm"
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "ngo-5",
    "library": "ngo",
    "title": "青年创业就业",
    "intro": [
      {
        "text": "作为“教育NGO”的补充，在这儿列出一些未来企业家和青年发展项目，个别项目是由商业组织办的公益类项目。",
        "segments": [
          {
            "type": "text",
            "text": "作为“教育NGO”的补充，在这儿列出一些未来企业家和青年发展项目，个别项目是由商业组织办的公益类项目。"
          }
        ]
      }
    ],
    "items": [],
    "subsections": [
      {
        "id": "ngo-5-1",
        "title": "未来企业家项目",
        "intro": [],
        "items": [
          {
            "name": "中国青年创业国际计划",
            "url": "http://www.ybc.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ybc.org.cn/",
            "status": "listed",
            "rawText": "中国青年创业国际计划（YBC）",
            "segments": [
              {
                "type": "link",
                "text": "中国青年创业国际计划",
                "url": "http://www.ybc.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ybc.org.cn/"
              },
              {
                "type": "text",
                "text": "（YBC）"
              }
            ],
            "children": []
          },
          {
            "name": "世界创业实验室",
            "url": "http://elab.icxo.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://elab.icxo.com/",
            "status": "listed",
            "rawText": "世界创业实验室（via世界经理人）",
            "segments": [
              {
                "type": "link",
                "text": "世界创业实验室",
                "url": "http://elab.icxo.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://elab.icxo.com/"
              },
              {
                "type": "text",
                "text": "（via世界经理人）"
              }
            ],
            "children": []
          }
        ],
        "groups": []
      },
      {
        "id": "ngo-5-2",
        "title": "青年发展项目",
        "intro": [],
        "items": [
          {
            "name": "单向街沙龙",
            "url": "http://http://www.mindmeters.com/blogind.asp?id=20",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://http//www.mindmeters.com/blogind.asp?id=20",
            "status": "listed",
            "rawText": "单向街沙龙",
            "segments": [
              {
                "type": "link",
                "text": "单向街沙龙",
                "url": "http://http://www.mindmeters.com/blogind.asp?id=20",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://http//www.mindmeters.com/blogind.asp?id=20"
              }
            ],
            "children": []
          },
          {
            "name": "社会预科",
            "url": "http://www.growup.org.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.growup.org.cn/",
            "status": "listed",
            "rawText": "社会预科",
            "segments": [
              {
                "type": "link",
                "text": "社会预科",
                "url": "http://www.growup.org.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.growup.org.cn/"
              }
            ],
            "children": []
          },
          {
            "name": "黄油青年论坛",
            "url": "http://site.douban.com/cy023/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://site.douban.com/cy023/",
            "status": "listed",
            "rawText": "黄油青年论坛",
            "segments": [
              {
                "type": "link",
                "text": "黄油青年论坛",
                "url": "http://site.douban.com/cy023/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://site.douban.com/cy023/"
              }
            ],
            "children": []
          },
          {
            "name": "CAPE全球青年实践网络",
            "url": "http://hicape.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://hicape.com/",
            "status": "listed",
            "rawText": "CAPE全球青年实践网络（简CAPE）",
            "segments": [
              {
                "type": "link",
                "text": "CAPE全球青年实践网络",
                "url": "http://hicape.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://hicape.com/"
              },
              {
                "type": "text",
                "text": "（简CAPE）"
              }
            ],
            "children": []
          },
          {
            "name": "AIESEC",
            "url": "http://aiesec.cn/china",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://aiesec.cn/china",
            "status": "listed",
            "rawText": "AIESEC（海外实习）",
            "segments": [
              {
                "type": "link",
                "text": "AIESEC",
                "url": "http://aiesec.cn/china",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://aiesec.cn/china"
              },
              {
                "type": "text",
                "text": "（海外实习）"
              }
            ],
            "children": []
          },
          {
            "name": "CNature",
            "url": "http://cnature.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://cnature.org/",
            "status": "listed",
            "rawText": "CNature（创意环保）",
            "segments": [
              {
                "type": "link",
                "text": "CNature",
                "url": "http://cnature.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://cnature.org/"
              },
              {
                "type": "text",
                "text": "（创意环保）"
              }
            ],
            "children": []
          },
          {
            "name": "iJoin",
            "url": "http://ijoin2012.iperry.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://ijoin2012.iperry.cn/",
            "status": "listed",
            "rawText": "iJoin（公益咨询）",
            "segments": [
              {
                "type": "link",
                "text": "iJoin",
                "url": "http://ijoin2012.iperry.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://ijoin2012.iperry.cn/"
              },
              {
                "type": "text",
                "text": "（公益咨询）"
              }
            ],
            "children": []
          },
          {
            "name": "VJoin",
            "url": "http://www.vjoinunion.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.vjoinunion.org/",
            "status": "listed",
            "rawText": "VJoin（公益实践）",
            "segments": [
              {
                "type": "link",
                "text": "VJoin",
                "url": "http://www.vjoinunion.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.vjoinunion.org/"
              },
              {
                "type": "text",
                "text": "（公益实践）"
              }
            ],
            "children": []
          },
          {
            "name": "TEDtoChina",
            "url": "http://tedtochina.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://tedtochina.com/",
            "status": "listed",
            "rawText": "TEDtoChina（创想）",
            "segments": [
              {
                "type": "link",
                "text": "TEDtoChina",
                "url": "http://tedtochina.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://tedtochina.com/"
              },
              {
                "type": "text",
                "text": "（创想）"
              }
            ],
            "children": []
          },
          {
            "name": "大未青年",
            "url": "http://bigappetite.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://bigappetite.org/",
            "status": "listed",
            "rawText": "大未青年（公益社交）",
            "segments": [
              {
                "type": "link",
                "text": "大未青年",
                "url": "http://bigappetite.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://bigappetite.org/"
              },
              {
                "type": "text",
                "text": "（公益社交）"
              }
            ],
            "children": []
          },
          {
            "name": "我可比",
            "url": "http://www.wecancompete.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.wecancompete.com/",
            "status": "listed",
            "rawText": "我可比（竞赛资讯）",
            "segments": [
              {
                "type": "link",
                "text": "我可比",
                "url": "http://www.wecancompete.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.wecancompete.com/"
              },
              {
                "type": "text",
                "text": "（竞赛资讯）"
              }
            ],
            "children": []
          },
          {
            "name": "新四年研究院",
            "url": "http://www.xinsinian.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.xinsinian.com/",
            "status": "listed",
            "rawText": "新四年研究院",
            "segments": [
              {
                "type": "link",
                "text": "新四年研究院",
                "url": "http://www.xinsinian.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.xinsinian.com/"
              }
            ],
            "children": []
          },
          {
            "name": "易社计划",
            "url": "http://www.ecselfellows.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ecselfellows.org/",
            "status": "listed",
            "rawText": "易社计划（社会企业家）",
            "segments": [
              {
                "type": "link",
                "text": "易社计划",
                "url": "http://www.ecselfellows.org/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.ecselfellows.org/"
              },
              {
                "type": "text",
                "text": "（社会企业家）"
              }
            ],
            "children": []
          },
          {
            "name": "追梦网",
            "url": "http://www.dreamore.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.dreamore.cn/",
            "status": "listed",
            "rawText": "追梦网（众包筹款）",
            "segments": [
              {
                "type": "link",
                "text": "追梦网",
                "url": "http://www.dreamore.cn/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.dreamore.cn/"
              },
              {
                "type": "text",
                "text": "（众包筹款）"
              }
            ],
            "children": []
          },
          {
            "name": "青年壮游",
            "url": "http://www.youthgt.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.youthgt.com/",
            "status": "listed",
            "rawText": "青年壮游（创意旅行）",
            "segments": [
              {
                "type": "link",
                "text": "青年壮游",
                "url": "http://www.youthgt.com/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.youthgt.com/"
              },
              {
                "type": "text",
                "text": "（创意旅行）"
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
    "id": "ngo-6",
    "library": "ngo",
    "title": "媒体的参与",
    "intro": [],
    "items": [
      {
        "name": "21世纪报系公益网",
        "url": "http://www.21gongyi.org/axkt/",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.21gongyi.org/axkt/",
        "status": "listed",
        "rawText": "21世纪报系公益网 | 红粉笔计划 | 小桔灯图书馆 | 爱普生·多媒体爱心课堂 | []",
        "segments": [
          {
            "type": "link",
            "text": "21世纪报系公益网",
            "url": "http://www.21gongyi.org/axkt/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.21gongyi.org/axkt/"
          },
          {
            "type": "text",
            "text": " | "
          },
          {
            "type": "link",
            "text": "红粉笔计划",
            "url": "http://www.21gongyi.org/redchalk_index.php",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.21gongyi.org/redchalk_index.php"
          },
          {
            "type": "text",
            "text": " | "
          },
          {
            "type": "link",
            "text": "小桔灯图书馆",
            "url": "http://www.21gongyi.org/xjd_index.php",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.21gongyi.org/xjd_index.php"
          },
          {
            "type": "text",
            "text": " | "
          },
          {
            "type": "link",
            "text": "爱普生·多媒体爱心课堂",
            "url": "http://www.21gongyi.org/axkt/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.21gongyi.org/axkt/"
          },
          {
            "type": "text",
            "text": " | []"
          }
        ],
        "children": []
      },
      {
        "name": "腾讯新乡村行动",
        "url": "http://news.qq.com/zt/2009/xxcyl/",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://news.qq.com/zt/2009/xxcyl/",
        "status": "listed",
        "rawText": "腾讯新乡村行动",
        "segments": [
          {
            "type": "link",
            "text": "腾讯新乡村行动",
            "url": "http://news.qq.com/zt/2009/xxcyl/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://news.qq.com/zt/2009/xxcyl/"
          }
        ],
        "children": []
      },
      {
        "name": "搜狐公益",
        "url": "http://gongyi.sohu.com/",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://gongyi.sohu.com/",
        "status": "listed",
        "rawText": "搜狐公益",
        "segments": [
          {
            "type": "link",
            "text": "搜狐公益",
            "url": "http://gongyi.sohu.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://gongyi.sohu.com/"
          }
        ],
        "children": [
          {
            "name": "应对变化：教育NGO的行动与思考",
            "url": "http://learning.sohu.com/s2009/jyngo/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://learning.sohu.com/s2009/jyngo/",
            "status": "listed",
            "rawText": "应对变化：教育NGO的行动与思考（2009）",
            "segments": [
              {
                "type": "link",
                "text": "应对变化：教育NGO的行动与思考",
                "url": "http://learning.sohu.com/s2009/jyngo/",
                "archiveUrl": "https://web.archive.org/web/20240616053520/http://learning.sohu.com/s2009/jyngo/"
              },
              {
                "type": "text",
                "text": "（2009）"
              }
            ],
            "children": []
          }
        ]
      },
      {
        "name": "网易公开课",
        "url": "http://v.163.com/open",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://v.163.com/open",
        "status": "listed",
        "rawText": "网易公开课",
        "segments": [
          {
            "type": "link",
            "text": "网易公开课",
            "url": "http://v.163.com/open",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://v.163.com/open"
          }
        ],
        "children": []
      },
      {
        "name": "新浪公益·扶贫助学",
        "url": "http://gongyi.sina.com.cn/gyzx/zx.html",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://gongyi.sina.com.cn/gyzx/zx.html",
        "status": "listed",
        "rawText": "新浪公益·扶贫助学",
        "segments": [
          {
            "type": "link",
            "text": "新浪公益·扶贫助学",
            "url": "http://gongyi.sina.com.cn/gyzx/zx.html",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://gongyi.sina.com.cn/gyzx/zx.html"
          }
        ],
        "children": []
      },
      {
        "name": "城市画报·快乐实习生",
        "url": "http://sxs.imartcc.com/",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://sxs.imartcc.com/",
        "status": "listed",
        "rawText": "城市画报·快乐实习生",
        "segments": [
          {
            "type": "link",
            "text": "城市画报·快乐实习生",
            "url": "http://sxs.imartcc.com/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://sxs.imartcc.com/"
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "ngo-7",
    "library": "ngo",
    "title": "其他教育NGO列表",
    "intro": [],
    "items": [
      {
        "name": "NGO网址列表·教育类",
        "url": "http://www.chinadevelopmentbrief.org.cn/ngoweblinklist.php?newclass=204000000",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chinadevelopmentbrief.org.cn/ngoweblinklist.php?newclass=204000000",
        "status": "listed",
        "rawText": "中国发展简报：NGO网址列表·教育类",
        "segments": [
          {
            "type": "text",
            "text": "中国发展简报："
          },
          {
            "type": "link",
            "text": "NGO网址列表·教育类",
            "url": "http://www.chinadevelopmentbrief.org.cn/ngoweblinklist.php?newclass=204000000",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.chinadevelopmentbrief.org.cn/ngoweblinklist.php?newclass=204000000"
          }
        ],
        "children": []
      },
      {
        "name": "教育NGO在线",
        "url": "http://www.edungo.org/ngo/",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.edungo.org/ngo/",
        "status": "listed",
        "rawText": "21世纪教育研究院：教育NGO在线",
        "segments": [
          {
            "type": "text",
            "text": "21世纪教育研究院："
          },
          {
            "type": "link",
            "text": "教育NGO在线",
            "url": "http://www.edungo.org/ngo/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.edungo.org/ngo/"
          }
        ],
        "children": []
      },
      {
        "name": "资源",
        "url": "http://zh.ruralchina.org/%E8%B5%84%E6%BA%90",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://zh.ruralchina.org/%E8%B5%84%E6%BA%90",
        "status": "listed",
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
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://zh.ruralchina.org/%E8%B5%84%E6%BA%90"
          }
        ],
        "children": []
      },
      {
        "name": "教育助学类NGO",
        "url": "http://www.hudong.com/categorypage/show/%E6%95%99%E8%82%B2%E5%8A%A9%E5%AD%A6%E7%B1%BBNGO/?prd=fenleishequ_zifenlei#focus",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.hudong.com/categorypage/show/%E6%95%99%E8%82%B2%E5%8A%A9%E5%AD%A6%E7%B1%BBNGO/?prd=fenleishequ_zifenlei#focus",
        "status": "listed",
        "rawText": "互动百科：教育助学类NGO",
        "segments": [
          {
            "type": "text",
            "text": "互动百科："
          },
          {
            "type": "link",
            "text": "教育助学类NGO",
            "url": "http://www.hudong.com/categorypage/show/%E6%95%99%E8%82%B2%E5%8A%A9%E5%AD%A6%E7%B1%BBNGO/?prd=fenleishequ_zifenlei#focus",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.hudong.com/categorypage/show/%E6%95%99%E8%82%B2%E5%8A%A9%E5%AD%A6%E7%B1%BBNGO/?prd=fenleishequ_zifenlei#focus"
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  },
  {
    "id": "ngo-8",
    "library": "ngo",
    "title": "其他信息",
    "intro": [
      {
        "text": "搜索 复制",
        "segments": [
          {
            "type": "text",
            "text": "搜索 复制"
          }
        ]
      }
    ],
    "items": [
      {
        "name": "京师论坛探索全民公益教育体系",
        "url": "http://gongyi.sina.com.cn/gyzx/2010-11-08/115421325.html",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://gongyi.sina.com.cn/gyzx/2010-11-08/115421325.html",
        "status": "listed",
        "rawText": "京师论坛探索全民公益教育体系——摘要：清华大学创新和社会责任研究中心主任邓国胜总结了四点挑战：教育供给不足、资源分布不均、教学者脱离实践、人员流失。……资料统计，目前中国有476万公益从业人员，他们是巨大的受教育市场，但真正受过专业培训的人数寥寥。在全国开展公共管理学院的高校中，只有38所开设了非营利组织的课程，除了课程稀缺外，师资力量也严重不足，开课教师兼职开课多，专业开课少。此外，公益教育资源分布倾向于硕士、博士等高端人群，忽视了庞大的本科生群体。邓国胜说，在大学里给本科生开NGO课程很难，听课名额很少，一门课只有50个，学生们必须通过抽签来获得听课机会。教师本身的公益知识也不断受到挑战。大学和政府系统相对封闭，教师本身缺乏公益行业从业经验，在教授实践者时往往心有余而力不足。一旦完成公益教育也并不意味着人才能够进入公益领域发挥作用，由于缺乏具有吸引力的薪资水平和值得尊敬的工作环境，许多人才在毕业后直接进入别的行业，而不是投身公益。",
        "segments": [
          {
            "type": "link",
            "text": "京师论坛探索全民公益教育体系",
            "url": "http://gongyi.sina.com.cn/gyzx/2010-11-08/115421325.html",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://gongyi.sina.com.cn/gyzx/2010-11-08/115421325.html"
          },
          {
            "type": "text",
            "text": "——摘要：清华大学创新和社会责任研究中心主任邓国胜总结了四点挑战：教育供给不足、资源分布不均、教学者脱离实践、人员流失。……资料统计，目前中国有476万公益从业人员，他们是巨大的受教育市场，但真正受过专业培训的人数寥寥。在全国开展公共管理学院的高校中，只有38所开设了非营利组织的课程，除了课程稀缺外，师资力量也严重不足，开课教师兼职开课多，专业开课少。此外，公益教育资源分布倾向于硕士、博士等高端人群，忽视了庞大的本科生群体。邓国胜说，在大学里给本科生开NGO课程很难，听课名额很少，一门课只有50个，学生们必须通过抽签来获得听课机会。教师本身的公益知识也不断受到挑战。大学和政府系统相对封闭，教师本身缺乏公益行业从业经验，在教授实践者时往往心有余而力不足。一旦完成公益教育也并不意味着人才能够进入公益领域发挥作用，由于缺乏具有吸引力的薪资水平和值得尊敬的工作环境，许多人才在毕业后直接进入别的行业，而不是投身公益。"
          }
        ],
        "children": []
      },
      {
        "name": "教育NGO在线",
        "url": "http://edungo.org/ngo",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://edungo.org/ngo",
        "status": "listed",
        "rawText": "教育NGO在线按照工作领域，对教育NGO大致分为七类：1、公众倡导和政策影响；2、多元教育资源开发和提供；3、教育专业发展与技术支持；4、志愿者组织；5、公益学校；6、特殊教育；7、社会化学习组织。（09年11月27~28日“应对变化：教育NGO的行动与思考”研讨会上梁晓燕老师首次提出该分类，同时“社会化学习”也因为我们介绍教育大发现社区在中小学信息技术教育方面的探索，首次被教育NGO领域所认知。）",
        "segments": [
          {
            "type": "link",
            "text": "教育NGO在线",
            "url": "http://edungo.org/ngo",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://edungo.org/ngo"
          },
          {
            "type": "text",
            "text": "按照工作领域，对教育NGO大致分为七类：1、"
          },
          {
            "type": "link",
            "text": "公众倡导和政策影响",
            "url": "http://www.edungo.org/ngo/list.asp?pid=24",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.edungo.org/ngo/list.asp?pid=24"
          },
          {
            "type": "text",
            "text": "；2、"
          },
          {
            "type": "link",
            "text": "多元教育资源开发和提供",
            "url": "http://www.edungo.org/ngo/list.asp?pid=25",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.edungo.org/ngo/list.asp?pid=25"
          },
          {
            "type": "text",
            "text": "；3、"
          },
          {
            "type": "link",
            "text": "教育专业发展与技术支持",
            "url": "http://www.edungo.org/ngo/list.asp?pid=26",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.edungo.org/ngo/list.asp?pid=26"
          },
          {
            "type": "text",
            "text": "；4、"
          },
          {
            "type": "link",
            "text": "志愿者组织",
            "url": "http://www.edungo.org/ngo/list.asp?pid=27",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.edungo.org/ngo/list.asp?pid=27"
          },
          {
            "type": "text",
            "text": "；5、"
          },
          {
            "type": "link",
            "text": "公益学校",
            "url": "http://www.edungo.org/ngo/list.asp?pid=28",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.edungo.org/ngo/list.asp?pid=28"
          },
          {
            "type": "text",
            "text": "；6、"
          },
          {
            "type": "link",
            "text": "特殊教育",
            "url": "http://www.edungo.org/ngo/list.asp?pid=32",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.edungo.org/ngo/list.asp?pid=32"
          },
          {
            "type": "text",
            "text": "；7、"
          },
          {
            "type": "link",
            "text": "社会化学习组织",
            "url": "http://www.edungo.org/ngo/list.asp?pid=29",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.edungo.org/ngo/list.asp?pid=29"
          },
          {
            "type": "text",
            "text": "。（09年11月27~28日“"
          },
          {
            "type": "link",
            "text": "应对变化：教育NGO的行动与思考",
            "url": "http://learning.sohu.com/s2009/jyngo/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://learning.sohu.com/s2009/jyngo/"
          },
          {
            "type": "text",
            "text": "”研讨会上梁晓燕老师首次提出该分类，同时“社会化学习”也因为我们介绍"
          },
          {
            "type": "link",
            "text": "教育大发现",
            "url": "http://sociallearnlab.org/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://sociallearnlab.org/"
          },
          {
            "type": "text",
            "text": "社区在中小学信息技术教育方面的探索，首次被教育NGO领域所认知。）"
          }
        ],
        "children": []
      },
      {
        "name": "中国慈善，在等一条鞭子",
        "url": "http://www.nfcmag.com/articles/3145/",
        "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.nfcmag.com/articles/3145/",
        "status": "listed",
        "rawText": "中国慈善，在等一条鞭子（南风窗，2011.9）| 附中国公益慈善网（民政部主办）",
        "segments": [
          {
            "type": "link",
            "text": "中国慈善，在等一条鞭子",
            "url": "http://www.nfcmag.com/articles/3145/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.nfcmag.com/articles/3145/"
          },
          {
            "type": "text",
            "text": "（南风窗，2011.9）| 附"
          },
          {
            "type": "link",
            "text": "中国公益慈善网",
            "url": "http://www.juanzhu.gov.cn/",
            "archiveUrl": "https://web.archive.org/web/20240616053520/http://www.juanzhu.gov.cn/"
          },
          {
            "type": "text",
            "text": "（民政部主办）"
          }
        ],
        "children": []
      }
    ],
    "subsections": []
  }
];
