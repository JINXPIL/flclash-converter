(() => {
    let channel;
    window.addEventListener('message', e => {
        if(e.data==='files' && e.ports.length===1 && !channel) channel=e.ports[0];
    });
    const create=URL.createObjectURL.bind(URL), revoke=URL.revokeObjectURL.bind(URL);
    const files=new Map();
    URL.createObjectURL = blob => { const url=create(blob); files.set(url,blob); return url; };
    URL.revokeObjectURL = url => { files.delete(url); revoke(url); };
    const click=HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click=function(){
        const blob=files.get(this.href);
        if (!blob || !this.download) return click.call(this);
        URL.revokeObjectURL(this.href);
        if (!channel || blob.size>32*1024*1024) return showToast(tr('fail'),'error');
        const name=this.download.replace(/[^a-zA-Z0-9._ -]/g,'_');
        const reader=new FileReader();
        reader.onerror=()=>showToast(tr('fail'),'error');
        reader.onload=()=>{
            const data=reader.result.split(',')[1];
            channel.postMessage('file:'+name);
            for(let i=0;i<data.length;i+=65536)channel.postMessage('b:'+data.slice(i,i+65536));
            channel.postMessage('end');
        };
        reader.readAsDataURL(blob);
    };
})();
