const textInput = document.querySelector('#textInput');
const duplicateField = document.querySelector('#duplicateField');
const form = document.querySelector('form');

textInput.addEventListener('input', function() {

    duplicateField.textContent = textInput.value;
});

form.addEventListener('submit', function(event) {

    event.preventDefault();
    
    console.log('Текст из формы:', textInput.value);
    
    textInput.value = '';
    duplicateField.textContent = '';
});