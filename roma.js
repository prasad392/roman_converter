
let input_num = document.getElementById('input_num')
const romanmap =[
    { value: 1000, numeral: 'M' },
    { value: 900, numeral: 'CM' },
    { value: 500, numeral: 'D' },
    { value: 400, numeral: 'CD' },
    { value: 100, numeral: 'C' },
    { value: 90, numeral: 'XC' },
    { value: 50, numeral: 'L' },
    { value: 40, numeral: 'XL' },
    { value: 10, numeral: 'X' },
    { value: 9, numeral: 'IX' },
    { value: 5, numeral: 'V' },
    { value: 4, numeral: 'IV' },
    { value: 1, numeral: 'I' }
]
let convert_text = document.querySelector('.roman_display h3')
document.getElementById('convert_btn').addEventListener('click',()=>{
    let number_con = parseInt(input_num.value)
    if(!number_con){
        alert('Enter the number')
        return
    }
    romanmap.forEach(item=>{
        while(number_con >= item.value){
            convert_text.innerText += item.numeral;
            number_con -= item.value
        }
    })
})
document.getElementById('reset_btn').addEventListener('click',()=>{
    convert_text.innerText = ''
    input_num.value = ''
})

document.getElementById('copy_btn').addEventListener('click',()=>{
    if(!convert_text.innerText.trim()){
        alert('enter the number')
        return
    }
    navigator.clipboard.writeText(convert_text.innerText)
        .then(()=>{
            alert(`'${convert_text.innerText}' copied to cliboard`)
        })
        .then(()=>{
            console.error('failed to copy',err)
        })
})