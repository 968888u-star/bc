export async function onRequestGet(context) {
    const { request, env } = context;
    const url = new URL(request.url);
    const sessionId = url.searchParams.get('sessionId');
    
    if (!sessionId) return new Response(JSON.stringify([]), { headers: { 'Content-Type': 'application/json' } });

    const key = `chat_${sessionId}`;
    const chatData = await env.PORTAL_KV.get(key, { type: 'json' }) || [];
    
    return new Response(JSON.stringify(chatData), { 
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } 
    });
}
