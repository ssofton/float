(function() {
    // 1. Extract parameters from the script URL
    const scriptTag = document.currentScript;
    const urlParams = new URL(scriptTag.src).searchParams;
    
    const mobile = urlParams.get('mobile') || '1234567890';
    const color  = urlParams.get('color')  || '#25D366'; // Default WhatsApp Green
    const text   = urlParams.get('text')   || '';        // Default empty message
    const side   = urlParams.get('side')   || 'left';    // Default to left

    // 2. Load Font Awesome
    if (!document.getElementById('font-awesome-cdn')) {
        const faLink = document.createElement('link');
        faLink.id = 'font-awesome-cdn';
        faLink.rel = 'stylesheet';
        faLink.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css';
        document.head.appendChild(faLink);
    }

    // 3. Inject CSS with dynamic positioning
    const style = document.createElement('style');
    style.innerHTML = `
        .fab-container {
            position: fixed;
            bottom: 30px;
            ${side}: 20px; 
            z-index: 1000;
        }
        .my-fab {
            width: 60px;
            height: 60px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 28px;
            color: white !important;
            box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
            text-decoration: none;
            transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .my-fab:hover { transform: scale(1.1) rotate(5deg); }
    `;
    document.head.appendChild(style);

    // 4. Create the Button
    const createFab = () => {
        if (document.querySelector('.fab-container')) return;

        const container = document.createElement('div');
        container.className = 'fab-container';

        const link = document.createElement('a');
        // Construct the WhatsApp URL with the optional text
        const encodedText = encodeURIComponent(text);
        link.href = `https://wa.me/${mobile}${text ? '?text=' + encodedText : ''}`;
        link.target = '_blank';
        link.className = 'my-fab';
        
        // Apply the dynamic color from the URL parameter
        link.style.backgroundColor = color;

        const icon = document.createElement('i');
        icon.className = 'fab fa-whatsapp';

        link.appendChild(icon);
        container.appendChild(link);
        document.body.appendChild(container);
    };

    // Initialize based on document state
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', createFab);
    } else {
        createFab();
    }
})();
