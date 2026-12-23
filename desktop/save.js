(() => {
    const blobs = new Map();
    const create = URL.createObjectURL.bind(URL);
    const revoke = URL.revokeObjectURL.bind(URL);
    URL.createObjectURL = blob => {
        const url = create(blob);
        blobs.set(url,blob);
        return url;
    };
    URL.revokeObjectURL = url => { blobs.delete(url); revoke(url); };
    const click = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function() {
        const blob = blobs.get(this.href);
        if (!this.download || !blob) return click.call(this);
        URL.revokeObjectURL(this.href);
        const fileName = this.download;
        blob.text().then(contents =>
            window.__TAURI_INTERNALS__.invoke('save_text_file', {fileName,contents})
        ).catch(() => showToast(tr('fail'),'error'));
    };
})();
