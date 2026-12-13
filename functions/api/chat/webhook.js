export async function onRequestPost(context) {
    const { request, env } = context;
    // 安全校验，Token 需与你在设置 Webhook 时填写的保持一致
    if (request.headers.get('X-Telegram-Bot-Api-Secret-Token') !== 'my_secret_chat_token') {
        return new Response('Unauthorized', { status: 401 });
    }

    const body = await request.json();
    const message = body.message;

    // 如果是管理员在 TG 里回复了消息
    if (message && message.chat.id.toString() === env.TG_ADMIN_ID && message.reply_to_message) {
        const replyText = message.text;
        const originalText = message.reply_to_message.text;
        
        // 正则提取 Session ID
        const match = originalText.match(/\[Session:([a-zA-Z0-9_-]+)\]/);
        if (match && match[1]) {
            const sessionId = match[1];
            const key = `chat_${sessionId}`;
            
            let chatData = await env.PORTAL_KV.get(key, { type: 'json' }) || [];
            chatData.push({ role: 'admin', text: replyText, time: Date.now() });
            await env.PORTAL_KV.put(key, JSON.stringify(chatData));
        }
    }
    return new Response('OK', { status: 200 });
}
