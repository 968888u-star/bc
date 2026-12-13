export async function onRequestPost(context) {
    const { request, env } = context;
    
    try {
        const body = await request.json();
        const message = body.message;

        // 验证发消息的人是否是你自己（管理员）
        if (message && message.chat.id.toString() === env.TG_ADMIN_ID && message.reply_to_message) {
            const replyText = message.text || "（收到非文本消息）";
            const originalText = message.reply_to_message.text || "";
            
            const match = originalText.match(/\[Session:([a-zA-Z0-9_-]+)\]/);
            
            if (match && match[1]) {
                const sessionId = match[1];
                const key = `chat_${sessionId}`;
                
                let chatData = await env.PORTAL_KV.get(key, { type: 'json' }) || [];
                chatData.push({ role: 'admin', text: replyText, time: Date.now() });
                await env.PORTAL_KV.put(key, JSON.stringify(chatData));
            }
        }
    } catch (e) {
        console.error("Webhook Error:", e);
    }
    
    // 必须返回 200 OK 告诉 TG 接收成功
    return new Response('OK', { status: 200 });
}
