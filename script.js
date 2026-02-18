// ========================================
// 毛小青个人网站 - JavaScript (多语言版本)
// ========================================

// 多语言翻译数据
const translations = {
    zh: {
        nav: {
            home: "首页",
            about: "关于我",
            achievements: "战绩",
            journey: "成长路",
            funfacts: "趣闻",
            gallery: "瞬间",
            contact: "联系我"
        },
        hero: {
            badge: "直播运营总监 · 8年互联网老兵",
            greeting: "你好，我是",
            subtitle: "从0到1搭建直播帝国 · 带领50人团队创造<span class='highlight'>3000万+</span>月GMV",
            cta: {
                more: "了解更多",
                contact: "联系我"
            },
            scroll: "向下滚动"
        },
        stats: {
            years: "年经验",
            team: "人团队",
            gmv: "月GMV",
            growth: "增长峰值"
        },
        about: {
            title: "关于我",
            desc: "一个相信\"数据会说话，但人更要有温度\"的直播运营人",
            card1: {
                title: "多面手",
                desc: "从主播、场控、运营、客服到短视频、投手，我跑通过直播间的每一个环节。这让我理解每个岗位的真实痛点，也让我成为一个真正懂业务的操盘手。"
            },
            card2: {
                title: "从0到1专家",
                desc: "擅长搭建团队和体系，曾亲手搭建多个全国第一直播间，每个直播间都做到类目前三。从一个人到50人团队，从0到3000万月GMV。"
            },
            card3: {
                title: "团队粘合剂",
                desc: "从基层到总监，我和各个层级的人都能愉快合作。团队说我像\"充电宝\"，总能给大家能量。现在我在蒙特利尔，期待与志同道合的伙伴合作！"
            },
            quote: "直播不只是卖货，更是一场与观众的对话。数据是冰冷的，但背后的每一个点击都是一个真实的人。",
            quoteAuthor: "— 毛小青的工作哲学"
        },
        achievements: {
            title: "战绩墙",
            desc: "数字背后的故事，每一个都是熬夜和勇气的味道",
            card1: {
                label: "单月GMV峰值",
                desc: "抖音行业带货排行榜第一"
            },
            card2: {
                number: "全国第一",
                label: "直播间排名",
                desc: "从0搭建的品牌直播间"
            },
            card3: {
                label: "同比增长",
                desc: "2023年上半年战绩"
            },
            card4: {
                label: "团队规模",
                desc: "从1个人到50人团队"
            },
            card5: {
                number: "单场300万+",
                label: "直播GMV",
                desc: "单日GMV突破1000万，短视频/千川引流数据均高于同行"
            }
        },
        timeline: {
            title: "成长路",
            desc: "从发传单到直播运营总监，这条路我走了8年",
            item1: {
                title: "大学时期 · 百折不挠的打工女王",
                desc: "中国计量大学市场营销专业。大学期间为了锻炼自己，做过发传单、电话销售、收银员、售货员...几乎所有能想到的兼职我都做过。最骄傲的是做房产销售，入职仅2个月就成为<span class='highlight-text'>门店销冠</span>！这段经历让我明白：只要肯拼，没有做不到的事。",
                tag1: "奖学金",
                tag2: "房产销冠",
                tag3: "浙江省竞赛获奖"
            },
            item2: {
                title: "银泰百货 · 运营助理",
                desc: "从现场的日常管理起步，到辅助品牌实现销售突破，再到初探新零售的蓝海，晋升为项目负责人。那时候还不知道，这次线上业务的勇敢探索，这会改变我的职业轨迹。",
                tag1: "卖场运营",
                tag2: "微信运营",
                tag3: "新零售探索"
            },
            item3: {
                title: "百诚集团 · 社群运营负责人",
                desc: "开始玩社群，学习如何让用户\"上瘾\"。策划线上线下活动，看着社群从几十人涨到几万人，那种成就感至今难忘。",
                tag1: "社群运营",
                tag2: "用户增长",
                tag3: "活动策划"
            },
            item4: {
                title: "百诚集团 · 直播运营经理（上）",
                desc: "0-1搭建天猫直播团队！公司没人懂直播，我一个人扛下了所有：主播、场控、运营、客服、短视频、投手...白天当主播，晚上剪视频，凌晨还在盯数据。那段时间每天睡4小时，但看着直播间从0人到场观过万，类目排名冲进前三，一切都值了！",
                tag1: "天猫直播",
                tag2: "全能选手",
                tag3: "类目第一"
            },
            item5: {
                title: "百诚集团 · 直播运营总监（上）",
                desc: "天猫直播已经做到类目前三，团队也稳定了。但我做了一个让所有人惊讶的决定：转战抖音，从头再来！很多人不理解，但我觉得，舒适区待久了会生锈。于是再次从0开始，学习抖音算法、研究短视频、摸索千川投放...又一次的艰难起步。",
                tag1: "转战抖音",
                tag2: "二次创业",
                tag3: "勇气可嘉"
            },
            item6: {
                title: "百诚集团 · 直播运营总监（下）",
                desc: "抖音直播间终于起飞了！带领50人团队，单月GMV破3000万，成为品牌全国第一直播间。2023年上半年销售同比增长700%，我拿到了公司利润分红！两次从0到1，两次全国第一，证明了：勇气+坚持=无限可能。",
                tag1: "50人团队",
                tag2: "利润分红",
                tag3: "全国第一",
                tag4: "700%增长"
            },
            item7: {
                title: "新篇章 · 加拿大蒙特利尔",
                desc: "2025年7月，我做出了人生中最疯狂的决定：抛弃一切，离开中国，来到加拿大蒙特利尔。8年的积累，50人的团队，3000万的月GMV...一切归零，重新开始。很多人说我疯了，但我觉得，人生就是要不断挑战自己。现在我在蒙特利尔，带着8年的直播运营经验，寻找志同道合的合作伙伴，一起在这片新天地创造奇迹！",
                tag1: "新的开始",
                tag2: "寻找合作",
                tag3: "蒙特利尔"
            }
        },
        funfacts: {
            title: "你不知道的事",
            desc: "工作之外，我也是一个有趣的人（至少我是这么认为的）",
            card1: {
                title: "隐藏的主播魂",
                desc: "虽然现在是幕后操盘手，但我曾经也是能对着镜头侃侃而谈9小时不停歇的人。现在看到镜头还是会手痒，说不定哪天就在蒙特利尔开直播了！"
            },
            card2: {
                title: "伪学霸的自我修养",
                desc: "中国计量大学市场营销专业，在校期间拿过几次奖学金，还在浙江省市场营销大赛混了个二等奖。别问我怎么拿的，问就是运气+实力！"
            },
            card3: {
                title: "天生的销售玩家",
                desc: "对我来说，销售不是一个维持生计的工作，而是一场永不落幕的热爱。我痴迷于从0到1破冰的过程，享受成交瞬间带来的多巴胺。别人看销售是压力，我看销售是征服——那种把好产品卖给对的人带来的成就感，真的很上瘾。"
            },
            card4: {
                title: "目标导向型人格",
                desc: "给自己定下的目标一定要完成。2023年团队增长700%不是运气，是每天盯着KPI睡觉的执念。来了加拿大，新目标正在酝酿中..."
            },
            card5: {
                title: "团队充电宝",
                desc: "团队成员说我是\"行走的充电宝\"，再丧的日子看到我都能满血复活。保持正能量是我的超能力！现在在蒙特利尔，我也要做这里的\"充电宝\"。"
            },
            card6: {
                title: "勇气值MAX",
                desc: "30岁抛弃一切来加拿大重新开始，这不是冲动，是深思熟虑后的勇气。人生只有一次，我想看看自己的极限在哪里。蒙特利尔，我来了！"
            }
        },
        skills: {
            title: "技能树",
            desc: "8年修炼，点亮的技能点",
            cat1: {
                title: "运营技能",
                skill1: "直播运营",
                skill2: "数据分析",
                skill3: "选品策划",
                skill4: "社群运营"
            },
            cat2: {
                title: "管理能力",
                skill1: "团队搭建",
                skill2: "人员培训",
                skill3: "跨部门协作",
                skill4: "KPI管理"
            },
            cat3: {
                title: "平台工具",
                tag1: "短视频运营",
                tag2: "微信生态",
                tag3: "数据分析工具",
                tag4: "淘宝运营",
                tag5: "社群工具"
            }
        },
        gallery: {
            title: "精彩瞬间",
            desc: "那些值得纪念的时刻，记录着我的成长轨迹",
            item1: { title: "2017年入职银泰百货", desc: "开启新零售探索之路，从现场管理到项目负责人" },
            item2: { title: "入职房产销售", desc: "2个月成为门店销冠，实力证明一切" },
            item3: { title: "房产销冠奖励", desc: "销冠荣誉时刻，努力终有回报" },
            item4: { title: "2021年内容PK赛第一名", desc: "专业能力获得认可，内容创作实力展现" },
            item5: { title: "2021年双十一凌晨2:30打卡", desc: "奋斗到凌晨的见证，电商人的拼搏精神" },
            item6: { title: "2022年成为品牌优秀代表", desc: "努力终有回报，从运营到品牌代表的蜕变" },
            item7: { title: "2022年全国第一出差青岛", desc: "疫情期间冲在前线，作为品牌优秀代表出差" },
            item8: { title: "首个日销破200万", desc: "里程碑时刻，直播间的突破与成长" },
            item9: { title: "直播在线人数9000+", desc: "直播间人气巅峰，从0到9000+的见证" },
            item10: { title: "2023年带领团队拜年", desc: "50人团队的凝聚力，从1个人到50人团队" },
            item11: { title: "2023年双十一目标超额完成", desc: "亲手写下目标并超额完成，目标导向的最佳证明" },
            item12: { title: "2023年7月浙大开学", desc: "从实战派到学术派，带着硝烟味走进课堂" },
            item13: { title: "在浙大收获满满的友情", desc: "学习路上的珍贵友谊，与志同道合者同行" },
            item14: { title: "2024年12月浙大毕业", desc: "一年半学习圆满结束，从指挥官到求学者的蜕变" },
            item15: { title: "2025年拿到浙大毕业证", desc: "新的里程碑，工商管理研修班的圆满收官" },
            item16: { title: "2025年校园直播项目落地", desc: "将8年直播经验带到校园，开拓新领域" },
            item17: { title: "2025年7月来加拿大", desc: "人生新篇章，一切归零重新开始，开启蒙特利尔新生活" }
        },
        contact: {
            title: "联系我",
            desc: "有好项目？想合作？或者只是想聊聊直播？随时欢迎！",
            phone: { label: "电话" },
            email: { label: "邮箱" },
            wechat: { label: "微信" },
            location: { label: "位置", value: "加拿大蒙特利尔" },
            cta: {
                title: "期待与你合作！🤝",
                desc: "我在蒙特利尔，带着8年的直播运营经验，正在寻找志同道合的合作伙伴。无论是直播运营咨询、团队搭建指导，还是一起创业，我都很乐意分享我的经验，也期待与你一起在这片新天地创造奇迹！",
                call: "直接拨打",
                email: "发送邮件"
            }
        },
        footer: {
            slogan: "直播运营魔法师 ✨",
            copyright: "&copy; 2024 毛小青. All rights reserved. | 用 ❤️ 和勇气制作"
        }
    },
    en: {
        nav: {
            home: "Home",
            about: "About",
            achievements: "Achievements",
            journey: "Journey",
            funfacts: "Fun Facts",
            gallery: "Gallery",
            contact: "Contact"
        },
        hero: {
            badge: "Live Streaming Director · 8 Years Experience",
            greeting: "Hi, I'm",
            subtitle: "Built live streaming empire from 0 to 1 · Led 50-person team to achieve <span class='highlight'>30M+</span> monthly GMV",
            location: "Now in Montreal, Canada · Looking for Partners",
            cta: {
                more: "Learn More",
                contact: "Contact Me"
            },
            scroll: "Scroll Down"
        },
        stats: {
            years: "Years Exp.",
            team: "Team Size",
            gmv: "Monthly GMV",
            growth: "Peak Growth"
        },
        about: {
            title: "About Me",
            desc: "A live streaming operator who believes 'data speaks, but people need warmth'",
            card1: {
                title: "Versatile Player",
                desc: "From host, field control, operation, customer service to short videos and ad placement - I've run through every aspect of live streaming. This helps me understand the real pain points of each position and become a true business operator."
            },
            card2: {
                title: "0-to-1 Expert",
                desc: "Expert in building teams and systems. Built multiple #1 live streaming rooms from scratch, all ranking top 3 in their categories. From 1 person to 50-person team, from 0 to 30M monthly GMV."
            },
            card3: {
                title: "Team Glue",
                desc: "From grassroots to director, I collaborate well with all levels. My team calls me a 'power bank' - always energizing everyone! Now in Montreal, looking forward to partnering with like-minded people!"
            },
            quote: "Live streaming is not just about selling, it's a conversation with the audience. Data is cold, but every click behind it is a real person.",
            quoteAuthor: "— Mao Xiaoqing's Work Philosophy"
        },
        achievements: {
            title: "Achievements",
            desc: "Stories behind the numbers, each filled with late nights and courage",
            card1: {
                label: "Peak Monthly GMV",
                desc: "Ranked #1 on Douyin Industry Sales Chart"
            },
            card2: {
                number: "National #1",
                label: "Live Room Ranking",
                desc: "Brand live room built from scratch"
            },
            card3: {
                label: "YoY Growth",
                desc: "First half of 2023 performance"
            },
            card4: {
                label: "Team Scale",
                desc: "From 1 person to 50-person team"
            },
            card5: {
                number: "3M+ Per Session",
                label: "Live GMV",
                desc: "Daily GMV exceeded 10M, short video and ad traffic data above industry average"
            }
        },
        timeline: {
            title: "My Journey",
            desc: "From flyer distributor to Live Streaming Director, an 8-year journey",
            item1: {
                title: "University · The Unstoppable Side Hustle Queen",
                desc: "Marketing major at China Jiliang University. To challenge myself, I did almost every part-time job imaginable: flyer distribution, telemarketing, cashier, sales clerk... My proudest moment was becoming the <span class='highlight-text'>top real estate salesperson</span> within just 2 months of joining! This taught me: if you're willing to work hard, nothing is impossible.",
                tag1: "Scholarships",
                tag2: "Sales Champion",
                tag3: "Provincial Competition Winner"
            },
            item2: {
                title: "Yintai Department Store · Operations Assistant",
                desc: "Started from on-site daily management, to assisting brands achieve sales breakthroughs, then exploring the blue ocean of new retail, and finally promoted to project leader. Little did I know that this brave exploration of online business would change my career trajectory.",
                tag1: "Store Operations",
                tag2: "WeChat Operations",
                tag3: "New Retail Exploration"
            },
            item3: {
                title: "Baicheng Group · Community Operations Lead",
                desc: "Started playing with community operations, learning how to make users 'addicted'. Planned online and offline events, watched the community grow from dozens to tens of thousands.",
                tag1: "Community Ops",
                tag2: "User Growth",
                tag3: "Event Planning"
            },
            item4: {
                title: "Baicheng Group · Live Streaming Manager (Part 1)",
                desc: "Built Tmall live streaming team from 0 to 1! No one in the company understood live streaming, so I took on everything: host, field control, operations, customer service, short videos, ad placement... Host by day, editing videos by night, monitoring data at midnight. Sleeping 4 hours a day, but watching the live room grow from 0 to 10K+ viewers, ranking top 3 in category - worth every minute!",
                tag1: "Tmall Live",
                tag2: "All-Rounder",
                tag3: "Category #1"
            },
            item5: {
                title: "Baicheng Group · Live Streaming Director (Part 1)",
                desc: "Tmall live streaming was already top 3 in category, team was stable. But I made a shocking decision: switch to Douyin, start over! Many didn't understand, but I believe comfort zones make you rusty. So I started from 0 again, learning Douyin algorithms, researching short videos, exploring ad placement... Another difficult beginning.",
                tag1: "Switch to Douyin",
                tag2: "Second Startup",
                tag3: "Courageous"
            },
            item6: {
                title: "Baicheng Group · Live Streaming Director (Part 2)",
                desc: "Douyin live room finally took off! Led 50-person team, monthly GMV exceeded 30M, became the brand's #1 live streaming room nationally. First half 2023 sales grew 700% YoY, I received company profit sharing! Two 0-to-1 journeys, two national #1s, proving: courage + persistence = infinite possibilities.",
                tag1: "50-Person Team",
                tag2: "Profit Sharing",
                tag3: "National #1",
                tag4: "700% Growth"
            },
            item7: {
                title: "New Chapter · Montreal, Canada",
                desc: "July 2025, I made the craziest decision of my life: leave everything behind, leave China, come to Montreal, Canada. 8 years of accumulation, 50-person team, 30M monthly GMV... everything reset to zero, starting fresh. Many say I'm crazy, but I believe life is about constantly challenging yourself. Now I'm in Montreal with 8 years of live streaming experience, looking for like-minded partners to create miracles in this new world!",
                tag1: "New Beginning",
                tag2: "Looking for Partners",
                tag3: "Montreal"
            }
        },
        funfacts: {
            title: "Fun Facts",
            desc: "Beyond work, I'm also an interesting person (at least I think so)",
            card1: {
                title: "Hidden Host Soul",
                desc: "Though now behind the scenes, I used to be able to talk to the camera for 9 hours straight without stopping. Still get itchy fingers when I see a camera - maybe I'll start streaming in Montreal someday!"
            },
            card2: {
                title: "Pseudo-Scholar Self-Cultivation",
                desc: "Marketing major at China Jiliang University, got scholarships a few times, and somehow won second prize in Zhejiang Provincial Marketing Competition. Don't ask how - just luck and strength!"
            },
            card3: {
                title: "Born Sales Player",
                desc: "For me, sales is not a job to make a living, but an endless passion. I'm obsessed with the process of breaking ice from 0 to 1, enjoying the dopamine rush of closing deals. Others see sales as pressure, I see it as conquest - the sense of achievement from selling the right product to the right person is truly addictive."
            },
            card4: {
                title: "Goal-Oriented Personality",
                desc: "Goals I set must be achieved. 700% team growth in 2023 wasn't luck - it was obsession with KPIs. New goals brewing now that I'm in Canada..."
            },
            card5: {
                title: "Team Power Bank",
                desc: "My team calls me a 'walking power bank' - even the gloomiest days get recharged when they see me. Staying positive is my superpower! Now in Montreal, I want to be the 'power bank' here too."
            },
            card6: {
                title: "Courage MAX",
                desc: "Starting over in Canada at 30 isn't impulsive - it's courage after deep thought. You only live once, I want to see where my limits are. Montreal, here I come!"
            }
        },
        gallery: {
            title: "Gallery",
            desc: "Moments worth remembering, recording my growth journey",
            item1: { title: "Joined Yintai Department Store 2017", desc: "Started new retail exploration journey, from on-site management to project leader" },
            item2: { title: "Joined Real Estate Sales", desc: "Became store champion in 2 months, strength proves everything" },
            item3: { title: "Sales Champion Reward", desc: "Champion honor moment, hard work pays off" },
            item4: { title: "2021 Content PK Competition 1st Place", desc: "Professional ability recognized, content creation strength demonstrated" },
            item5: { title: "2021 Double 11 2:30 AM Check-in", desc: "Witness of working until dawn, e-commerce warrior spirit" },
            item6: { title: "2022 Brand Outstanding Representative", desc: "Hard work pays off, transformation from operations to brand representative" },
            item7: { title: "2022 #1 in China Business Trip to Qingdao", desc: "On the front line during pandemic, as brand outstanding representative" },
            item8: { title: "First Daily Sales Exceeded 2M", desc: "Milestone moment, breakthrough and growth of live streaming room" },
            item9: { title: "Live Streaming 9000+ Online", desc: "Peak popularity of live room, witness from 0 to 9000+" },
            item10: { title: "2023 Leading Team New Year Greetings", desc: "Cohesion of 50-person team, from 1 person to 50-person team" },
            item11: { title: "2023 Double 11 Target Exceeded", desc: "Wrote down target and exceeded it, best proof of goal-oriented personality" },
            item12: { title: "July 2023 Zhejiang University Opening", desc: "From practitioner to academic, walked into classroom with battlefield experience" },
            item13: { title: "Friendship at Zhejiang University", desc: "Precious friendship on learning journey, walking with like-minded people" },
            item14: { title: "December 2024 Zhejiang University Graduation", desc: "1.5 years of study successfully concluded, transformation from commander to learner" },
            item15: { title: "2025 Received Zhejiang University Certificate", desc: "New milestone, successful completion of business administration program" },
            item16: { title: "2025 Campus Live Streaming Project", desc: "Brought 8 years of live streaming experience to campus, exploring new fields" },
            item17: { title: "July 2025 Came to Canada", desc: "New chapter in life, everything reset to zero and start again, opening new life in Montreal" }
        },
        skills: {
            title: "Skill Tree",
            desc: "8 years of practice, skills unlocked",
            cat1: {
                title: "Operations Skills",
                skill1: "Live Streaming",
                skill2: "Data Analysis",
                skill3: "Product Selection",
                skill4: "Community Ops"
            },
            cat2: {
                title: "Management Skills",
                skill1: "Team Building",
                skill2: "Staff Training",
                skill3: "Cross-functional Collaboration",
                skill4: "KPI Management"
            },
            cat3: {
                title: "Platforms & Tools",
                tag1: "Short Video Ops",
                tag2: "WeChat Ecosystem",
                tag3: "Data Analysis Tools",
                tag4: "Taobao Ops",
                tag5: "Community Tools"
            }
        },
        contact: {
            title: "Contact Me",
            desc: "Have a project? Want to collaborate? Or just want to chat about live streaming? Welcome anytime!",
            phone: { label: "Phone" },
            email: { label: "Email" },
            wechat: { label: "WeChat" },
            location: { label: "Location", value: "Montreal, Canada" },
            cta: {
                title: "Looking forward to working with you! 🤝",
                desc: "I'm in Montreal with 8 years of live streaming operations experience, looking for like-minded partners. Whether it's live streaming consulting, team building guidance, or entrepreneurship, I'm happy to share my experience and create miracles together in this new world!",
                call: "Call Directly",
                email: "Send Email"
            }
        },
        footer: {
            slogan: "Live Streaming Magician ✨",
            copyright: "&copy; 2024 Mao Xiaoqing. All rights reserved. | Made with ❤️ and courage"
        }
    },
    fr: {
        nav: {
            home: "Accueil",
            about: "À Propos",
            achievements: "Réalisations",
            journey: "Parcours",
            funfacts: "Fun Facts",
            gallery: "Galerie",
            contact: "Contact"
        },
        hero: {
            badge: "Directrice Streaming · 8 Ans d'Expérience",
            greeting: "Bonjour, je suis",
            subtitle: "Empire du streaming de 0 à 1 · Dirigé une équipe de 50 pour atteindre <span class='highlight'>30M+</span> GMV mensuel",
            location: "Maintenant à Montréal, Canada · Cherche des Partenaires",
            cta: {
                more: "En Savoir Plus",
                contact: "Me Contacter"
            },
            scroll: "Défiler"
        },
        stats: {
            years: "Années Exp.",
            team: "Taille Équipe",
            gmv: "GMV Mensuel",
            growth: "Croissance"
        },
        about: {
            title: "À Propos",
            desc: "Une opératrice de streaming qui croit que 'les données parlent, mais les gens ont besoin de chaleur'",
            card1: {
                title: "Joueuse Polyvalente",
                desc: "De l'animateur, contrôle de terrain, opérations, service client aux vidéos courtes et placement publicitaire - j'ai maîtrisé tous les aspects du streaming. Cela m'aide à comprendre les vrais défis de chaque poste."
            },
            card2: {
                title: "Experte 0-à-1",
                desc: "Experte en construction d'équipes et de systèmes. Créé plusieurs salles de streaming #1 nationale, toutes classées top 3. De 1 personne à 50, de 0 à 30M GMV mensuel."
            },
            card3: {
                title: "Ciment d'Équipe",
                desc: "Des bases au poste de directrice, je collabore bien avec tous les niveaux. Mon équipe m'appelle 'batterie externe' - toujours énergisante! Maintenant à Montréal, je cherche des partenaires!"
            },
            quote: "Le streaming n'est pas seulement vendre, c'est une conversation avec le public. Les données sont froides, mais chaque clic est une vraie personne.",
            quoteAuthor: "— Philosophie de Mao Xiaoqing"
        },
        achievements: {
            title: "Réalisations",
            desc: "Histoires derrière les chiffres, remplies de nuits et de courage",
            card1: {
                label: "Pic GMV Mensuel",
                desc: "Classée #1 sur le Classement des Ventes Douyin"
            },
            card2: {
                number: "#1 Nationale",
                label: "Classement Streaming",
                desc: "Salle de marque créée de zéro"
            },
            card3: {
                label: "Croissance Annuelle",
                desc: "Performance premier semestre 2023"
            },
            card4: {
                label: "Taille Équipe",
                desc: "De 1 personne à 50"
            },
            card5: {
                number: "3M+ par Session",
                label: "GMV Direct",
                desc: "GMV journalier dépassé 10M, données vidéo et pub au-dessus de la moyenne"
            }
        },
        timeline: {
            title: "Mon Parcours",
            desc: "De distributeuse de flyers à Directrice Streaming, un parcours de 8 ans",
            item1: {
                title: "Université · La Reine des Jobs Étudiants",
                desc: "Marketing à China Jiliang University. Pour me challenger, j'ai fait presque tous les jobs étudiants: distribution, télémarketing, caisse, vendeuse... Ma fierté: devenue <span class='highlight-text'>meilleure vendeuse immo</span> en 2 mois! J'ai appris: avec du travail, tout est possible.",
                tag1: "Bourses",
                tag2: "Championne Ventes",
                tag3: "Gagnante Concours Provincial"
            },
            item2: {
                title: "Yintai · Assistante Opérations",
                desc: "Commencé avec la gestion quotidienne sur site, à aider les marques à réaliser des percées en ventes, puis explorer l'océan bleu du nouveau commerce, et finalement promue chef de projet. Sans savoir que cette exploration courageuse des affaires en ligne changerait ma trajectoire.",
                tag1: "Opérations Magasin",
                tag2: "Opérations WeChat",
                tag3: "Exploration Commerce"
            },
            item3: {
                title: "Baicheng · Responsable Communauté",
                desc: "Commencé avec les opérations communautaires, apprendre à rendre les utilisateurs 'addicts'. Planification d'événements online/offline, vu la communauté passer de dizaines à dizaines de milliers.",
                tag1: "Ops Communauté",
                tag2: "Croissance Utilisateurs",
                tag3: "Planification Événements"
            },
            item4: {
                title: "Baicheng · Manager Streaming (Partie 1)",
                desc: "Créé l'équipe Tmall streaming de 0 à 1! Personne ne comprenait, alors j'ai tout pris: animateur, contrôle, opérations, service client, vidéos courtes, publicité... Animateur le jour, montage la nuit, données à minuit. 4h de sommeil, mais voir la salle passer de 0 à 10K+ spectateurs - ça valait le coup!",
                tag1: "Tmall Live",
                tag2: "Tout-en-un",
                tag3: "#1 Catégorie"
            },
            item5: {
                title: "Baicheng · Directrice Streaming (Partie 1)",
                desc: "Tmall était déjà top 3, l'équipe stable. Mais j'ai pris une décision choquante: passer à Douyin, recommencer! Beaucoup ne comprenaient pas, mais les zones de confort rouillent. Alors j'ai encore commencé de 0, algorithmes Douyin, vidéos courtes, publicité... Un autre début difficile.",
                tag1: "Passage à Douyin",
                tag2: "Deuxième Startup",
                tag3: "Courageuse"
            },
            item6: {
                title: "Baicheng · Directrice Streaming (Partie 2)",
                desc: "La salle Douyin a décollé! Équipe de 50, GMV mensuel 30M+, devenue #1 nationale de la marque. Premier semestre 2023: croissance 700%, j'ai reçu des parts des bénéfices! Deux parcours 0-à-1, deux #1 nationales: courage + persévérance = possibilités infinies.",
                tag1: "Équipe 50 Pers.",
                tag2: "Parts Bénéfices",
                tag3: "#1 Nationale",
                tag4: "Croissance 700%"
            },
            item7: {
                title: "Nouveau Chapitre · Montréal, Canada",
                desc: "Juillet 2025, décision la plus folle: tout quitter, quitter la Chine, venir à Montréal. 8 ans d'expérience, équipe de 50, 30M GMV... tout remis à zéro. Beaucoup disent que je suis folle, mais la vie c'est se challenger. Maintenant à Montréal avec 8 ans d'expérience, je cherche des partenaires pour créer des miracles!",
                tag1: "Nouveau Départ",
                tag2: "Cherche Partenaires",
                tag3: "Montréal"
            }
        },
        funfacts: {
            title: "Fun Facts",
            desc: "Au-delà du travail, je suis aussi une personne intéressante (du moins je le pense)",
            card1: {
                title: "Âme d'Animatrice Cachée",
                desc: "Maintenant derrière la caméra, mais je pouvais parler 9 heures sans arrêt devant la caméra. J'ai encore envie quand je vois une caméra - peut-être que je streamerai à Montréal un jour!"
            },
            card2: {
                title: "Auto-Culture de Pseudo-Surdouée",
                desc: "Marketing à China Jiliang University, quelques bourses, et étrangement deuxième prix au Concours Marketing Provincial du Zhejiang. Ne demandez pas comment - juste chance et force!"
            },
            card3: {
                title: "Joueuse Née en Ventes",
                desc: "Pour moi, ventes n'est pas un travail pour vivre, mais une passion sans fin. Obsédée par processus briser glace de 0 à 1, profitant dopamine moment conclusion. Autres voient ventes comme pression, je vois comme conquête - sentiment accomplissement de vendre bon produit à bonne personne est vraiment addictif."
            },
            card4: {
                title: "Personnalité Orientée Objectifs",
                desc: "Les objectifs que je me fixe doivent être atteints. 700% de croissance en 2023 n'était pas de la chance - c'était l'obsession des KPI. Nouveaux objectifs en préparation au Canada..."
            },
            card5: {
                title: "Batterie Externe d'Équipe",
                desc: "Mon équipe m'appelle 'batterie externe ambulante' - même les jours les plus sombres se rechargent en me voyant. Rester positive est mon super pouvoir! Maintenant à Montréal, je veux être la 'batterie' ici aussi."
            },
            card6: {
                title: "Courage au MAX",
                desc: "Recommencer à zéro au Canada à 30 ans n'est pas impulsif - c'est du courage après réflexion. On ne vit qu'une fois, je veux voir où sont mes limites. Montréal, j'arrive!"
            }
        },
        gallery: {
            title: "Galerie",
            desc: "Moments mémorables qui marquent mon parcours de croissance",
            item1: { title: "Rejoint Yintai 2017", desc: "Début exploration nouveau commerce, gestion sur site à chef projet" },
            item2: { title: "Rejoint Ventes Immobilières", desc: "Devenue championne en 2 mois, force prouve tout" },
            item3: { title: "Récompense Championne Ventes", desc: "Moment honneur championne, travail acharné porte ses fruits" },
            item4: { title: "2021 Concours Contenu 1ère Place", desc: "Capacités professionnelles reconnues, force création contenu démontrée" },
            item5: { title: "2021 Double 11 Pointage 2h30", desc: "Témoin travail jusqu'à l'aube, esprit guerrier e-commerce" },
            item6: { title: "2022 Représentante Marque", desc: "Travail acharné porte ses fruits, transformation opérations à représentante" },
            item7: { title: "2022 #1 en Chine Voyage Qingdao", desc: "En première ligne pandémie, comme représentante marque" },
            item8: { title: "Premier Jour Ventes 2M+", desc: "Moment jalon, percée et croissance salle streaming" },
            item9: { title: "Streaming 9000+ En Ligne", desc: "Popularité pic salle streaming, témoin de 0 à 9000+" },
            item10: { title: "2023 Équipe Vœux Nouvel An", desc: "Cohésion équipe 50 pers., de 1 personne à équipe 50" },
            item11: { title: "2023 Double 11 Objectif Dépasse", desc: "Écrit objectif et dépassé, meilleure preuve personnalité orientée objectifs" },
            item12: { title: "Juillet 2023 Zhejiang Ouverture", desc: "De praticienne à académique, marché en classe avec expérience terrain" },
            item13: { title: "Amitié à Zhejiang", desc: "Amitié précieuse parcours apprentissage, marcher avec personnes partageant idées" },
            item14: { title: "Décembre 2024 Zhejiang Diplôme", desc: "1.5 an études conclu avec succès, transformation commandante à apprenante" },
            item15: { title: "2025 Reçu Certificat Zhejiang", desc: "Nouveau jalon, achèvement réussi programme administration" },
            item16: { title: "2025 Projet Campus Streaming", desc: "Apporté 8 ans expérience streaming campus, explorer nouveaux domaines" },
            item17: { title: "Juillet 2025 Venue au Canada", desc: "Nouveau chapitre vie, tout remis à zéro et recommencer, ouvrir nouvelle vie Montréal" }
        },
        skills: {
            title: "Arbre de Compétences",
            desc: "8 ans de pratique, compétences débloquées",
            cat1: {
                title: "Compétences Opérations",
                skill1: "Streaming Live",
                skill2: "Analyse de Données",
                skill3: "Sélection Produits",
                skill4: "Ops Communauté"
            },
            cat2: {
                title: "Compétences Management",
                skill1: "Construction Équipe",
                skill2: "Formation Staff",
                skill3: "Collaboration Inter-fonctionnelle",
                skill4: "Gestion KPI"
            },
            cat3: {
                title: "Plateformes & Outils",
                tag1: "Ops Vidéos Courtes",
                tag2: "Écosystème WeChat",
                tag3: "Outils Analyse",
                tag4: "Ops Taobao",
                tag5: "Outils Communauté"
            }
        },
        contact: {
            title: "Me Contacter",
            desc: "Un projet? Envie de collaborer? Ou juste discuter streaming? Bienvenue!",
            phone: { label: "Téléphone" },
            email: { label: "Email" },
            wechat: { label: "WeChat" },
            location: { label: "Localisation", value: "Montréal, Canada" },
            cta: {
                title: "Au plaisir de travailler ensemble! 🤝",
                desc: "Je suis à Montréal avec 8 ans d'expérience en opérations streaming, cherchant des partenaires partageant la même vision. Que ce soit conseil streaming, construction d'équipe, ou entrepreneuriat, je suis ravie de partager mon expérience et créer des miracles ensemble!",
                call: "Appeler Directement",
                email: "Envoyer un Email"
            }
        },
        footer: {
            slogan: "Magicienne du Streaming ✨",
            copyright: "&copy; 2024 Mao Xiaoqing. Tous droits réservés. | Fait avec ❤️ et courage"
        }
    }
};

