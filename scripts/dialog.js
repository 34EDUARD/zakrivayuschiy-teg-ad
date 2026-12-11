const saveDialog = document.querySelector('.save-dialog');

window.showSaveDialog = () => saveDialog.showModal();
window.closeSaveDialog = () => saveDialog.close();