function clicar(){
    const num = window.document.querySelector('input#numero')
    const res = window.document.querySelector('div#resultado')
    const numero = Number(num.value)

    if(numero.length == '' || numero == 0 || numero > 10){
        alert('Digite um número entre 1 e 10 no campo correspondente!')
    }else{
        switch(numero){
            case 1:
                res.innerHTML = 'One'
                break;
            case 2:
                res.innerHTML = 'Two'
                break;
            case 3:
                res.innerHTML = 'Three'
                break;
            case 4:
                res.innerHTML = 'Four'
                break;
            case 5:
                res.innerHTML = 'Five'
                break;
            case 6:
                res.innerHTML = 'Six'
                break;
            case 7: 
                res.innerHTML = 'Seven'
                break;
            case 8:
                res.innerHTML = 'Eight'
                break;
            case 9:
                res.innerHTML = 'Nine'
                break;
           case 10:
                res.innerHTML = 'Ten'
                break;
            default:
        }  
    } 
 
}
