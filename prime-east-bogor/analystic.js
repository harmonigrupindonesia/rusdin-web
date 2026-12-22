document.getElementById('waButton').addEventListener('click', function() {
    gtag('event', 'click_whatsapp', {
        event_category: 'Contact',
        event_label: 'Chat WhatsApp',
        value: 1
    });
});