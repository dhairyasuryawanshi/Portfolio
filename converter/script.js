const units = {
    distance: {
        base: 'meters',
        factors: {
            'Meters': 1,
            'Kilometers': 1000,
            'Miles': 1609.34,
            'Feet': 0.3048,
            'Inches': 0.0254
        }
    },
    speed: {
        base: 'm/s',
        factors: {
            'Meters/sec': 1,
            'Kilometers/hr': 0.277778,
            'Miles/hr': 0.44704,
            'Knots': 0.514444
        }
    },
    temperature: {
        base: 'celsius',
        formulas: {
            'Celsius': { toBase: c => c, fromBase: c => c },
            'Fahrenheit': { toBase: f => (f - 32) * 5 / 9, fromBase: c => (c * 9 / 5) + 32 },
            'Kelvin': { toBase: k => k - 273.15, fromBase: c => c + 273.15 }
        }
    }
};

function setupConverter(category) {
    const input = document.getElementById(`${category}-input`);
    const output = document.getElementById(`${category}-output`);
    const fromUnit = document.getElementById(`${category}-from-unit`);
    const toUnit = document.getElementById(`${category}-to-unit`);
    const convertBtn = document.getElementById(`${category}-convert-btn`);

    const unitData = units[category];
    const unitNames = unitData.factors ? Object.keys(unitData.factors) : Object.keys(unitData.formulas);

    unitNames.forEach(unit => {
        fromUnit.innerHTML += `<option value="${unit}">${unit}</option>`;
        toUnit.innerHTML += `<option value="${unit}">${unit}</option>`;
    });
    toUnit.value = unitNames[1];

    function convert() {
        const fromValue = parseFloat(input.value);
        if (isNaN(fromValue)) {
            output.value = '';
            return;
        }

        let baseValue;
        if (category === 'temperature') {
            baseValue = unitData.formulas[fromUnit.value].toBase(fromValue);
        } else {
            baseValue = fromValue * unitData.factors[fromUnit.value];
        }

        let finalValue;
        if (category === 'temperature') {
            finalValue = unitData.formulas[toUnit.value].fromBase(baseValue);
        } else {
            finalValue = baseValue / unitData.factors[toUnit.value];
        }

        output.value = parseFloat(finalValue.toFixed(6));
    }

    convertBtn.addEventListener('click', convert);
}

setupConverter('distance');
setupConverter('speed');
setupConverter('temperature');