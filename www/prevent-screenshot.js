// منع Print Screen و Alt + Print Screen
document.addEventListener('keydown', (e) => {
    if (e.key === 'PrintScreen') {
        e.preventDefault();
        alert('Screenshots are disabled!');
        return false;
    }
});

// منع Ctrl + S (حفظ الصفحة)
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        return false;
    }
});

// منع Ctrl + P (طباعة)
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        return false;
    }
});

// منع زر PrtSc من خلال blur
window.addEventListener('blur', () => {
    if (document.hidden) {
        // المستخدم حاول يخرج من التطبيق
        console.log('Attempt to hide window detected');
    }
});