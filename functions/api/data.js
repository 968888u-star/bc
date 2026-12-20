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
        { id: 1, title: "全球合作伙伴火热招募中", subtitle: "资源优先 · 高额扶持 · 稳定保障", imageUrl: "", link: "partner.html" },
        { id: 2, title: "共创数字娱乐新纪元", subtitle: "独立注册通道 · 专属推广方案", imageUrl: "", link: "" }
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

    // ⭐ 新增：发现页官方实力认证标志（默认6个，后台可增删改）
    const defaultDiscoverBadges = [
        { id: 1, icon: "💎", title: "10000U 实缴上压", subtitle: "实力保证金兜底", theme: "gold" },
        { id: 2, icon: "🛡️", title: "官方权威严审", subtitle: "资质合规可查", theme: "purple" },
        { id: 3, icon: "👑", title: "全网龙头旗舰", subtitle: "行业标杆聚合", theme: "gold" },
        { id: 4, icon: "⚡", title: "7×24H 极速直达", subtitle: "官网秒级响应", theme: "purple" },
        { id: 5, icon: "🏦", title: "银行级资金存管", subtitle: "专款专用保障", theme: "blue" },
        { id: 6, icon: "🏆", title: "五星龙头信誉", subtitle: "高口碑零投诉", theme: "gold" }
    ];

    const defaultDiscoverItems = [
        {
            id: 1,
            name: "星耀国际官方旗舰",
            icon: "👑",
            color: "#FEF3C7",
            imageUrl: "",
            category: "10000U认证",
            tag: "👑 全网龙头",
            tagClass: "gold",
            policy: "已上压10000U · 官方旗舰认证",
            desc: "全网龙头标杆 · 10000U实力保证金背书",
            btnText: "访问官网 →",
            url: "https://example.com",
            details: "认证等级：官方旗舰商户（已上压 10000U）\n行业地位：全网龙头标杆项目\n服务保障：官方资质严审，点击直达官方正网。"
        },
        {
            id: 2,
            name: "鼎峰国际官方总站",
            icon: "💎",
            color: "#EDE9FE",
            imageUrl: "",
            category: "全网龙头",
            tag: "💎 10000U上压",
            tagClass: "blue",
            policy: "实力上压10000U · 龙头旗舰",
            desc: "行业头部品牌 · 官方认证直连通道",
            btnText: "进入官网 →",
            url: "https://example.com",
            details: "认证等级：官方严选商户（已上压 10000U）\n品牌实力：多年行业口碑沉淀，资金实力雄厚\n官网直达：官方授权展示位。"
        },
        {
            id: 3,
            name: "永恒数字官方平台",
            icon: "🛡️",
            color: "#F3EEFF",
            imageUrl: "",
            category: "官方认证",
            tag: "⚡ 官方认证",
            tagClass: "",
            policy: "上压10000U · 信誉保障",
            desc: "官方严选认证 · 全天候稳定运营",
            btnText: "立即了解 →",
            url: "https://example.com",
            details: "认证等级：官方认证商户（已上压 10000U）\n核心优势：高并发稳定架构，全天候客户服务\n展示说明：付费认证广告展位，官方平台担保背书。"
        }
    ];

    const defaultData = {
        notice: "Nova 官方平台，建议收藏本页，方便下次访问。",
        partnerNotice: "开奖页专属公告：全球合作伙伴火热招募中，资源优先、高额扶持！",
        payNotice: "试玩页专属公告：诚寻全球优质支付通道合作，年入百万不是梦！",
        discoverNotice: "发现页专属公告：官方认证商户专区，所有商户均实缴上压10000U保证金，全网龙头旗舰，点击直达官网！",
        tgLink: "https://t.me/telegram",
        banners: [
            { id: 1, type: "text", title: "火热公测", subtitle: "星海国际 · 全新版本开放中！", btnText: "立即申请体验 >>", link: "", mediaUrl: "" }
        ],
        games: [
            { id: 1, name: "NG娱乐", icon: "🎮", color: "#FFDF73", tag: "🔥 热门", tagClass: "", policy: "官方直连 · 品质保障", desc: "稳定运行 · 专属通道 · 全天候服务", url: "", imageUrl: "", btnText: "点击进入 →", details: "核心政策：官方直连通道，全天候稳定运维。\n服务保障：提供独立跳转入口与在线客服支持。" }
        ],
        partners: [
            { id: 1, name: "NG娱乐", icon: "🎮", color: "#FFDF73", imageUrl: "", tag: "🔥 旗舰主推", tagClass: "", policy: "返点 55% · 日结", desc: "旗舰主推 · 首存复存全线加码", btnText: "立即注册 →", url: "https://example.com/register-ng", details: "核心政策：最高返点 55%，T+0 每日自动结算。\n福利加码：首存尊享高额加码，复存周周回馈。" }
        ],
        payCards: defaultPayCards,
        partnerBanners: defaultPartnerBanners,
        payBanners: defaultPayBanners,
        discoverItems: defaultDiscoverItems,
        discoverBadges: defaultDiscoverBadges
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
                if (!parsed.discoverItems || !Array.isArray(parsed.discoverItems)) parsed.discoverItems = defaultDiscoverItems;
                if (!parsed.discoverBadges || !Array.isArray(parsed.discoverBadges)) parsed.discoverBadges = defaultDiscoverBadges;
                if (!parsed.partnerNotice) parsed.partnerNotice = defaultData.partnerNotice;
                if (!parsed.payNotice) parsed.payNotice = defaultData.payNotice;
                if (!parsed.discoverNotice) parsed.discoverNotice = defaultData.discoverNotice;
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
