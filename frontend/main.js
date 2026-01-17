const form = document.querySelector('#ip-form');
const inputs = document.querySelectorAll('fieldset input');
const resultSection = document.querySelector('#result');
const resultPre = document.querySelector('#result pre');
const statusIndicator = document.querySelector('#status-indicator');

function resetInputStyles() {
    inputs.forEach(input => {
        input.classList.remove('border-red-500', 'text-red-400', 'border-2');
    });
}

function markInvalid(input) {
    input.classList.add('border-2', 'border-red-500', 'text-red-400');
}

function validateInputs() {
    resetInputStyles();
    let isValid = true;

    const octets = [...inputs].slice(0, 4);
    const maskInput = inputs[4];
    octets.forEach(input => {
        const value = Number(input.value);
        if (input.value === '' || isNaN(value) || value < 0 || value > 255) {
            markInvalid(input);
            isValid = false;
        }
    });

    const maskValue = Number(maskInput.value);
    if (maskInput.value === '' || isNaN(maskValue) || maskValue < 1 || maskValue > 32) {
        markInvalid(maskInput);
        isValid = false;
    }
    return isValid;
}

function renderResultCard(data) {
    const resultSection = document.querySelector('#result');
    const statusIndicator = document.querySelector('#status-indicator');

    resultSection.classList.remove('hidden');
    resultSection.innerHTML = '';

    const isPrivate = data.is_private;

    // Indicador superior
    statusIndicator.className = `inline-block w-6 h-6 rounded-full ${isPrivate ? 'bg-green-500' : 'bg-red-500'}`;

    const cardBorder = isPrivate ? 'border-green-500' : 'border-red-500';
    const titleColor = isPrivate ? 'text-green-400' : 'text-red-400';

    const statusIcon = isPrivate ? `
        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2"
             viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>`
        : `
        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2"
             viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round"
                  d="M6 18L18 6M6 6l12 12"/>
        </svg>`;

    const ipOnly = data.ip.split('/')[0];

    let content = `
        <section class="space-y-6">

            <!-- KPIs -->
            <section class="grid grid-cols-2 md:grid-cols-3 gap-4">
                ${renderKPI('IP', ipOnly)}
                ${renderKPI('Privada', isPrivate ? 'Sí' : 'No', isPrivate ? 'green' : 'red')}
                ${isPrivate ? renderKPI('Clase', data.ip_class) : ''}
                ${isPrivate ? renderKPI('Máscara', data.network_mask) : ''}
                ${isPrivate ? renderKPI('Hosts', data.total_hosts) : ''}
                ${isPrivate ? renderKPI('Wildcard', data.wildcard) : ''}
            </section>

            <!-- Detalle -->
            <section class="border ${cardBorder} rounded-xl p-6 bg-gray-800 shadow-lg">
                <header class="flex items-center justify-center gap-2 mb-6 ${titleColor} text-lg font-bold">
                    ${statusIcon}
                    ${isPrivate ? 'DETALLE DE RED' : 'RESULTADO'}
                </header>

                <ul class="space-y-3 text-sm">
                    ${renderRow('Dirección IP', data.ip, 'globe')}
                    ${renderRow('IP Privada', isPrivate ? 'Sí' : 'No', isPrivate ? 'check' : 'x')}
        `;

    if (isPrivate) {
        content += `
                ${renderRow('Dirección de red', data.network_address, 'grid')}
                ${renderRow('Broadcast', data.broadcast_address, 'speaker')}
                ${renderRow('Host mínimo', data.host_min, 'arrow-down')}
                ${renderRow('Host máximo', data.host_max, 'arrow-up')}
            `;
    }

    content += `</ul></section></section>`;

    resultSection.innerHTML = content;
}

