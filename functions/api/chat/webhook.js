export async function onRequestPost(context) {
    const { request, env } = context;
    
    try {
        const body = await request.json();
        const message = body.message;
        
        // 暴力强制打印所有内容
        console.log("【收到TG消息】:", JSON.stringify(message));

        // 只要包含回复，就不管是谁，直接存
        if (message && message.reply_to_message) {
            const replyText = message.text || "非文本";
            const originalText = message.reply_to_message.text || "";
            
            // 兼容正则匹配
            const match = originalText.match(/\[Session:([a-zA-Z0-9_-]+)\]/);
            
            if (match && match[1]) {
                const sessionId = match[1];
                const key = `chat_${sessionId}`;
                
                let chatData = await env.PORTAL_KV.get(key, { type: 'json' }) || [];
                chatData.push({ role: 'admin', text: replyText, time: Date.now() });
                await env.PORTAL_KV.put(key, JSON.stringify(chatData));
                
                console.log("✅ 【成功存入数据库】给用户:", sessionId);
            } else {
                console.log("❌ 【没找到Session】原消息是:", originalText);
            }
        } else {
            console.log("❌ 【不是引用回复】");
        }
    } catch (e) {
        console.error("💥 【代码报错】:", e.message);
    }
    
    return new Response('OK', { status: 200 });
}
