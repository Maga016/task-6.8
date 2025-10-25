const textLink = document.querySelector('#textLink');

textLink.addEventListener('click', function(event) {    
    event.preventDefault();
    
    const userText = prompt('Введите новый текст для ссылки:');
        
    if (userText !== null && userText.trim() !== '') {
        
        textLink.textContent = userText;
    } else if (userText !== null) {
        
        alert('Вы ввели пустой текст!');
    }
    
});