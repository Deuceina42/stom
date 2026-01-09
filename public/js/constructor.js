(() => {
    const form = document.querySelector('#constructor-form');
    if (!form) {
        return;
    }

    const steps = form.querySelectorAll('.form-step');
    const dots = document.querySelectorAll('.step-indicator__dot');
    const orderNumberEl = document.querySelector('#order-number');
    const telegramCommandEl = document.querySelector('#telegram-command');
    const confirmPhoneBtn = document.querySelector('#confirm-phone');
    const backBtn = document.querySelector('#back-to-step-1');
    let orderNumber = null;

    const showStep = (step) => {
        steps.forEach((item) => item.classList.toggle('is-active', item.dataset.step === String(step)));
        dots.forEach((dot) => dot.classList.toggle('is-active', dot.dataset.step === String(step)));
    };

    const postJson = async (url, payload) => {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await response.json();
        if (!response.ok || !data.success) {
            throw new Error(data.message || 'Ошибка запроса');
        }
        return data.data;
    };

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const formData = new FormData(form);
        const payload = {
            recipient_name: formData.get('recipient_name'),
            recipient_gender: formData.get('recipient_gender'),
            recipient_age: formData.get('recipient_age'),
            occasion: formData.get('occasion'),
            song_style: formData.get('song_style'),
            song_mood: formData.get('song_mood'),
            additional_details: formData.get('additional_details'),
            telegram_username: formData.get('telegram_username')
        };

        try {
            const result = await postJson('/api/orders/start', payload);
            orderNumber = result.orderNumber;
            orderNumberEl.textContent = orderNumber;
            telegramCommandEl.textContent = `/start ${orderNumber}`;
            showStep(2);
        } catch (err) {
            alert(err.message);
        }
    });

    confirmPhoneBtn.addEventListener('click', async () => {
        const phone = form.querySelector('input[name="customer_phone"]').value;
        try {
            if (!orderNumber) {
                throw new Error('Сначала получите номер заказа');
            }
            const result = await postJson('/api/orders/confirm-phone', {
                order_number: orderNumber,
                customer_phone: phone
            });
            orderNumberEl.textContent = result.orderNumber;
            telegramCommandEl.textContent = `/start ${result.orderNumber}`;
            showStep(3);
        } catch (err) {
            alert(err.message);
        }
    });

    backBtn.addEventListener('click', () => {
        showStep(1);
    });
})();
