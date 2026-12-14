export async function onRequestGet(context) {
    const { request, env } = context;
    const url = new URL(request.url);
    const fileId = url.searchParams.get('fileId');
    
    if (!fileId) return new Response('Missing fileId', { status: 400 });

    try {
        const r1 = await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/getFile?file_id=${encodeURIComponent(fileId)}`);
        const d1 = await r1.json();
        if (!d1.ok || !d1.result || !d1.result.file_path) {
            return new Response('File not found', { status: 404 });
        }
        
        const filePath = d1.result.file_path;
        const r2 = await fetch(`https://api.telegram.org/file/bot${env.TG_BOT_TOKEN}/${filePath}`);
        if (!r2.ok) return new Response('Fetch failed', { status: 502 });

        // 根据后缀判断 MIME 类型
        const ext = filePath.split('.').pop().toLowerCase();
        let mime = 'image/jpeg';
        if (ext === 'png') mime = 'image/png';
        else if (ext === 'gif') mime = 'image/gif';
        else if (ext === 'webp') mime = 'image/webp';

        const headers = new Headers();
        headers.set('Content-Type', mime);
        // ⭐ 核心：强制浏览器在线显示，绝不触发下载
        headers.set('Content-Disposition', 'inline');
        headers.set('Cache-Control', 'public, max-age=86400');

        return new Response(r2.body, { status: 200, headers });
    } catch (e) {
        return new Response('Error', { status: 500 });
    }
}
