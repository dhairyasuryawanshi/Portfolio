document.addEventListener('DOMContentLoaded', () => {
    const characters = document.querySelectorAll('.character');
    const banks = document.querySelectorAll('.bank');
    const boat = document.getElementById('boat');
    const crossButton = document.getElementById('cross-button');
    const resetButton = document.getElementById('reset-button');
    const messageBox = document.getElementById('message-box');

    let boatLocation = 'left'; // 'left' or 'right'
    const boatCapacity = 2; // Farmer + 1 item

    // Add click listeners to characters to move them
    characters.forEach(character => {
        character.addEventListener('click', () => moveCharacter(character));
    });

    crossButton.addEventListener('click', crossRiver);
    resetButton.addEventListener('click', () => location.reload());

    function moveCharacter(character) {
        const characterLocation = character.parentElement;

        if (characterLocation === boat) {
            // Move from boat to the current bank
            const currentBank = document.getElementById(`${boatLocation}-bank`);
            currentBank.appendChild(character);
        } else {
            // Move from bank to boat
            const currentBankId = character.parentElement.id;
            if (currentBankId.startsWith(boatLocation) && boat.children.length < boatCapacity) {
                boat.appendChild(character);
            }
        }
    }

    function crossRiver() {
        // Farmer must be on the boat to cross
        if (!boat.querySelector('#farmer')) {
            messageBox.textContent = 'The Farmer must be on the boat to cross!';
            return;
        }

        // Move the boat visually
        boatLocation = (boatLocation === 'left') ? 'right' : 'left';
        boat.style.left = (boatLocation === 'left') ? '20px' : '130px';

        // Check for invalid states after the move
        setTimeout(checkGameState, 1100); // Wait for boat animation
    }

    function checkGameState() {
        const leftBank = document.getElementById('left-bank');
        const rightBank = document.getElementById('right-bank');
        
        // Check for loss condition on both banks
        if (isInvalidState(leftBank) || isInvalidState(rightBank)) {
            messageBox.textContent = 'You lost! The rules were broken. Resetting...';
            setTimeout(() => location.reload(), 2000);
            return;
        }

        // Check for win condition
        if (rightBank.children.length === 4) {
            messageBox.textContent = 'You Win! Congratulations! 🎉'; // Changed this line
            crossButton.disabled = true;
        } else {
            messageBox.textContent = '';
        }
    }

    function isInvalidState(bank) {
        const items = Array.from(bank.children).map(child => child.id);
        const hasFarmer = items.includes('farmer');

        // If the farmer is on the bank, everything is safe
        if (hasFarmer) return false;

        // Check for invalid pairs when farmer is not present
        const hasWolf = items.includes('wolf');
        const hasGoat = items.includes('goat');
        const hasCabbage = items.includes('cabbage');
        
        if (hasWolf && hasGoat) return true; // Wolf eats goat
        if (hasGoat && hasCabbage) return true; // Goat eats cabbage
        
        return false;
    }
});