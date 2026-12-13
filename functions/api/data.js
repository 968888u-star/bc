export async function onRequest(context) {
    const { request, env } = context;
    const method = request.method;

    // 默认初始数据
    const defaultData = {
        notice: "Nova 官方平台，建议收藏本页，方便下次访问。",
        banners: [
            {
                id: 1,
                type: "text", // 默认纯文本 Banner
                title: "火热公测",
                subtitle: "星海国际 · 全新版本开放中！",
                btnText: "立即申请体验 >>",
                link: "",
                mediaUrl: "" // 如果是图片或视频，这里填链接
            }
        ],
        games: [
            { id: 1, name: "NG娱乐", icon: "🎮", color: "#FFDF73", url: "" },
            { id: 2, name: "鼎峰国际", icon: "👑", color: "#C5A3FF", url: "" },
            { id: 3, name: "永恒国际", icon: "🌐", color: "#89F7FE", url: "" },
            { id: 4, name: "青龙国际", icon: "⚔️", color: "#F5F7FA", url: "" },
            { id: 5, name: "汇富国际", icon: "🛡️", color: "#A8EDEA", url: "" },
            { id: 6, name: "纵横国际", icon: "🎲", color: "#FDFBFB", url: "" }
        ]
    };

    // GET 请求：给前端读取数据
    if (method === 'GET') {
        try {
            let data = await env.PORTAL_KV.get('portal_data');
            if (!data) data = JSON.stringify(defaultData);
            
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

    // POST 请求：给后台保存数据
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
