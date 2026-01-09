const validateRequired = (fields) => {
    for (const field of fields) {
        if (!field.value.trim()) {
            field.focus();
            return false;
        }
    }
    return true;
};

window.formValidation = {
    validateRequired
};
