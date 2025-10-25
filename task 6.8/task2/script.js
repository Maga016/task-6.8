const consolelog = document.querySelector('#consolelog');

consoleLog.addEventListener('click', () => {
    alert('Служит для вывода информации в консоль');
})

const alertExample = document.querySelector('#alert');

alertExample.addEventListener('click', () => {
    alert('Служит для отображения информации пользователю в диалоговом окне');
});

const promptExample = document.querySelector('#prompt');

promptExample.addEventListener('click', () => {
    alert('Служит для ввода информации пользователем через диалоговое окно');
});