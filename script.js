var triggers = document.querySelectorAll('.collapsible-trigger');

triggers.forEach(function(trigger) {
    trigger.addEventListener('click', function() {

        this.classList.toggle('active');

        var parentItem = this.closest('.collapsible-item');
        parentItem.classList.toggle('item-active');

        var content = parentItem.querySelector('.collapsible-content');

        if (content.style.maxHeight) {
            content.style.maxHeight = null;
        } else {
            content.style.maxHeight = content.scrollHeight + "px";
        } 
    });
});

// Dejar abierta la sección activa por defecto
document.addEventListener('DOMContentLoaded', function() {
    var activeSection = document.querySelector('.collapsible-trigger.active');
    if (activeSection) {
        var parentItem = activeSection.closest('.collapsible-item');
        var content = parentItem.querySelector('.collapsible-content');
        if (content) {
            content.style.maxHeight = content.scrollHeight + "px";
        }
    }
});
