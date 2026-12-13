、export async function onRequestPost(context) {
    const { request, env } = context;
    
    try {
        const body = await request.json();
        const message = body.message;

        // 校验是否为管理员回复
        if (message && message.chat.id.toString() === env.TG_ADMIN_ID && message.reply_to_message) {
            // 获取原消息文本（可能文本在 caption 里）
            const originalText = message.reply_to_message.text || message.reply_to_message.caption || "";
            const match = originalText.match(/\[Session:([a-zA-Z0-9_-]+)\]/);
            
            if (match && match[1]) {
                const sessionId = match[1];
                const key = `chat_${sessionId}`;
                let chatData = await env.PORTAL_KV.get(key, { type: 'json' }) || [];
                
                const msgObj = { role: 'admin', time: Date.now() };
                
                // 判断管理员发的是图片还是文字
                if (message.photo) {
                    // 获取图片（取最大尺寸的图）
                    const fileId = message.photo[message.photo.length - 1].file_id;
                    // 调用 TG API 获取文件路径
                    const resFile = await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/getFile?file_id=${fileId}`);
                    const fileData = await resFile.json();
                    
                    if (fileData.ok) {
                        const filePath = fileData.result.file_path;
                        // 拼接图片的临时访问 URL（有效期较长，前端可直接展示）
                        msgObj.image = `https://api.telegram.org/file/bot${env.TG_BOT_TOKEN}/${filePath}`;
                        if (message.caption) msgObj.text = message.caption; // 如果图片带文字
                    }
                } else if (message.text) {
                    msgObj.text = message.text;
                }

                // 如果有内容，存入数据库
                if (msgObj.text || msgObj.image) {
                    chatData.push(msgObj);
                    await env.PORTAL_KV.put(key, JSON.stringify(chatData));
                }
            }
        }
    } catch (e) {
        console.error("Webhook Error:", e);
    }
    
    return new Response('OK', { status: 200 });
}
