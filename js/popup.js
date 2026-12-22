function showSoldPopup(event) {
    event.preventDefault();

    const imageUrl = event.currentTarget.getAttribute('href');

    document.getElementById('popupImage').src = imageUrl;
    document.getElementById('popupSold').style.display = 'flex';
}

function closePopup() {
    document.getElementById('popupSold').style.display = 'none';
}