/**
 * QR Code Generator - Apple Design System
 * A beautiful, minimalist QR code generator following Apple Design System principles
 */

class QRGenerator {
    constructor() {
        // DOM Elements
        this.qrInput = document.getElementById('qrInput');
        this.inputWrapper = document.getElementById('inputWrapper');
        this.charCountDisplay = document.getElementById('charCountDisplay');
        this.qrCode = document.getElementById('qrCode');
        this.downloadBtn = document.getElementById('downloadBtn');
        this.copyBtn = document.getElementById('copyBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.charCount = document.getElementById('charCount');
        this.sizeDisplay = document.getElementById('sizeDisplay');

        // Mode input elements
        this.phoneInputs = document.getElementById('phoneInputs');
        this.phoneCountry = document.getElementById('phoneCountry');
        this.phoneNumber = document.getElementById('phoneNumber');
        this.wifiInputs = document.getElementById('wifiInputs');
        this.wifiSSID = document.getElementById('wifiSSID');
        this.wifiPassword = document.getElementById('wifiPassword');
        this.wifiSecurity = document.getElementById('wifiSecurity');

        // Settings
        this.errorCorrection = document.getElementById('errorCorrection');
        this.qrSize = document.getElementById('qrSize');
        this.transparentBg = document.getElementById('transparentBg');

        // Quick buttons
        this.quickButtons = document.querySelectorAll('.quick-btn');

        // State
        this.qrInstance = null;
        this.debounceTimer = null;
        this.currentMode = 'text';

        this.init();
    }

    init() {
        this.attachEventListeners();
        this.setupInitialState();
    }

    attachEventListeners() {
        // Input events
        this.qrInput.addEventListener('input', () => this.handleInput());
        this.qrInput.addEventListener('focus', () => this.qrInput.select());

        // Mode input events (Phone and WiFi)
        if (this.phoneCountry) this.phoneCountry.addEventListener('input', () => this.generatePhoneQR());
        if (this.phoneNumber) this.phoneNumber.addEventListener('input', () => this.generatePhoneQR());
        if (this.wifiSSID) this.wifiSSID.addEventListener('input', () => this.generateWiFiQR());
        if (this.wifiPassword) this.wifiPassword.addEventListener('input', () => this.generateWiFiQR());
        if (this.wifiSecurity) this.wifiSecurity.addEventListener('change', () => this.generateWiFiQR());

        // Settings events
        this.errorCorrection.addEventListener('change', () => this.updateQRCode());
        this.qrSize.addEventListener('input', () => {
            this.sizeDisplay.textContent = this.qrSize.value;
            this.updateQRCode();
        });
        this.transparentBg.addEventListener('change', () => this.updateQRCode());

        // Button events
        this.downloadBtn.addEventListener('click', () => this.downloadQRCode());
        this.copyBtn.addEventListener('click', () => this.copyQRCode());
        this.clearBtn.addEventListener('click', () => this.clearForm());

        // Quick buttons
        this.quickButtons.forEach(btn => {
            btn.addEventListener('click', () => this.handleQuickButton(btn));
        });
    }

    setupInitialState() {
        this.sizeDisplay.textContent = this.qrSize.value;
    }

    handleInput() {
        // Update character count
        this.charCount.textContent = this.qrInput.value.length;

        // Debounce QR code generation
        clearTimeout(this.debounceTimer);
        this.debounceTimer = setTimeout(() => this.updateQRCode(), 300);
    }



    updateQRCode() {
        const text = this.qrInput.value.trim();

        if (!text) {
            this.qrCode.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📌</div>
                    <p class="empty-text">Enter content to generate QR code</p>
                </div>
            `;
            this.disableActionButtons();
            return;
        }

        // Validate input before attempting to generate
        const validationError = this.validateQRInput(text);
        if (validationError) {
            this.showQRError(validationError);
            return;
        }

        // Clear previous QR code
        this.qrCode.innerHTML = '';

        // Generate QR code
        try {
            this.qrInstance = new QRCode(this.qrCode, {
                text: text,
                width: parseInt(this.qrSize.value),
                height: parseInt(this.qrSize.value),
                colorDark: '#000000',
                colorLight: '#FFFFFF',
                correctLevel: this.getCorrectLevel(),
                margin: 4,
            });

            // Wait for canvas to be generated
            setTimeout(() => {
                if (this.transparentBg.checked) {
                    this.makeBackgroundTransparent();
                }
                this.enableActionButtons();
                this.addHapticFeedback();
            }, 100);
        } catch (error) {
            console.error('Error generating QR code:', error);
            const errorMessage = this.getQRErrorMessage(error, text);
            this.showQRError(errorMessage);
        }
    }

    makeBackgroundTransparent() {
        const canvas = this.qrCode.querySelector('canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        const margin = 4; // Default margin value

        // For proper QR code scanning, the margin area must remain white
        // Transparent background only works properly when margin is 0
        if (margin === 0) {
            // Make all white pixels transparent
            for (let i = 0; i < data.length; i += 4) {
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];

                if (r > 250 && g > 250 && b > 250) {
                    data[i + 3] = 0; // Set alpha to 0 (transparent)
                }
            }
        }
        // When margin > 0, don't make anything transparent to preserve scannability

        ctx.putImageData(imageData, 0, 0);
    }

    getCorrectLevel() {
        const levels = {
            'L': QRCode.CorrectLevel.L,
            'M': QRCode.CorrectLevel.M,
            'Q': QRCode.CorrectLevel.Q,
            'H': QRCode.CorrectLevel.H,
        };
        return levels[this.errorCorrection.value] || QRCode.CorrectLevel.M;
    }

    validateQRInput(text) {
        // Check for empty text
        if (!text || text.length === 0) {
            return 'Please enter some content to generate a QR code.';
        }

        // Check for extremely long text that might cause issues
        if (text.length > 10000) {
            return 'Content is too long. Please enter less than 10,000 characters.';
        }

        // Check for invalid characters (though QR codes can handle most)
        // This is more of a warning, but we'll allow it

        return null; // No error
    }

    showQRError(message) {
        this.qrCode.innerHTML = `
            <div class="empty-state error-state">
                <div class="empty-icon">⚠️</div>
                <p class="empty-text">${message}</p>
            </div>
        `;
        this.disableActionButtons();
        this.showToast(message, 'error');
    }

    getQRErrorMessage(error, text) {
        // Try to provide specific error messages based on error type
        const errorMessage = error.message || error.toString();

        if (errorMessage.includes('text')) {
            return 'The content contains characters that cannot be encoded in a QR code.';
        }

        if (errorMessage.includes('size') || errorMessage.includes('dimension')) {
            return 'QR code size is invalid. Please adjust the size settings.';
        }

        if (errorMessage.includes('color')) {
            return 'Invalid color values. Please check the color settings.';
        }

        if (text.length > 2000) {
            return 'Content is too long for the selected error correction level. Try reducing the content length or increasing error correction.';
        }

        // Generic fallback
        return 'Unable to generate QR code. Please check your input and try again.';
    }

    downloadQRCode() {
        const canvas = this.qrCode.querySelector('canvas');
        if (!canvas) return;

        // Get timestamp for filename
        const timestamp = new Date().toLocaleString('en-US', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
        }).replace(/[/:]/g, '-');

        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        link.download = `qr-code-${timestamp}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        this.showToast('QR code downloaded successfully', 'success');
        this.addHapticFeedback('success');
    }

    async copyQRCode() {
        const canvas = this.qrCode.querySelector('canvas');
        if (!canvas) return;

        try {
            // Convert canvas to blob
            canvas.toBlob(async (blob) => {
                // Copy to clipboard
                await navigator.clipboard.write([
                    new ClipboardItem({ 'image/png': blob })
                ]);
                this.showToast('QR code copied to clipboard', 'success');
                this.addHapticFeedback('success');
            });
        } catch (error) {
            // Fallback: copy as image URL
            try {
                const text = canvas.toDataURL('image/png');
                await navigator.clipboard.writeText(text);
                this.showToast('QR code URL copied', 'success');
            } catch (err) {
                this.showToast('Failed to copy QR code', 'error');
            }
        }
    }

    clearForm() {
        this.qrInput.value = '';
        this.phoneCountry.value = '';
        this.phoneNumber.value = '';
        this.wifiSSID.value = '';
        this.wifiPassword.value = '';
        this.wifiSecurity.value = 'WPA';
        this.transparentBg.checked = false;
        this.charCount.textContent = '0';
        this.qrCode.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📌</div>
                <p class="empty-text">Enter content to generate QR code</p>
            </div>
        `;
        this.disableActionButtons();
        this.qrInput.focus();
        this.addHapticFeedback('light');
    }

    handleQuickButton(btn) {
        const type = btn.dataset.type;
        this.currentMode = type;

        // Hide all mode-specific input sections
        this.phoneInputs.classList.add('hidden');
        this.wifiInputs.classList.add('hidden');
        this.inputWrapper.classList.remove('hidden');
        this.qrInput.classList.remove('hidden');
        this.charCountDisplay.classList.remove('hidden');

        switch (type) {
            case 'url':
                this.qrInput.placeholder = 'https://example.com';
                this.qrInput.value = 'https://';
                break;
            case 'text':
                this.qrInput.placeholder = 'Enter your text...';
                this.qrInput.value = '';
                break;
            case 'phone':
                this.inputWrapper.classList.add('hidden');
                this.qrInput.classList.add('hidden');
                this.charCountDisplay.classList.add('hidden');
                this.phoneInputs.classList.remove('hidden');
                this.phoneCountry.value = '';
                this.phoneNumber.value = '';
                this.phoneCountry.focus();
                break;
            case 'wifi':
                this.inputWrapper.classList.add('hidden');
                this.qrInput.classList.add('hidden');
                this.charCountDisplay.classList.add('hidden');
                this.wifiInputs.classList.remove('hidden');
                this.wifiSSID.value = '';
                this.wifiPassword.value = '';
                this.wifiSecurity.value = 'WPA';
                this.wifiSSID.focus();
                break;
        }

        if (type !== 'phone' && type !== 'wifi') {
            this.qrInput.focus();
            this.charCount.textContent = this.qrInput.value.length;
            this.updateQRCode();
        }

        this.addHapticFeedback('medium');
    }

    generatePhoneQR() {
        const country = this.phoneCountry.value.trim();
        const number = this.phoneNumber.value.trim();
        
        if (country && number) {
            this.qrInput.value = `tel:${country}${number}`;
            this.updateQRCode();
        } else if (number) {
            this.qrInput.value = `tel:${number}`;
            this.updateQRCode();
        } else {
            this.qrCode.innerHTML = '';
        }
    }

    generateWiFiQR() {
        const ssid = this.wifiSSID.value.trim();
        const password = this.wifiPassword.value.trim();
        const security = this.wifiSecurity.value;

        if (ssid) {
            // Format as separate text lines for each field
            let wifiText = `Network: ${ssid}\n`;
            wifiText += `Security: ${security}`;
            if (password) {
                wifiText += `\nPassword: ${password}`;
            }
            this.qrInput.value = wifiText;
            this.updateQRCode();
        } else {
            this.qrCode.innerHTML = '';
        }
    }

    disableActionButtons() {
        this.downloadBtn.disabled = true;
        this.copyBtn.disabled = true;
    }

    enableActionButtons() {
        this.downloadBtn.disabled = false;
        this.copyBtn.disabled = false;
    }

    showToast(message, type = 'info') {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = `toast show ${type}`;

        // Add haptic feedback based on type
        if (type === 'success') {
            this.addHapticFeedback('success');
        } else if (type === 'error') {
            this.addHapticFeedback('error');
        }

        // Hide after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    addHapticFeedback(type = 'light') {
        // Check if device supports haptic feedback
        if ('vibrate' in navigator) {
            const patterns = {
                light: [10],
                medium: [20],
                success: [10, 20, 10],
                error: [30, 10, 30],
            };

            const pattern = patterns[type] || patterns.light;
            navigator.vibrate(pattern);
        }
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new QRGenerator();
});

// Service Worker registration for offline support (optional)
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {
        // Service worker registration failed, continue without offline support
    });
}
