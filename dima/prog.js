document.querySelectorAll('.target').forEach(target => {
    target.addEventListener('click', function() {
        this.classList.add('hit');
    });
});