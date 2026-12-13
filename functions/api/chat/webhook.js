export async function onRequestPost(context) {
    const { request, env } = context;
    
    console.log("=== 1. 收到 TG 推送的 Webhook 请求 ===");
    
    try {
        const body = await request.json();
        const message = body.message;
        
        // 打印收到的消息，看看 Telegram 到底发了什么过来
        console.log("=== 2. TG 原始消息内容:", JSON.stringify(message));

        // 检查是否包含回复
        if (!message || !message.reply_to_message) {
            console.log("❌ 错误：这不是一条引用回复的消息。请确保你长按了消息并选择了'回复'。");
            return new Response('OK', { status: 200 });
        }

        const replyText = message.text || "（收到非文本消息）";
        const originalText = message.reply_to_message.text || "";
        
        // 提取 Session ID
        const match = originalText.match(/\[Session:([a-zA-Z0-9_-]+)\]/);
        
        if (match && match[1]) {
            const sessionId = match[1];
            const key = `chat_${sessionId}`;
            console.log("=== 3. 成功提取到 Session ID:", sessionId);
            
            // 读取历史
            let chatData = await env.PORTAL_KV.get(key, { type: 'json' }) || [];
            console.log("=== 4. 当前 KV 中的历史消息数量:", chatData.length);
            
            // 写入新回复
            chatData.push({ role: 'admin', text: replyText, time: Date.now() });
            await env.PORTAL_KV.put(key, JSON.stringify(chatData));
            
            console.log("✅ 成功！回复已写入 KV 数据库，网页端马上就能拉取到了。");
        } else {
            console.log("❌ 错误：没有在引用的消息中找到 [Session:xxx] 格式的 ID。");
        }
    } catch (e) {
        console.error("💥 Webhook 发生严重错误:", e.message);
    }
    
    return new Response('OK', { status: 200 });
}
