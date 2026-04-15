function goBack() {
    alert("Back button clicked");
    window.history.back();
}

document.getElementById('detailsForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Form Submit ho gaya!');
});