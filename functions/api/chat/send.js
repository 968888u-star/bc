export async function onRequestPost(context) {
    const { request, env } = context;
    const { sessionId, text, imageBase64 } = await request.json();
    
    if (!sessionId || (!text && !imageBase64)) {
        return new Response(JSON.stringify({ success: false, msg: '内容不能为空' }), { status: 400 });
    }

    const key = `chat_${sessionId}`;
    let chatData = await env.PORTAL_KV.get(key, { type: 'json' }) || [];
    
    // 构建消息对象
    const msgObj = { role: 'user', time: Date.now() };
    if (text) msgObj.text = text;
    if (imageBase64) msgObj.image = imageBase64; // 存储 Base64 用于前端显示

    chatData.push(msgObj);
    await env.PORTAL_KV.put(key, JSON.stringify(chatData));

    const tgUrl = `https://api.telegram.org/bot${env.TG_BOT_TOKEN}`;
    
    // 推送给 TG 管理员
    if (imageBase64) {
        // 如果有图片，将 Base64 转为 Blob 并通过 sendPhoto 发送
        try {
            const base64Data = imageBase64.split(',')[1];
            const binaryData = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0));
            const blob = new Blob([binaryData], { type: 'image/jpeg' });
            
            const formData = new FormData();
            formData.append('chat_id', env.TG_ADMIN_ID);
            formData.append('photo', blob, 'image.jpg');
            formData.append('caption', `📩 收到图片消息\n[Session:${sessionId}]\n${text ? '附言：' + text : ''}\n👉 请直接【回复】本条消息即可作答。`);
            
            await fetch(`${tgUrl}/sendPhoto`, { method: 'POST', body: formData });
        } catch (e) {
            console.error("TG 图片发送失败:", e);
        }
    } else {
        // 纯文本发送
        const messageToTg = `📩 收到新客服消息\n\n[Session:${sessionId}]\n访客留言：${text}\n\n👉 请直接【回复】本条消息即可作答。`;
        await fetch(`${tgUrl}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: env.TG_ADMIN_ID, text: messageToTg })
        });
    }

    return new Response(JSON.stringify({ success: true }), { headers: { 'Content-Type': 'application/json' } });
}
