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

    const defaultData = {
        notice: "Nova 官方平台，建议收藏本页，方便下次访问。",
        partnerNotice: "开奖页专属公告：全球合作伙伴火热招募中，资源优先、高额扶持！",
        payNotice: "试玩页专属公告：诚寻全球优质支付通道合作，年入百万不是梦！",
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
            { id: 1, name: "NG娱乐", icon: "🎮", color: "#FFDF73", url: "", imageUrl: "" },
            { id: 2, name: "鼎峰国际", icon: "👑", color: "#C5A3FF", url: "", imageUrl: "" },
            { id: 3, name: "永恒国际", icon: "🌐", color: "#89F7FE", url: "", imageUrl: "" },
            { id: 4, name: "青龙国际", icon: "⚔️", color: "#F5F7FA", url: "", imageUrl: "" },
            { id: 5, name: "汇富国际", icon: "🛡️", color: "#A8EDEA", url: "", imageUrl: "" },
            { id: 6, name: "纵横国际", icon: "🎲", color: "#FDFBFB", url: "", imageUrl: "" }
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
                url: "https://example.com/register-yh",
                details: "核心政策：稳定老牌平台，返点 50% 起。\n裂变模式：支持多级团队分红，下级流水同样计入业绩。\n运营支持：全天候管家级客服对接。"
            }
        ],
        payCards: defaultPayCards,
        partnerBanners: defaultPartnerBanners,
        payBanners: defaultPayBanners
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
