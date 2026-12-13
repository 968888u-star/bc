export async function onRequest(context) {
    const { request, env } = context;
    const method = request.method;

    const defaultData = {
        notice: "Nova 官方平台，建议收藏本页，方便下次访问。",
        banners: [
            {
                id: 1, type: "text", title: "火热公测", subtitle: "星海国际 · 全新版本开放中！",
                btnText: "立即申请体验 >>", link: "", mediaUrl: "" 
            }
        ],
        games: [
            { id: 1, name: "NG娱乐", icon: "🎮", color: "#FFDF73", url: "", imageUrl: "" },
            { id: 2, name: "鼎峰国际", icon: "👑", color: "#C5A3FF", url: "", imageUrl: "" },
            { id: 3, name: "永恒国际", icon: "🌐", color: "#89F7FE", url: "", imageUrl: "" }
        ]
    };

    if (method === 'GET') {
        try {
            let data = await env.PORTAL_KV.get('portal_data');
            if (!data) data = JSON.stringify(defaultData);
            return new Response(data, { 
                headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } 
            });
        } catch (e) {
            return new Response(JSON.stringify(defaultData), { headers: { 'Content-Type': 'application/json' } });
        }
    }

    if (method === 'POST') {
        const authHeader = request.headers.get('Authorization');
        const ADMIN_PASSWORD = env.ADMIN_PASSWORD;

        if (!ADMIN_PASSWORD || !authHeader || authHeader !== `Bearer ${ADMIN_PASSWORD}`) {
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
