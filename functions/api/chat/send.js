export async function onRequestPost(context) {
    const { request, env } = context;
    const { sessionId, text, imageBase64 } = await request.json();
    
    if (!sessionId || (!text && !imageBase64)) {
        return new Response(JSON.stringify({ success: false, msg: '内容不能为空' }), { 
            status: 400, headers: { 'Content-Type': 'application/json' } 
        });
    }

    const key = `chat_${sessionId}`;
    let chatData = await env.PORTAL_KV.get(key, { type: 'json' }) || [];
    
    const msgObj = { role: 'user', time: Date.now() };
    if (text) msgObj.text = text;
    if (imageBase64) msgObj.image = imageBase64;

    chatData.push(msgObj);
    // 只保留最近 50 条，防止 KV 体积超限
    if (chatData.length > 50) chatData = chatData.slice(-50);
    await env.PORTAL_KV.put(key, JSON.stringify(chatData));

    const tgUrl = `https://api.telegram.org/bot${env.TG_BOT_TOKEN}`;
    
    if (imageBase64) {
        try {
            const base64Data = imageBase64.split(',')[1];
            const binaryString = atob(base64Data);
            const len = binaryString.length;
            const bytes = new Uint8Array(len);
            for (let i = 0; i < len; i++) {
                bytes[i] = binaryString.charCodeAt(i);
            }
            const blob = new Blob([bytes], { type: 'image/jpeg' });
            const formData = new FormData();
            formData.append('chat_id', env.TG_ADMIN_ID);
            formData.append('photo', blob, 'image.jpg');
            formData.append('caption', `📩 收到图片消息\n[Session:${sessionId}]\n${text ? '附言：' + text : ''}\n👉 请长按【回复】本条消息即可作答。`);
            
            await fetch(`${tgUrl}/sendPhoto`, { method: 'POST', body: formData });
        } catch (e) {
            console.error("TG 图片发送失败:", e);
        }
    } else {
        const messageToTg = `📩 收到新客服消息\n\n[Session:${sessionId}]\n访客留言：${text}\n\n👉 请直接【回复】本条消息即可作答。`;
        await fetch(`${tgUrl}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: env.TG_ADMIN_ID, text: messageToTg })
        });
    }

    return new Response(JSON.stringify({ success: true }), { 
        headers: { 'Content-Type': 'application/json' } 
    });
}
