// Dynamic form fields for ingredients and instructions with step reordering

var MAX_INGREDIENTS = 50;

document.addEventListener('DOMContentLoaded', function() {
    console.log('Form JS loaded');
    
    // Ingredients functionality
    const ingredientsContainer = document.getElementById('ingredients-container');
    const addIngredientBtn = document.getElementById('add-ingredient');
    
    if (addIngredientBtn) {
        addIngredientBtn.addEventListener('click', function() {
            addIngredient();
        });
    }
    
    if (ingredientsContainer) {
        ingredientsContainer.addEventListener('click', function(e) {
            if (e.target.classList.contains('remove-ingredient')) {
                removeIngredient(e.target);
            }
        });
    }
    
    // Instructions functionality  
    const instructionsContainer = document.getElementById('instructions-container');
    const addInstructionBtn = document.getElementById('add-instruction');
    
    if (addInstructionBtn) {
        addInstructionBtn.addEventListener('click', function() {
            addInstruction();
        });
    }
    
    if (instructionsContainer) {
        instructionsContainer.addEventListener('click', function(e) {
            const button = e.target.closest('button');
            if (!button) return;
            
            if (button.classList.contains('remove-instruction')) {
                removeInstruction(button);
            } else if (button.classList.contains('move-instruction-up')) {
                moveInstructionUp(button);
            } else if (button.classList.contains('move-instruction-down')) {
                moveInstructionDown(button);
            }
        });
    }
    
    updateInstructionNumbers();
});

function addIngredient() {
    const container = document.getElementById('ingredients-container');
    if (!container) return;
    
    var currentCount = container.children.length;
    if (currentCount >= MAX_INGREDIENTS) {
        alert("Maximum " + MAX_INGREDIENTS + " ingredients allowed");
        return;
    }
    
    const ingredientDiv = document.createElement('div');
    ingredientDiv.className = 'ingredient-item mb-2';
    
    ingredientDiv.innerHTML = `
        <div class="input-group">
            <input type="text" class="form-control ingredient-input" 
                   placeholder="Enter ingredient..." required>
            <button type="button" class="btn btn-outline-danger remove-ingredient">Remove</button>
        </div>
    `;
    
    container.appendChild(ingredientDiv);
}

function removeIngredient(button) {
    const ingredientItem = button.closest('.ingredient-item');
    const container = document.getElementById('ingredients-container');
    
    if (container && container.children.length > 1) {
        ingredientItem.remove();
    }
}

function addInstruction() {
    const container = document.getElementById('instructions-container');
    if (!container) return;
    
    const instructionDiv = document.createElement('div');
    instructionDiv.className = 'instruction-item mb-2';
    
    const nextNumber = container.children.length + 1;
    
    instructionDiv.innerHTML = `
        <div class="input-group">
            <span class="input-group-text font-monospace fw-bold step-number">${nextNumber}</span>
            <textarea class="form-control instruction-input" rows="2" 
                      placeholder="Enter instruction step..." required></textarea>
            <button type="button" class="btn btn-outline-secondary move-instruction-up" title="Move Up">↑</button>
            <button type="button" class="btn btn-outline-secondary move-instruction-down" title="Move Down">↓</button>
            <button type="button" class="btn btn-outline-danger remove-instruction" title="Remove">Remove</button>
        </div>
    `;
    
    container.appendChild(instructionDiv);
    updateInstructionNumbers();
}

function removeInstruction(button) {
    const instructionItem = button.closest('.instruction-item');
    const container = document.getElementById('instructions-container');
    
    if (container && container.children.length > 1) {
        instructionItem.remove();
        updateInstructionNumbers();
    }
}

function moveInstructionUp(button) {
    const item = button.closest('.instruction-item');
    const prevItem = item.previousElementSibling;
    if (prevItem && prevItem.classList.contains('instruction-item')) {
        item.parentNode.insertBefore(item, prevItem);
        updateInstructionNumbers();
    }
}

function moveInstructionDown(button) {
    const item = button.closest('.instruction-item');
    const nextItem = item.nextElementSibling;
    if (nextItem && nextItem.classList.contains('instruction-item')) {
        item.parentNode.insertBefore(nextItem, item);
        updateInstructionNumbers();
    }
}

function updateInstructionNumbers() {
    const container = document.getElementById('instructions-container');
    if (!container) return;
    
    const instructionItems = container.querySelectorAll('.instruction-item');
    instructionItems.forEach((item, index) => {
        const numberSpan = item.querySelector('.step-number');
        if (numberSpan) {
            numberSpan.textContent = index + 1;
        }
        
        const upBtn = item.querySelector('.move-instruction-up');
        const downBtn = item.querySelector('.move-instruction-down');
        
        if (upBtn) upBtn.disabled = (index === 0);
        if (downBtn) downBtn.disabled = (index === instructionItems.length - 1);
    });
}