function renderRow(label, value, iconType) {
    const icons = {
        globe: `
        <path stroke-linecap="round" stroke-linejoin="round"
              d="M12 2a10 10 0 100 20 10 10 0 000-20z"/>`,

        check: `
        <path stroke-linecap="round" stroke-linejoin="round"
              d="M5 13l4 4L19 7"/>`,

        x: `
        <path stroke-linecap="round" stroke-linejoin="round"
              d="M6 18L18 6M6 6l12 12"/>`,

        layers: `
        <path stroke-linecap="round" stroke-linejoin="round"
              d="M12 4l9 4-9 4-9-4 9-4z"/>`,

        shield: `
        <path stroke-linecap="round" stroke-linejoin="round"
              d="M12 2l8 4v6c0 5-3.5 9.5-8 10-4.5-.5-8-5-8-10V6l8-4z"/>`,

        adjustments: `
        <path stroke-linecap="round" stroke-linejoin="round"
              d="M4 6h16M4 12h16M4 18h16"/>`,

        grid: `
        <path stroke-linecap="round" stroke-linejoin="round"
              d="M3 3h7v7H3V3zm11 0h7v7h-7V3zM3 14h7v7H3v-7zm11 0h7v7h-7v-7z"/>`,

        speaker: `
        <path stroke-linecap="round" stroke-linejoin="round"
              d="M11 5L6 9H3v6h3l5 4V5z"/>`,

        'arrow-down': `
        <path stroke-linecap="round" stroke-linejoin="round"
              d="M12 5v14m0 0l-4-4m4 4l4-4"/>`,

        'arrow-up': `
        <path stroke-linecap="round" stroke-linejoin="round"
              d="M12 19V5m0 0l-4 4m4-4l4 4"/>`,

        calculator: `
        <path stroke-linecap="round" stroke-linejoin="round"
              d="M8 2h8v4H8V2zM6 8h12v12H6V8z"/>`
    };

    return `
        <li class="flex items-center gap-3">
            <svg class="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor"
                stroke-width="2" viewBox="0 0 24 24">
                ${icons[iconType]}
            </svg>
            <span class="text-indigo-400 w-40">${label}:</span>
            <span class="text-gray-200 font-mono">${value}</span>
        </li>
    `;
}

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!validateInputs()) {
        $.notify('Verifique los campos resaltados en rojo', 'error');
        return;
    }
    const [o1, o2, o3, o4, mask] = [...inputs].map(input => input.value);
    const ipFormatted = `${o1}.${o2}.${o3}.${o4}/${mask}`;

    showLoading();

    try {
        // Simulación de cálculo (3 segundos)
        await new Promise(resolve => setTimeout(resolve, 3000));        

        const response = await fetch('http://localhost:8000/api/v1/ip/analyze', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ip: ipFormatted })
        });

        const data = await response.json();
        
        transitionToResult(() => {
            renderResultCard(data);
        });
        
        clearInputs();
    } catch (error) {
        statusIndicator.className = 'inline-block w-6 h-6 rounded-full bg-red-500';
        resultSection.classList.remove('hidden');
        resultPre.textContent = 'Error al conectar con la API';
        $.notify('No se pudo contactar al backend', 'error');
    }
});

function clearInputs() {
    inputs.forEach(input => {
        input.value = '';
        input.classList.remove('border-red-500', 'text-red-400', 'border-2');
    });
}

function showLoading() {
    const result = document.querySelector('#result');
    const status = document.querySelector('#status-indicator');

    status.className = 'inline-block w-6 h-6 rounded-full bg-yellow-400 animate-pulse';

    result.innerHTML = `
        <section class="border border-gray-700 rounded-xl p-6 bg-gray-800 shadow-lg animate-pulse">
            <header class="flex justify-center mb-6">
                <div class="h-6 w-48 bg-gray-700 rounded"></div>
            </header>

            <ul class="space-y-4">
                ${Array.from({ length: 8 }).map(() => `
                    <li class="flex items-center gap-3">
                        <div class="w-5 h-5 bg-gray-700 rounded"></div>
                        <div class="h-4 w-40 bg-gray-700 rounded"></div>
                        <div class="h-4 w-32 bg-gray-600 rounded"></div>
                    </li>
                `).join('')}
            </ul>
        </section>
    `;
    result.classList.remove('hidden');

    requestAnimationFrame(() => {
        result.classList.remove('opacity-0', 'scale-95');
        result.classList.add('opacity-100', 'scale-100');
    });
}


function transitionToResult(renderCallback) {
    const result = document.querySelector('#result');

    result.classList.remove('opacity-100', 'scale-100');
    result.classList.add('opacity-0', 'scale-95');

    setTimeout(() => {
        renderCallback();

        requestAnimationFrame(() => {
            result.classList.remove('opacity-0', 'scale-95');
            result.classList.add('opacity-100', 'scale-100');
        });
    }, 300);
}

function renderKPI(label, value, color = 'indigo') {
    return `
        <article class="bg-gray-900 border border-gray-700 rounded-lg p-4 text-center">
            <span class="block text-xs uppercase text-gray-400 mb-1">
                ${label}
            </span>
            <span class="block text-lg font-bold text-${color}-400">
                ${value}
            </span>
        </article>
    `;
}

