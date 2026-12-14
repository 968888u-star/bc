export async function onRequestPost(context) {
    const { request, env } = context;
    
    try {
        const body = await request.json();
        const message = body.message;

        if (message && message.chat.id.toString() === env.TG_ADMIN_ID && message.reply_to_message) {
            // 兼容图片消息的 caption
            const originalText = message.reply_to_message.text || message.reply_to_message.caption || "";
            const match = originalText.match(/\[Session:([a-zA-Z0-9_-]+)\]/);
            
            if (match && match[1]) {
                const sessionId = match[1];
                const key = `chat_${sessionId}`;
                let chatData = await env.PORTAL_KV.get(key, { type: 'json' }) || [];
                
                const msgObj = { role: 'admin', time: Date.now() };
                
                if (message.photo) {
                    // 取最大尺寸图片，存为代理接口地址（不暴露 Token）
                    const fileId = message.photo[message.photo.length - 1].file_id;
                    msgObj.image = `/api/chat/img?fileId=${encodeURIComponent(fileId)}`;
                    if (message.caption) msgObj.text = message.caption;
                } else if (message.text) {
                    msgObj.text = message.text;
                }

                if (msgObj.text || msgObj.image) {
                    chatData.push(msgObj);
                    if (chatData.length > 50) chatData = chatData.slice(-50);
                    await env.PORTAL_KV.put(key, JSON.stringify(chatData));
                }
            }
        }
    } catch (e) {
        console.error("Webhook Error:", e);
    }
    
    return new Response('OK', { status: 200 });
}
