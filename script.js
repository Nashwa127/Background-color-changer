function changeColor(){
    const randomColor = `#${Math.floor(Math.random()*16777215).toString(16)}`;
    document.body.style.backgroundColor=randomColor;
}
function toggletheme(){
    document.body.classList.toggle('dark');
    document.body.classList.toggle('light');
}