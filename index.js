const convertInput = document.getElementById('value-in')
const convertButton = document.querySelector("#convert-btn")
const unitButton = document.querySelector("#unit-btn")

const lengthPara = document.getElementById('length-el')
const volumePara = document.getElementById('volume-el')
const massPara = document.getElementById('mass-el')

let unitsMetric = true
const meterToFeetFactor = 3.28084
const literToGallonFactor = 0.264172
const kilogramToPoundFactor = 2.20462
const feetToMeterFactor = 0.3048
const gallonToLiterFactor = 3.78541
const poundToKilogramFactor = 0.453592

function renderConversions(){
    const convertInputValue = convertInput.value
    if(!(convertInputValue.trim().length === 0) && isFinite(convertInputValue)){
        if(unitsMetric){
            lengthPara.textContent = 
            `${convertInputValue} meters = ${(convertInputValue * meterToFeetFactor).toFixed(3)} feet`

        
            volumePara.textContent = 
            `${convertInputValue} liters = ${(convertInputValue * literToGallonFactor).toFixed(3)} gallons`

        
            massPara.textContent = 
            `${convertInputValue} kilograms = ${(convertInputValue * kilogramToPoundFactor).toFixed(3)} pounds`
        }
        else{
            lengthPara.textContent = 
            `${convertInputValue} feet = ${(convertInputValue * feetToMeterFactor).toFixed(3)} meters`
            
            volumePara.textContent = 
            `${convertInputValue} gallons = ${(convertInputValue * gallonToLiterFactor).toFixed(3)} liters`
            
            massPara.textContent = 
            `${convertInputValue} pounds = ${(convertInputValue * poundToKilogramFactor).toFixed(3)} kilograms`
        }
    }
}
convertButton.addEventListener("click", function(){
    renderConversions()
})

unitButton.addEventListener("click", function(){
    unitsMetric = !unitsMetric;
    if(!unitsMetric){
        unitButton.textContent = "Metric"
    }
    else{
        unitButton.textContent = "Imperial"
    }
    renderConversions()
})