let unitEl = document.getElementById("unit-el")
const convertBtn = document.getElementById("convert-btn")
const lengthEl = document.getElementById("length-el")
const volumeEl = document.getElementById("volume-el")
const massEl = document.getElementById("mass-el")


convertBtn.addEventListener("click", function(){
    let unitValue = parseFloat(unitEl.value)
    let lengthConversion = `${unitValue} meters = ${(unitValue * 3.281).toFixed(3)} feet | ${unitValue} feet = ${(unitValue / 3.281).toFixed(3)} meters`
    let volumeConversion = `${unitValue} liters = ${(unitValue * 0.264).toFixed(3) } gallons | ${unitValue} gallons = ${(unitValue / 0.264).toFixed(3)} liters`
    let massConversion = `${unitValue} kilos = ${(unitValue * 2.204).toFixed(3)} pounds | ${unitValue} pounds = ${(unitValue / 2.204).toFixed(3)} kilos`  

    lengthEl.textContent = lengthConversion
    volumeEl.textContent = volumeConversion
    massEl.textContent = massConversion
    // console.log(lengthConversion)
})