document.addEventListener('DOMContentLoaded', function() {
    // 当前语言
    let currentLang = 'zh';

    // 语言切换功能
    const langButtons = document.querySelectorAll('.lang-btn');
    
    langButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            if (lang !== currentLang) {
                currentLang = lang;
                updateLanguage(lang);
                
                // 更新按钮状态
                langButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    // 更新页面语言
    function updateLanguage(lang) {
        const t = translations[lang];
        
        // 更新所有带有 data-i18n 属性的元素
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const value = getNestedValue(t, key);
            
            if (value) {
                if (key.includes('subtitle') || key.includes('copyright')) {
                    // 保留HTML标签
                    el.innerHTML = value;
                } else {
                    el.textContent = value;
                }
            }
        });

        // 更新HTML lang属性
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
    }

    // 获取嵌套对象值
    function getNestedValue(obj, path) {
        return path.split('.').reduce((current, key) => {
            return current && current[key] !== undefined ? current[key] : null;
        }, obj);
    }

    // 导航栏滚动效果
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 导航链接高亮
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // 数字滚动动画
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    function animateNumbers() {
        if (animated) return;
        
        const heroSection = document.querySelector('.hero');
        const rect = heroSection.getBoundingClientRect();
        
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            animated = true;
            
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;
                
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        stat.textContent = target;
                        clearInterval(timer);
                    } else {
                        stat.textContent = Math.floor(current);
                    }
                }, 16);
            });
        }
    }

    window.addEventListener('scroll', animateNumbers);
    animateNumbers();

    // 技能条动画
    const skillFills = document.querySelectorAll('.skill-fill');
    let skillsAnimated = false;

    function animateSkills() {
        if (skillsAnimated) return;
        
        const skillsSection = document.querySelector('.skills');
        const rect = skillsSection.getBoundingClientRect();
        
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            skillsAnimated = true;
            
            skillFills.forEach(fill => {
                const width = fill.style.width;
                fill.style.width = '0';
                setTimeout(() => {
                    fill.style.width = width;
                }, 100);
            });
        }
    }

    window.addEventListener('scroll', animateSkills);

    // 滚动显示动画
    const revealElements = document.querySelectorAll('.about-card, .achievement-card, .timeline-item, .fun-fact-card, .skill-category, .contact-card');

    function reveal() {
        revealElements.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 100;

            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('fade-in-up');
            }
        });
    }

    window.addEventListener('scroll', reveal);
    reveal();

    // 鼠标跟随效果
    const hero = document.querySelector('.hero');
    const shapes = document.querySelectorAll('.shape');

    hero.addEventListener('mousemove', function(e) {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 10;
            const xOffset = (x - 0.5) * speed;
            const yOffset = (y - 0.5) * speed;
            
            shape.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        });
    });

    // 移动端菜单切换
    const hamburger = document.querySelector('.hamburger');
    const navLinksContainer = document.querySelector('.nav-links');

    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navLinksContainer.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinksContainer.classList.remove('active');
        });
    });

    // 卡片悬停效果
    const cards = document.querySelectorAll('.about-card, .fun-fact-card, .achievement-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // 时间线项目动画
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }
        });
    }, { threshold: 0.2 });

    timelineItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transition = 'all 0.6s ease-out';
        
        if (index % 2 === 0) {
            item.style.transform = 'translateX(-50px)';
        } else {
            item.style.transform = 'translateX(50px)';
        }
        
        timelineObserver.observe(item);
    });

    // 添加CSS动画类
    const style = document.createElement('style');
    style.textContent = `
        .fade-in-up {
            animation: fadeInUp 0.6s ease-out forwards;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @media (max-width: 768px) {
            .nav-links {
                position: fixed;
                top: 70px;
                left: 0;
                right: 0;
                background: rgba(255, 255, 255, 0.98);
                flex-direction: column;
                padding: 20px;
                gap: 15px;
                transform: translateY(-150%);
                transition: transform 0.3s ease;
                box-shadow: var(--shadow-md);
            }
            
            .nav-links.active {
                transform: translateY(0);
            }
            
            .hamburger.active span:nth-child(1) {
                transform: rotate(45deg) translate(5px, 5px);
            }
            
            .hamburger.active span:nth-child(2) {
                opacity: 0;
            }
            
            .hamburger.active span:nth-child(3) {
                transform: rotate(-45deg) translate(7px, -6px);
            }
        }
    `;
    document.head.appendChild(style);

    // 页面加载完成
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);

    console.log('🎯 毛小青个人网站已加载完成！');
    console.log('🌍 支持语言: 中文 / English / Français');
    console.log('📍 现居: 加拿大蒙特利尔');
    console.log('✨ 感谢访问！');
});
