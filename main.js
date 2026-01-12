
class LottoGenerator extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });

        // Create styles
        const style = document.createElement('style');
        style.textContent = `
            .lotto-container {
                text-align: center;
            }
            .title {
                font-size: 2.5rem;
                font-weight: bold;
                color: #f0f0f0;
                margin-bottom: 1.5rem;
                text-shadow: 0 0 10px rgba(255, 255, 255, 0.2);
            }
            .numbers {
                display: flex;
                flex-wrap: wrap;
                justify-content: center;
                gap: 1rem;
                margin-bottom: 2rem;
            }
            .number {
                width: 50px;
                height: 50px;
                display: flex;
                justify-content: center;
                align-items: center;
                border-radius: 50%;
                font-size: 1.5rem;
                font-weight: bold;
                color: #1e1e1e;
                background: linear-gradient(145deg, #f0f0f0, #cacaca);
                box-shadow: 0 5px 15px rgba(0,0,0,0.3);
                transition: transform 0.3s ease, box-shadow 0.3s ease;
            }
            .number:hover {
                transform: scale(1.1);
                box-shadow: 0 8px 25px rgba(0,0,0,0.5);
            }
            .generate-btn {
                background: linear-gradient(145deg, #6a11cb, #2575fc);
                color: white;
                border: none;
                padding: 1rem 2rem;
                font-size: 1.2rem;
                border-radius: 10px;
                cursor: pointer;
                box-shadow: 0 5px 15px rgba(106, 17, 203, 0.4);
                transition: background 0.3s ease, box-shadow 0.3s ease;
                display: inline-flex;
                align-items: center;
                gap: 0.5rem;
            }
            .generate-btn:hover {
                background: linear-gradient(145deg, #2575fc, #6a11cb);
                box-shadow: 0 8px 25px rgba(37, 117, 252, 0.5);
            }
            .generate-btn:active {
                transform: translateY(2px);
            }
            .icon {
                width: 24px;
                height: 24px;
            }
        `;

        // Create HTML structure
        const container = document.createElement('div');
        container.setAttribute('class', 'lotto-container');

        const title = document.createElement('h1');
        title.setAttribute('class', 'title');
        title.textContent = 'Lotto Number Generator';

        const numbersContainer = document.createElement('div');
        numbersContainer.setAttribute('class', 'numbers');

        const button = document.createElement('button');
        button.setAttribute('class', 'generate-btn');
        button.innerHTML = `
            <svg class="icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 002 2h3a2 2 0 002-2v-3a2 2 0 00-2-2H5zM15 11a2 2 0 00-2 2v3a2 2 0 002 2h3a2 2 0 002-2v-3a2 2 0 00-2-2h-3z" />
            </svg>
            Generate Numbers
        `;

        // Append elements to shadow DOM
        shadow.appendChild(style);
        shadow.appendChild(container);
        container.appendChild(title);
        container.appendChild(numbersContainer);
        container.appendChild(button);

        // Event listener
        button.addEventListener('click', () => this.generateNumbers(numbersContainer));

        // Initial number generation
        this.generateNumbers(numbersContainer);
    }

    generateNumbers(container) {
        const numbers = new Set();
        while(numbers.size < 6) {
            numbers.add(Math.floor(Math.random() * 49) + 1);
        }

        container.innerHTML = '';
        for (const number of numbers) {
            const numberElement = document.createElement('div');
            numberElement.setAttribute('class', 'number');
            numberElement.textContent = number;
            container.appendChild(numberElement);
        }
    }
}

customElements.define('lotto-generator', LottoGenerator);
