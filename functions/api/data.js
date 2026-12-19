export async function onRequest(context) {
    const { request, env } = context;
    const method = request.method;

    const defaultPayCards = [
        {
            id: 1,
            name: "微信支付宝银行卡收单",
            icon: "💳",
            color: "#FEE2E2",
            imageUrl: "",
            tag: "🔥 官方直连",
            tagClass: "",
            policy: "高成功率 · 极速开户",
            desc: "支持微信、支付宝、银联银行卡全场景收单",
            url: "https://example.com/pay-register",
            details: "支持微信、支付宝、银行卡多通道聚合收款。\n高并发稳定接口，极速开户，T+0 灵活结算。\n提供独立商户管理后台与实时对账明细。"
        }
    ];

    const defaultPartnerBanners = [
        {
            id: 1,
            title: "全球合作伙伴火热招募中",
            subtitle: "资源优先 · 高额扶持 · 稳定保障",
            imageUrl: "",
            link: "partner.html"
        },
        {
            id: 2,
            title: "共创数字娱乐新纪元",
            subtitle: "独立注册通道 · 专属推广方案",
            imageUrl: "",
            link: ""
        }
    ];

    const defaultPayBanners = [
        {
            id: 1,
            title: "全球招募支付通道",
            subtitle: "面向全球商户与渠道伙伴，提供合规、稳定、高并发的聚合支付接入与清结算技术方案。全天候风控护航，助力业务高效增长。",
            highlight: "🔥 诚寻通道合作 · 年入百万不是梦 · T+0 极速结算",
            imageUrl: "",
            link: ""
        }
    ];

    // ⭐ 新增：发现页付费广告商/项目默认数据
    const defaultDiscoverItems = [
        {
            id: 1,
            name: "星耀互娱官网",
            icon: "🌟",
            color: "#E0E7FF",
            imageUrl: "",
            category: "付费推广",
            tag: "🔥 付费广告商",
            tagClass: "",
            policy: "官方认证 · 官网直投",
            desc: "平台官网直链 · 认证优质商业项目",
            btnText: "访问官网 →",
            url: "https://example.com",
            details: "广告主：星耀互娱官网\n合作类型：付费广告展示位\n展示说明：已通过平台官方基础审核，点击按钮直达目标官网。"
        },
        {
            id: 2,
            name: "极光数字支付",
            icon: "⚡",
            color: "#DBEAFE",
            imageUrl: "",
            category: "官方认证",
            tag: "💎 官方认证",
            tagClass: "gold",
            policy: "合规通道 · 极速接入",
            desc: "聚合支付与清结算技术服务商",
            btnText: "进入官网 →",
            url: "https://example.com",
            details: "广告主：极光数字支付\n合作类型：官方认证付费广告商\n服务范围：多场景聚合支付接入与全天候技术支持。"
        },
        {
            id: 3,
            name: "巅峰互动平台",
            icon: "👑",
            color: "#FEF3C7",
            imageUrl: "",
            category: "品牌精选",
            tag: "⚡ 品牌精选",
            tagClass: "blue",
            policy: "旗舰主推 · 稳定运营",
            desc: "高口碑互动娱乐与数字内容平台",
            btnText: "立即了解 →",
            url: "https://example.com",
            details: "广告主：巅峰互动平台\n合作类型：品牌精选付费展位\n平台优势：多端自适应体验，全天候客服响应。"
        }
    ];

    const defaultData = {
        notice: "Nova 官方平台，建议收藏本页，方便下次访问。",
        partnerNotice: "开奖页专属公告：全球合作伙伴火热招募中，资源优先、高额扶持！",
        payNotice: "试玩页专属公告：诚寻全球优质支付通道合作，年入百万不是梦！",
        discoverNotice: "发现页专属公告：官方认证付费广告商专区，所有项目均经平台审核，点击直达官网！",
        tgLink: "https://t.me/telegram",
        banners: [
            {
                id: 1,
                type: "text",
                title: "火热公测",
                subtitle: "星海国际 · 全新版本开放中！",
                btnText: "立即申请体验 >>",
                link: "",
                mediaUrl: ""
            }
        ],
        games: [
            { id: 1, name: "NG娱乐", icon: "🎮", color: "#FFDF73", tag: "🔥 热门", tagClass: "", policy: "官方直连 · 品质保障", desc: "稳定运行 · 专属通道 · 全天候服务", url: "", imageUrl: "", btnText: "点击进入 →", details: "核心政策：官方直连通道，全天候稳定运维。\n服务保障：提供独立跳转入口与在线客服支持。" },
            { id: 2, name: "鼎峰国际", icon: "👑", color: "#C5A3FF", tag: "🔥 热门", tagClass: "", policy: "官方直连 · 品质保障", desc: "旗舰推荐 · 极速响应 · 稳定保障", url: "", imageUrl: "", btnText: "点击进入 →", details: "核心政策：旗舰主推项目，极速响应。\n服务保障：官方审核展示，安全可靠。" }
        ],
        partners: [
            {
                id: 1,
                name: "NG娱乐",
                icon: "🎮",
                color: "#FFDF73",
                imageUrl: "",
                tag: "🔥 旗舰主推",
                tagClass: "",
                policy: "返点 55% · 日结",
                desc: "旗舰主推 · 首存复存全线加码",
                btnText: "立即注册 →",
                url: "https://example.com/register-ng",
                details: "核心政策：最高返点 55%，T+0 每日自动结算。\n福利加码：首存尊享高额加码，复存周周回馈。\n渠道支持：提供独立专属注册链接与实时数据统计。"
            },
            {
                id: 2,
                name: "鼎峰国际",
                icon: "👑",
                color: "#C5A3FF",
                imageUrl: "",
                tag: "💎 高额扶持",
                tagClass: "gold",
                policy: "返点 52% · 秒到",
                desc: "高额扶持 · 专属通道秒响应",
                btnText: "立即注册 →",
                url: "https://example.com/register-df",
                details: "核心政策：阶梯返点最高 52%，支持多渠道秒级到账。\n扶持计划：新渠道享流量扶持与专属活动预算补贴。\n安全保障：资金透明核算，无隐藏门槛。"
            },
            {
                id: 3,
                name: "永恒国际",
                icon: "🌐",
                color: "#89F7FE",
                imageUrl: "",
                tag: "⚡ 稳定老牌",
                tagClass: "blue",
                policy: "返点 50% · 无限代",
                desc: "稳定老牌 · 多级团队裂变分红",
                btnText: "立即注册 →",
                url: "https://example.com/register-yh",
                details: "核心政策：稳定老牌平台，返点 50% 起。\n裂变模式：支持多级团队分红，下级流水同样计入业绩。\n运营支持：全天候管家级客服对接。"
            }
        ],
        payCards: defaultPayCards,
        partnerBanners: defaultPartnerBanners,
        payBanners: defaultPayBanners,
        discoverItems: defaultDiscoverItems
    };

    if (method === 'GET') {
        try {
            let data = await env.PORTAL_KV.get('portal_data');
            if (!data) {
                data = JSON.stringify(defaultData);
            } else {
                const parsed = JSON.parse(data);
                if (!parsed.partners || !Array.isArray(parsed.partners)) parsed.partners = defaultData.partners;
                if (!parsed.payCards || !Array.isArray(parsed.payCards)) parsed.payCards = defaultPayCards;
                if (!parsed.partnerBanners || !Array.isArray(parsed.partnerBanners)) parsed.partnerBanners = defaultPartnerBanners;
                if (!parsed.payBanners || !Array.isArray(parsed.payBanners)) parsed.payBanners = defaultPayBanners;
                if (!parsed.partnerNotice) parsed.partnerNotice = defaultData.partnerNotice;
                if (!parsed.payNotice) parsed.payNotice = defaultData.payNotice;
                if (!parsed.discoverNotice) parsed.discoverNotice = defaultData.discoverNotice;
                if (!parsed.discoverItems || !Array.isArray(parsed.discoverItems)) parsed.discoverItems = defaultDiscoverItems;
                if (!parsed.games || !Array.isArray(parsed.games)) parsed.games = defaultData.games;
                // 兼容旧 games 字段
                parsed.games = parsed.games.map(g => ({
                    tag: g.tag || '🔥 热门',
                    tagClass: g.tagClass || '',
                    policy: g.policy || '官方直连 · 品质保障',
                    desc: g.desc || '稳定运行 · 专属通道 · 全天候服务',
                    btnText: g.btnText || '点击进入 →',
                    details: g.details || '',
                    ...g
                }));
                data = JSON.stringify(parsed);
            }
            return new Response(data, {
                headers: {
                    'Content-Type': 'application/json',
                    'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate'
                }
            });
        } catch (e) {
            return new Response(JSON.stringify(defaultData), { headers: { 'Content-Type': 'application/json' } });
        }
    }

    if (method === 'POST') {
        const authHeader = request.headers.get('Authorization');
        const ADMIN_PASSWORD = env.ADMIN_PASSWORD;

        if (!ADMIN_PASSWORD) {
            return new Response(JSON.stringify({ success: false, msg: '服务器未配置密码' }), { status: 500 });
        }
        if (!authHeader || authHeader !== `Bearer ${ADMIN_PASSWORD}`) {
            return new Response(JSON.stringify({ success: false, msg: '密码错误或未授权' }), { status: 401 });
        }

        try {
            const body = await request.json();
            await env.PORTAL_KV.put('portal_data', JSON.stringify(body));
            return new Response(JSON.stringify({ success: true, msg: '保存成功' }), { headers: { 'Content-Type': 'application/json' } });
        } catch (e) {
            return new Response(JSON.stringify({ success: false, msg: '保存失败' }), { status: 500 });
        }
    }

    return new Response('Method Not Allowed', { status: 405 });
}
