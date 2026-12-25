(() => {
    let channel, pending;
    window.addEventListener('message', e => {
        if (e.data !== 'files' || e.ports.length !== 1 || channel) return;
        channel = e.ports[0];
        channel.onmessage = ({data}) => {
            if (!pending || data.startsWith('clip:')) return;
            const {resolve,reject} = pending;
            pending = null;
            if (data === 'error') reject(new Error('save'));
            else resolve(data === 'ok' ? {path:null} : null);
        };
    });
    window.incySave = async (name,text) => {
        const bytes = new TextEncoder().encode(text);
        if (!channel || pending || bytes.length > 32*1024*1024) throw Error('save');
        const dot = name.lastIndexOf('.');
        const base = name.slice(0,dot).replace(/[^\p{L}\p{M}\p{N}_. -]/gu,'_').slice(0,70) || 'INCY';
        const ext = name.slice(dot+1);
        if (!/^[a-zA-Z0-9_-]{1,24}$/.test(ext)) throw Error('extension');
        return new Promise((resolve,reject) => {
            pending = {resolve,reject};
            try {
                channel.postMessage('file:'+base+'.'+ext);
                for (let i=0;i<bytes.length;i+=16384)
                    channel.postMessage('b:'+btoa(String.fromCharCode(...bytes.subarray(i,i+16384))));
                channel.postMessage('end');
            } catch (e) { pending=null; reject(e); }
        });
    };
})();
