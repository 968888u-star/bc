export async function onRequestPost(context) {
    const { request, env } = context;
    const { sessionId, text } = await request.json();
    
    if (!sessionId || !text) return new Response(JSON.stringify({ success: false }), { status: 400 });

    const key = `chat_${sessionId}`;
    let chatData = await env.PORTAL_KV.get(key, { type: 'json' }) || [];
    chatData.push({ role: 'user', text, time: Date.now() });
    await env.PORTAL_KV.put(key, JSON.stringify(chatData));

    // 推送到 TG 管理员
    const tgUrl = `https://api.telegram.org/bot${env.TG_BOT_TOKEN}/sendMessage`;
    const messageToTg = `📩 收到新客服消息\n\n[Session:${sessionId}]\n访客留言：${text}\n\n👉 请直接【回复】本条消息即可作答。`;
    
    await fetch(tgUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: env.TG_ADMIN_ID, text: messageToTg })
    });

    return new Response(JSON.stringify({ success: true }), { headers: { 'Content-Type': 'application/json' } });
}
